# Project memory

## Product intent & audience

- Restaurant discovery/search tool: users search restaurants, then view details (dishes, reviews) in an "Explore Restaurants" section on the homepage.
- Shared search system consumed by: homepage hero search, header search (visible only on non-home, non-secretLLM pages), and three hidden "secret LLM pages" (purpose not yet detailed).
- App has non-home pages such as Saved Dishes and restaurant details where the header search is used.

## Brand personality & voice

- Utilitarian but polished; quality expectations per `.bolt/prompt` global instructions (referenced, not restated).

## Visual design & UX direction

- Homepage hero hosts the search flow with immediate inline results; errors render as a red message directly in the hero.
- After successful homepage search: search fields auto-clear; "Type a restaurant..." placeholder hidden while searching or when an error shows.
- Header search (desktop and mobile menu): results now also load immediately — no "Load Data" / "Show Error Details" buttons; failed searches show a red error banner in the header directly.
- Header errors displayed via an error banner component within the header.
- Secret LLM pages intentionally retain the explicit button-based reveal flow.

## Decisions, constraints & rationale

- Shared search logic supports an "auto-process" mode so consumers choose immediate result application vs. button-reveal.
- Auto-process is now used by both homepage and header search; header search applies results straight into homepage "Explore Restaurants" and shows header errors immediately.
- Secret LLM pages deliberately keep button behavior (user asked to preserve).
- Vite + React stack; JSX with Tailwind classes and lucide-react icons per `.bolt/prompt`.

## Open questions & assumptions

- Purpose and intended audience of the three secret LLM pages is unknown; whether they'll adopt auto-apply later ("yet" implies possible follow-up).
- Assumption: clearing search fields after homepage success is acceptable UX; not user-confirmed explicitly.