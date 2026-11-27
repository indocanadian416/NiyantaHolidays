import { hero } from '../data/siteContent.js';
import { scrollToId } from '../utils.js';
import SmartImage from './SmartImage.jsx';

export default function Hero({ onPlanTrip }) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <SmartImage
        src={hero.image}
        alt={hero.imageAlt}
        className="hero__bg"
        gradient="linear-gradient(160deg, #16335c 0%, #0b1f3a 55%, #2f6f6a 100%)"
        eager
      />
      <div className="hero__overlay" aria-hidden="true" />
      <div className="hero__content container">
        <p className="eyebrow eyebrow--light">{hero.eyebrow}</p>
        <h1 id="hero-title">{hero.headline}</h1>
        <p className="hero__sub">{hero.subheadline}</p>
        <div className="hero__actions">
          <button type="button" className="btn btn--gold btn--lg" onClick={onPlanTrip}>
            {hero.primaryCta}
          </button>
          <button type="button" className="btn btn--ghost btn--lg" onClick={() => scrollToId('destinations')}>
            {hero.secondaryCta}
          </button>
        </div>
      </div>
      <a href="#about" className="hero__scroll" aria-label="Scroll to learn more">
        <span />
      </a>
    </section>
  );
}
