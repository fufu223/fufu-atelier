#!/usr/bin/env node
/**
 * Cross-client Skill installer for fufu-atelier.
 * Zero dependencies; compatible with Node.js >= 18 on Windows, macOS, and Linux.
 */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');
const skillSrc = join(repoRoot, 'skills', 'fufu-atelier');

const args = process.argv.slice(2);
const targetArg = args.find((a) => a.startsWith('--target='))?.split('=')[1] ?? 'all';
const dryRun = args.includes('--dry-run');

const home = homedir();
const targetMap = {
  agents: {
    dir: join(home, '.agents', 'skills', 'fufu-atelier'),
    note: 'Generic / Antigravity / DSH skill directory. Optional MCP: adapters/dsh/cordis.patch.yml or adapters/antigravity/mcp_config.json',
  },
  dsh: {
    dir: join(home, '.agents', 'skills', 'fufu-atelier'),
    note: 'DSH skill directory. Merge adapters/dsh/cordis.patch.yml into ~/.dsh/profiles/desktop/cordis.patch.yml',
  },
  antigravity: {
    dir: join(home, '.agents', 'skills', 'fufu-atelier'),
    note: 'Antigravity skill directory. Merge adapters/antigravity/mcp_config.json into ~/.gemini/config/mcp_config.json',
  },
  codex: {
    dir: join(home, '.codex', 'skills', 'fufu-atelier'),
    note: 'Codex skill directory. Merge adapters/codex/config.mcp.toml into ~/.codex/config.toml',
  },
  claude: {
    dir: join(home, '.claude', 'skills', 'fufu-atelier'),
    note: 'Claude Code skill directory. Merge adapters/claude-code/.mcp.json into project .mcp.json',
  },
};

if (!existsSync(skillSrc)) {
  console.error(`Error: Skill source directory not found at ${skillSrc}`);
  process.exit(1);
}

const selectedKeys =
  targetArg === 'all' ? ['agents', 'codex', 'claude'] : [targetArg];

for (const key of selectedKeys) {
  if (!targetMap[key]) {
    console.error(`Unknown target "${key}". Supported: all, agents, dsh, antigravity, codex, claude`);
    process.exit(1);
  }
}

const seenDirs = new Set();
for (const key of selectedKeys) {
  const { dir, note } = targetMap[key];
  if (seenDirs.has(dir)) continue;
  seenDirs.add(dir);

  if (dryRun) {
    console.log(`[dry-run] Would install fufu-atelier -> ${dir}`);
    console.log(`          ${note}`);
    continue;
  }

  mkdirSync(dirname(dir), { recursive: true });
  rmSync(dir, { recursive: true, force: true });
  cpSync(skillSrc, dir, { recursive: true, force: true });
  console.log(`[installed] ${key} -> ${dir}`);
  console.log(`            ${note}`);
}
