import { destinations } from '../data/siteContent.js';
import SmartImage from './SmartImage.jsx';

export default function Destinations({ onExplore }) {
  return (
    <section id="destinations" className="section destinations" aria-labelledby="dest-title">
      <div className="container">
        <header className="section-head">
          <p className="eyebrow">Destinations</p>
          <h2 id="dest-title">Where would you like to wake up next?</h2>
          <p className="section-head__sub">A few of the places we love planning. Don’t see yours? We plan worldwide.</p>
        </header>
        <ul className="dest__grid">
          {destinations.map((d) => (
            <li key={d.name} className="dest-card">
              <SmartImage src={d.image} alt={d.imageAlt} gradient={d.gradient} className="dest-card__img" />
              <div className="dest-card__shade" aria-hidden="true" />
              <div className="dest-card__body">
                <h3>{d.name}</h3>
                <p>{d.description}</p>
                <button
                  type="button"
                  className="btn btn--light btn--sm"
                  onClick={() => onExplore(d.name)}
                  aria-label={`Explore ${d.name} — start an enquiry`}
                >
                  Explore
                  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
