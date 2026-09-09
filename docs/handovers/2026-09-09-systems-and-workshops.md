# Systems, solutions, and in-person workshops

## Objective

Align the website with ONRAM AI's one-pager and the owner's confirmed intent: help owner-led service businesses reduce admin, make better decisions, and use practical AI systems and solutions. Standalone in-person workshops remain a core offer.

## Implementation

- Replace the broad hero slogan with the outcome-led message; preserve the orange, charcoal, warm-paper identity and existing brand assets.
- Explain recognisable business problems, the two offers, the five-step delivery approach, ongoing advisory, Marno's hands-on involvement, mission, and vision.
- Give workshops a standalone enquiry path. Systems and workshops links preselect the relevant form option; offer ongoing advisory and an unsure option too.
- Share accepted service values between the frontend and API; preserve legacy values for forms opened before deployment.
- Align metadata, navigation, footer, contact explanation, and success copy. Preserve existing URLs, redirects, analytics safeguards, and email boundaries.

## Copy principles

Use the one-pager's plain language as the authority for business direction. Frameworks inform clarity rather than replacing the owner's voice: buyer context from April Dunford, customer-centred explanation from StoryBrand, evidence-conscious copy from Copyhackers, and explicit effort/support from the offer review. Keep the existing design system; this is an implementation of the agreed direction, not a new visual identity.

## Boundaries and open risks

- No invented case studies, testimonials, metrics, credentials, workshop schedules, or photography claims.
- No public price until scope, currency, and GST treatment are settled. Prioritising 3–5 opportunities is not a promise to implement all of them.
- The initial systems engagement includes 30 days of support as described in the one-pager. Workshop scope is discussed on enquiry.
- The existing meeting image is illustrative; no real-client attribution is made.
- Real work examples and authentic photographs remain useful future additions.

## Verification

- Passed lint, type checking, production build, and the repository's normal diff whitespace check.
- Passed 15 local contact boundary tests with email delivery disabled, including all new service choices and legacy names.
- Browser-checked desktop and 390px mobile layouts, service anchors, workshop and systems enquiry preselection, menu opening and Escape dismissal, and browser Back from an enquiry to the homepage. Internal anchor links use Next Link to preserve router navigation history.
- Confirmed one homepage H1 and no horizontal document overflow at the tested mobile width. No console errors appeared in the initial page check.
- Verified the visible form error state with email disabled; no real enquiry sent. Production email delivery, analytics receipt, full accessibility compliance, and conversion impact are not established by these checks.

## Repository coordination

An earlier proposal exists in PR #2 on `buyer-intent-positioning`. This update is based on main and the owner's latest systems/workshops direction. The older proposal and its branch have not been modified; it should not be merged later without reconciling the messaging and overlapping files.

## Next recommended prompt

Add approved examples of systems work and workshop experiences to the website, preserving the two-offer structure and plain-language tone. Use only evidence-backed claims and permissioned assets.
