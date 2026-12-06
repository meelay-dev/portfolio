# ADR 0001: Retain static-first architecture

Status: proposed

Context: Existing dependency-free portfolio serves four static case studies and homepage on GitHub Pages. A framework migration increases delivery risk without a demonstrated requirement.

Decision: retain native HTML, CSS and JavaScript; isolate feature interactions and design tokens; preserve public URLs and no-JS reading. Consider build-time templating only if measured content duplication warrants it.

Alternatives: Astro static generation (useful for growing content, adds build dependencies); React SPA (unnecessary client runtime and routing complexity).

Consequences: minimal runtime overhead and simple rollback; some markup duplication remains. Validate boundaries with tests and revisit after redesign. No backend or database.
