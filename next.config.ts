import type { NextConfig } from "next";

// Allow the Ona forwarded-port host to reach the dev server. Next.js blocks
// cross-origin requests to dev-only assets/HMR by default; the host is provided
// by the dev-server automation at startup via ALLOWED_DEV_ORIGIN.
const allowedDevOrigins = process.env.ALLOWED_DEV_ORIGIN
  ? [process.env.ALLOWED_DEV_ORIGIN]
  : undefined;

const nextConfig: NextConfig = {
  ...(allowedDevOrigins ? { allowedDevOrigins } : {}),
};

export default nextConfig;
