'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import './orbit.css';

function drawOrbit(c: HTMLCanvasElement | null) {
  if (!c) return;
  const g=c.getContext('2d'),tau=2*Math.PI;
  if (!g) return;
  c.width=c.height=1600
  g.translate(800,800);g.rotate(-.55)
  const glow=g.createRadialGradient(0,0,200,0,0,770)
  glow.addColorStop(0,'#ff470000');glow.addColorStop(.55,'#ff490022');glow.addColorStop(1,'#ff490000')
  g.fillStyle=glow;g.fillRect(-800,-800,1600,1600)
  g.globalCompositeOperation='lighter'
  for(let i=0;i<188;i++){
   const v=tau*i/188
   g.beginPath()
   for(let j=0;j<=720;j++){
   const u=j*tau/720,b=v+u*2+.45*Math.sin(3*u),a=465+150*Math.cos(b)+45*Math.cos(3*u+v),z=182*Math.sin(b)
   g.lineTo(a*Math.cos(u),a*Math.sin(u)*.81+z*.67)
   }
   g.lineWidth=1.6
   g.strokeStyle='rgba(255,'+(46+30*Math.cos(v))+',5,'+(.34+.23*Math.sin(v))+')'
   g.stroke()
  }
}

export default function Home() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const menuRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    function close(event: MouseEvent) {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        menuRef.current?.focus();
      }
    }
    document.addEventListener('click', close);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('click', close);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <div id="top" className="orbit">
      <header>
      <a className="orbit-brand" aria-label="ONRAM AI home" href="#top">
      <i className="mark">
      </i>
      <i className="word">
      </i>
      </a>
      <button className="menu" type="button" aria-label="Toggle navigation" aria-controls="nav" ref={menuRef} aria-expanded={open} onClick={() => setOpen(!open)}>
      <span>
      </span>
      <span>
      </span>
      </button>
      <nav aria-label="Main" id="nav" className={open ? "open" : ""}>
      <a href="#services">What we do</a>
      <a href="#how-it-works">How it works</a>
      <a href="#about">About</a>
      </nav>
      <a className="btn" href="#contact">Let’s talk <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      
      </header>
      <main id="main-content">
      <section className="orbit-hero" id="home">
      <canvas ref={drawOrbit} aria-hidden="true">
      </canvas>
      <div className="intro">
      <p className="label">AI training &amp; implementation</p>
      <h1>Work on what<br />
      <em>matters most.</em>
      </h1>
      <p className="lead">We teach you and your team to use AI in your everyday work, so you spend less time on admin and more time running your business.</p>
      <div className="actions">
      <a className="btn" href="#contact">Talk to Marno <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      <a className="down" href="#services">See what we do <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      </div>
      </div>
      <div className="place">
      <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 22S4 14 4 9a8 8 0 0 1 16 0c0 5-8 13-8 13Z"/>
      <circle cx="12" cy="9" r="3"/>
      </svg>Kalgoorlie, Western Australia</div>
      </section>
      <section id="services" className="orbit-block">
      <p className="label">What we do</p>
      <h2>Start with a job you <em>already do.</em>
      </h2>
      <div className="examples" id="consulting">
      <div className="options" aria-label="Choose an example">
      <button type="button" aria-controls="job0" aria-current={active === 0 || undefined} onClick={() => setActive(0)}>
      <small>01</small>Quoting<svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </button>
      <button type="button" aria-controls="job1" aria-current={active === 1 || undefined} onClick={() => setActive(1)}>
      <small>02</small>Inbox<svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </button>
      <button type="button" aria-controls="job2" aria-current={active === 2 || undefined} onClick={() => setActive(2)}>
      <small>03</small>Reporting<svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </button>
      </div>
      <div className="stories" aria-live="polite">
      <article id="job0" hidden={active !== 0}>
      <h3>Turn a site visit into a draft quote.</h3>
      <p>You finish a site visit with a few voice notes, measurements and a supplier email. By the time you sit down to quote, you’re piecing the job back together.</p>
      <p>Use AI to put the scope and materials into your quote template. It flags missing quantities and exclusions so you can check the details, set the price and send it.</p>
      </article>
      <article id="job1" hidden={active !== 1}>
      <h3>See what needs a decision today.</h3>
      <p>A customer changes a deadline halfway through a long thread. The original request is still sitting at the top of your task list.</p>
      <p>Group the emails by job, pull out the latest commitment and draft a reply. Check the deadline against the original message before you approve it.</p>
      </article>
      <article id="job2" hidden={active !== 2}>
      <h3>Write the weekly update once.</h3>
      <p>Every Friday someone copies figures from a spreadsheet, chases updates in email and rewrites last week’s report.</p>
      <p>Start with your usual report format. Use AI to summarise changes, link each figure to its source and list missing updates for the team to confirm.</p>
      </article>
      </div>
      </div>
      </section>
      <section className="orbit-block" id="how-it-works">
      <p className="label">How it works</p>
      <h2>Learn by <em>doing.</em>
      </h2>
      <div className="steps" id="training">
      <article>
      <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M5 21h38M8 17a16 16 0 0 1 32 0M15 17a9 9 0 0 1 18 0M11 27h26M17 33h14"/>
      </svg>
      <h3>Find</h3>
      <p>Walk us through a typical day. Together we’ll pick one task that takes too long or keeps landing back on your desk.</p>
      </article>
      <article>
      <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M2 12 24 1l22 11-22 11zM2 19l22 11 22-11M2 26l22 11 22-11"/>
      </svg>
      <h3>Build</h3>
      <p>Bring a real example. We’ll set up the tools together, decide what information is safe to use and check the result against your usual standard.</p>
      </article>
      <article>
      <svg viewBox="0 0 48 40" aria-hidden="true">
      <path d="M23 38V19Q5 19 5 1Q23 1 23 19M23 31Q23 11 43 11Q43 31 23 31M5 37h37"/>
      </svg>
      <h3>Embed</h3>
      <p>Your team runs the next example. We’ll turn what works into a repeatable process, with clear instructions and a person responsible for the final check.</p>
      </article>
      </div>
      </section>
      <section className="orbit-block split" id="about">
      <div>
      <p className="label">About ONRAM AI</p>
      <h2>Meet <em>Marno.</em>
      </h2>
      <p>I’m Marno Brits, based in Kalgoorlie, Western Australia. I work with business owners and their teams to make AI useful in the middle of a busy working day.</p>
      <p>My favourite test is simple. When the next job comes in, can your team use what we built without waiting for you?</p>
      </div>
      <figure>
      <blockquote>“His guidance has been clear, practical, and tailored to my needs, making it much easier to see how AI can improve everyday tasks and workflows.”</blockquote>
      <figcaption>Client feedback · Google review</figcaption>
      </figure>
      </section>
      <section className="orbit-block" id="contact">
      <p className="label">Let’s talk</p>
      <h2>What’s taking up <em>your time?</em>
      </h2>
      <p>Tell Marno about one task you’d like to make easier.</p>
      <div className="actions">
      <Link className="btn" href="/contact">Send an enquiry ↗</Link>
      <a className="email" href="tel:+61409913694">Call 0409 913 694 <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      <a className="email" href="mailto:marno@onram.ai?subject=AI%20training%20enquiry">marno@onram.ai <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      </div>
      </section>
      </main>
      <footer>
      <a className="orbit-brand" aria-label="ONRAM AI — Better Tools. Better Business. Home" href="#top">
      </a>
      <div className="legal">
      <Link href="/privacy">Privacy</Link>
      <Link href="/terms">Terms</Link>
      </div>
      <small>© ONRAM AI 2026</small>
      <a href="#top">Back to top <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 12h16m-7-7 7 7-7 7"/>
      </svg>
      </a>
      </footer>
    </div>
  );
}
