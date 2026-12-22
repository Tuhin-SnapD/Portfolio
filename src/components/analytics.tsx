'use client'

import { useEffect } from 'react'
import Script from 'next/script'

/**
 * Cloudflare Web Analytics: free, cookieless page-view analytics for
 * tuhinc.netlify.app. The dashboard shows visitors, page views, top pages,
 * referrers and countries. The beacon token only identifies the site there.
 */
const CF_BEACON_TOKEN = '127721d0d5ef473d9ff28aa1c1a366dd'

/**
 * Plausible is only loaded when NEXT_PUBLIC_PLAUSIBLE_DOMAIN is set to the domain
 * registered in the Plausible dashboard. Previously it always loaded with a
 * hard-coded old domain, so every visitor paid for a third-party request that
 * ad-blockers cancelled anyway (net::ERR_BLOCKED_BY_CLIENT) and any data that did
 * arrive was attributed to the wrong site.
 */
function PlausibleAnalytics() {
  useEffect(() => {
    const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
    if (!domain) return

    const script = document.createElement('script')
    script.defer = true
    script.setAttribute('data-domain', domain)
    script.src = 'https://plausible.io/js/script.js'
    document.head.appendChild(script)

    return () => {
      script.remove()
    }
  }, [])

  return null
}

export function Analytics() {
  return (
    <>
      <Script
        id="cloudflare-web-analytics"
        src="https://static.cloudflareinsights.com/beacon.min.js"
        data-cf-beacon={JSON.stringify({ token: CF_BEACON_TOKEN })}
        strategy="afterInteractive"
      />
      <PlausibleAnalytics />
    </>
  )
}
