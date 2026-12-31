/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [{ source: '/projects/SGLang', destination: '/projects/FlashInfer', permanent: false }];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '7fzwxvblhjtadxkp.public.blob.vercel-storage.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'cdn.shopify.com',
        pathname: '/shopifycloud/brochure/assets/brand-assets/**',
      },
    ],
  },
};

export default nextConfig;
