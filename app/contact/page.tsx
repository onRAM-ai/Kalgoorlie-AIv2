import type { Metadata } from 'next';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ContactForm from '../components/ContactForm';
import { serviceOptions } from '../lib/services';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Talk to Marno about practical AI systems, ongoing advisory, or an in-person workshop for your business and team.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact' },
};

export default async function Contact({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  const { service } = await searchParams;
  const initialService = serviceOptions.find((option) => option.query === service)?.value ?? '';
  return (
    <>
      <Navbar />
      <main className="contact-page" id="main-content">
        <section className="contact-hero" aria-labelledby="contact-title">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">Your next step</p>
              <h1 id="contact-title">What would you like to make easier?</h1>
              <p>Tell us about your business, a problem you want to solve, or a workshop you have in mind.</p>
              <p>Marno will follow up to understand what you need and talk through the next step. You do not need to know which AI tool you need.</p>
              <div className="contact-options">
                <div><span>01</span><strong>AI systems &amp; solutions</strong></div>
                <div><span>02</span><strong>In-person AI workshops</strong></div>
                <div><span>03</span><strong>Ongoing AI advisory</strong></div>
              </div>
            </div>
            <div className="contact-form-card"><ContactForm key={initialService} initialService={initialService} /></div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
