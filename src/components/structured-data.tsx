import {
  PERSON,
  PERSON_KNOWS_ABOUT,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
  absoluteUrl,
} from '@/lib/site'

type Json = Record<string, unknown>

/** JSON-LD must not be able to break out of the script tag it is embedded in. */
function serialize(data: Json): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

function JsonLd({ data }: { data: Json }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serialize(data) }} />
}

const personId = `${SITE_URL}/#person`
const websiteId = `${SITE_URL}/#website`

export function personSchema(): Json {
  return {
    '@type': 'Person',
    '@id': personId,
    name: PERSON.name,
    givenName: PERSON.givenName,
    familyName: PERSON.familyName,
    alternateName: ['Tuhin-SnapD', 'Tuhin Chakrabarty PayU'],
    url: SITE_URL,
    mainEntityOfPage: { '@type': 'WebPage', '@id': SITE_URL },
    image: absoluteUrl(PERSON.image),
    jobTitle: PERSON.jobTitle,
    description: SITE_DESCRIPTION,
    email: `mailto:${PERSON.email}`,
    worksFor: {
      '@type': 'Organization',
      name: PERSON.employer,
      url: 'https://payu.in',
    },
    alumniOf: {
      '@type': 'CollegeOrUniversity',
      name: PERSON.alumniOf,
      sameAs: 'https://vit.ac.in',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
    hasOccupation: {
      '@type': 'Occupation',
      name: 'Software Engineer',
      occupationalCategory: '15-1252.00',
      skills: 'Python, AWS, Kubernetes, Kafka, PostgreSQL, distributed systems, payments infrastructure',
    },
    knowsLanguage: ['English', 'Hindi', 'Bengali'],
    knowsAbout: PERSON_KNOWS_ABOUT,
    // Both of his own sites, plus the profiles that describe the same person.
    sameAs: [...SOCIAL_PROFILES, PERSON.console],
  }
}

/** Site + person + profile page graph for the home page. */
export function websiteSchema(): Json {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': personId },
      },
      personSchema(),
    ],
  }
}

export function ProfilePageJsonLd() {
  const profilePage: Json = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: `${PERSON.name} - Software Engineer at ${PERSON.employer}`,
    description: SITE_DESCRIPTION,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: { '@id': personId },
  }

  return <JsonLd data={profilePage} />
}

export function faqSchema(items: { question: string; answer: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

export function breadcrumbSchema(trail: { name: string; path: string }[]): Json {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function blogPostingSchema(post: {
  slug: string
  title: string
  excerpt: string
  date: string
  tags: string[]
  language: string
  repoUrl: string
}): Json {
  const url = absoluteUrl(`/blog/${post.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    headline: post.title,
    description: post.excerpt,
    url,
    datePublished: new Date(post.date).toISOString(),
    dateModified: new Date(post.date).toISOString(),
    inLanguage: 'en',
    keywords: post.tags.join(', '),
    about: post.tags.map((tag) => ({ '@type': 'Thing', name: tag })),
    programmingLanguage: post.language,
    isBasedOn: post.repoUrl,
    author: { '@type': 'Person', '@id': personId, name: PERSON.name, url: SITE_URL },
    publisher: { '@id': personId },
    image: absoluteUrl(`/blog/${post.slug}/opengraph-image`),
  }
}

export function WebsiteJsonLd() {
  return <JsonLd data={websiteSchema()} />
}

/** One case study: the project itself, tied back to the person who built it. */
export function caseStudySchema(study: {
  slug: string
  name: string
  kind: string
  oneLine: string
  repo: string
  demo?: string
  stack: { area: string; items: string[] }[]
}): Json {
  const url = absoluteUrl(`/work/${study.slug}`)
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    '@id': `${url}#software`,
    name: study.name,
    description: study.oneLine,
    url,
    codeRepository: study.repo,
    applicationCategory: study.kind,
    keywords: study.stack.flatMap((group) => group.items).join(', '),
    author: { '@id': personId },
    isPartOf: { '@id': websiteId },
    ...(study.demo ? { sameAs: [study.demo] } : {}),
  }
}

export function CaseStudyJsonLd(props: {
  study: {
    slug: string
    name: string
    kind: string
    oneLine: string
    repo: string
    demo?: string
    stack: { area: string; items: string[] }[]
  }
}) {
  return <JsonLd data={caseStudySchema(props.study)} />
}

/** An index page (work, writing) as a CollectionPage with an ordered ItemList. */
export function collectionPageSchema(props: {
  name: string
  description: string
  path: string
  items: { name: string; path: string }[]
}): Json {
  const url = absoluteUrl(props.path)
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${url}#collection`,
    url,
    name: props.name,
    description: props.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': personId },
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: props.items.length,
      itemListElement: props.items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        url: absoluteUrl(item.path),
      })),
    },
  }
}

export function CollectionPageJsonLd(props: {
  name: string
  description: string
  path: string
  items: { name: string; path: string }[]
}) {
  return <JsonLd data={collectionPageSchema(props)} />
}

export function BreadcrumbJsonLd({ trail }: { trail: { name: string; path: string }[] }) {
  return <JsonLd data={breadcrumbSchema(trail)} />
}

export function BlogPostingJsonLd({
  post,
}: {
  post: {
    slug: string
    title: string
    excerpt: string
    date: string
    tags: string[]
    language: string
    repoUrl: string
  }
}) {
  return <JsonLd data={blogPostingSchema(post)} />
}
