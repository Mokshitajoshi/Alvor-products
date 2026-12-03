import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { createWhatsAppLink } from '../config/contact.js';

const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'Products', id: 'products' },
  { label: 'Get in touch', id: 'contact' },
];

const whatsappHref = createWhatsAppLink("Hi ALVOR, I'd like to enquire about your products.");

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const updateHeader = () => {
      const scrolled = window.scrollY > 24;
      setIsScrolled((current) => (current === scrolled ? current : scrolled));
    };

    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => window.removeEventListener('scroll', updateHeader);
  }, []);

  useEffect(() => {
    const sections = navigation
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const currentSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => first.boundingClientRect.top - second.boundingClientRect.top)[0];

        if (currentSection) setActiveSection(currentSection.target.id);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };

    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={`site-header${isScrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="#home" aria-label="ALVOR Products home" onClick={closeMenu}>
        <img src="/assets/logo.png" alt="ALVOR Products Pvt. Ltd. — Everyday Goodness" />
      </a>
      <nav
        className={`main-nav${menuOpen ? ' is-open' : ''}`}
        id="mobile-navigation"
        aria-label="Main navigation"
      >
        {navigation.map(({ label, id }) => (
          <a
            className="nav-link"
            key={id}
            href={`#${id}`}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={closeMenu}
          >
            {label}
          </a>
        ))}
        <a
          className="nav-cta"
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          title="Open WhatsApp to enquire"
          onClick={closeMenu}
        >
          Enquire Now <ArrowUpRight size={15} strokeWidth={1.8} aria-hidden="true" />
        </a>
      </nav>
      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
      >
        {menuOpen ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}
      </button>
    </header>
  );
}
