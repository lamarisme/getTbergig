/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  experimental: {
    appDir: false, // Keep pages router for now
  },
  env: {
    HASURA_ADMIN_SECRET: process.env.HASURA_ADMIN_SECRET,
  },
  images: {
    domains: ['via.placeholder.com'], // Add any image domains you use
    formats: ['image/webp', 'image/avif'],
    minimumCacheTTL: 60,
  },
  compress: true,
  // Bundle analyzer
  webpack: (config, { isServer }) => {
    if (process.env.ANALYZE) {
      const { BundleAnalyzerPlugin } = require('@next/bundle-analyzer')();
      config.plugins.push(new BundleAnalyzerPlugin());
    }
    return config;
  },
};

module.exports = nextConfig;