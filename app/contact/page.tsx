import type { Metadata } from 'next';
import Link from 'next/link';
import ContactForm from '../components/ContactForm';
import { entries, tasks, type Task } from '../review-model';
import '../orbit.css';
import './review.css';

export const metadata: Metadata = {
  title: 'AI Opportunity Review',
  description: 'Choose one task and get a printable first trial, a human check and a way to measure it. Ask Marno for help when you’re ready.',
  alternates: { canonical: '/contact' },
  openGraph: { url: '/contact', title: 'AI Opportunity Review | ONRAM AI' },
};

export default async function Contact({ searchParams }: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { task, entry } = await searchParams;
  const topic = typeof task === 'string' && Object.hasOwn(tasks, task) ? task as Task : 'other';
  const from = entries.find(value => value === entry) ?? 'direct';
  return (
    <div className="orbit review">
      <header>
        <Link href="/" className="orbit-brand" aria-label="ONRAM AI home"><i className="mark"/><i className="word"/></Link>
        <Link href="/">← Back to home</Link>
      </header>
      <main id="main-content">
        <ContactForm key={topic + from} initial={topic} entry={from}/>
      </main>
      <footer><small>© ONRAM AI 2026</small><div className="legal"><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></div></footer>
    </div>
  );
}
