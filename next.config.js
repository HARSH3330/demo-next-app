/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  basePath: "/demo-next-app",
  assetPrefix: "/demo-next-app/",
  images: { unoptimized: true },
  trailingSlash: true,
};

module.exports = nextConfig;
