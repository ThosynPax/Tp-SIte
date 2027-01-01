const crypto = require('crypto');

const GOOGLE_SITEVERIFY_URL = 'https://www.google.com/recaptcha/api/siteverify';
const BREVO_DOI_URL = 'https://api.brevo.com/v3/contacts/doubleOptinConfirmation';
const LETTER_FROM_PAX_LIST_ID = 9;
const CONFIRMATION_REDIRECT_URL = 'https://trail.thosynpax.com/categories/Letter-from-Pax/';
const GENERIC_ERROR_MESSAGE = 'Something went wrong, please try again.';
const SUCCESS_MESSAGE = 'Check your inbox to confirm your subscription.';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const TOKEN_REPLAY_TTL_MS = 5 * 60 * 1000;

function getClientIp(req) {
  const forwarded = req.headers && req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  if (req.socket && req.socket.remoteAddress) {
    return req.socket.remoteAddress;
  }
  return 'unknown';
}

function getAllowedHostnames(env) {
  const allowed = new Set([
    'trail.thosynpax.com',
    'thosynpax.com',
    'www.thosynpax.com',
  ]);
  if (env.VERCEL_URL) {
    allowed.add(String(env.VERCEL_URL).trim().toLowerCase());
  }
  if (env.VERCEL_BRANCH_URL) {
    allowed.add(String(env.VERCEL_BRANCH_URL).trim().toLowerCase());
  }
  const extra = env.RECAPTCHA_ALLOWED_HOSTNAMES || '';
  for (const part of extra.split(',')) {
    const host = part.trim().toLowerCase();
    if (host) {
      allowed.add(host);
    }
  }
  return allowed;
}

function isAllowedHostname(verifiedHost, env) {
  if (!verifiedHost) return false;
  const allowedHosts = getAllowedHostnames(env);
  if (allowedHosts.has(verifiedHost)) return true;
  if (verifiedHost.startsWith('tp-v5-') && verifiedHost.endsWith('-thosynpaxs-projects.vercel.app')) return true;
  return false;
}

function parseJsonBody(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(JSON.parse(req.body));
    } catch {
      return Promise.reject(new Error('invalid_json'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;
    req.on('data', (chunk) => {
      size += chunk.length;
      if (size > 16384) {
        reject(new Error('payload_too_large'));
        return;
      }
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) {
        reject(new Error('empty_body'));
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('invalid_json'));
      }
    });
    req.on('error', () => reject(new Error('read_error')));
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

function createSubscribeHandler(options = {}) {
  const fetchImpl = options.fetchImpl || globalThis.fetch;
  const siteverifyUrl = options.siteverifyUrl || GOOGLE_SITEVERIFY_URL;
  const brevoDoiUrl = options.brevoDoiUrl || BREVO_DOI_URL;
  const getEnv = options.getEnv || (() => process.env);
  const nowFn = options.now || (() => Date.now());

  const rateBuckets = new Map();
  const seenTokenHashes = new Map();

  function isRateLimited(ip, now) {
    for (const [key, bucket] of rateBuckets.entries()) {
      if (now - bucket.windowStart >= RATE_LIMIT_WINDOW_MS) {
        rateBuckets.delete(key);
      }
    }
    const existing = rateBuckets.get(ip);
    if (!existing || now - existing.windowStart >= RATE_LIMIT_WINDOW_MS) {
      rateBuckets.set(ip, { windowStart: now, count: 1 });
      return false;
    }
    if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
      return true;
    }
    existing.count += 1;
    return false;
  }

  function checkAndMarkTokenReplay(token, now) {
    for (const [hash, expiresAt] of seenTokenHashes.entries()) {
      if (now >= expiresAt) {
        seenTokenHashes.delete(hash);
      }
    }
    const hash = crypto.createHash('sha256').update(token).digest('hex');
    if (seenTokenHashes.has(hash)) {
      return true;
    }
    seenTokenHashes.set(hash, now + TOKEN_REPLAY_TTL_MS);
    return false;
  }

  return async function subscribeHandler(req, res) {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      return sendJson(res, 405, { ok: false, message: 'Method not allowed.' });
    }

    const env = getEnv();
    const recaptchaSecret = (env.RECAPTCHA_SECRET_KEY || '').trim();
    const brevoApiKey = (env.BREVO_API_KEY || '').trim();
    const templateIdRaw = (env.BREVO_OPTIN_TEMPLATE_ID || '').trim();
    const templateId = Number(templateIdRaw);

    if (
      !recaptchaSecret ||
      !brevoApiKey ||
      !templateIdRaw ||
      !Number.isInteger(templateId) ||
      templateId <= 0 ||
      typeof fetchImpl !== 'function'
    ) {
      console.error('[subscribe] Missing or invalid server configuration');
      return sendJson(res, 500, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    const now = nowFn();
    const clientIp = getClientIp(req);
    if (isRateLimited(clientIp, now)) {
      return sendJson(res, 429, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    let body;
    try {
      body = await parseJsonBody(req);
    } catch {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    if (!body || typeof body !== 'object') {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    // Honeypot check
    if (typeof body.email_address_check === 'string' && body.email_address_check.trim() !== '') {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const recaptchaToken = typeof body.recaptchaToken === 'string' ? body.recaptchaToken.trim() : '';

    if (!email || email.length > 254 || !EMAIL_REGEX.test(email)) {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    if (!recaptchaToken || recaptchaToken.length < 10 || recaptchaToken.length > 4096) {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    if (checkAndMarkTokenReplay(recaptchaToken, now)) {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    // Verify reCAPTCHA v2 token with Google siteverify
    let verifyData;
    try {
      const formParams = new URLSearchParams();
      formParams.set('secret', recaptchaSecret);
      formParams.set('response', recaptchaToken);
      if (clientIp && clientIp !== 'unknown') {
        formParams.set('remoteip', clientIp);
      }

      const verifyRes = await fetchImpl(siteverifyUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formParams.toString()
      });

      if (!verifyRes.ok) {
        console.error('[subscribe] siteverify HTTP error:', verifyRes.status);
        return sendJson(res, 502, { ok: false, message: GENERIC_ERROR_MESSAGE });
      }
      verifyData = await verifyRes.json();
    } catch {
      console.error('[subscribe] siteverify request failed');
      return sendJson(res, 502, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    if (!verifyData || verifyData.success !== true) {
      return sendJson(res, 400, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    const verifiedHost = typeof verifyData.hostname === 'string' ? verifyData.hostname.trim().toLowerCase() : '';
    if (!isAllowedHostname(verifiedHost, env)) {
      console.error('[subscribe] reCAPTCHA hostname mismatch');
      return sendJson(res, 403, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    // Call Brevo Double Opt-In endpoint (list #9 only, no direct-create fallback)
    try {
      const brevoRes = await fetchImpl(brevoDoiUrl, {
        method: 'POST',
        headers: {
          accept: 'application/json',
          'content-type': 'application/json',
          'api-key': brevoApiKey
        },
        body: JSON.stringify({
          email,
          includeListIds: [LETTER_FROM_PAX_LIST_ID],
          templateId,
          redirectionUrl: CONFIRMATION_REDIRECT_URL
        })
      });

      if (!brevoRes.ok) {
        console.error('[subscribe] Brevo DOI HTTP error:', brevoRes.status);
        return sendJson(res, 502, { ok: false, message: GENERIC_ERROR_MESSAGE });
      }
    } catch {
      console.error('[subscribe] Brevo DOI request failed');
      return sendJson(res, 502, { ok: false, message: GENERIC_ERROR_MESSAGE });
    }

    return sendJson(res, 200, { ok: true, message: SUCCESS_MESSAGE });
  };
}

const defaultHandler = createSubscribeHandler();
defaultHandler.createSubscribeHandler = createSubscribeHandler;
defaultHandler.LETTER_FROM_PAX_LIST_ID = LETTER_FROM_PAX_LIST_ID;
defaultHandler.CONFIRMATION_REDIRECT_URL = CONFIRMATION_REDIRECT_URL;

module.exports = defaultHandler;
