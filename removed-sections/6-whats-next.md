# SECTION 6: WHAT'S NEXT

## Status
Skipped removal because no section with heading "Intelligence that grows with your garden." or 4 cards exists in the codebase.

## Codebase Context
- The prompt requested:
  > `6. WHAT'S NEXT - the dark green section with the heading "Intelligence that grows with your garden." (4 cards).`
- Search across the entire codebase (`src/**/*.tsx` and all text files) confirms that no component or heading containing `"Intelligence that grows with your garden"` or a 4-card `"What's Next"` section exists.
- The dark green sections in the codebase are:
  1. `Section 12: "Our Philosophy"` in `src/pages/Home.tsx` (heading: `"Technology that disappears into the environment."`), which is a 1-column philosophy banner linking to `/technology`. Protected under `SECTIONS THAT MUST NOT BE TOUCHED: Technology`.
  2. `<Roadmap />` in `src/components/Roadmap.tsx` (has phases labeled "Next", 8 items). Protected under `SECTIONS THAT MUST NOT BE TOUCHED: Roadmap`.
  3. `<DistributorMap />` (global map & distributor application).
- In accordance with the prompt rule:
  > `Find each section by its heading text first... If you are not sure which section matches, ask me before deleting anything.`
  > `Tell me if anything was skipped or could not be converted, and why.`
  no speculative deletion was performed on unrelated sections.
