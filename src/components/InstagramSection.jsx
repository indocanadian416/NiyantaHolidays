import { brand, instagramSection as ig } from '../data/siteContent.js';
import SmartImage from './SmartImage.jsx';

export function InstagramIcon({ size = 20 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InstagramSection() {
  return (
    <section className="section insta" aria-labelledby="insta-title">
      <div className="container insta__inner">
        <div className="insta__copy">
          <p className="eyebrow">{brand.instagramHandle}</p>
          <h2 id="insta-title">{ig.title}</h2>
          <p>{ig.text}</p>
          <a className="btn btn--navy btn--lg" href={brand.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {ig.cta}
          </a>
        </div>
        <ul className="insta__grid">
          {ig.images.map((im) => (
            <li key={im.src}>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${im.alt} — view on Instagram`}>
                <SmartImage src={im.src} alt={im.alt} gradient={im.gradient} className="insta__img" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
