const bundleAnalyzer = require('@next/bundle-analyzer');
const buildCmsConfig = require('./scripts/build-cms-config.js');

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    qualities: [75, 100],
  },
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
};

buildCmsConfig();

module.exports = withBundleAnalyzer({ ...nextConfig });
