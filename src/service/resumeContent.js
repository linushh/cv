// Entries for the generated resume PDFs, in display order.
// Keys resolve against the `resume` group in the locale files.
// sectionKey starts a new chapter heading in the PDF when it changes.
const entries = [
  {
    id: 'infobric',
    titleKey: 'resume.infobricTitle',
    textKey: 'resume.infobricText',
  },
  {
    id: 'nackademin',
    sectionKey: 'resume.educationHeading',
    titleKey: 'resume.nackademinTitle',
    textKey: 'resume.nackademinText',
  },
  {
    id: 'skolon',
    sectionKey: 'resume.internshipsHeading',
    titleKey: 'resume.skolonTitle',
    textKey: 'resume.skolonText',
  },
  {
    id: 'saab',
    sectionKey: 'resume.internshipsHeading',
    titleKey: 'resume.saabTitle',
    textKey: 'resume.saabText',
  },
  {
    id: 'fritidsgard',
    sectionKey: 'resume.otherHeading',
    titleKey: 'resume.fritidsgardTitle',
  },
  {
    id: 'bredakra',
    sectionKey: 'resume.otherHeading',
    titleKey: 'resume.bredakraTitle',
    textKey: 'resume.bredakraText',
  },
]

function getEntries() {
  return entries
}

export default {
  getEntries,
}
