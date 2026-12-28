import type { NextConfig } from "next";

// When S3-compatible media storage is configured, uploaded image URLs are hosted
// on S3_PUBLIC_BASE_URL. Allow that host for next/image and CSP.
let mediaHost = "";
try {
  const host = process.env.S3_PUBLIC_BASE_URL ? new URL(process.env.S3_PUBLIC_BASE_URL).hostname : "";
  mediaHost = host;
} catch {
  mediaHost = "";
}

// Content-Security-Policy in REPORT-ONLY mode: browsers report violations but do
// not block anything, so it cannot break the site while it is validated in
// production. Once the violation reports are clean, rename the header key to
// "Content-Security-Policy" to enforce it. Next.js emits inline hydration
// scripts, so 'unsafe-inline' is required for script-src unless a nonce is
// wired through middleware (future hardening step).
const cspReportOnly = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'self'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: https://www.googletagmanager.com https://www.google-analytics.com https://www.facebook.com${mediaHost ? ` https://${mediaHost}` : ""}`,
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://stats.g.doubleclick.net https://connect.facebook.net https://www.facebook.com",
  "frame-src https://www.googletagmanager.com https://td.doubleclick.net https://www.facebook.com https://maps.google.com https://www.google.com",
  // upgrade-insecure-requests is ignored in report-only policies and logs a
  // browser console error; HSTS above handles HTTPS upgrades.
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "Content-Security-Policy-Report-Only", value: cspReportOnly },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [{ source: "/privacy-policy", destination: "/privacy", permanent: true }];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 768, 1024, 1280, 1600, 1920],
    // Optimised images are cached for 30 days at the CDN/browser.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // S3-hosted uploads (set S3_PUBLIC_BASE_URL at build time to enable).
    remotePatterns: mediaHost ? [{ protocol: "https" as const, hostname: mediaHost }] : [],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        // Admin and API responses contain personal data and must never be cached.
        source: "/admin/:path*",
        headers: [{ key: "Cache-Control", value: "no-store" }, { key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        // Keep API responses (which may echo form data) out of search indexes.
        source: "/api/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },
};

export default nextConfig;
