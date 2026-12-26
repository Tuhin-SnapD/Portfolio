export type MergedPull = {
  number: number
  merged: string
  href: string
}

export type UpstreamProject = {
  index: string
  project: string
  repo: string
  count: number
  window: string
  what: string
  why: string
  pulls: MergedPull[]
  issues?: { number: number; href: string }[]
  resources?: { label: string; href: string }[]
}

/**
 * Every merged pull request in someone else's project, grouped by the repository
 * it landed in: one entry per project, best to worst by impact — reach first,
 * then how bad the defect was, then how deep the change is, with the hardest to
 * find winning ties. Merged code only: documentation-only changes are not here.
 * Each entry says only what the merged pull requests themselves say, and a
 * resource is linked only where one of them carries the link.
 */
export const UPSTREAM: UpstreamProject[] = [
  {
    index: 'OSS 01',
    project: 'Kubernetes Python client',
    repo: 'kubernetes-client/python',
    count: 6,
    window: '22–24 Dec 2026',
    what: 'Six fixes in the generated client, all in the paths that talk to the API server. format_quantity() now rejects NaN and Infinity instead of emitting NaNMi, a value the server refuses and parse_quantity() cannot read back; parse_quantity() refuses an uppercase K suffix and rounds finer than a nano unit the way resource.ParseQuantity does, so a value checked locally matches what the cluster stores; a kubeconfig tokenFile is stripped of its trailing newline, which used to make urllib3 reject every request; Watch.stream() reconnects when timeout_seconds=0 and the server closes the stream; and an explicitly passed empty yaml_objects list is treated as supplied rather than as missing.',
    why: 'These are the quiet ones. A duration that rounds to zero means wait forever, a token file written with kubectl create token > token fails on every call, and a watch that stops after a control-plane upgrade looks like a cluster with no events.',
    pulls: [
      { number: 2859, merged: '23 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2859' },
      { number: 2862, merged: '22 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2862' },
      { number: 2868, merged: '23 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2868' },
      { number: 2869, merged: '23 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2869' },
      { number: 2871, merged: '23 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2871' },
      { number: 2876, merged: '24 Dec 2026', href: 'https://github.com/kubernetes-client/python/pull/2876' },
    ],
    issues: [
      { number: 2858, href: 'https://github.com/kubernetes-client/python/issues/2858' },
      { number: 2861, href: 'https://github.com/kubernetes-client/python/issues/2861' },
      { number: 2872, href: 'https://github.com/kubernetes-client/python/issues/2872' },
    ],
    resources: [{ label: 'Go time.ParseDuration', href: 'https://pkg.go.dev/time#ParseDuration' }],
  },
  {
    index: 'OSS 02',
    project: 'pandas-stubs',
    repo: 'pandas-dev/pandas-stubs',
    count: 1,
    window: '25 Dec 2026',
    what: 'Series.to_numpy() had overloads for int, float, complex, bool and bytes that declared dtype as DTypeLike, so a call that passed a dtype matched one of them and the checker reported the element type of the series instead of the array that comes back. The scalar overloads now take dtype: None = None, which sends a call that passes a dtype to the dtype-family overloads that already describe the result, the same shape Index.to_numpy() was given in #2192. The dtype-family overloads were reordered to match.',
    why: 'A type checker that reports the wrong element type for the array a call returns is worse than one that stays quiet: the mistake reads as confidence at the call site, and it only appears on the paths that pass a dtype.',
    pulls: [
      {
        number: 2209,
        merged: '25 Dec 2026',
        href: 'https://github.com/pandas-dev/pandas-stubs/pull/2209',
      },
    ],
    issues: [{ number: 2199, href: 'https://github.com/pandas-dev/pandas-stubs/issues/2199' }],
  },
  {
    index: 'OSS 03',
    project: 'APScheduler',
    repo: 'agronholm/apscheduler',
    count: 1,
    window: '21 Dec 2026',
    what: 'IntervalTrigger now validates its interval. A negative interval was accepted and stored as it was, and its next run time was always in the past.',
    why: 'The scheduler stopped running every job it held, not only the broken one, and logged nothing that pointed at the number.',
    pulls: [{ number: 1262, merged: '21 Dec 2026', href: 'https://github.com/agronholm/apscheduler/pull/1262' }],
    issues: [{ number: 1260, href: 'https://github.com/agronholm/apscheduler/issues/1260' }],
  },
  {
    index: 'OSS 04',
    project: 'pointblank',
    repo: 'posit-dev/pointblank',
    count: 6,
    window: '23–25 Dec 2026',
    what: 'Five fixes in the validation engine. col_vals_within_spec() now fails trailing-newline values on every backend, because Python’s $ matched before a final newline while the Rust engine Polars uses did not, so one plan over one table reported different numbers per backend; an all-null object column is counted as nulls instead of being skipped as a string; an object date column with a missing value is recorded as an eval_error instead of killing the whole interrogation with a bare TypeError; iban() generates from each country’s SWIFT registry layout rather than a hand-maintained length table; the IBAN spec checks the country for all 89 registry countries, not only the ones with a pattern; and the IPv4 spec pattern no longer accepts an octet with a leading zero, which used to let 010.010.010.010 through as a valid address.',
    why: 'Every one of these is a case where the library said a table was fine when it was not, or refused to check it at all, which are the two failure modes a validation library exists to avoid. The leading zero is the sharpest of them: some resolvers read it as octal, so a column that validated as an address could point at a different host than the one it names.',
    pulls: [
      { number: 741, merged: '23 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/741' },
      { number: 732, merged: '23 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/732' },
      { number: 749, merged: '24 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/749' },
      { number: 746, merged: '24 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/746' },
      { number: 769, merged: '25 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/769' },
      { number: 813, merged: '25 Dec 2026', href: 'https://github.com/posit-dev/pointblank/pull/813' },
    ],
    issues: [
      { number: 740, href: 'https://github.com/posit-dev/pointblank/issues/740' },
      { number: 731, href: 'https://github.com/posit-dev/pointblank/issues/731' },
    ],
    resources: [{ label: 'Swift IBAN registry', href: 'https://www.swift.com/standards/data-standards/iban' }],
  },
  {
    index: 'OSS 05',
    project: 'miniflux',
    repo: 'miniflux/v2',
    count: 1,
    window: '22 Dec 2026',
    what: 'The OAuth2 login keeps the page the reader asked for. The redirect URL is stored in the web session next to the state and code verifier, read back before the flow is cleared, and checked with urllib.IsRelativePath at both ends, so a crafted value cannot turn the login into an open redirect.',
    why: 'On a server that only allows OAuth2 sign-in, every expired link ended on the home page, so the reader had to find the way back by hand every time.',
    pulls: [{ number: 4799, merged: '22 Dec 2026', href: 'https://github.com/miniflux/v2/pull/4799' }],
    issues: [{ number: 4794, href: 'https://github.com/miniflux/v2/issues/4794' }],
  },
  {
    index: 'OSS 06',
    project: 'GoReleaser',
    repo: 'goreleaser/goreleaser',
    count: 2,
    window: '22–23 Dec 2026',
    what: 'srpm now expands contents[].expand the way nfpm does, so a source or destination written with an environment variable works in both package formats instead of printing the raw variable name. With changelog.use: gitea, the author name and email now come from the commit rather than from the Gitea account, which has no display name by default and hides its email on request, so the entry no longer renders as * <sha>: fix: impl something ( <>).',
    why: 'The same configuration worked for one package format and failed for the other, and a changelog that drops every author is the kind of thing nobody notices until a release is already out.',
    pulls: [
      { number: 7438, merged: '22 Dec 2026', href: 'https://github.com/goreleaser/goreleaser/pull/7438' },
      { number: 7439, merged: '23 Dec 2026', href: 'https://github.com/goreleaser/goreleaser/pull/7439' },
    ],
  },
  {
    index: 'OSS 07',
    project: 'pymodbus',
    repo: 'pymodbus-dev/pymodbus',
    count: 2,
    window: '24–25 Dec 2026',
    what: 'Implemented FC8/04 Force Listen Only Mode. ModbusServerContext.getMCB() returned a new control block on every call and ignored its device_id, so the listen-only flag, the diagnostic counters and the event log never survived the request that wrote them; it now returns the block the device already owns. The request handler consults that block before answering, so a device in listen-only mode sends nothing, FC8/04 itself is executed and not answered, and FC8/01 restart communications brings the port back.',
    why: 'The server answered FC8/04 and kept serving every request after it, which the specification (6.8, sub-function 04) says it must not do.',
    pulls: [{ number: 3204, merged: '24 Dec 2026', href: 'https://github.com/pymodbus-dev/pymodbus/pull/3204' }],
    issues: [{ number: 3197, href: 'https://github.com/pymodbus-dev/pymodbus/issues/3197' }],
  },
  {
    index: 'OSS 08',
    project: 'bandersnatch',
    repo: 'pypa/bandersnatch',
    count: 2,
    window: '23 Dec 2026',
    what: 'A hash-pinned requirements file now works as the allowlist: --hash options and continuation lines are stripped before a line reaches Requirement, which used to raise InvalidRequirement and stop bandersnatch mirror before it synced anything. Retention also sorts the kept index pages by the timestamp in the name instead of the whole name, so index_10_… no longer sorts ahead of index_9_… .',
    why: 'A mirror configured the way pip-compile --generate-hashes writes files could not start at all, and keep_index_versions deleted the newest page while keeping the older one.',
    pulls: [
      { number: 2460, merged: '23 Dec 2026', href: 'https://github.com/pypa/bandersnatch/pull/2460' },
      { number: 2462, merged: '23 Dec 2026', href: 'https://github.com/pypa/bandersnatch/pull/2462' },
    ],
  },
  {
    index: 'OSS 09',
    project: 'cantools',
    repo: 'cantools/cantools',
    count: 1,
    window: '23 Dec 2026',
    what: 'generate_c_source gave two messages whose names differ only in case, such as MSG_CASE_TEST and msg_case_test, the same snake name, so it emitted the same struct and the same pack, unpack, init and print functions twice and the generated C did not compile. The first message keeps its name and later collisions take a numeric suffix, and the fuzzer source builds its names the same way.',
    why: 'Six of the 258 generated sources compiled from the repository’s own DBC fixtures failed before the change, and none fail after it.',
    pulls: [{ number: 947, merged: '23 Dec 2026', href: 'https://github.com/cantools/cantools/pull/947' }],
  },
  {
    index: 'OSS 10',
    project: 'django-constance',
    repo: 'django-commons/django-constance',
    count: 1,
    window: '24 Dec 2026',
    what: 'remove_stale_keys built the current key names with CONSTANCE_DATABASE_PREFIX but never scoped the delete with it, so with a non-empty prefix every row in the table that was not a current key was deleted. The queryset is scoped to the configured prefix now, with a test that puts a foreign-prefix key beside a stale one and asserts only the stale one goes. The second fix makes a registered codec win over the JSON-native check: dumps() tested for int and str before consulting the codec registry, and IntEnum and StrEnum members are ints and strs, so a codec registered for such a type was never used and the value was stored flattened.',
    why: 'On a database shared with another application that is data loss, and the next read of those settings silently falls back to the defaults. The codec fix is the same shape one layer up: a setting that comes back as a plain 1 instead of the enum member it was set to changes type under every read, and only shows where the code branches on the enum.',
    pulls: [
      {
        number: 685,
        merged: '24 Dec 2026',
        href: 'https://github.com/django-commons/django-constance/pull/685',
      },
      {
        number: 691,
        merged: '25 Dec 2026',
        href: 'https://github.com/django-commons/django-constance/pull/691',
      },
    ],
    issues: [{ number: 633, href: 'https://github.com/django-commons/django-constance/issues/633' }],
  },
  {
    index: 'OSS 11',
    project: 'Waste Collection Schedule (ZVO)',
    repo: 'mampfes/hacs_waste_collection_schedule',
    count: 1,
    window: '25 Dec 2026',
    what: "The zvo_com source read a calendar endpoint the provider stops filling at the end of 2026. A new ZvoCalendar reader fetches the provider's current calendar API, and the source reads both: the dates the old endpoint still covers for this year, and everything the new one returns beyond it. Seven fixtures cover the addresses that failed, including a city with no street and a street name carrying an apostrophe.",
    why: 'Every ZVO household using the integration would have woken up in January to an empty collection schedule, with nothing in the log to say the data had moved rather than the pickup having been cancelled.',
    pulls: [
      {
        number: 8668,
        merged: '25 Dec 2026',
        href: 'https://github.com/mampfes/hacs_waste_collection_schedule/pull/8668',
      },
    ],
    issues: [
      {
        number: 8667,
        href: 'https://github.com/mampfes/hacs_waste_collection_schedule/issues/8667',
      },
    ],
  },
  {
    index: 'OSS 12',
    project: 'rayforge',
    repo: 'rayforge-org/rayforge',
    count: 2,
    window: '24 Dec 2026',
    what: 'The shortcut table now lets one action carry more than one accelerator, so Remove is bound to Delete and BackSpace both: on a Mac keyboard the key labelled delete sends BackSpace and Delete only arrives with Fn. The tool-head selectors for laser, CNC and drag knife accept the stored UID as well as the display name, because a step stores its head by UID while ChoiceVar validated against names, so the MCP server’s set_step and apply_recipe rejected the head in either spelling.',
    why: 'The standard Mac delete key did nothing in the document tree or on the canvas, and every recipe that named a tool head was refused before it could run.',
    pulls: [
      { number: 1013, merged: '24 Dec 2026', href: 'https://github.com/rayforge-org/rayforge/pull/1013' },
      { number: 1015, merged: '24 Dec 2026', href: 'https://github.com/rayforge-org/rayforge/pull/1015' },
    ],
    issues: [
      { number: 1000, href: 'https://github.com/rayforge-org/rayforge/issues/1000' },
      { number: 1012, href: 'https://github.com/rayforge-org/rayforge/issues/1012' },
    ],
  },
  {
    index: 'OSS 13',
    project: 'optiland',
    repo: 'optiland/optiland',
    count: 1,
    window: '22 Dec 2026',
    what: 'Derived semi-apertures are recalculated when an aperture changes, and one a person set by hand is left alone, so the edge-thickness limits measure the beam as it is now rather than the narrower one it used to be.',
    why: 'A lens could pass a minimum edge thickness it no longer met, and the mistake only turned up later, in the finished design.',
    pulls: [{ number: 1415, merged: '22 Dec 2026', href: 'https://github.com/optiland/optiland/pull/1415' }],
    issues: [{ number: 1413, href: 'https://github.com/optiland/optiland/issues/1413' }],
  },
  {
    index: 'OSS 14',
    project: 'sysidentpy',
    repo: 'wilsonrljr/sysidentpy',
    count: 1,
    window: '23 Dec 2026',
    what: 'Lags are validated in _normalize_lag_input, which every lagged matrix goes through: a repeated lag no longer puts the same column in the information matrix twice, and a negative or fractional lag raises the library’s own ValueError instead of an IndexError or a TypeError from the window index.',
    why: 'ylag=[1, 1] could return two copies of one regressor, with a one-step error of 0.74 against 2.8e-08 for the same data and a single lag, and nothing warned about it.',
    pulls: [{ number: 255, merged: '23 Dec 2026', href: 'https://github.com/wilsonrljr/sysidentpy/pull/255' }],
  },
  {
    index: 'OSS 15',
    project: 'Pandrator',
    repo: 'lukaszliniewicz/Pandrator',
    count: 1,
    window: '22 Dec 2026',
    what: 'The speech-model catalogue records the shutdown date for the unversioned text-to-speech alias that OpenAI stops accepting requests for on 6 January 2027, and a test pins the whole row so one entry cannot drift from the ones it shares a row with.',
    why: 'Anyone choosing that model had no warning that it stops working on 6 January 2027.',
    pulls: [
      {
        number: 225,
        merged: '22 Dec 2026',
        href: 'https://github.com/lukaszliniewicz/Pandrator/pull/225',
      },
    ],
    issues: [{ number: 208, href: 'https://github.com/lukaszliniewicz/Pandrator/issues/208' }],
    resources: [{ label: 'OpenAI deprecations table', href: 'https://developers.openai.com/api/docs/deprecations' }],
  },
]

export const UPSTREAM_REPOS = UPSTREAM.length
export const UPSTREAM_MERGES = UPSTREAM.reduce((total, project) => total + project.count, 0)
