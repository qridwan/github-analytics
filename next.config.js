/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
  },
  images: {
    domains: ['avatars.githubusercontent.com', 'github-readme-stats.vercel.app'],
    formats: ['image/webp', 'image/avif'],
  },
  async headers() {
    return [
      {
        source: '/api/:path*',
        headers: [
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
          {
            key: 'Access-Control-Allow-Methods',
            value: 'GET, POST, PUT, DELETE, OPTIONS',
          },
          {
            key: 'Access-Control-Allow-Headers',
            value: 'Content-Type, Authorization',
          },
        ],
      },
    ]
  },
  async rewrites() {
    return [
      {
        source: '/api/stats/:username',
        destination: '/api/stats?username=:username',
      },
      {
        source: '/api/top-langs/:username',
        destination: '/api/top-langs?username=:username',
      },
      {
        source: '/api/streak/:username',
        destination: '/api/streak?username=:username',
      },
    ]
  },
}

module.exports = nextConfig
