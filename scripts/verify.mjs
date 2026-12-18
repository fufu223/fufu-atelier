#!/usr/bin/env node
/**
 * Repository integrity verifier for fufu-atelier.
 * Validates Skill frontmatter, UTF-8 integrity, JSON adapters, privacy leakage, and benchmark assets.
 */
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const repoRoot = resolve(__dirname, '..');

const errors = [];
const checks = [];

function pass(msg) {
  checks.push(`PASS: ${msg}`);
}

function fail(msg) {
  errors.push(`FAIL: ${msg}`);
}

// 1. Validate SKILL.md frontmatter
const skillPath = join(repoRoot, 'skills', 'fufu-atelier', 'SKILL.md');
if (!existsSync(skillPath)) {
  fail('Missing skills/fufu-atelier/SKILL.md');
} else {
  const skillContent = readFileSync(skillPath, 'utf8');
  const fmMatch = skillContent.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fmMatch) {
    fail('SKILL.md missing YAML frontmatter');
  } else {
    const fm = fmMatch[1];
    const hasName = /^name:\s*fufu-atelier\s*$/m.test(fm);
    const descMatch = fm.match(/^description:\s*(.+)$/m);
    if (!hasName) fail('SKILL.md frontmatter must specify "name: fufu-atelier"');
    else if (!descMatch || descMatch[1].trim().length < 10) fail('SKILL.md frontmatter missing meaningful description');
    else pass('SKILL.md frontmatter (name: fufu-atelier + description)');
  }
}

// 2. Validate JSON files
const jsonFiles = [
  'package.json',
  'adapters/dsh/package.json',
  'adapters/antigravity/mcp_config.json',
  'adapters/claude-code/.mcp.json',
];
for (const rel of jsonFiles) {
  const full = join(repoRoot, rel);
  if (!existsSync(full)) {
    fail(`Missing JSON file: ${rel}`);
    continue;
  }
  try {
    JSON.parse(readFileSync(full, 'utf8'));
    pass(`Valid JSON: ${rel}`);
  } catch (err) {
    fail(`Invalid JSON in ${rel}: ${err.message}`);
  }
}

// 3. Walk text files for UTF-8 replacement chars and leaked local paths
const textExts = new Set(['.md', '.html', '.mjs', '.js', '.json', '.yml', '.yaml', '.toml', '.ps1', '.txt']);
const skipDirs = new Set(['.git', 'node_modules']);
const bannedTokens = [
  ['bgcinfo', 'dev'].join('-'),
  ['157c4da5', 'cd6e'].join('-'),
  ['C:\\Users', 'bgcinfo'].join('\\'),
];

function walk(dir) {
  for (const entry of readdirSync(dir)) {
    if (skipDirs.has(entry)) continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walk(full);
    } else if (textExts.has(extname(entry).toLowerCase())) {
      const content = readFileSync(full, 'utf8');
      const rel = relative(repoRoot, full);
      if (content.includes('\uFFFD')) {
        fail(`Corrupted UTF-8 replacement char (U+FFFD) in ${rel}`);
      }
      for (const token of bannedTokens) {
        if (content.includes(token)) {
          fail(`Hardcoded local privacy path "${token}" found in ${rel}`);
        }
      }
    }
  }
}
walk(repoRoot);
if (!errors.some((e) => e.includes('U+FFFD') || e.includes('privacy'))) {
  pass('UTF-8 encoding & zero leaked local paths across all text files');
}

// 4. Required benchmark examples & showcase screenshots
const requiredFiles = [
  'LICENSE',
  'README.md',
  'README.en.md',
  'CONTRIBUTING.md',
  'CHANGELOG.md',
  'AGENTS.md',
  'docs/resource-audit.md',
  'docs/benchmark-report.md',
  'skills/fufu-atelier/references/DESIGN.template.md',
  'skills/fufu-atelier/references/qa-checklist.md',
  'skills/fufu-atelier/references/resources.md',
  'examples/admin/index.html',
  'examples/admin/DESIGN.md',
  'examples/admin/style-source.md',
  'examples/game/index.html',
  'examples/game/DESIGN.md',
  'examples/game/style-source.md',
  'examples/game/assets/hero.jpg',
  'examples/anime/index.html',
  'examples/anime/DESIGN.md',
  'examples/anime/style-source.md',
  'examples/anime/assets/hero.jpg',
  'examples/anime/assets/char-1.jpg',
  'examples/anime/assets/char-2.jpg',
  'examples/anime/assets/char-3.jpg',
  'examples/showcase/admin-desktop.png',
  'examples/showcase/admin-mobile.png',
  'examples/showcase/game-desktop.png',
  'examples/showcase/game-mobile.png',
  'examples/showcase/anime-desktop.png',
  'examples/showcase/anime-mobile.png',
];

let missingCount = 0;
for (const rel of requiredFiles) {
  const full = join(repoRoot, rel);
  if (!existsSync(full) || statSync(full).size === 0) {
    fail(`Missing or empty required file: ${rel}`);
    missingCount++;
  }
}
if (missingCount === 0) {
  pass(`All ${requiredFiles.length} required docs, examples, and showcase screenshots present`);
}

for (const line of checks) console.log(line);
if (errors.length > 0) {
  for (const line of errors) console.error(line);
  process.exit(1);
}
console.log('ALL CHECKS PASSED');
