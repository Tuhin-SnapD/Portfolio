/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  // Images are stored as WebP at their native size and served through Next's
  // image pipeline, so each viewport gets a variant sized for it instead of the
  // full screenshot. The pipeline was switched off when Netlify's Next runtime
  // answered /_next/image with 400; that is re-checked on every deploy preview,
  // and a 400 on /_next/image is the signal to put `unoptimized: true` back.
  images: {
    formats: ['image/webp'],
    minimumCacheTTL: 2592000,
  },
  // Security headers belong here, not in netlify.toml: the Netlify Next runtime
  // serves HTML from its function, and the toml [[headers]] block never reached
  // those responses (checked on the live site: no X-Frame-Options, no
  // Referrer-Policy, no Permissions-Policy). Next applies these to every
  // response it produces. Caching rules stay in netlify.toml, where they work.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        ],
      },
    ]
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.(glb|gltf)$/,
      use: {
        loader: 'file-loader',
        options: {
          publicPath: '/_next/static/files',
          outputPath: 'static/files',
        },
      },
    })
    return config
  },
}

module.exports = nextConfig
