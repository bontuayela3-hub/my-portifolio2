import { useState, useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';
import { MenuIcon, CloseIcon, SunIcon, MoonIcon } from './Icons';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') || 'dark';
    } catch {
      return 'dark';
    }
  });
  const scrolledRef = useRef(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('portfolio-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24;
      if (next !== scrolledRef.current) {
        scrolledRef.current = next;
        setScrolled(next);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const sectionIds = portfolioData.navLinks.map((link) =>
      link.href.replace('#', '')
    );
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    let observer;
    if ('IntersectionObserver' in window && sections.length) {
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
          if (visible[0]?.target?.id) {
            setActiveSection(visible[0].target.id);
          }
        },
        {
          rootMargin: '-25% 0px -55% 0px',
          threshold: [0.1, 0.35, 0.6],
        }
      );

      sections.forEach((sec) => observer.observe(sec));
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (observer) observer.disconnect();
    };
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a href="#home" className="navbar__brand" onClick={handleLinkClick}>
          <span className="navbar__badge">{portfolioData.brand.initials}</span>
          <span className="navbar__name">{portfolioData.brand.upperName}</span>
        </a>

        <nav className="navbar__nav" aria-label="Primary navigation">
          {portfolioData.navLinks.map((link) => {
            const id = link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__link ${
                  activeSection === id ? 'navbar__link--active' : ''
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__theme-btn"
            aria-label={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            title={
              theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="navbar__mobile" aria-label="Mobile navigation">
          {portfolioData.navLinks.map((link) => {
            const id = link.href.replace('#', '');
            return (
              <a
                key={link.href}
                href={link.href}
                className={`navbar__mobile-link ${
                  activeSection === id ? 'navbar__mobile-link--active' : ''
                }`}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
}
