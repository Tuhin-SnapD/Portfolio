export type Contribution = {
  index: string
  project: string
  repo: string
  pr: string
  prNumber: number
  issue?: string
  issueNumber?: number
  resources?: { label: string; href: string }[]
  merged: string
  broken: string
  change: string
  why: string
}

/**
 * Every merged pull request in someone else's project, best to worst by impact:
 * reach first, then how bad the bug was, then how deep the change is, with the
 * hardest to find winning ties.
 * Each entry says only what the pull request itself says; a resource is linked
 * only where the pull request's own change carries the link.
 */
export const CONTRIBUTIONS: Contribution[] = [
  {
    index: 'OSS 01',
    project: 'kubernetes-client/python',
    repo: 'kubernetes-client/python',
    pr: 'https://github.com/kubernetes-client/python/pull/2859',
    prNumber: 2859,
    issue: 'https://github.com/kubernetes-client/python/issues/2858',
    issueNumber: 2858,
    resources: [{ label: 'Go time.ParseDuration', href: 'https://pkg.go.dev/time#ParseDuration' }],
    merged: '23 Dec 2026',
    broken: 'A timeout shorter than a millionth of a second was rounded down to zero.',
    change:
      'Durations are rounded to the nearest millionth of a second instead, with a warning when that loses precision, and a non-zero duration is never turned into zero.',
    why: 'A timeout of zero means no timeout at all, so a call that was meant to give up quickly could end up waiting forever. The rounding follows the same nanosecond parser Go\u2019s own duration format uses.',
  },
  {
    index: 'OSS 02',
    project: 'APScheduler',
    repo: 'agronholm/apscheduler',
    pr: 'https://github.com/agronholm/apscheduler/pull/1262',
    prNumber: 1262,
    issue: 'https://github.com/agronholm/apscheduler/issues/1260',
    issueNumber: 1260,
    merged: '21 Dec 2026',
    broken: 'A schedule given a negative interval was accepted and stored as it was.',
    change: 'A negative interval now raises an error the moment the schedule is created.',
    why: 'Its next run time was always in the past, and the scheduler stopped running every job it held, not just the broken one, without logging anything that pointed at the number.',
  },
  {
    index: 'OSS 03',
    project: 'kubernetes-client/python',
    repo: 'kubernetes-client/python',
    pr: 'https://github.com/kubernetes-client/python/pull/2862',
    prNumber: 2862,
    issue: 'https://github.com/kubernetes-client/python/issues/2861',
    issueNumber: 2861,
    merged: '22 Dec 2026',
    broken: 'Handing it an empty list of things to create raised an error instead of simply doing nothing.',
    change: 'An empty list is now treated as a list that was provided, and the call returns an empty result.',
    why: 'Programs that build their list of files at run time failed on the days the list was empty, and the error blamed the arguments rather than the emptiness.',
  },
  {
    index: 'OSS 04',
    project: 'pointblank',
    repo: 'posit-dev/pointblank',
    pr: 'https://github.com/posit-dev/pointblank/pull/741',
    prNumber: 741,
    issue: 'https://github.com/posit-dev/pointblank/issues/740',
    issueNumber: 740,
    resources: [{ label: 'Swift IBAN registry', href: 'https://www.swift.com/standards/data-standards/iban' }],
    merged: '23 Dec 2026',
    broken:
      'The example bank account numbers it generates for testing were invalid for 25 of the 100 countries it supports.',
    change:
      'Each country\u2019s number is now built from the layout in the official SWIFT IBAN registry, so letters land where letters belong and the total length is right.',
    why: 'A UK example came out as all digits, and the library\u2019s own checker rejected it, so anyone testing with generated data was testing numbers no bank would accept.',
  },
  {
    index: 'OSS 05',
    project: 'pointblank',
    repo: 'posit-dev/pointblank',
    pr: 'https://github.com/posit-dev/pointblank/pull/732',
    prNumber: 732,
    issue: 'https://github.com/posit-dev/pointblank/issues/731',
    issueNumber: 731,
    resources: [{ label: 'Swift IBAN registry', href: 'https://www.swift.com/standards/data-standards/iban' }],
    merged: '23 Dec 2026',
    broken:
      'The bank account number check only knew the layout for some countries; for 38 others, any number of the right general shape passed.',
    change:
      'All 89 countries in the SWIFT IBAN registry now have their real layout, taken from the same registry the generator uses.',
    why: 'A German account number passed as a United Arab Emirates one, so the check said yes to exactly the data it exists to catch.',
  },
  {
    index: 'OSS 06',
    project: 'Django REST framework',
    repo: 'encode/django-rest-framework',
    pr: 'https://github.com/encode/django-rest-framework/pull/10168',
    prNumber: 10168,
    merged: '22 Dec 2026',
    broken:
      'The documentation said that setting the filter backends option to None turns generic filtering off. It does not: it makes every list view fail.',
    change: 'The docs now give the real default and no longer suggest None.',
    why: 'Following the documentation broke every list endpoint in the project it was followed in.',
  },
  {
    index: 'OSS 07',
    project: 'miniflux',
    repo: 'miniflux/v2',
    pr: 'https://github.com/miniflux/v2/pull/4799',
    prNumber: 4799,
    issue: 'https://github.com/miniflux/v2/issues/4794',
    issueNumber: 4794,
    merged: '22 Dec 2026',
    broken:
      'Signing in with Google always dropped you on the home page, even when you had clicked a link to one specific page.',
    change: 'The sign-in now remembers which page you asked for and takes you there once you are signed in.',
    why: 'On a server that only allows Google sign-in, every expired link ended at the home page, so you had to find your way back by hand every single time.',
  },
  {
    index: 'OSS 08',
    project: 'goreleaser',
    repo: 'goreleaser/goreleaser',
    pr: 'https://github.com/goreleaser/goreleaser/pull/7438',
    prNumber: 7438,
    merged: '22 Dec 2026',
    broken:
      'When building a source RPM, a file path written with an environment variable in it was left as the raw variable name.',
    change: 'It now fills the variable in, the same way the other package builder already did.',
    why: 'The same settings worked for one package format and failed for the other, which is the sort of difference nobody thinks to check.',
  },
  {
    index: 'OSS 09',
    project: 'optiland',
    repo: 'optiland/optiland',
    pr: 'https://github.com/optiland/optiland/pull/1415',
    prNumber: 1415,
    issue: 'https://github.com/optiland/optiland/issues/1413',
    issueNumber: 1413,
    merged: '22 Dec 2026',
    broken:
      'After a lens was made larger, the check on how thin its edge could get kept measuring the old, smaller size.',
    change:
      'The check now knows which sizes it calculated itself and recalculates them when the lens changes, while leaving sizes a person set by hand alone.',
    why: 'A lens could pass a minimum edge-thickness check that it no longer met, and the mistake only turned up later, in the finished design.',
  },
  {
    index: 'OSS 10',
    project: 'Prefect',
    repo: 'PrefectHQ/prefect',
    pr: 'https://github.com/PrefectHQ/prefect/pull/24549',
    prNumber: 24549,
    merged: '22 Dec 2026',
    broken:
      'Eight links inside Prefect\u2019s v3 documentation pointed at headings that had been renamed or had never existed, so clicking one dropped you at the top of the page.',
    change: 'Each link now points at the heading it means, or at the page itself where no matching section exists.',
    why: 'A reader who follows the docs lands where the sentence promised, instead of hunting for the section by hand.',
  },
  {
    index: 'OSS 11',
    project: 'Prefect',
    repo: 'PrefectHQ/prefect',
    pr: 'https://github.com/PrefectHQ/prefect/pull/24508',
    prNumber: 24508,
    issue: 'https://github.com/PrefectHQ/prefect/issues/24447',
    issueNumber: 24447,
    merged: '21 Dec 2026',
    broken:
      'Two in-page links in the v3 docs pointed at fragments their target page does not define, so both opened the page at the top.',
    change:
      'One now points at the real heading. The other points at Coiled\u2019s own guide, because the section it meant is documented there.',
    why: 'The same as above, in two more places: the link takes you to the paragraph you clicked for.',
  },
  {
    index: 'OSS 12',
    project: 'Pandrator',
    repo: 'lukaszliniewicz/Pandrator',
    pr: 'https://github.com/lukaszliniewicz/Pandrator/pull/225',
    prNumber: 225,
    issue: 'https://github.com/lukaszliniewicz/Pandrator/issues/208',
    issueNumber: 208,
    resources: [{ label: 'OpenAI deprecations table', href: 'https://developers.openai.com/api/docs/deprecations' }],
    merged: '22 Dec 2026',
    broken:
      'The catalogue of speech models showed no shutdown date for a text-to-speech model that OpenAI stops accepting requests for on 6 January 2027.',
    change:
      'That model name now carries the same 6 January 2027 shutdown date as the two dated versions it shares a row with, and a test pins the whole row so one entry cannot drift from the rest.',
    why: 'Anyone choosing that model would have had no warning that it stops working on 6 January 2027.',
  },
]
