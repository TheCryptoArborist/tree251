/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // Use the tested standalone checker without relocating its relative modules.
    // Keep the public short link stable while the checker assets live under /testing.
    return [
      // Preserve conventional contact and about URLs without duplicating content.
      // The homepage contact section offers both Jotform intake and phone scheduling.
      { source: '/contact', destination: '/#consultation-request', permanent: true },
      { source: '/contact-us', destination: '/#consultation-request', permanent: true },
      { source: '/about', destination: '/#about', permanent: true },
      {
        source: '/permit-checker',
        destination: '/testing/mobile-tree-checker.html',
        permanent: false
      }
    ];
  }
};

export default nextConfig;
