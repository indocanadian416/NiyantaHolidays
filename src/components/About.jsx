import { about } from '../data/siteContent.js';
import SmartImage from './SmartImage.jsx';

export default function About({ onPlanTrip }) {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <SmartImage src={about.image} alt={about.imageAlt} className="about__img" gradient="linear-gradient(135deg,#2f6f6a,#1c2e4a)" />
          <div className="about__badge" aria-hidden="true">
            <span>Est.</span>
            <strong>2026</strong>
          </div>
        </div>
        <div className="about__copy">
          <p className="eyebrow">{about.eyebrow}</p>
          <h2 id="about-title">{about.title}</h2>
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
          <dl className="about__stats">
            {about.stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
          <button type="button" className="btn btn--navy" onClick={onPlanTrip}>{about.cta}</button>
        </div>
      </div>
    </section>
  );
}
