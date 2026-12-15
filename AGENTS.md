# Engineering rules — Business Page
Adapted from KATA Rental AGENTS.md.
- Next.js App Router with TypeScript strict; Server Components by default.
- Keep portfolio data in src/data, configuration in src/config, UI in src/components.
- Follow Component -> Hook -> Query/Mutation -> Service -> API for future API features; do not manufacture layers for static data.
- Prefer semantic markup, native interactions, reduced motion, minimal client JavaScript.
- Keep source files under 400 lines where practical and follow secure defaults.
- Never invent project metrics, testimonials or client details.
- Run lint, typecheck, tests and build; distinguish performed checks from planned ones.
