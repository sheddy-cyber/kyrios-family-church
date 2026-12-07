/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Page-header photographs are served from Unsplash's CDN (see lib/pageImages.ts).
    remotePatterns: [{ protocol: 'https', hostname: 'images.unsplash.com' }],
  },
}
module.exports = nextConfig
