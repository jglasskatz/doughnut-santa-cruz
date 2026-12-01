#!/usr/bin/env node
/**
 * Zero-dependency validator for docs/data.js.
 * Verifies syntax, deep-fryer importer compatibility (`new Function`),
 * dimension schema, level bounds (-100..150 or "NaN"), source URLs,
 * local screenshot paths under docs/, and overall completeness stats.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const docsDir = path.join(repoRoot, 'docs');
const dataJsPath = path.join(docsDir, 'data.js');

if (!fs.existsSync(dataJsPath)) {
  console.error(`ERROR: Missing ${dataJsPath}`);
  process.exit(1);
}

const source = fs.readFileSync(dataJsPath, 'utf8');

// Exact evaluation pattern used by deep-fryer's community importer + browser scripts.
let jurisdictions;
try {
  const fn = new Function(`${source}; return typeof JURISDICTIONS !== 'undefined' ? JURISDICTIONS : null;`);
  jurisdictions = fn();
} catch (err) {
  console.error(`ERROR: docs/data.js failed JS evaluation: ${err.message}`);
  process.exit(1);
}

if (!jurisdictions || typeof jurisdictions !== 'object' || Object.keys(jurisdictions).length === 0) {
  console.error('ERROR: docs/data.js did not define a non-empty JURISDICTIONS object.');
  process.exit(1);
}

const currentYear = new Date().getFullYear();
const errors = [];
const warnings = [];

for (const [jKey, jData] of Object.entries(jurisdictions)) {
  if (!jData || typeof jData !== 'object') {
    errors.push(`[${jKey}] Jurisdiction entry is not an object.`);
    continue;
  }
  for (const field of ['name', 'population', 'description']) {
    if (!jData[field] || typeof jData[field] !== 'string') {
      errors.push(`[${jKey}] Missing or non-string "${field}".`);
    }
  }

  const social = Array.isArray(jData.social) ? jData.social : [];
  const ecological = Array.isArray(jData.ecological) ? jData.ecological : [];
  if (social.length !== 12) {
    warnings.push(`[${jKey}] Expected 12 social dimensions, found ${social.length}.`);
  }
  if (ecological.length < 9 || ecological.length > 10) {
    warnings.push(`[${jKey}] Expected 9 or 10 ecological dimensions, found ${ecological.length}.`);
  }

  let complete = 0;
  let gaps = 0;
  let screenshots = 0;

  for (const [ring, list] of [['social', social], ['ecological', ecological]]) {
    for (const dim of list) {
      const label = `${jKey}.${ring}.${dim?.name || '(unnamed)'}`;
      if (!dim || typeof dim.name !== 'string' || !dim.name.trim()) {
        errors.push(`[${label}] Missing dimension name.`);
        continue;
      }

      const isGap = dim.level === 'NaN' || (typeof dim.level === 'number' && Number.isNaN(dim.level));
      if (isGap) {
        gaps++;
      } else if (typeof dim.level !== 'number' || dim.level < -100 || dim.level > 150) {
        errors.push(`[${label}] Invalid level "${dim.level}" (must be -100..150 or "NaN").`);
      }

      if (!dim.indicator || typeof dim.indicator !== 'string') {
        errors.push(`[${label}] Missing indicator name.`);
      }
      if (!dim.value || typeof dim.value !== 'string') {
        errors.push(`[${label}] Missing value string.`);
      }
      if (!dim.context || typeof dim.context !== 'string') {
        warnings.push(`[${label}] Missing context narrative.`);
      }

      if (!isGap) {
        if (typeof dim.year !== 'number' || dim.year < 2000 || dim.year > currentYear + 1) {
          warnings.push(`[${label}] Suspicious or missing year: ${dim.year}.`);
        } else if (currentYear - dim.year > 5) {
          warnings.push(`[${label}] Data from ${dim.year} is >5 years old.`);
        }

        if (!dim.source || typeof dim.source !== 'string') {
          errors.push(`[${label}] Missing source citation for scored indicator.`);
        }
        if (!dim.sourceUrl || !/^https?:\/\//i.test(dim.sourceUrl)) {
          warnings.push(`[${label}] Missing or invalid https sourceUrl: ${dim.sourceUrl || '(empty)'}.`);
        } else if (/^https?:\/\/[^/]+\/?$/.test(dim.sourceUrl.trim())) {
          warnings.push(`[${label}] sourceUrl appears to be a bare homepage (${dim.sourceUrl}); link directly to the report/table if possible.`);
        }

        if (dim.source && dim.year && dim.context) complete++;
      }

      if (dim.screenshot) {
        if (typeof dim.screenshot !== 'string') {
          errors.push(`[${label}] screenshot must be a string path relative to docs/ or null.`);
        } else {
          const normalized = dim.screenshot.replace(/^\/+/, '');
          const imgPath = path.join(docsDir, normalized);
          if (!fs.existsSync(imgPath)) {
            errors.push(`[${label}] Missing screenshot file at docs/${normalized}`);
          } else {
            screenshots++;
          }
        }
      }

      if (!Array.isArray(dim.actions) || dim.actions.length === 0) {
        warnings.push(`[${label}] No local actions listed.`);
      }
    }
  }

  console.log(
    `✔ ${jKey} (${jData.name}): ${social.length} social + ${ecological.length} ecological | ${complete} complete, ${gaps} honest gaps ("NaN"), ${screenshots} screenshots`
  );
}

if (warnings.length > 0) {
  console.log(`\nWarnings (${warnings.length}):`);
  for (const w of warnings) console.log(`  - ${w}`);
}

if (errors.length > 0) {
  console.error(`\nERRORS (${errors.length}):`);
  for (const e of errors) console.error(`  ✖ ${e}`);
  process.exit(1);
}

console.log('\nValidation passed with 0 errors.');
