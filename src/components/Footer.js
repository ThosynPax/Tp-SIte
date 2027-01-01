import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="tpf">
      <style>{`
        .tpf { background: #161616; color: #f7f7f7; padding: 80px 40px 40px; }
        .tpf-in { max-width: 1200px; margin: 0 auto; }
        .tpf-top { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1.3fr; gap: 40px; }
        .tpf-brand b { display: block; margin-bottom: 12px; font: 700 28px 'Space Grotesk', sans-serif; letter-spacing: -0.02em; }
        .tpf-brand p { margin: 0; max-width: 240px; font: 400 13px/1.7 'Space Mono', monospace; color: #8b8b90; }
        .tpf h4 { margin: 4px 0 20px; font: 600 17px 'Space Grotesk', sans-serif; }
        .tpf-explore h4 { color: #e4572e; }
        .tpf-products h4 { color: #a3ad6a; }
        .tpf-connect h4 { color: #eee9dc; }
        .tpf-col a { display: block; width: fit-content; margin-bottom: 13px; font: 400 14px/1.4 'Space Mono', monospace; color: #b9b9bd; text-decoration: none; }
        .tpf-col a:hover { color: #ffffff; text-decoration: underline; text-underline-offset: 3px; }
        .tpf-bottom { display: flex; justify-content: space-between; gap: 20px; margin-top: 72px; font: 400 12px/1.7 'Space Mono', monospace; color: #77777d; }
        @media (max-width: 900px) {
          .tpf-top { grid-template-columns: 1fr 1fr; gap: 36px 20px; }
          .tpf-brand, .tpf-connect { grid-column: 1 / -1; }
        }
        @media (max-width: 600px) {
          .tpf { padding: 56px 20px 32px; }
          .tpf-col a { font-size: 13px; }
          .tpf-bottom { flex-direction: column; gap: 4px; margin-top: 48px; }
        }
      `}</style>
      <div className="tpf-in">
        <div className="tpf-top">
          <div className="tpf-brand">
            <b>Thosyn Pax</b>
            <p>I build tech products and teach people how to build their own.</p>
          </div>
          <div className="tpf-col tpf-explore">
            <h4>Explore</h4>
            <Link to="/about">About</Link>
            <Link to="/writing">Writing</Link>
            <Link to="/lab">The Lab</Link>
            <Link to="/lab/story">Lab Story</Link>
            <Link to="/lab/research">Research</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="tpf-col tpf-products">
            <h4>Products</h4>
            <a href="https://www.withpaste.com/" target="_blank" rel="noopener noreferrer">PASTE</a>
            <a href="https://trykarpture.com/" target="_blank" rel="noopener noreferrer">Karpture</a>
            <a href="https://remake.thosynpax.com/" target="_blank" rel="noopener noreferrer">ReMake</a>
          </div>
          <div className="tpf-col tpf-connect">
            <h4>Connect</h4>
            <a href="mailto:me@thosynpax.com">me@thosynpax.com</a>
            <a href="mailto:thosynpax@gmail.com">thosynpax@gmail.com</a>
            <a href="https://instagram.com/thosynpax" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://linkedin.com/in/thosyn-pax" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://www.youtube.com/@thosynpaxlab" target="_blank" rel="noopener noreferrer">YouTube</a>
          </div>
        </div>
        <div className="tpf-bottom">
          <span>&copy; 2015 - {year} Thosyn Pax. All rights reserved.</span>
          <span>The Product Lab is a product of Afribreath LTD.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
