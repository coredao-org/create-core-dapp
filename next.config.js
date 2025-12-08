/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack: (config) => {
    config.externals.push('pino-pretty', 'lokijs', 'encoding');
    return config;
  },
    // Even an empty turbopack config tells Next.js this is intentional
  turbopack: {},
};

module.exports = nextConfig;
