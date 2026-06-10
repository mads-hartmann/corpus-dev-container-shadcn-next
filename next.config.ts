import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow the Next.js dev server to accept cross-origin requests from Ona
  // exposed-port URLs (<port>--<environment-id>.<runner-domain>).
  allowedDevOrigins: ["*.eu-runner.flex.doptig.cloud"],
};

export default nextConfig;
