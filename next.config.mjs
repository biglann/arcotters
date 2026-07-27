/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Remote patterns can be added here later once NFT images / marketplace
    // media are served from a CDN or IPFS gateway.
    remotePatterns: [],
  },
};

export default nextConfig;
