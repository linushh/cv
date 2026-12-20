# Commands

- `npm run dev` — start dev server (http://localhost:5173/cv/)
- `npm run build` — production build to `dist/` (also the main verification: agent should run this after changes to confirm nothing broke)
- `npm run preview` — serve the production build
- `npm run lint` — eslint with zero warnings allowed
- `npm run lint:fix` — eslint with auto-fix
- `npm run format` — prettier write
- `npm run format:check` — prettier check
- `npm run test` — vitest run (21 tests)
- `npm run test:watch` — vitest watch mode

Verify changes with `npm run build`, `npm run lint`, and `npm test`.
