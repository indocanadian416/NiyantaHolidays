import { testimonials } from '../data/siteContent.js';

// NOTE: The testimonials in siteContent.js are SAMPLE placeholders for layout
// only. They are not real customer reviews — replace them before relying on them.
export default function Testimonials() {
  return (
    <section className="section testimonials" aria-labelledby="testi-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Traveller stories</p>
          <h2 id="testi-title">The kind of trip people talk about.</h2>
        </header>
        <ul className="testi__grid">
          {testimonials.map((t) => (
            <li key={t.name} className="card testi-card">
              <svg className="testi-card__mark" viewBox="0 0 32 24" width="32" height="24" aria-hidden="true">
                <path d="M0 24V14C0 6 4 1.5 12 0l1.5 3C9 4.5 7 7.5 7 11h5v13H0zm19 0V14c0-8 4-12.5 12-14l1 3c-4.5 1.5-6.5 4.5-6.5 8H31v13H19z" fill="currentColor" />
              </svg>
              <blockquote>{t.quote}</blockquote>
              <div className="testi-card__who">
                <span className="avatar" aria-hidden="true">{t.initials}</span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.trip}</small>
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
