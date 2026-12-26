/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  compress: true,
  // Every image in this project is already compressed (WebP/JPEG, 28-70 kB).
  // Netlify's Next runtime rejects /_next/image requests with 400 ("Unable to
  // optimize image and unable to fallback to upstream image"), which broke the
  // avatar and project screenshots in production. Serving the files directly is
  // both reliable and faster: no image function hop, just the CDN.
  images: {
    unoptimized: true,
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
