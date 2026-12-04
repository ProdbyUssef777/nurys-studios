/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: { serverActions: { bodySizeLimit: '4.2mb' } },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: process.env.NURYS_SUPABASE_URL ? [{ protocol: 'https', hostname: new URL(process.env.NURYS_SUPABASE_URL).hostname, pathname: '/storage/v1/object/public/nurys-media/**' }] : [],
  },
};

module.exports = nextConfig;
