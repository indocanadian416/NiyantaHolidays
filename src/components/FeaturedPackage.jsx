import { featuredPackage as p } from '../data/siteContent.js';
import SmartImage from './SmartImage.jsx';

export default function FeaturedPackage({ onRequest }) {
  return (
    <section id="packages" className="section package" aria-labelledby="pkg-title">
      <div className="container">
        <article className="package__card">
          <div className="package__media">
            <SmartImage src={p.image} alt={p.imageAlt} className="package__img" gradient="linear-gradient(135deg,#c9a227,#6b2e2e)" />
            <span className="package__tag">{p.eyebrow}</span>
          </div>
          <div className="package__body">
            <h2 id="pkg-title">{p.name}</h2>
            <ul className="package__facts" aria-label="Package overview">
              <li><span>Duration</span>{p.duration}</li>
              <li><span>Route</span>{p.route}</li>
              <li><span>Style</span>{p.style}</li>
            </ul>
            <p className="package__intro">{p.intro}</p>

            <h3 className="package__h">Highlights</h3>
            <ol className="package__route">
              {p.highlights.map((h) => (
                <li key={h.place}>
                  <strong>{h.place}</strong>
                  <span>{h.note}</span>
                </li>
              ))}
            </ol>

            <h3 className="package__h">Included</h3>
            <ul className="package__incl">
              {p.inclusions.map((i) => <li key={i}>{i}</li>)}
            </ul>

            <p className="package__note">{p.pricingNote}</p>
            <button type="button" className="btn btn--gold btn--lg" onClick={() => onRequest(`Vietnam — ${p.name}`)}>
              {p.cta}
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
