/**
 * Single source of truth for everything search engines and social networks need.
 *
 * The production origin is fixed here rather than inferred from the host the build
 * happens to run on. Netlify's own `URL` variable reports the netlify.app address
 * whenever that is still the site's primary domain, which is how canonicals, the
 * sitemap and the share card kept pointing at tuhinc.netlify.app after
 * tuhin.is-a.dev started serving the same site. A deploy preview or a future
 * domain move is handled by NEXT_PUBLIC_SITE_URL, never by guessing.
 */
const PRODUCTION_URL = 'https://tuhin.is-a.dev'

function resolveSiteUrl(): string {
  return (process.env.NEXT_PUBLIC_SITE_URL?.trim() || PRODUCTION_URL).replace(/\/+$/, '')
}

export const SITE_URL = resolveSiteUrl()

/** Host without a www prefix, for anywhere the bare domain is shown as text. */
export const SITE_HOST = new URL(SITE_URL).host.replace(/^www\./, '')

export const absoluteUrl = (path = '/') => new URL(path, SITE_URL).toString()

export const PERSON = {
  name: 'Tuhin Chakrabarty',
  givenName: 'Tuhin',
  familyName: 'Chakrabarty',
  jobTitle: 'Software Engineer 2',
  employer: 'PayU',
  location: 'Bengaluru, Karnataka, India',
  email: 'tuhinchakrabarty14@gmail.com',
  image: '/tuhin-avatar.jpg',
  github: 'https://github.com/Tuhin-SnapD',
  linkedin: 'https://www.linkedin.com/in/tuhin-chakrabarty-1074aa19b/',
  hackerrank: 'https://www.hackerrank.com/profile/tuhinchakrabart1',
  console: 'https://tuhin.runs-at.dev',
  alumniOf: 'Vellore Institute of Technology',
} as const

export const SITE_NAME = PERSON.name

export const SITE_TAGLINE = `${PERSON.jobTitle} at ${PERSON.employer}, ${PERSON.location.split(',')[0]}`

export const SITE_TITLE = 'Tuhin Chakrabarty | Software Engineer 2 at PayU, Bengaluru'

export const SITE_DESCRIPTION =
  'Tuhin Chakrabarty, Software Engineer 2 at PayU in Bengaluru. Backend and distributed systems in Python, Kubernetes and AWS. Projects, writing and open source.'

export const SITE_KEYWORDS = [
  'Tuhin Chakrabarty',
  'Tuhin Chakrabarty PayU',
  'Tuhin Chakrabarty portfolio',
  'Tuhin Chakrabarty software engineer',
  'Tuhin Chakrabarty Bengaluru',
  'Tuhin Chakrabarty VIT',
  'Tuhin-SnapD',
  'Software Engineer 2 PayU',
  'Backend Engineer',
  'Distributed Systems',
  'Python Developer',
  'C++ Developer',
  'React Developer',
  'Django',
  'Flask',
  'Kafka',
  'AWS',
  'API Design',
  'FinTech Engineering',
  'Full-Stack Developer',
]

export const PERSON_KNOWS_ABOUT = [
  'Distributed Systems',
  'Backend Engineering',
  'API Design',
  'Event-Driven Architecture',
  'High-Level Design',
  'Low-Level Design',
  'Python',
  'C++',
  'JavaScript',
  'SQL',
  'React',
  'TypeScript',
  'Django',
  'Flask',
  'Tornado',
  'Node.js',
  'REST APIs',
  'Microservices',
  'AWS',
  'Docker',
  'Kubernetes',
  'Terraform',
  'PostgreSQL',
  'DynamoDB',
  'Kafka',
  'RabbitMQ',
  'Amazon SQS',
  'Jenkins',
  'CI/CD',
  'Observability',
  'Data Structures and Algorithms',
  'System Design',
]

export const SOCIAL_PROFILES = [PERSON.github, PERSON.linkedin, PERSON.hackerrank]

/**
 * Search-engine ownership tokens. Either value can also be set in the build
 * environment; leaving both empty simply emits no verification tag.
 */
export const GOOGLE_SITE_VERIFICATION = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION?.trim() ?? ''

export const BING_SITE_VERIFICATION = process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION?.trim() ?? ''
