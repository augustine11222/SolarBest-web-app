import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Common mis-typings of the customer dashboard URL.
      // Canonical customer routes live at the root (e.g. /dashboard, /orders).
      {
        source: "/customer",
        destination: "/dashboard",
        permanent: false,
      },
      {
        source: "/customer/:path*",
        destination: "/:path*",
        permanent: false,
      },
      {
        source: "/customers",
        destination: "/dashboard",
        permanent: false,
      },
      {
        source: "/customers/:path*",
        destination: "/:path*",
        permanent: false,
      },
      {
        source: "/account",
        destination: "/dashboard",
        permanent: false,
      },
      {
        source: "/account/:path*",
        destination: "/:path*",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
