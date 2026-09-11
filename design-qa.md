# Design QA — onram AI homepage

## Evidence

- Source visual truth: `/workspace/scratch/cf5da8cc50c7/generated_images/exec-13398f4d-66eb-49b8-a5c8-3cf87fc48af9.png`
- Browser-rendered homepage: `/workspace/scratch/onram-updated-hero.jpg`
- Focused browser captures: `/workspace/scratch/onram-updated-services.jpg`, `/workspace/scratch/onram-updated-process.jpg`, `/workspace/scratch/onram-updated-about.jpg`
- Normalized hero comparison: `/workspace/scratch/onram-hero-comparison.png`
- State: unauthenticated public homepage and contact journey
- Browser viewport: 1363 × 936 CSS px at device scale factor 1
- Source pixels: 828 × 1900
- Implementation hero capture: 1363 × 936 pixels
- Density normalization: source hero cropped to 828 × 520 and normalized to 1363 × 820; implementation cropped to the corresponding 1363 × 820 region. Both were placed in one comparison image.

## Findings

- No actionable P0, P1 or P2 differences remain.
- Fonts and typography: Inter provides the intended modern neo-grotesk character. Display scale, tight tracking, body contrast and line lengths preserve the reference hierarchy without clipped text.
- Spacing and layout rhythm: the dark split hero, restrained technical panel, generous light sections, paired service blocks, three-step process, founder block and orange closing CTA follow the reference composition. The added pain and AI Opportunity Review sections intentionally extend the selected concept to implement the approved offer strategy.
- Colors and visual tokens: black, warm white and vivid orange closely match the source. Borders and shadows remain restrained and consistent.
- Image quality and asset fidelity: the existing high-resolution Marno portrait is used directly with an appropriate natural crop. Existing vector brand logos remain intact. Interface and service symbols use Lucide icons rather than improvised drawings.
- Copy and content: the earlier generic service language has been replaced with the approved pain-led story: repetitive work, scattered information, owner dependence, tool overwhelm, a clear entry offer and concrete business outcomes. Unsupported statistics, fabricated client logos and unverified time-saving claims were deliberately excluded.
- Accessibility: heading order is coherent, landmarks are labelled, decorative icons are hidden from assistive technology, focus styles remain visible, imagery has descriptive alternative text and the existing skip link is preserved.

## Primary interactions tested

- Hero primary CTA navigates to `/contact`.
- Services, Training and About anchors resolve to their homepage sections.
- Contact page displays all three updated enquiry choices.
- Contact schema accepts the new services and continues to reject invalid payloads.
- Browser console was checked. No application errors were present; only unrelated cloud-browser extension logging appeared.

## Comparison history

- Initial visual comparison: no P0/P1/P2 visual mismatch was found. The implementation intentionally uses the user's final pain-led copy rather than the provisional wording rendered in the source mock.
- No visual fixes were required after the comparison.

## Open questions

- The fixed cloud-browser viewport did not provide a separate mobile visual capture. Responsive breakpoints and navigation states were reviewed in code, and the production build passed, but a mobile source design was not supplied for 1:1 comparison.
- Quantified outcomes and a time-to-first-result promise remain excluded until client evidence supports them.

## Follow-up polish

- P3: Add verified client outcomes or a short case study once permission and exact results are available.
- P3: Replace the remaining “Formerly Kalgoorlie AI” label when the transition period is complete.

## Implementation checklist

- [x] Recreate the selected modern dark visual system.
- [x] Implement the pain-led homepage narrative and AI Opportunity Review.
- [x] Preserve existing brand assets and legal routes.
- [x] Update the contact form and server-side validation together.
- [x] Run lint, typecheck, production build and contact boundary tests.
- [x] Verify the primary conversion path in the cloud browser.

final result: passed
