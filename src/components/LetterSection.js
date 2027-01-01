import React, { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const LETTER_EASE = [0.22, 1, 0.36, 1];
const RECAPTCHA_SITE_KEY = (process.env.REACT_APP_RECAPTCHA_SITE_KEY || '').trim();

function useRevealOnce(ref, threshold = 0.1) {
  const shouldReduceMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(Boolean(shouldReduceMotion));

  useEffect(() => {
    if (shouldReduceMotion || revealed) {
      setRevealed(true);
      return undefined;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [ref, threshold, shouldReduceMotion, revealed]);

  return revealed;
}

const LetterSection = () => {
  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [captchaVisible, setCaptchaVisible] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [succeeded, setSucceeded] = useState(false);

  const sectionRef = useRef(null);
  const captchaContainerRef = useRef(null);
  const widgetIdRef = useRef(null);
  const shouldReduceMotion = useReducedMotion();
  const revealed = useRevealOnce(sectionRef, 0.1);

  useEffect(() => {
    if (!captchaVisible || !RECAPTCHA_SITE_KEY || typeof window === 'undefined') {
      return undefined;
    }

    let cancelled = false;

    const renderWidget = () => {
      if (cancelled || !captchaContainerRef.current) return;
      if (widgetIdRef.current !== null) return;
      if (window.grecaptcha && typeof window.grecaptcha.ready === 'function') {
        window.grecaptcha.ready(() => {
          if (cancelled || !captchaContainerRef.current || widgetIdRef.current !== null) return;
          widgetIdRef.current = window.grecaptcha.render(captchaContainerRef.current, {
            sitekey: RECAPTCHA_SITE_KEY,
            theme: 'dark',
          });
        });
      }
    };

    if (window.grecaptcha && typeof window.grecaptcha.render === 'function') {
      renderWidget();
      return () => {
        cancelled = true;
      };
    }

    const existingScript = document.querySelector('script[src*="recaptcha/api.js"]');
    if (existingScript) {
      existingScript.addEventListener('load', renderWidget);
      return () => {
        cancelled = true;
        existingScript.removeEventListener('load', renderWidget);
      };
    }

    const script = document.createElement('script');
    script.src = 'https://www.google.com/recaptcha/api.js?render=explicit';
    script.async = true;
    script.defer = true;
    script.addEventListener('load', renderWidget);
    document.head.appendChild(script);

    return () => {
      cancelled = true;
      script.removeEventListener('load', renderWidget);
    };
  }, [captchaVisible]);

  const resetCaptcha = () => {
    if (
      typeof window !== 'undefined' &&
      window.grecaptcha &&
      typeof window.grecaptcha.reset === 'function'
    ) {
      if (widgetIdRef.current !== null) {
        window.grecaptcha.reset(widgetIdRef.current);
      } else {
        window.grecaptcha.reset();
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    let recaptchaToken = '';
    if (
      typeof window !== 'undefined' &&
      window.grecaptcha &&
      typeof window.grecaptcha.getResponse === 'function'
    ) {
      recaptchaToken =
        widgetIdRef.current !== null
          ? window.grecaptcha.getResponse(widgetIdRef.current)
          : window.grecaptcha.getResponse();
    }

    if (!recaptchaToken) {
      setCaptchaVisible(true);
      setStatusMessage('Please complete the CAPTCHA verification.');
      return;
    }

    setSubmitting(true);
    setStatusMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          email_address_check: honeypot,
          recaptchaToken,
        }),
      });

      const data = await response.json().catch(() => ({ ok: false }));
      if (!response.ok || !data || !data.ok) {
        throw new Error('Subscription failed');
      }

      setSucceeded(true);
      setStatusMessage('Check your inbox to confirm your subscription.');
    } catch (_) {
      setStatusMessage('Something went wrong, please try again.');
      resetCaptcha();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      className="tp-letter-section"
      ref={sectionRef}
      aria-label="Letter from Pax"
    >
      <style>{`
        .tp-letter-section {
          width: 100%;
          background: #050505;
          color: #ffffff;
          padding: 72px 20px 88px;
          box-sizing: border-box;
          text-align: center;
          overflow: hidden;
        }
        .tp-letter-inner {
          max-width: 680px;
          margin: 0 auto;
        }
        .tp-letter-headline {
          font-family: 'Space Grotesk', sans-serif !important;
          font-size: 46px;
          font-weight: 600 !important;
          line-height: 1.15;
          letter-spacing: -0.02em;
          margin: 0 0 16px 0;
          color: #ffffff;
        }
        .tp-letter-headline-sub {
          display: block;
          color: #62626a;
        }
        .tp-letter-desc {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          line-height: 1.6;
          color: #a1a1aa;
          margin: 0 0 32px 0;
        }
        .tp-letter-form {
          max-width: 520px;
          margin: 0 auto;
        }
        .tp-letter-pill {
          display: flex;
          align-items: center;
          background: #18181b;
          border-radius: 999px;
          padding: 6px 6px 6px 20px;
          gap: 8px;
          box-sizing: border-box;
        }
        .tp-letter-input {
          flex: 1;
          min-width: 0;
          background: transparent;
          border: none;
          color: #ffffff;
          font-family: 'Space Mono', monospace;
          font-size: 13.5px;
          padding: 10px 4px;
          outline: none;
        }
        .tp-letter-input::placeholder {
          color: #71717a;
        }
        .tp-letter-input:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 4px;
          border-radius: 999px;
        }
        .tp-letter-btn {
          flex: none;
          background: #ffffff;
          color: #050505;
          border: none;
          border-radius: 999px;
          padding: 12px 24px;
          font-family: 'Space Mono', monospace;
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: opacity 0.2s ease;
        }
        .tp-letter-btn:hover:not(:disabled) {
          opacity: 0.88;
        }
        .tp-letter-btn:disabled {
          opacity: 0.65;
          cursor: not-allowed;
        }
        .tp-letter-btn:focus-visible {
          outline: 2px solid #ffffff;
          outline-offset: 3px;
        }
        .tp-letter-captcha {
          display: flex;
          justify-content: center;
          margin-top: 16px;
        }
        .tp-letter-note {
          font-family: 'Space Mono', monospace;
          font-size: 11.5px;
          color: #71717a;
          margin: 14px 0 0 0;
        }
        .tp-letter-status {
          font-family: 'Space Mono', monospace;
          font-size: 12.5px;
          color: #e4e4e7;
          margin: 12px 0 0 0;
          min-height: 1.2em;
        }
        .tp-letter-success {
          font-family: 'Space Mono', monospace;
          font-size: 14px;
          color: #ffffff;
          margin: 8px 0 0 0;
        }
        @media (max-width: 600px) {
          .tp-letter-section {
            padding: 56px 16px 68px;
          }
          .tp-letter-headline {
            font-size: 29px;
          }
          .tp-letter-pill {
            flex-direction: column;
            background: transparent;
            border-radius: 0;
            padding: 0;
            gap: 10px;
          }
          .tp-letter-input {
            width: 100%;
            background: #18181b;
            border-radius: 999px;
            padding: 14px 20px;
            box-sizing: border-box;
          }
          .tp-letter-btn {
            width: 100%;
            padding: 14px 24px;
          }
        }
      `}</style>

      <motion.div
        className="tp-letter-inner"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
        animate={revealed || shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
        transition={{ duration: 0.9, ease: LETTER_EASE }}
      >
        <h2 className="tp-letter-headline">
          Letter from Pax.
          <span className="tp-letter-headline-sub">In your inbox.</span>
        </h2>
        <p className="tp-letter-desc">
          A letter on building, thinking and life.
        </p>

        {succeeded ? (
          <p className="tp-letter-success" role="status">
            {statusMessage}
          </p>
        ) : (
          <form className="tp-letter-form" onSubmit={handleSubmit}>
            <div className="tp-letter-pill">
              <input
                type="email"
                name="email"
                className="tp-letter-input"
                placeholder="you@example.com"
                aria-label="Email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onFocus={() => setCaptchaVisible(true)}
                required
              />
              <input
                type="text"
                name="email_address_check"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                style={{ display: 'none' }}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <button
                type="submit"
                className="tp-letter-btn"
                disabled={submitting}
              >
                {submitting ? 'Sending...' : 'Subscribe'}
              </button>
            </div>

            {captchaVisible && (
              <div className="tp-letter-captcha">
                <div ref={captchaContainerRef} />
              </div>
            )}

            <p className="tp-letter-note">No spam. Unsubscribe anytime.</p>
            {statusMessage && (
              <p className="tp-letter-status" aria-live="polite">
                {statusMessage}
              </p>
            )}
          </form>
        )}
      </motion.div>
    </section>
  );
};

export default LetterSection;
