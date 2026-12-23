/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    outputFileTracingIncludes: {
      "/api/dokumen-internal/[...slug]": ["./data/dokumen-internal/**/*"],
    },
  },
};
export default nextConfig;
