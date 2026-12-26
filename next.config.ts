import type { NextConfig } from 'next';

const config: NextConfig = {
  turbopack: { root: __dirname },
  // Hides the Next.js badge, which would cover the order bar while developing.
  devIndicators: false,
  // Stops Next.js adding an AGENTS.md file to this folder.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
