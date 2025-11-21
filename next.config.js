/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cms.example.com',
        port: '',
        pathname: '/**',
      }
    ],
  },
  typedRoutes: false
};

module.exports = nextConfig;