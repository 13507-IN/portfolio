import { useEffect, useState } from 'react';
import { AnimatePresence, motion as Motion } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';

const navLinks = [
  { name: 'Projects', href: '#projects' },
  { name: 'About', href: '#about' },
  { name: 'Writing', href: '#writing' },
  { name: 'Open source', href: '#opensource' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export default function Header({ onOpenCommandPalette, theme, setTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMobileMenuOpen(false);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);

  return (
    <header className="site-header">
      <div className="site-header-inner page-width">
        <a href="#hero" className="site-wordmark" onClick={closeMobileMenu}>
          Rishiraj<span>.dev</span>
        </a>

        <nav className="site-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.name} className="site-nav-link" href={link.href}>
              {link.name}
            </a>
          ))}
        </nav>

        <div className="site-header-actions">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="site-header-action site-search"
            aria-label="Open command palette"
            title="Open command palette (Ctrl or Cmd + K)"
          >
            <Search size={17} aria-hidden="true" />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>

          <a href="/resume.html" className="site-resume-link">
            Résumé
          </a>

          <button
            type="button"
            className="site-header-action site-icon-action"
            onClick={() => setTheme((current) => (current === 'dark' ? 'light' : 'dark'))}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="site-header-action site-icon-action mobile-menu-toggle"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <Motion.nav
            className="mobile-nav-panel page-width"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
          >
            <button
              type="button"
              onClick={() => {
                closeMobileMenu();
                onOpenCommandPalette();
              }}
              className="mobile-nav-search"
            >
              <Search size={17} aria-hidden="true" />
              Search portfolio
            </button>

            {navLinks.map((link) => (
              <a
                key={link.name}
                className="mobile-nav-link"
                href={link.href}
                onClick={closeMobileMenu}
              >
                {link.name}
              </a>
            ))}

            <a
              href="/resume.html"
              className="mobile-nav-link"
              onClick={closeMobileMenu}
            >
              Résumé
            </a>
          </Motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
