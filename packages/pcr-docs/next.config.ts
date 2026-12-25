import type { NextConfig } from 'next';
import path from 'node:path';
import fs from 'node:fs';

import { isolatedMainBuild } from './scripts/resource-budget.ts';

const parallel = isolatedMainBuild();
const probe = process.env.PCR_PROBE_EXPORT;
if (probe && (!/^\/dev\/shm\/pcr-export-[a-zA-Z0-9]{6}\/out$/.test(probe)
    || fs.realpathSync(path.dirname(probe)) !== path.dirname(probe)
    || fs.realpathSync('.generated/.pcr-volume') !== path.dirname(probe)
    || fs.statSync(path.dirname(probe)).uid !== process.getuid?.())) throw Error('Invalid private export path.');
const nextConfig: NextConfig = {
  ...(probe ? {distDir: '.generated/.pcr-volume/out'} : {}),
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
