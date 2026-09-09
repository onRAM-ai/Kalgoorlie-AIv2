# onram AI website

The production website for [onram AI](https://www.onram.ai), built with the Next.js App Router, React, TypeScript and Tailwind CSS.

## Primary routes

- `/` — practical AI systems and solutions, standalone in-person workshops, and ongoing advisory
- `/contact` — enquiry form
- `/privacy` — privacy policy
- `/terms` — terms of service
- `/questionnaire` — permanent redirect to `/contact`

## Positioning and copy

Lead with less admin and clearer decisions for owner-led service businesses. Systems and solutions and standalone in-person workshops are both core offers. Explain the working relationship in simple words: understand, prioritise, build together, train, and support.

The homepage carries the mission, vision, and delivery approach from the ONRAM AI one-pager. Preserve its practical tone. Do not invent client proof, quantified results, or unconfirmed commercial terms. The initial engagement's public price remains omitted pending confirmation of scope, currency, and GST treatment.

Contact links can select `systems`, `workshops`, `advisory`, or `unsure` through the `service` query parameter. Options and accepted API values live in `app/lib/services.ts`; the API also accepts the previous service names for already-open forms.

See [the messaging handover](docs/handovers/2026-09-09-systems-and-workshops.md) for this update's scope and checks.

## Local development

Use Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

## Environment variables

Copy `.env.example` to `.env.local` and configure:

```env
RESEND_API_KEY=your_resend_api_key
FROM_EMAIL=your_verified_sender
TO_EMAIL=your_destination_address
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-J8RDEH64B5
```

The production Analytics measurement ID defaults to `G-J8RDEH64B5`; the environment variable allows an explicit deployment override. Analytics is disabled during `next dev` to avoid polluting production reports.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Deployment

The site deploys through Vercel from the connected GitHub repository. Production uses `https://www.onram.ai` as the canonical domain.

## License

MIT License — see `LICENSE`.
