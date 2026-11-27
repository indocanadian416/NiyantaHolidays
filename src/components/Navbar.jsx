import { useEffect, useState } from 'react';
import { brand, navLinks } from '../data/siteContent.js';

export default function Navbar({ onPlanTrip }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = open ? 'hidden' : '';
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled || open ? 'navbar--solid' : ''}`}>
      <nav className="navbar__inner container" aria-label="Main navigation">
        <a href="#top" className="wordmark" onClick={close} aria-label={`${brand.name} — back to top`}>
          <span className="wordmark__mark" aria-hidden="true">N</span>
          <span className="wordmark__text">
            Niyanta <em>Holidays</em>
          </span>
        </a>

        <ul id="nav-menu" className={`navbar__links ${open ? 'is-open' : ''}`}>
          {navLinks.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}>{l.label}</a>
            </li>
          ))}
          <li className="navbar__mobile-cta">
            <button type="button" className="btn btn--gold" onClick={() => { close(); onPlanTrip(); }}>
              Plan My Trip
            </button>
          </li>
        </ul>

        <button type="button" className="btn btn--gold navbar__cta" onClick={onPlanTrip}>
          Plan My Trip
        </button>

        <button
          type="button"
          className={`hamburger ${open ? 'is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <span /><span /><span />
        </button>
      </nav>
    </header>
  );
}
