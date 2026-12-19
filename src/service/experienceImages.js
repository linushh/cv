import imgHyrma from '@/assets/imgPastWork/imgHyrma/hyrma.png'
import imgSkolon from '@/assets/imgPastWork/imgSkolon/skolon.jpg'
import imgSaab from '@/assets/imgPastWork/imgSaab/saabVisbyCorvett.jpg'
import imgBredakra from '@/assets/imgPastWork/imgBredakra/bredakraHalloween.jpg'
import experience from '@/service/experience.js'

const experienceImages = {
  infobric: imgHyrma,
  skolon: imgSkolon,
  saab: imgSaab,
  bredakra: imgBredakra,
}

function getExperienceImages() {
  const entries = experience.getExperience()

  for (const entry of entries) {
    if (!experienceImages[entry.id]) {
      throw new Error(`experienceImages.js has no image for experience entry "${entry.id}"`)
    }
  }

  for (const id of Object.keys(experienceImages)) {
    if (!entries.some((entry) => entry.id === id)) {
      throw new Error(`experienceImages.js maps an image for unknown experience entry "${id}"`)
    }
  }

  return experienceImages
}

export default {
  getExperienceImages,
}
