// Generates public/resume-en.pdf from the project data sources.
// pdfmake is not a project dependency. Install it first: npm install --no-save pdfmake
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const en = (await import(new URL('../src/locales/en.js', import.meta.url))).default
const socialsRaw = (await import(new URL('../src/service/socials.js', import.meta.url))).default
const socials = socialsRaw.getSocials()
const experience = (await import(new URL('../src/service/experience.js', import.meta.url))).default
const selfie = fs.readFileSync(path.join(root, 'src/assets/profile.jpg'), 'base64')

function resolveMessage(key) {
  return key.split('.').reduce((message, part) => message[part], en)
}

const pdfmake = (await import('pdfmake')).default
const vfs = (await import('pdfmake/build/vfs_fonts.js')).default

for (const [name, content] of Object.entries(vfs))
  pdfmake.virtualfs.writeFileSync(name, Buffer.from(content, 'base64'))
pdfmake.setFonts({
  Roboto: {
    normal: 'Roboto-Regular.ttf',
    bold: 'Roboto-Medium.ttf',
    italics: 'Roboto-Italic.ttf',
    bolditalics: 'Roboto-MediumItalic.ttf',
  },
})
pdfmake.setUrlAccessPolicy(() => false)
pdfmake.setLocalAccessPolicy((file) => {
  throw new Error(`Local file access not allowed: ${file}`)
})

const content = []
content.push({ image: `data:image/jpeg;base64,${selfie}`, width: 120, alignment: 'center' })
content.push({ text: socials.name, style: 'name' })
content.push({ text: en.home.aboutTitle, style: 'heading' })
for (const para of en.home.about.split('\n')) {
  if (para.trim()) content.push({ text: para, margin: [0, 2, 0, 2] })
}
content.push({ text: en.nav.experience, style: 'heading' })
for (const entry of experience.getExperience()) {
  content.push({
    text: resolveMessage(entry.titleKey),
    style: 'entryTitle',
    margin: [0, 8, 0, 2],
  })
  for (const line of resolveMessage(entry.textKey).split('\n')) {
    if (!line.trim()) continue
    if (line.trim().startsWith('*')) {
      content.push({
        text: line.trim().replace(/^\*\s*/, ''),
        style: 'bullet',
        margin: [0, 1, 0, 1],
      })
    } else {
      content.push({ text: line, margin: [0, 2, 0, 2] })
    }
  }
}

const docDefinition = {
  content,
  defaultStyle: { font: 'Roboto', fontSize: 10.5, lineHeight: 1.35 },
  styles: {
    name: { fontSize: 21, bold: true, alignment: 'center', margin: [0, 12, 0, 2] },
    heading: { fontSize: 14, bold: true, margin: [0, 18, 0, 8], decoration: 'underline' },
    entryTitle: { fontSize: 11.5, bold: true },
    bullet: { marginLeft: 14 },
  },
}

const output = pdfmake.createPdf(docDefinition)
const pdfBuffer = await output.getBuffer()

const out = path.join(root, 'public/resume-en.pdf')
fs.writeFileSync(out, pdfBuffer)
console.log(`Generated public/resume-en.pdf (${(fs.statSync(out).size / 1024).toFixed(0)} KB)`)
