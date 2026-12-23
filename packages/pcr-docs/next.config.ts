import type { NextConfig } from 'next';

import { isolatedMainBuild } from './scripts/resource-budget.ts';

const parallel = isolatedMainBuild();
const nextConfig: NextConfig = {
  // This repository maintains its own governed AGENTS.md contract; never let `next dev`
  // append generated agent rules to a tracked file.
  agentRules: false,
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  experimental: {
    // TypeScript 7 has no JavaScript compiler API; use the local tsc CLI.
    useTypeScriptCli: true,
    // Limit simultaneous full-document/inline-download render state under the aggregate RSS gate.
    cpus: parallel ? 8 : 2,
    staticGenerationMaxConcurrency: parallel ? 4 : 1,
  },
};

export default nextConfig;
