import { CLOSING_DATA } from '../data/site';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <span className="footer-signature">{CLOSING_DATA.signature}</span>
        <p className="handwritten-note footer-tagline">{CLOSING_DATA.tagline}</p>
      </div>
    </footer>
  );
}
