import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'iamgvt.com' },
      { protocol: 'http',  hostname: 'iamgvt.com' },
    ],
  },
  env: {
    WP_API_URL: process.env.WP_API_URL || 'https://iamgvt.com/wp-json/wp/v2',
  },
}

export default nextConfig
