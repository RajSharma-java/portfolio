import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';
import { Icon } from './Icon';

export function Header({ progress, activeSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const onDocClick = (e) => {
      if (menuOpen && headerRef.current && !headerRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 900 && menuOpen) {
        setMenuOpen(false);
      }
    };

    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);

    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [menuOpen]);

  return (
    <header className="site-header" id="top" ref={headerRef}>
      <div className="scroll-progress" aria-hidden="true">
        <span id="scroll-progress-bar" style={{ width: `${progress}%` }} />
      </div>
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label={`${PROFILE.name}, back to top`}>
          <span className="brand-mark">
            rs<span>.</span>
          </span>
          <span className="brand-name">{PROFILE.name}</span>
        </a>
        <nav className="desktop-nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => {
            const active = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={active ? 'is-active' : undefined}
                aria-current={active ? 'location' : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </nav>
        <div className="header-actions">
          <a className="btn btn-small btn-primary" href="#contact">
            Let’s talk <Icon name="arrow-up-right" />
          </a>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <Icon name="menu" className="menu-open-icon" />
            <Icon name="x" className="menu-close-icon" />
          </button>
        </div>
      </div>
      <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile" hidden={!menuOpen}>
        {NAV_ITEMS.map((item) => (
          <a key={item.id} href={`#${item.id}`} onClick={() => setMenuOpen(false)}>
            {item.label} <span>{item.num}</span>
          </a>
        ))}
        <a href="#contact" onClick={() => setMenuOpen(false)}>
          Contact <span>05</span>
        </a>
      </nav>
    </header>
  );
}
