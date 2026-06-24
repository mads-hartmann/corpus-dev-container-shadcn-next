import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the Next.js dev server (and its HMR WebSocket) to accept requests
  // proxied through Ona's forwarded-port domains. Only applies in development.
  allowedDevOrigins: ["**.flex.doptig.cloud"],
};

export default nextConfig;
