import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@eksplora/config', '@eksplora/types'],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
