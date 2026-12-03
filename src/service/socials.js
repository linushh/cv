const github = 'https://github.com/linushh'
const linkedIn = 'https://www.linkedin.com/in/linus-h%C3%A5kansson-4584ab251'
const facebook = 'https://www.facebook.com/linus.hakansson.98478'
const name = 'Linus Håkansson'
const email = 'linsahakansson@gmail.com'

function getSocials() {
  return {
    github,
    linkedIn,
    facebook,
    name,
    email,
  }
}

function getSocialLinks() {
  return [
    { title: 'Github', href: github, icon: 'fa-brands fa-github' },
    { title: 'LinkedIn', href: linkedIn, icon: 'fa-brands fa-linkedin' },
    { title: 'Facebook', href: facebook, icon: 'fa-brands fa-facebook' },
  ]
}

export default {
  getSocials,
  getSocialLinks,
}
