import Image from 'next/image';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const steps = [
  { title: 'Understand', description: 'Sit with you and understand where your time goes, what creates friction, and what you wish worked better.' },
  { title: 'Prioritise', description: 'Find the 3–5 highest-value opportunities. Agree on what we will tackle first and what the work includes.' },
  { title: 'Build with you', description: 'Build practical systems and solutions together, using ChatGPT, Microsoft 365, your existing software, or new tools where useful.' },
  { title: 'Train', description: 'Help you and your team use what we have built. Leave you with the prompts, templates, resources, and guidance you need.' },
  { title: 'Support', description: 'Provide 30 days of support while you put it into use. See what works, fix what does not, and identify what should come next.' },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-copy shell">
            <div className="hero-text">
              <p className="eyebrow">Practical AI for owner-led service businesses</p>
              <h1 id="hero-title">Less admin.<br />Clearer decisions.</h1>
              <p className="hero-intro">We help business owners reduce admin and make better decisions by building simple AI systems and practical solutions.</p>
              <p className="hero-support">We also run in-person workshops to help you and your team use AI with confidence.</p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/#consulting">Build a better way to work <Arrow /></Link>
                <Link className="button button-quiet" href="/#training">Explore in-person workshops <Arrow /></Link>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-ring">
                <div className="hero-photo">
                  <Image src="/brand/management-workshop.png" alt="People discussing their work around a table" fill priority sizes="(max-width: 860px) 88vw, 50vw" />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="problem-section" aria-labelledby="problem-title">
          <div className="shell problem-grid">
            <div>
              <p className="eyebrow">Start with the work</p>
              <h2 id="problem-title">There must be a better way to do this.</h2>
              <p>Most business owners know AI might help, but they are too busy to figure it out. We sit down with you, see how you actually work, and help you find a practical way forward.</p>
            </div>
            <ul className="problem-list">
              <li>Admin keeps taking time away from the business.</li>
              <li>You are always chasing information before you can make a decision.</li>
              <li>Your team keeps coming back to you for the same answers.</li>
            </ul>
          </div>
        </section>

        <section className="services" id="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="section-heading">
              <p className="eyebrow">Two ways to work with us</p>
              <h2 id="services-title">Build a useful solution.<br />Learn a useful skill.</h2>
            </div>
            <div className="service-grid">
              <article className="service-card service-card-orange" id="consulting">
                <div className="service-number">01</div>
                <div>
                  <p className="service-label">AI systems &amp; solutions</p>
                  <h3>A better way to run your day-to-day.</h3>
                  <p>We work alongside you to solve a business problem, build a practical solution, and help your team use it.</p>
                  <ul className="service-points"><li>Start with what is making work difficult.</li><li>Build the solution together.</li><li>Get training and support to put it into use.</li></ul>
                </div>
                <Link href="/#how-we-help" className="service-link">See how we work together <Arrow /></Link>
              </article>
              <article className="service-card service-card-dark" id="training">
                <div className="service-number">02</div>
                <div>
                  <p className="service-label">In-person AI workshops</p>
                  <h3>Use AI with confidence.</h3>
                  <p>Practical, hands-on workshops for business owners and teams, built around the work you already do.</p>
                  <ul className="service-points"><li>See useful tools in action.</li><li>Try them with guidance and ask questions.</li><li>Leave with skills you can put to work.</li></ul>
                  <p className="service-note">Book a workshop on its own, or as part of a wider engagement.</p>
                </div>
                <Link href="/contact?service=workshops" className="service-link">Ask about a workshop <Arrow /></Link>
              </article>
            </div>
          </div>
        </section>

        <section className="approach-section" id="how-we-help" aria-labelledby="approach-title">
          <div className="shell approach-grid">
            <div className="approach-intro">
              <p className="eyebrow">The Onram AI Operating System</p>
              <h2 id="approach-title">Build it together.<br />Put it to work.</h2>
              <p>A practical set of tools, information, and ways of working that helps you run the business. Built around what you need.</p>
              <p>We start with the handful of improvements that actually matter.</p>
              <Link href="/contact?service=systems" className="service-link">Talk about your business <Arrow /></Link>
            </div>
            <ol className="approach-steps">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <span className="step-number" aria-hidden="true">0{index + 1}</span>
                  <div><h3>{step.title}</h3><p>{step.description}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="ongoing-section" aria-labelledby="ongoing-title">
          <div className="shell ongoing-grid">
            <div><p className="eyebrow">Ongoing AI advisory</p><h2 id="ongoing-title">Solve the next useful problem.</h2></div>
            <div><p>Stay supported with weekly, fortnightly, or monthly sessions. Each time we meet, we ask:</p><blockquote>What is currently making work harder than it needs to be?</blockquote><p>Then we work on the next highest-value improvement, so your business becomes easier to operate over time.</p></div>
          </div>
        </section>

        <section className="possibility" id="about" aria-labelledby="about-title">
          <div className="shell possibility-grid">
            <div><p className="eyebrow">Meet Marno</p><h2 id="about-title">Practical help.<br />Right beside you.</h2></div>
            <div className="possibility-copy">
              <p className="lead">I understand AI. I understand software. But most importantly, I understand how people actually work.</p>
              <p>I sit with you, see what you are trying to do, and help you find a better way. Then I teach you how to use it.</p>
              <div className="outcome-list" aria-label="What we work towards">
                <div><span>01</span><strong>Less admin and more capacity</strong></div>
                <div><span>02</span><strong>Clearer decisions</strong></div>
                <div><span>03</span><strong>Less dependence on the owner</strong></div>
              </div>
            </div>
          </div>
          <div className="shell purpose-grid">
            <div><h3>Our mission</h3><p>Help owner-operators reduce admin and make better decisions with practical AI systems and solutions.</p></div>
            <div><h3>Our vision</h3><p>Small and regional businesses with the clarity and capability of much larger companies, without needing a huge team.</p></div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="cta-title">
          <div className="shell final-cta-inner">
            <p className="eyebrow">Your next step</p>
            <h2 id="cta-title">What would you like to make easier?</h2>
            <p>Tell us about your business, a problem you want to solve, or a workshop you have in mind. You do not need to know which AI tool you need.</p>
            <Link className="button button-light" href="/contact">Talk to Marno <Arrow /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
