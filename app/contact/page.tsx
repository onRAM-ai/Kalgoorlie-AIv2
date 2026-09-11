import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Find where AI can save time, reduce friction and help your service business run better with onram AI.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
};

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="contact-page" id="main-content">
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">Your next step</p>
              <h1 id="contact-title">Find where AI can save you time.</h1>
              <p>Tell us where work feels repetitive, slow or too dependent on you. We’ll help identify the most useful place to start.</p>
              <div className="contact-options">
                <div><span>01</span><strong>AI Opportunity Review</strong></div>
                <div><span>02</span><strong>AI Advisory &amp; Solutions</strong></div>
                <div><span>03</span><strong>AI Training &amp; Workshops</strong></div>
              </div>
            </div>
            <div className="contact-form-card"><ContactForm /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
