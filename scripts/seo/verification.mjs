#!/usr/bin/env node
/**
 * Writes a search-engine ownership file into public/ so it is served from the
 * site root on the next deploy.
 *
 *   node scripts/seo/verification.mjs google1a2b3c4d5e6f7g8h.html
 *       Google Search Console, "HTML file" method. Pass the exact file name the
 *       console asks you to download; the file is created with the one line it
 *       must contain.
 *
 *   node scripts/seo/verification.mjs --bing 0123456789ABCDEF0123456789ABCDEF
 *       Bing Webmaster Tools, "XML file" method. Pass the BingSiteAuth.xml key.
 *
 * Nothing else in the repo changes: public/ is served at the root, so the file
 * is live as soon as the deploy finishes.
 */
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const PUBLIC_DIR = resolve(process.cwd(), 'public')
const args = process.argv.slice(2)

function fail(message) {
  console.error(message)
  process.exit(1)
}

if (args.length === 0) {
  fail(
    'Usage: node scripts/seo/verification.mjs <google-site-verification-file.html>\n       node scripts/seo/verification.mjs --bing <BingSiteAuth key>',
  )
}

if (args[0] === '--bing') {
  const key = args[1]
  if (!key || !/^[A-Za-z0-9]+$/.test(key)) fail('Pass the BingSiteAuth key, letters and digits only.')
  const path = resolve(PUBLIC_DIR, 'BingSiteAuth.xml')
  writeFileSync(path, `<?xml version="1.0"?>\n<users>\n\t<user>${key}</user>\n</users>\n`)
  console.log(`Wrote ${path}`)
  console.log(
    'After the next deploy, check https://tuhin.is-a.dev/BingSiteAuth.xml and click Verify in Bing Webmaster Tools.',
  )
  process.exit(0)
}

const file = args[0]
if (!/^google[A-Za-z0-9]+\.html$/.test(file)) {
  fail('That does not look like a Google verification file name. It should look like google1a2b3c4d5e6f.html.')
}

const path = resolve(PUBLIC_DIR, file)
writeFileSync(path, `google-site-verification: ${file}\n`)
console.log(`Wrote ${path}`)
console.log(`After the next deploy, check https://tuhin.is-a.dev/${file} and click Verify in Search Console.`)
