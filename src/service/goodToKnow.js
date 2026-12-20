const technologies = [
  '.NET',
  'JavaScript',
  'TypeScript',
  'Java',
  'Spring',
  'Spring Boot',
  'MySQL',
  'MariaDB',
  'REST APIs',
  'Git',
  'Linux',
  'GitHub CI/CD',
  'Claude',
  'Mistral',
  'GitHub Copilot',
]

const practices = ['DRY', 'TDD', 'KISS', 'Agile', 'SDD', 'LLM wiki', 'AI code review']

function getTechnologies() {
  return technologies
}

function getPractices() {
  return practices
}

export default {
  getTechnologies,
  getPractices,
}
