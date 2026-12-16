import { ArrowUp } from 'lucide-react';

const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Products', href: '#products' },
  { label: 'Get in Touch', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-identity">
          <a className="footer-brand" href="#home" aria-label="ALVOR Products home">
            <img src="/assets/logo.png" alt="ALVOR Products Pvt. Ltd." loading="lazy" />
          </a>
          <div className="footer-brand-copy">
            <p className="footer-tagline">Everyday Goodness.</p>
            <p className="footer-description">
              Rooted in Indian traditions. Designed for modern homes.
            </p>
          </div>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          {footerLinks.map((link) => (
            <a href={link.href} key={link.href}>{link.label}</a>
          ))}
        </nav>
      </div>
      <div className="footer-bottom">
        <p className="copyright">© 2026 ALVOR Products Pvt. Ltd. All Rights Reserved.</p>
        <a className="footer-top-link" href="#home" aria-label="Back to top" title="Back to top">
          <ArrowUp size={16} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
