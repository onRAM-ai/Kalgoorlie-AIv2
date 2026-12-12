import { sendGAEvent } from '@next/third-parties/google';
import { sources, type Entry, type Task } from './review-model';

type EventName = 'example_selected' | 'review_click' | 'review_start' | 'review_print' |
  'enquiry_start' | 'enquiry_error' | 'generate_lead' | 'phone_click' | 'email_click';

export function track(event: EventName, context: {
  entry?: Entry; example?: Task; reason?: 'validation' | 'limit' | 'size' | 'delivery';
} = {}) {
  if (process.env.NODE_ENV !== 'production') return;
  try {
    sendGAEvent('event', event, { form_name: 'opportunity_review', ...context });
  } catch {
    // Measurement must never interfere with an enquiry.
  }
}

export function channel() {
  const tag = new URLSearchParams(location.search).get('utm_source')?.toLowerCase();
  const match = sources.find(source => source === tag);
  if (match) return match;
  if (document.referrer) {
    const host = new URL(document.referrer).hostname;
    if (host !== location.hostname) {
      for (const name of ['linkedin', 'google', 'instagram', 'facebook', 'youtube'] as const) {
        if (host === name + '.com' || host.endsWith('.' + name + '.com')) return name;
      }
      return 'referral';
    }
  }
  return 'unknown';
}

export function openReview(link: HTMLAnchorElement, entry: Entry) {
  track('review_click', { entry });
  const url = new URL(link.href);
  const source = channel();
  if (source !== 'unknown') url.searchParams.set('utm_source', source);
  link.href = url.href;
}
