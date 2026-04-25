/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['lucide-react'],
  images: {
    dangerouslyAllowSVG: true,
  },
}

module.exports = nextConfig
