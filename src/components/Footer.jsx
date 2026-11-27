import { brand, navLinks, services, footer } from '../data/siteContent.js';
import { InstagramIcon } from './InstagramSection.jsx';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <a href="#top" className="wordmark wordmark--light" aria-label={`${brand.name} — back to top`}>
            <img src={`${import.meta.env.BASE_URL}brand/logo-light.png`} alt={brand.name} width="167" height="56" loading="lazy" />
          </a>
          <p className="footer__tagline">{brand.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <h3>Explore</h3>
          <ul>
            {navLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>

        <div>
          <h3>Services</h3>
          <ul>
            {services.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}
          </ul>
        </div>

        <div>
          <h3>Get in touch</h3>
          <ul>
            <li><a href={`mailto:${brand.email}`}>{brand.email}</a></li>
            <li>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" className="footer__ig">
                <InstagramIcon size={18} /> {brand.instagramHandle}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__base">
        <p>{footer.copyright}</p>
        <p className="footer__disclaimer">{footer.disclaimer}</p>
      </div>
    </footer>
  );
}
