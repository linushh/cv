// Resume PDFs live in public/, served as static files at /cv/<filename>.
// One PDF per locale; unknown locales fall back to English.
const resumeByLocale = {
  en: 'resume-en.pdf',
  sv: 'resume-sv.pdf',
  fr: 'resume-fr.pdf',
  de: 'resume-de.pdf',
}

export default {
  getResume(locale = 'en') {
    return `${import.meta.env.BASE_URL}${resumeByLocale[locale] ?? resumeByLocale.en}`
  },
}
