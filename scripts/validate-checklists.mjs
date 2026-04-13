import {readdir, readFile} from 'node:fs/promises';
import path from 'node:path';
import {parse} from 'yaml';

const requiredChecklistKeys = ['checklist_id', 'title', 'applies_to', 'version', 'items'];
const requiredItemKeys = [
  'id',
  'title',
  'applies_to',
  'severity',
  'description',
  'what_to_look_for',
  'example_evidence',
  'report_if_missing',
];
const validSeverities = new Set(['low', 'medium', 'high', 'critical']);
const checklistDir = path.resolve('agent/checklists');
const entries = await readdir(checklistDir);
const yamlFiles = entries.filter((entry) => entry.endsWith('.yaml'));

if (yamlFiles.length === 0) {
  throw new Error('No checklist files found in agent/checklists');
}

for (const file of yamlFiles) {
  const fullPath = path.join(checklistDir, file);
  const raw = await readFile(fullPath, 'utf8');
  const parsed = parse(raw);

  for (const key of requiredChecklistKeys) {
    if (!(key in parsed)) {
      throw new Error(`${file} is missing top-level key: ${key}`);
    }
  }

  if (!Array.isArray(parsed.items) || parsed.items.length === 0) {
    throw new Error(`${file} must contain a non-empty items array`);
  }

  for (const item of parsed.items) {
    for (const key of requiredItemKeys) {
      if (!(key in item)) {
        throw new Error(`${file} item is missing key: ${key}`);
      }
    }

    if (!validSeverities.has(item.severity)) {
      throw new Error(`${file} has invalid severity "${item.severity}"`);
    }
  }
}

console.log(`Validated ${yamlFiles.length} checklist files.`);
