import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === 'production';
// Replace 'habit-compounder' with your exact GitHub repository name if it's different
const repoName = 'habit-compounder'; 

const nextConfig: NextConfig = {
  output: 'export',
  assetPrefix: isProd ? `/${repoName}/` : '',
  basePath: isProd ? `/${repoName}/` : '',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
