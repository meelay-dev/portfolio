# Portfolio redesign proposal — Issue #3

Status: proposed, not implemented.

## Audit
Current static HTML/CSS/JS has no runtime dependencies. Four case-study pages, theme persistence, filters, chapter navigation, keyboard jump, and Node tests are already present. Preserve all public paths and content attribution. Main JS combines unrelated interaction responsibilities; chapter mode hides selected work on first load, increasing recruiter friction. Current palette uses lavender/rose gradients. Existing checks cover local references and factual guardrails but not real browser behavior. Reference site's rendered design could not be verified; visual direction below is an independent proposal.

## Architecture
Keep static-first GitHub Pages hosting. Prefer progressive enhancement and native HTML; no backend, database or framework migration without demonstrated need. Split main JS into independent navigation, filters, theme, and optional search modules; initialize from a small entry point. Shared CSS tokens and foundations must not depend on features. Feature modules use DOM contracts, avoid cross-feature imports, and tolerate missing optional elements. Content remains readable with JS disabled. If duplication becomes costly, introduce build-time templates and validated structured content in a separate ADR; no runtime fetching of core portfolio content.

Proposed incremental structure:
```
index.html
case-studies/          # preserve existing slugs
assets/
  styles/              # tokens, foundations, components, pages
  js/                  # entry, navigation, filters, search
  theme.js             # early theme initialization
  lillian-myint.webp
scripts/               # existing checks + browser tests
docs/adr/
.github/workflows/
```

## Design and information architecture
Editorial warm ivory (#F7F5F0), stone (#E5DFD5), taupe (#A69887, decorative only), olive charcoal (#454943), ink (#202622). Serif display headings with system sans body, restrained borders, generous whitespace, responsive portrait, no decorative glow. Dark equivalents require measured contrast. Use visible continuous narrative: hero with Java backend/Auckland/Japan positioning, selected projects, experience, approach/about, skills, writing, contact. Keep existing anchors, links, portrait and case studies. Optional chapter search must not hide content by default. Provide keyboard focus, skip link, reduced motion, no animation-dependent content. Do not call portfolio PDF a CV unless confirmed. Use only owner-approved public materials; no unverified metrics or confidential code.

## Delivery plan
1. Baseline screenshots and browser audits; inspect reference at desktop/mobile before claiming its influence.
2. Establish tokens, layouts and accessible components; verify both themes.
3. Simplify homepage navigation and modularize interactions; preserve hash links, back/forward and no-JS reading.
4. Standardize case-study layouts, preserve factual safeguards and conceptual diagrams. Add content schema/templates only when justified.
5. Add lint/format, browser E2E, accessibility, local link/fragment checks and SEO (canonical, OG, sitemap, robots). Verify actual CV availability.
6. Run CI and manual keyboard/mobile checks; record Lighthouse results; deploy through existing Pages mechanism only after gates pass; verify production URLs and revert merge if regression occurs.

## Acceptance criteria
- Existing four case studies and URLs work, no lost factual safeguards or employer material.
- Recruiter can identify specialization and reach selected work/contact without extra navigation.
- Desktop and mobile widths 320, 375, 768, 1440 tested; no horizontal overflow; keyboard navigation and focus visible; no-JS and reduced-motion tested.
- Existing npm test passes; new critical journey tests pass; zero serious/critical automated accessibility findings plus manual WCAG 2.2 AA review.
- Lighthouse targets >=95 across four categories measured on deployed-equivalent build, not asserted without evidence.
- CI green, documented rollback and post-deployment smoke checks. No deployment in this planning change.

## Review lenses
Principal engineer: minimize dependencies and isolate behavior. Designer: editorial hierarchy over dashboard chrome. CTO: incremental reversible delivery and confidentiality. Hiring manager: individual ownership, verified contributions and backend specialization before decorative interaction. Visitor: direct reading, mobile navigation, accessible contact.

## Limitations
No rendered reference-site inspection or browser test completed. Existing content's open factual items in .github/storytelling-review.md remain unresolved; do not invent answers. This proposal is not a production redesign.
