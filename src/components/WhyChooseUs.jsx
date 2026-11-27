import { whyChooseUs } from '../data/siteContent.js';

export default function WhyChooseUs() {
  return (
    <section className="section why" aria-labelledby="why-title">
      <div className="container">
        <header className="section-head section-head--light">
          <p className="eyebrow eyebrow--light">Why Niyanta</p>
          <h2 id="why-title">Travel planned the way it should be.</h2>
        </header>
        <ol className="why__grid">
          {whyChooseUs.map((w, i) => (
            <li key={w.title} className="why__item">
              <span className="why__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
