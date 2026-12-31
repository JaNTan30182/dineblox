# Project memory

## Product intent & audience

- App is a restaurant discovery/search tool: users search restaurants, then view restaurant details (dishes, reviews) in an "Explore Restaurants" section on the homepage.
- Has a shared search system used by the homepage, a header, and three hidden "secret LLM pages" (pages not exposed in normal navigation; purpose not yet detailed).

## Brand personality & voice

- Not yet inferred beyond general quality expectations; product tone appears utilitarian but polished.

## Visual design & UX direction

- Homepage hero hosts the search flow and inline feedback.
- Pattern established: post-search, results should appear immediately and inline — no intermediate "Load Restaurant Data" / "Show Error Details" buttons on the homepage.
- Homepage errors render as a red message directly in the hero section.
- After a successful homepage search: search fields auto-clear; the "Type a restaurant..." placeholder hint is hidden while searching or when an error is showing.
- Header and secret pages intentionally retain the explicit button-based reveal flow.

## Decisions, constraints & rationale

- Shared search logic was refactored to support an "auto-process" mode so consumers can choose immediate result application vs. button-reveal.
- Homepage uses auto-process mode; header and secret LLM pages deliberately keep button behavior (user asked to preserve them for now).
- Vite + React stack; JSX with Tailwind classes and lucide-react icons per `.bolt/prompt` global instructions.

## Open questions & assumptions

- Whether the header and secret pages should eventually adopt the same auto-apply behavior ("yet" implies possible follow-up).
- Purpose and intended audience of the three secret LLM pages is unknown.
- Assumption: clearing search fields after success is acceptable UX; not user-confirmed explicitly.