# Project Structure

- `src/views/` — route-level pages (homeView, experienceView, skillsView, projectsView)
- `src/components/` — shared components (lowercase filenames, e.g. `card.vue`)
- `src/i18n/` — vue-i18n instance, locale handling (localStorage + browser detection)
- `src/locales/` — translation dictionaries (en, sv, fr, de); all UI copy lives here, not hardcoded in components
- `src/service/` — data providers (e.g. `socials.js`); prefer keeping content/data in services rather than hardcoding in components
- `src/stores/` — Pinia stores
- `src/assets/` — css (`main.css`, `base.css`) and images, organized in subfolders per topic
