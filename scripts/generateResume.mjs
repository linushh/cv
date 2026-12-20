// Generates public/resume-<locale>.pdf for each locale from the project data sources.
// pdfmake is not a project dependency. Install it first: npm install --no-save pdfmake@0.3
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const locales = ['en', 'sv', 'fr', 'de']
const socialsRaw = (await import(new URL('../src/service/socials.js', import.meta.url))).default
const socials = socialsRaw.getSocials()
const resumeContent = (await import(new URL('../src/service/resumeContent.js', import.meta.url)))
  .default
const selfie = fs.readFileSync(path.join(root, 'src/assets/profile.jpg'), 'base64')

const pdfmake = (await import('pdfmake/build/pdfmake.js')).default
const vfs = (await import('pdfmake/build/vfs_fonts.js')).default

pdfmake.addVirtualFileSystem(vfs)
pdfmake.setFonts({
  Roboto: {
    normal: 'Roboto-Regular.ttf',
    bold: 'Roboto-Medium.ttf',
    italics: 'Roboto-Italic.ttf',
    bolditalics: 'Roboto-MediumItalic.ttf',
  },
})
pdfmake.setUrlAccessPolicy(() => false)
// The browser bundle cannot read local files; keep the guard for versions that can.
if (typeof pdfmake.setLocalAccessPolicy === 'function') {
  pdfmake.setLocalAccessPolicy((file) => {
    throw new Error(`Local file access not allowed: ${file}`)
  })
}

const styles = {
  name: { fontSize: 18, bold: true, alignment: 'center', margin: [0, 8, 0, 2] },
  heading: { fontSize: 12.5, bold: true, margin: [0, 8, 0, 4], decoration: 'underline' },
  entryTitle: { fontSize: 11, bold: true },
  bullet: { marginLeft: 14 },
}

for (const locale of locales) {
  const messages = (await import(new URL(`../src/locales/${locale}.js`, import.meta.url))).default

  function resolveMessage(key) {
    return key.split('.').reduce((message, part) => message[part], messages)
  }

  const content = []
  content.push({ image: `data:image/jpeg;base64,${selfie}`, width: 90, alignment: 'center' })
  content.push({ text: socials.name, style: 'name' })
  content.push({ text: messages.resume.summary, margin: [0, 1, 0, 2] })

  const profileLine = (labelKey, valueKey) =>
    content.push({
      text: [{ text: `${resolveMessage(labelKey)}: `, bold: true }, resolveMessage(valueKey)],
      margin: [0, 1, 0, 1],
    })
  content.push({ text: messages.resume.profileTitle, style: 'heading' })
  profileLine('resume.profileDailyLabel', 'resume.profileDaily')
  profileLine('resume.profileEducationLabel', 'resume.profileEducation')
  profileLine('resume.profileMeritsLabel', 'resume.profileMerits')

  content.push({ text: messages.nav.experience, style: 'heading' })
  let currentSection = null
  for (const entry of resumeContent.getEntries()) {
    if (entry.sectionKey && entry.sectionKey !== currentSection) {
      content.push({ text: resolveMessage(entry.sectionKey), style: 'heading' })
      currentSection = entry.sectionKey
    }
    content.push({
      text: resolveMessage(entry.titleKey),
      style: 'entryTitle',
      margin: [0, 6, 0, 1],
    })
    if (entry.textKey) {
      for (const line of resolveMessage(entry.textKey).split('\n')) {
        if (!line.trim()) continue
        if (line.trim().startsWith('*')) {
          content.push({
            text: line.trim().replace(/^\*\s*/, ''),
            style: 'bullet',
            margin: [0, 1, 0, 1],
          })
        } else {
          content.push({ text: line, margin: [0, 1, 0, 1] })
        }
      }
    }
  }

  const docDefinition = {
    content,
    pageMargins: [40, 32, 40, 32],
    defaultStyle: { font: 'Roboto', fontSize: 10, lineHeight: 1.2 },
    styles,
  }

  const output = pdfmake.createPdf(docDefinition)
  const pdfBuffer = await output.getBuffer()

  const out = path.join(root, `public/resume-${locale}.pdf`)
  fs.writeFileSync(out, pdfBuffer)
  console.log(
    `Generated public/resume-${locale}.pdf (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`,
  )
}
