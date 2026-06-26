/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Default placeholder source — guaranteed to work out of the box.
      { protocol: "https", hostname: "picsum.photos", },
      { protocol: "https", hostname: "fastly.picsum.photos" },
      {
        protocol: "https",
        hostname: "lakpura.com",
      },
      // Allowed so you can drop in Unsplash URLs without touching config.
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

module.exports = nextConfig;
