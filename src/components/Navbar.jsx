import { useEffect, useState } from 'react';
import { SITE_META } from '../data/site';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className={`site-nav ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#top" className="nav-brand" onClick={handleNavClick}>
          {SITE_META.name}
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {SITE_META.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${link.label === 'CONTACT' ? 'nav-link--accent' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}>
        <nav className="container mobile-drawer-links" aria-label="Mobile navigation">
          {SITE_META.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="mobile-drawer-link"
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
