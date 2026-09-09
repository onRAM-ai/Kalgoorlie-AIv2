export const serviceOptions = [
  { query: 'systems', value: 'AI Systems & Solutions', label: 'AI systems & solutions' },
  { query: 'workshops', value: 'In-person AI Workshops', label: 'In-person AI workshops' },
  { query: 'advisory', value: 'Ongoing AI Advisory', label: 'Ongoing AI advisory' },
  { query: 'unsure', value: 'Not sure yet', label: 'Not sure where to start' },
] as const;

export type Service = typeof serviceOptions[number]['value'];

// Accept the previous names so an enquiry from an already-open page still works.
export const acceptedServices = [
  ...serviceOptions.map((service) => service.value),
  'AI Consulting',
  'AI Training & Workshops',
] as const;
