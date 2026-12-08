import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  allowedDevOrigins: ['*.freebuff.site'],
  eslint: { ignoreDuringBuilds: true },
  images: {
    remotePatterns: [],
  },
};

export default nextConfig;
