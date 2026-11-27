import { useState, useCallback } from 'react';
import Navbar from './components/Navbar.jsx';
import Hero from './components/Hero.jsx';
import TrustBar from './components/TrustBar.jsx';
import About from './components/About.jsx';
import Services from './components/Services.jsx';
import Destinations from './components/Destinations.jsx';
import FeaturedPackage from './components/FeaturedPackage.jsx';
import WhyChooseUs from './components/WhyChooseUs.jsx';
import Testimonials from './components/Testimonials.jsx';
import InstagramSection from './components/InstagramSection.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import { scrollToId } from './utils.js';

export default function App() {
  // Destination chosen from a card or the featured package; pre-fills the form.
  // `key` changes on every click so picking the same destination twice still works.
  const [prefill, setPrefill] = useState({ destination: '', key: 0 });

  const planTrip = useCallback((destination = '') => {
    if (destination) setPrefill((p) => ({ destination, key: p.key + 1 }));
    scrollToId('contact');
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar onPlanTrip={() => planTrip()} />
      <main id="main">
        <Hero onPlanTrip={() => planTrip()} />
        <TrustBar />
        <About onPlanTrip={() => planTrip()} />
        <Services />
        <Destinations onExplore={planTrip} />
        <FeaturedPackage onRequest={planTrip} />
        <WhyChooseUs />
        <Testimonials />
        <InstagramSection />
        <Contact prefill={prefill} />
      </main>
      <Footer />
    </>
  );
}
