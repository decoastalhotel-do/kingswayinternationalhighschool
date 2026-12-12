// `npm run build` serves two roles:
//  1. Top-level build command (e.g. Cloudflare Workers Builds runs
//     `npm run build`, then `npx wrangler deploy`). It must produce the
//     `.open-next/` output that OpenNext deploy/Workers require, so run
//     the full OpenNext build here.
//  2. `opennextjs-cloudflare build` internally invokes `npm run build`
//     to build the Next.js app, after setting NEXT_PRIVATE_STANDALONE=true.
//     When that marker is present, run plain `next build` to avoid
//     recursing into OpenNext forever.
import { spawnSync } from "node:child_process";

const isNestedOpenNextBuild = process.env.NEXT_PRIVATE_STANDALONE === "true";
const command = isNestedOpenNextBuild ? "next" : "opennextjs-cloudflare";

const result = spawnSync(command, ["build"], {
  stdio: "inherit",
  shell: true,
});

process.exit(result.status ?? 1);
