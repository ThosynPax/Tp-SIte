import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

const PageWrapper = ({ children, title, isLab = false }) => {
  const [isVisible, setIsVisible] = useState(false);
  const location = useLocation();

  useEffect(() => {
    // 1. Dynamic Title
    if (title) {
      document.title = isLab ? `${title} | The Product Lab by Thosyn Pax` : `${title} | Thosyn Pax`;
    } else {
      document.title = "Thosyn Pax — Product Architect";
    }

    // 2. Dynamic Canonical Tag & OpenGraph URL
    const baseUrl = 'https://thosynpax.com';
    const cleanPath = location.pathname === '/' ? '' : location.pathname.replace(/\/+$/, '');
    const canonicalUrl = `${baseUrl}${cleanPath}${location.pathname === '/' ? '/' : ''}`;

    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalEl);
    }
    canonicalEl.setAttribute('href', canonicalUrl);

    let ogUrlEl = document.querySelector('meta[property="og:url"]');
    if (ogUrlEl) {
      ogUrlEl.setAttribute('content', canonicalUrl);
    }

    // 3. Dynamic Favicon (The Product Lab vs Personal Site)
    let faviconEl = document.querySelector('link[rel="icon"]');
    if (!faviconEl) {
      faviconEl = document.createElement('link');
      faviconEl.setAttribute('rel', 'icon');
      document.head.appendChild(faviconEl);
    }
    if (isLab) {
      faviconEl.setAttribute('type', 'image/svg+xml');
      faviconEl.setAttribute('href', '/favicon.svg');
    } else {
      faviconEl.removeAttribute('type');
      faviconEl.setAttribute('href', '/favicon.ico');
    }

    // 4. Entrance Animation Trigger
    setIsVisible(false);
    const timer = setTimeout(() => setIsVisible(true), 30); // slight delay ensures class applies after render

    return () => clearTimeout(timer);
  }, [location.pathname, title, isLab]);

  return (
    <div className={`hektor-page-transition ${isVisible ? 'visible' : ''}`}>
      {children}
    </div>
  );
};

export default PageWrapper;
