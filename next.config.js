/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: { 
    unoptimized: true,
    domains: ['pbs.twimg.com', 'abs.twimg.com']
  },
};

module.exports = nextConfig;
