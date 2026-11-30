module.exports = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  async redirects() {
    return [
      { source: '/background', destination: '/#experience', permanent: true },
      { source: '/contact', destination: '/#contact', permanent: true },
      { source: '/Projects', destination: '/#work', permanent: true },
    ];
  },
};
