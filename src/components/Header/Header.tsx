import { useEffect, useState, type CSSProperties } from 'react';
import { Link, NavLink } from 'react-router-dom';

import './Header.css';

type Language = 'en' | 'fr' | 'it';

const initialLanguages: Language[] = ['en', 'fr', 'it'];

const navigation = [
  { label: 'About', href: '/about' },
  { label: 'what is HMB', href: '/what-is-hmb' },
  { label: 'Academies Cup', href: '/academies-cup' },
  { label: 'Contacts', href: '/contacts' },
  { label: 'FAQ', href: '/faq' },
];

export function Header() {
  const [languages, setLanguages] = useState<Language[]>(initialLanguages);

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  const handleLanguageChange = (language: Language) => {
    setLanguages((current) => {
      const index = current.indexOf(language);

      if (index === 0) return current;

      const updated = [...current];

      [updated[0], updated[index]] = [updated[index], updated[0]];

      return updated;
    });
  };

  return (
    <header className={`header ${isMenuOpen ? 'is-menu-open' : ''}`}>
      <div className="header-inner mx-auto w-full px-4 lg:px-10">
        <Link
          to="/"
          className="header-logo"
          aria-label="HMB Academy Home"
          onClick={() => setIsMenuOpen(false)}>
          <img src="/images/Header/logo.svg" alt="HMB Academy" />
        </Link>

        <nav
          id="header-navigation"
          className={`header-nav ${isMenuOpen ? 'is-open' : ''}`}
          aria-label="Main navigation">
          {navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) => `header-link ${isActive ? 'is-active' : ''}`}
              onClick={() => setIsMenuOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="header-languages" aria-label="Select language">
            {languages.map((language, index) => (
              <button
                key={language}
                type="button"
                className={`header-language ${index === 0 ? 'is-active' : ''}`}
                style={{ '--slot': index } as CSSProperties}
                onClick={() => handleLanguageChange(language)}
                aria-pressed={index === 0}
                aria-label={`Select ${language.toUpperCase()} language`}>
                {language.toUpperCase()}
              </button>
            ))}
          </div>

          <button
            type="button"
            className={`header-menu-toggle ${isMenuOpen ? 'is-active' : ''}`}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
            aria-controls="header-navigation"
            onClick={() => setIsMenuOpen((prev) => !prev)}>
            <span />
            <span />
            <span />

            <img
              className="header-menu-close-icon"
              src="/images/Header/close.svg"
              alt=""
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <>
          <button
            type="button"
            className="header-mobile-backdrop"
            aria-label="Close navigation menu"
            onClick={() => setIsMenuOpen(false)}
          />

          <div className="header-mobile-menu">
            <nav
              id="header-mobile-navigation"
              className="header-mobile-nav"
              aria-label="Mobile navigation">
              {navigation.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.href}
                  className={({ isActive }) => `header-mobile-link ${isActive ? 'is-active' : ''}`}
                  onClick={() => setIsMenuOpen(false)}>
                  {({ isActive }) => (
                    <>
                      <img
                        src="/images/Header/arrow-right.svg"
                        alt=""
                        aria-hidden="true"
                        className={isActive ? 'is-active' : ''}
                      />

                      <span>{item.label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="header-mobile-languages" aria-label="Select language">
              {languages.map((language, index) => (
                <button
                  key={language}
                  type="button"
                  className={`header-mobile-language ${index === 0 ? 'is-active' : ''}`}
                  onClick={() => handleLanguageChange(language)}
                  aria-pressed={index === 0}
                  aria-label={`Select ${language.toUpperCase()} language`}>
                  {language.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </header>
  );
}
