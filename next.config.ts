import type { NextConfig } from "next";

const onaExposedHost = process.env.ONA_EXPOSED_HOST;

const nextConfig: NextConfig = {
  ...(onaExposedHost ? { allowedDevOrigins: [onaExposedHost] } : {}),
};

export default nextConfig;
