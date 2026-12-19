# Code Quality Goals

- Clean code: small files, descriptive names, no dead code, no leftover comments
- Reusable generic components: buttons, cards, badges etc. live in `src/components/`, take variation via props — never duplicate markup across views
- Components are presentational: data comes in via props, content/data lives in `src/service/`
- Components and views use `<style scoped>` so styles don't leak globally; global styles live only in `App.vue` and `src/assets/` (`main.css`, `base.css`)
- Views compose components; they should not contain reusable markup themselves
