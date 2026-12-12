#!/usr/bin/env node

import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const skillsRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const readJson = (path) => JSON.parse(readFileSync(path, 'utf8'));

export function resolveFormat(skillId, version) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skillId ?? '')) {
    throw new Error(`Invalid skill ID: ${skillId}`);
  }

  const latest = readJson(join(skillsRoot, '_shared/formats/registry.json'))[skillId];
  if (!latest) throw new Error(`No format registered for ${skillId}`);

  const selected = version ?? latest;
  const registryPath = join(skillsRoot, skillId, 'formats/registry.json');
  const entry = readJson(registryPath)[selected];
  if (!entry) throw new Error(`No format ${selected} registered for ${skillId}`);

  return {
    skill_id: skillId,
    version: selected,
    format_path: resolve(dirname(registryPath), entry.format_path),
    guide_path: resolve(dirname(registryPath), entry.guide_path),
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [, , skillId, version] = process.argv;
    if (!skillId) throw new Error('Usage: node skills/_shared/resolve-format.mjs <skill-id> [version]');
    process.stdout.write(`${JSON.stringify(resolveFormat(skillId, version), null, 2)}\n`);
  } catch (error) {
    process.stderr.write(`${error.message}\n`);
    process.exitCode = 1;
  }
}
