import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const nextConfig: NextConfig = {
  // Addresses of the old WordPress site, kept so its links and search results still work.
  async redirects() {
    return [
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/omhc-referral-form", destination: "/referrals", permanent: true },
      { source: "/prp-referral-form", destination: "/referrals", permanent: true },
      { source: "/possible-medication-side-effects", destination: "/medication-side-effects", permanent: true },
      { source: "/sitemap", destination: "/sitemap.xml", permanent: true },
    ];
  },
  async rewrites() {
    return [
      // The PRP app is deployed separately (khs-prp-system.vercel.app) but
      // its own next.config.ts sets basePath: "/prp", so every route it
      // actually serves - pages, /login, its _next/static assets - only
      // exists under /prp. The destination must keep that prefix, not
      // strip it, or every proxied request 404s on the PRP app itself.
      {
        source: "/prp",
        destination: "https://khs-prp-system.vercel.app/prp",
      },
      {
        source: "/prp/:path*",
        destination: "https://khs-prp-system.vercel.app/prp/:path*",
      },
    ];
  },
};

export default withNextIntl(nextConfig);
