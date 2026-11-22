/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  transpilePackages: ['@2048/core'],
  images: {
    unoptimized: true,
  },
  trailingSlash: false,
};

export default nextConfig;
