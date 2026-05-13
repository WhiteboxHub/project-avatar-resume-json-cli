#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');

function parseArgs() {
  const args = process.argv.slice(2);

  if (args.length < 2 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(args.length < 2 ? 1 : 0);
  }

  const resume1 = args[0];
  const resume2 = args[1];

  // Validate inputs to prevent directory traversal
  [resume1, resume2].forEach((resumePath, idx) => {
    if (!resumePath || typeof resumePath !== 'string') {
      console.error(`❌ Error: Invalid resume path for argument ${idx + 1}`);
      process.exit(1);
    }
    if (resumePath.includes('..') || resumePath.startsWith('/') || resumePath.includes('~')) {
      console.error(`❌ Error: Invalid resume path - path traversal not allowed`);
      process.exit(1);
    }
  });

  return {
    resume1,
    resume2,
    detailed: args.includes('--detailed') || args.includes('-d')
  };
}

function showHelp() {
  console.log(`
Resume Diff Tool

Usage:
  npm run diff <person/variant1> <person/variant2> [options]

Options:
  --detailed, -d    Show detailed field-by-field comparison

Examples:
  npm run diff sampath/base sampath/walmart
  npm run diff sampath/base sampath/snowflake --detailed
  npm run diff sampath/walmart sampath/archive

Description:
  Compare two resume variants to see what's different.
  Useful for tracking changes between base and company-specific resumes.
  `);
}

function loadResume(resumePath) {
  const fullPath = path.join(RESUMES_DIR, `${resumePath}.json`);

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Error: Resume not found at ${resumePath}`);
    console.error(`   Expected: ${fullPath}`);
    process.exit(1);
  }

  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (error) {
    console.error(`❌ Error: Failed to parse ${resumePath}`);
    console.error(`   ${error.message}`);
    process.exit(1);
  }
}

function deepDiff(obj1, obj2, path = '', differences = []) {
  const keys1 = new Set(Object.keys(obj1 || {}));
  const keys2 = new Set(Object.keys(obj2 || {}));
  const allKeys = new Set([...keys1, ...keys2]);

  for (const key of allKeys) {
    const currentPath = path ? `${path}.${key}` : key;
    const val1 = obj1?.[key];
    const val2 = obj2?.[key];

    // Key only in obj1
    if (!keys2.has(key)) {
      differences.push({
        path: currentPath,
        type: 'removed',
        value1: val1,
        value2: undefined
      });
      continue;
    }

    // Key only in obj2
    if (!keys1.has(key)) {
      differences.push({
        path: currentPath,
        type: 'added',
        value1: undefined,
        value2: val2
      });
      continue;
    }

    // Both have the key - check values
    const type1 = getType(val1);
    const type2 = getType(val2);

    if (type1 !== type2) {
      differences.push({
        path: currentPath,
        type: 'type-changed',
        value1: val1,
        value2: val2
      });
    } else if (type1 === 'object') {
      deepDiff(val1, val2, currentPath, differences);
    } else if (type1 === 'array') {
      if (JSON.stringify(val1) !== JSON.stringify(val2)) {
        differences.push({
          path: currentPath,
          type: 'modified',
          value1: val1,
          value2: val2
        });
      }
    } else if (val1 !== val2) {
      differences.push({
        path: currentPath,
        type: 'modified',
        value1: val1,
        value2: val2
      });
    }
  }

  return differences;
}

function getType(value) {
  if (value === null) return 'null';
  if (Array.isArray(value)) return 'array';
  return typeof value;
}

function formatValue(value) {
  if (value === undefined) return '<not present>';
  if (value === null) return 'null';
  if (typeof value === 'string') {
    return value.length > 60 ? `"${value.substring(0, 57)}..."` : `"${value}"`;
  }
  if (Array.isArray(value)) {
    return `[${value.length} items]`;
  }
  if (typeof value === 'object') {
    return `{${Object.keys(value).length} fields}`;
  }
  return String(value);
}

function printSummary(differences, resume1Path, resume2Path) {
  console.log(`\n📊 Comparing Resumes:\n`);
  console.log(`   A: ${resume1Path}`);
  console.log(`   B: ${resume2Path}\n`);

  if (differences.length === 0) {
    console.log('✅ No differences found - resumes are identical\n');
    return;
  }

  const stats = {
    added: differences.filter(d => d.type === 'added').length,
    removed: differences.filter(d => d.type === 'removed').length,
    modified: differences.filter(d => d.type === 'modified' || d.type === 'type-changed').length
  };

  console.log(`📈 Summary:`);
  console.log(`   Added:    ${stats.added} fields`);
  console.log(`   Removed:  ${stats.removed} fields`);
  console.log(`   Modified: ${stats.modified} fields`);
  console.log(`   Total:    ${differences.length} differences\n`);
}

function printDetailed(differences) {
  if (differences.length === 0) return;

  console.log(`🔍 Detailed Changes:\n`);

  // Group by type
  const byType = {
    added: differences.filter(d => d.type === 'added'),
    removed: differences.filter(d => d.type === 'removed'),
    modified: differences.filter(d => d.type === 'modified' || d.type === 'type-changed')
  };

  if (byType.added.length > 0) {
    console.log(`  ➕ ADDED (${byType.added.length}):`);
    byType.added.forEach(diff => {
      console.log(`     ${diff.path}`);
      console.log(`       B: ${formatValue(diff.value2)}`);
    });
    console.log('');
  }

  if (byType.removed.length > 0) {
    console.log(`  ➖ REMOVED (${byType.removed.length}):`);
    byType.removed.forEach(diff => {
      console.log(`     ${diff.path}`);
      console.log(`       A: ${formatValue(diff.value1)}`);
    });
    console.log('');
  }

  if (byType.modified.length > 0) {
    console.log(`  🔄 MODIFIED (${byType.modified.length}):`);
    byType.modified.forEach(diff => {
      console.log(`     ${diff.path}`);
      console.log(`       A: ${formatValue(diff.value1)}`);
      console.log(`       B: ${formatValue(diff.value2)}`);
    });
    console.log('');
  }
}

function main() {
  const config = parseArgs();

  const resume1 = loadResume(config.resume1);
  const resume2 = loadResume(config.resume2);

  const differences = deepDiff(resume1, resume2);

  printSummary(differences, config.resume1, config.resume2);

  if (config.detailed) {
    printDetailed(differences);
  } else if (differences.length > 0) {
    console.log(`💡 Tip: Use --detailed flag to see field-by-field changes\n`);
  }
}

main();
