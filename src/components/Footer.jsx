const footerLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Our Products', href: '#products' },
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
              Bringing everyday spices and kitchen essentials closer to every home.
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
      </div>
    </footer>
  );
}
