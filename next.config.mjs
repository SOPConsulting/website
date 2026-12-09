/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { formats: ["image/avif", "image/webp"] },
  async rewrites() {
    // Redesign drafts (static HTML in public/drafts), still behind the site password.
    return [
      { source: "/drafts", destination: "/drafts/index.html" },
      { source: "/drafts/", destination: "/drafts/index.html" },
    ];
  },
};
export default nextConfig;
