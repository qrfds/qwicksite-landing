import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  compress: true,
  skipTrailingSlashRedirect: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2592000,
  },
  async redirects() {
    // The TikTok bio link points at the home page and can only be edited in the phone app, so send its visitors to the running
    // challenge ("tiltok" is the typo it was first saved with). Remove after the challenge closes on 2027-01-31.
    return ["/", "/ar", "/en"].map((source) => ({
      source,
      has: [{ type: "query" as const, key: "utm_source", value: "ti[kl]tok" }],
      destination: "/ar/challenge?utm_source=tiktok&utm_medium=bio&utm_campaign=fingerprint&utm_content=tt-bio",
      permanent: false,
    }));
  },
  async headers() {
    return [
      {
        // Baseline security headers (Lighthouse "Best Practices" / Trust & Safety). HSTS is already sent by
        // the host. No full CSP on purpose: a strict one needs per-request nonces for the inline GA/Pixel
        // scripts, and nonces would force every page back into dynamic rendering.
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin-allow-popups" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
      {
        source: "/.well-known/agent-skills/index.json",
        headers: [
          {
            key: "Content-Type",
            value: "application/json; charset=utf-8",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
          {
            key: "Access-Control-Allow-Origin",
            value: "*",
          },
        ],
      },
      {
        source: "/.well-known/api-catalog",
        headers: [
          {
            key: "Content-Type",
            value:
              'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"',
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
          {
            key: "Link",
            value:
              '</.well-known/api-catalog>; rel="api-catalog"; type="application/linkset+json"',
          },
        ],
      },
      {
        source: "/.well-known/http-message-signatures-directory",
        headers: [
          {
            key: "Content-Type",
            value: "application/http-message-signatures-directory+json",
          },
          {
            key: "Cache-Control",
            value: "public, max-age=86400",
          },
        ],
      },
      {
        source: "/images/:path*",
        headers: [
          {
            key: "Cache-Control",
            // Rename a file when its content changes; browsers keep these for a year.
            value: "public, max-age=31536000, stale-while-revalidate=86400",
          },
        ],
      },
    ];
  },
};

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

export default withNextIntl(nextConfig);
