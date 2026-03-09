/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "wpdemo.magikthemes.com",
        pathname: "/fluence/**",
      },
    ],
  },
};

module.exports = nextConfig;







