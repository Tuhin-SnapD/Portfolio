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
