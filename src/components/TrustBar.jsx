import { trustPoints } from '../data/siteContent.js';

export default function TrustBar() {
  return (
    <section className="trustbar" aria-label="What every trip includes">
      <ul className="trustbar__list container">
        {trustPoints.map((t) => (
          <li key={t}>
            <svg viewBox="0 0 24 24" aria-hidden="true" width="18" height="18">
              <path d="M5 12.5l4.2 4.2L19 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
