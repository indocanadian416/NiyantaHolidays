import { useEffect, useRef, useState } from 'react';
import { brand, tripTypes, budgetOptions } from '../data/siteContent.js';
import { InstagramIcon } from './InstagramSection.jsx';

const empty = {
  name: '',
  email: '',
  phone: '',
  destination: '',
  dates: '',
  travellers: '2',
  budget: '',
  tripType: '',
  message: '',
};

const labels = {
  name: 'Full name',
  email: 'Email address',
  phone: 'Phone number',
  destination: 'Destination',
  dates: 'Travel dates',
  travellers: 'Number of travellers',
  budget: 'Approximate budget',
  tripType: 'Trip type',
  message: 'Message',
};

function validate(v) {
  const e = {};
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.';
  if (!v.email.trim()) e.email = 'Please enter your email so we can reply.';
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'That email doesn’t look quite right — please check it.';
  if (v.phone.trim() && !/^[+()\d\s.-]{7,20}$/.test(v.phone.trim())) e.phone = 'Please use digits only, e.g. +1 416 555 0123.';
  if (!v.destination.trim()) e.destination = 'Tell us where you’d like to go — “Not sure yet” is fine too.';
  if (!v.dates.trim()) e.dates = 'Add approximate dates or a month, e.g. “March 2027, flexible”.';
  const n = Number(v.travellers);
  if (!Number.isInteger(n) || n < 1 || n > 99) e.travellers = 'Enter a number of travellers between 1 and 99.';
  if (!v.tripType) e.tripType = 'Please choose the type of trip.';
  if (v.message.length > 2000) e.message = 'Please keep your message under 2,000 characters.';
  return e;
}

function buildMailto(v) {
  const subject = `Holiday enquiry — ${v.destination || 'New trip'} (${v.name})`;
  const body = Object.keys(labels)
    .map((k) => `${labels[k]}: ${v[k] ? String(v[k]).trim() : '—'}`)
    .join('\n');
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    `Hello Niyanta Holidays,\n\nI’d like help planning a trip.\n\n${body}\n\nThank you!`
  )}`;
}

export default function Contact({ prefill }) {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [mailto, setMailto] = useState('');
  const successRef = useRef(null);
  const formRef = useRef(null);

  // Pre-fill destination when a card's "Explore" button is used.
  useEffect(() => {
    if (prefill.destination) {
      setMailto('');
      setValues((v) => ({ ...v, destination: prefill.destination }));
      setErrors((e) => ({ ...e, destination: undefined }));
    }
  }, [prefill.key, prefill.destination]);

  useEffect(() => {
    if (mailto && successRef.current) successRef.current.focus();
  }, [mailto]);

  const update = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    const firstBad = Object.keys(found)[0];
    if (firstBad) {
      formRef.current?.querySelector(`[name="${firstBad}"]`)?.focus();
      return;
    }
    const link = buildMailto(values);
    setMailto(link);
    window.location.href = link; // opens the visitor's email app with the enquiry ready to send
  };

  const field = (name) => ({
    id: `f-${name}`,
    name,
    value: values[name],
    onChange: update,
    'aria-invalid': errors[name] ? 'true' : undefined,
    'aria-describedby': errors[name] ? `f-${name}-err` : undefined,
  });

  const Err = ({ name }) =>
    errors[name] ? <p className="field__err" id={`f-${name}-err`}>{errors[name]}</p> : null;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <aside className="contact__info">
          <p className="eyebrow eyebrow--light">Plan my trip</p>
          <h2 id="contact-title">Tell us about the holiday you have in mind.</h2>
          <p>Share a few details and a Niyanta travel planner will come back to you with ideas, a suggested itinerary and a tailored quote. No obligation, no pressure.</p>
          <ul className="contact__links">
            <li>
              <span>Email</span>
              <a href={`mailto:${brand.email}`}>{brand.email}</a>
            </li>
            <li>
              <span>Instagram</span>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer">
                <InstagramIcon size={18} /> {brand.instagramHandle}
              </a>
            </li>
          </ul>
        </aside>

        <div className="contact__panel card">
          {mailto ? (
            <div className="success" ref={successRef} tabIndex={-1} role="status">
              <span className="success__icon" aria-hidden="true">✓</span>
              <h3>Thank you, {values.name.split(' ')[0]}!</h3>
              <p>
                Your email app should have opened with your enquiry ready to send to <strong>{brand.email}</strong>.
                Just press send and we’ll be in touch shortly.
              </p>
              <p className="success__hint">Email app didn’t open? Use the button below, or write to us directly.</p>
              <div className="success__actions">
                <a className="btn btn--gold" href={mailto}>Send enquiry by email</a>
                <button type="button" className="btn btn--outline" onClick={() => { setMailto(''); setValues(empty); }}>
                  Start a new enquiry
                </button>
              </div>
            </div>
          ) : (
            <form ref={formRef} className="form" noValidate onSubmit={submit}>
              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-name">Full name <span aria-hidden="true">*</span></label>
                  <input type="text" autoComplete="name" required {...field('name')} />
                  <Err name="name" />
                </div>
                <div className="field">
                  <label htmlFor="f-email">Email address <span aria-hidden="true">*</span></label>
                  <input type="email" autoComplete="email" inputMode="email" required {...field('email')} />
                  <Err name="email" />
                </div>
              </div>

              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-phone">Phone number <small>(optional)</small></label>
                  <input type="tel" autoComplete="tel" inputMode="tel" {...field('phone')} />
                  <Err name="phone" />
                </div>
                <div className="field">
                  <label htmlFor="f-destination">Destination <span aria-hidden="true">*</span></label>
                  <input type="text" list="dest-list" placeholder="e.g. Vietnam, Maldives…" required {...field('destination')} />
                  <datalist id="dest-list">
                    {['Vietnam', 'Dubai', 'Maldives', 'Bali', 'Europe', 'Kerala, India', 'Not sure yet'].map((d) => <option key={d} value={d} />)}
                  </datalist>
                  <Err name="destination" />
                </div>
              </div>

              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-dates">Travel dates <span aria-hidden="true">*</span></label>
                  <input type="text" placeholder="e.g. 10–20 March 2027 or “flexible”" required {...field('dates')} />
                  <Err name="dates" />
                </div>
                <div className="field">
                  <label htmlFor="f-travellers">Number of travellers <span aria-hidden="true">*</span></label>
                  <input type="number" min="1" max="99" inputMode="numeric" required {...field('travellers')} />
                  <Err name="travellers" />
                </div>
              </div>

              <div className="form__row">
                <div className="field">
                  <label htmlFor="f-budget">Approximate budget <small>(optional)</small></label>
                  <select {...field('budget')}>
                    <option value="">Select a range</option>
                    {budgetOptions.map((b) => <option key={b} value={b}>{b}</option>)}
                  </select>
                  <Err name="budget" />
                </div>
                <div className="field">
                  <label htmlFor="f-tripType">Trip type <span aria-hidden="true">*</span></label>
                  <select required {...field('tripType')}>
                    <option value="">Select trip type</option>
                    {tripTypes.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <Err name="tripType" />
                </div>
              </div>

              <div className="field">
                <label htmlFor="f-message">Message <small>(optional)</small></label>
                <textarea rows="4" placeholder="Tell us what you’d love to see, do or celebrate…" {...field('message')} />
                <Err name="message" />
              </div>

              <button type="submit" className="btn btn--gold btn--lg btn--block">Send My Enquiry</button>
              <p className="form__fine">Fields marked * are required. Submitting opens your email app with your enquiry ready to send to {brand.email}.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
