import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BarChart3,
  Bot,
  Check,
  Clock3,
  FileSearch,
  Files,
  GraduationCap,
  Lightbulb,
  Search,
  Sparkles,
  Target,
  UsersRound,
  Wrench,
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const painPoints = [
  {
    icon: Clock3,
    title: 'Repetitive work keeps stealing hours',
    body: 'Admin, reporting and routine tasks consume time that should be spent leading the business.',
  },
  {
    icon: Files,
    title: 'Important information is hard to find',
    body: 'Answers are spread across inboxes, documents and people instead of being available when needed.',
  },
  {
    icon: UsersRound,
    title: 'Too many decisions come back to you',
    body: 'Your team needs answers, approvals and direction before everyday work can move forward.',
  },
  {
    icon: Bot,
    title: 'AI feels like another job to manage',
    body: 'There are endless tools to assess, but no clear way to know what is useful for your business.',
  },
];

const process = [
  {
    number: '01',
    icon: Search,
    title: 'Find',
    body: 'Identify the work, decisions and bottlenecks where AI could make the biggest difference.',
  },
  {
    number: '02',
    icon: Wrench,
    title: 'Build',
    body: 'Choose and implement a useful solution that fits the way your business operates.',
  },
  {
    number: '03',
    icon: UsersRound,
    title: 'Embed',
    body: 'Equip your team to use it confidently so the improvement lasts.',
  },
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <section className="hero" id="home" aria-labelledby="hero-title">
          <div className="hero-grid shell">
            <div className="hero-text">
              <p className="eyebrow">AI solutions for service businesses</p>
              <h1 id="hero-title">Make your business easier to run.</h1>
              <p className="hero-intro">
                Too much time is lost to repetitive admin, searching for information and work that constantly depends on you. We find where AI can remove that friction, implement the right solution and help your team use it confidently.
              </p>
              <div className="hero-actions">
                <Link className="button button-primary" href="/contact">
                  Find where AI can save me time <ArrowRight aria-hidden="true" />
                </Link>
                <a className="text-link text-link-light" href="#how-it-works">
                  See how it works <ArrowRight aria-hidden="true" />
                </a>
              </div>
              <div className="hero-outcomes" aria-label="Outcomes">
                <div><Clock3 aria-hidden="true" /><span>Less admin</span></div>
                <div><BarChart3 aria-hidden="true" /><span>Faster answers</span></div>
                <div><UsersRound aria-hidden="true" /><span>A more capable team</span></div>
              </div>
            </div>

            <div className="hero-system" aria-label="From time-consuming work to a better way of working">
              <div className="system-card system-card-muted">
                <FileSearch aria-hidden="true" />
                <div>
                  <span>The work today</span>
                  <small>Repetitive tasks. Scattered answers.</small>
                </div>
              </div>
              <div className="system-card system-card-focus">
                <Sparkles aria-hidden="true" />
                <div>
                  <span>Find the opportunity</span>
                  <small>Focus AI where it can make a real difference.</small>
                </div>
              </div>
              <div className="system-card system-card-result">
                <BarChart3 aria-hidden="true" />
                <div>
                  <span>A better way to work</span>
                  <small>Less busywork. Faster answers. More capacity.</small>
                </div>
              </div>
              <p className="system-note">Useful solutions.<br />Built around your business.</p>
            </div>
          </div>
        </section>

        <section className="pain-section" aria-labelledby="pain-title">
          <div className="shell">
            <div className="split-heading">
              <div>
                <p className="eyebrow">If this feels familiar</p>
                <h2 id="pain-title">Your business shouldn&apos;t need you for everything.</h2>
              </div>
              <p>
                When answers, approvals and everyday decisions keep coming back to you, growth creates more pressure—not more freedom.
              </p>
            </div>
            <div className="pain-grid">
              {painPoints.map(({ icon: Icon, title, body }) => (
                <article className="pain-item" key={title}>
                  <Icon aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="opportunity" id="services" aria-labelledby="opportunity-title">
          <div className="shell opportunity-grid">
            <div className="opportunity-copy">
              <p className="eyebrow">The best place to start</p>
              <h2 id="opportunity-title">Find where AI can create the greatest value.</h2>
              <p>
                Before recommending a tool, we look at how your business actually works and identify the opportunities worth pursuing.
              </p>
            </div>
            <article className="review-card">
              <div className="review-card-topline">
                <span>AI Opportunity Review</span>
                <Target aria-hidden="true" />
              </div>
              <h3>Know what to improve—and what to ignore.</h3>
              <p>We examine where time and capacity are being lost, then turn what we find into clear priorities and a sensible next step.</p>
              <ul>
                <li><Check aria-hidden="true" /> Identify repetitive work and information bottlenecks</li>
                <li><Check aria-hidden="true" /> Prioritise the highest-value AI opportunities</li>
                <li><Check aria-hidden="true" /> Recommend the right solution and next action</li>
              </ul>
              <Link className="button button-primary" href="/contact">
                Start my AI Opportunity Review <ArrowRight aria-hidden="true" />
              </Link>
            </article>
          </div>
        </section>

        <section className="services" aria-labelledby="services-title">
          <div className="shell">
            <div className="split-heading services-heading">
              <div>
                <p className="eyebrow">How we help</p>
                <h2 id="services-title">Turn the right opportunity into progress.</h2>
              </div>
              <p>Get the right solution for the business or give your team the skills to make better use of the tools they already have.</p>
            </div>
            <div className="service-grid">
              <article className="service-card service-card-orange" id="consulting">
                <div className="service-icon"><Lightbulb aria-hidden="true" /><span>01</span></div>
                <div>
                  <p className="service-label">AI advisory &amp; solutions</p>
                  <h3>Remove friction from the work that slows you down.</h3>
                  <p>We help you choose, set up and embed useful AI solutions around the way your business operates.</p>
                </div>
                <Link href="/contact" className="service-link">Explore AI solutions <ArrowRight aria-hidden="true" /></Link>
              </article>

              <article className="service-card service-card-dark" id="training">
                <div className="service-icon"><GraduationCap aria-hidden="true" /><span>02</span></div>
                <div>
                  <p className="service-label">AI training &amp; workshops</p>
                  <h3>Give your team the confidence to use AI well.</h3>
                  <p>Hands-on training built around your team&apos;s real work, so people leave with skills they can apply immediately.</p>
                </div>
                <Link href="/contact" className="service-link">Explore AI training <ArrowRight aria-hidden="true" /></Link>
              </article>
            </div>
          </div>
        </section>

        <section className="process-section" id="how-it-works" aria-labelledby="process-title">
          <div className="shell">
            <div className="split-heading">
              <div>
                <p className="eyebrow">How it works</p>
                <h2 id="process-title">A clear path from possibility to progress.</h2>
              </div>
              <p>No bloated transformation program. We start with the work that matters and build from there.</p>
            </div>
            <div className="process-grid">
              {process.map(({ number, icon: Icon, title, body }) => (
                <article className="process-step" key={number}>
                  <div className="process-step-top"><span>{number}</span><Icon aria-hidden="true" /></div>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="founder-section" id="about" aria-labelledby="founder-title">
          <div className="shell founder-grid">
            <div className="founder-copy">
              <p className="eyebrow">Why onram AI</p>
              <h2 id="founder-title">Expert guidance. Useful solutions. No unnecessary complexity.</h2>
              <p>I&apos;m Marno, founder of onram AI. I help service business owners and their teams turn AI from an overwhelming idea into a useful part of how they work.</p>
              <Link className="text-link" href="/contact">Talk through the opportunity <ArrowRight aria-hidden="true" /></Link>
            </div>
            <div className="founder-photo">
              <Image
                src="/Marno-Brits.jpeg"
                alt="Marno Brits, founder of onram AI"
                fill
                sizes="(max-width: 860px) 100vw, 32vw"
              />
            </div>
            <div className="founder-proof">
              <div><GraduationCap aria-hidden="true" /><span>Business-first, not tool-first</span></div>
              <div><UsersRound aria-hidden="true" /><span>Hands-on and easy to understand</span></div>
              <div><Target aria-hidden="true" /><span>Focused on lasting capability</span></div>
              <blockquote>“AI should make work easier and people more capable. If it doesn&apos;t, it isn&apos;t the right solution.”</blockquote>
              <p>— Marno, Founder</p>
            </div>
          </div>
        </section>

        <section className="final-cta" aria-labelledby="cta-title">
          <div className="shell final-cta-grid">
            <div>
              <p className="eyebrow">Your next step</p>
              <h2 id="cta-title">Find where your business is losing time.</h2>
              <p>Tell us what is slowing the work down. We&apos;ll help you identify where AI could create the most useful improvement.</p>
            </div>
            <Link className="button button-light" href="/contact">
              Find where AI can help <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
