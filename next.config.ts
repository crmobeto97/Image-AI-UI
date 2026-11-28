import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Don't generate a Next.js AGENTS.md on `next dev`.
  agentRules: false,
};

export default nextConfig;
