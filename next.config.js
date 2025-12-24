/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/todo-next',
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
