import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "trouble-undoing-annex.ngrok-free.dev"],
  experimental: {
    useTypeScriptCli: false,
  },
};

export default nextConfig;
