#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const OUTPUT_DIR = path.join(__dirname, '..', '..', 'output');
const TEMP_DIR = path.join(__dirname, '..', '..', '.temp');

function parseArgs() {
  const args = process.argv.slice(2);

  if (args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
  }

  const options = {
    dryRun: args.includes('--dry-run') || args.includes('-n'),
    olderThan: null,
    target: 'all'
  };

  // Parse --older-than flag
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--older-than' && args[i + 1]) {
      options.olderThan = parseInt(args[i + 1], 10);
      if (isNaN(options.olderThan) || options.olderThan < 0) {
        console.error('❌ Error: --older-than must be a positive number (days)');
        process.exit(1);
      }
    }
  }

  // Parse target
  if (args.includes('output')) {
    options.target = 'output';
  } else if (args.includes('temp')) {
    options.target = 'temp';
  }

  return options;
}

function showHelp() {
  console.log(`
Resume Cleanup Utility

Usage:
  npm run cleanup [target] [options]

Targets:
  (none)              Clean both output/ and .temp/
  output              Clean output/ directory only
  temp                Clean .temp/ directory only

Options:
  --older-than <days> Only delete files older than N days
  --dry-run, -n       Show what would be deleted without deleting
  --help, -h          Show this help

Examples:
  npm run cleanup                           # Clean everything
  npm run cleanup --dry-run                 # Preview what would be deleted
  npm run cleanup output                    # Clean output/ only
  npm run cleanup -- --older-than 30        # Delete files older than 30 days
  npm run cleanup output -- --older-than 7  # Delete output files older than 7 days

Description:
  Cleans generated PDFs, HTML files, and temporary files.
  Use --dry-run to preview before actual deletion.
  `);
}

function getFileAge(filePath) {
  const stats = fs.statSync(filePath);
  const ageMs = Date.now() - stats.mtime.getTime();
  return Math.floor(ageMs / (1000 * 60 * 60 * 24)); // days
}

function cleanDirectory(dirPath, olderThan, dryRun) {
  if (!fs.existsSync(dirPath)) {
    return { deleted: 0, kept: 0, size: 0 };
  }

  const files = fs.readdirSync(dirPath);
  let deleted = 0;
  let kept = 0;
  let totalSize = 0;

  files.forEach(file => {
    const filePath = path.join(dirPath, file);
    const stats = fs.statSync(filePath);

    if (stats.isDirectory()) {
      return; // Skip directories
    }

    const age = getFileAge(filePath);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);

    if (olderThan === null || age > olderThan) {
      if (dryRun) {
        console.log(`  [DRY RUN] Would delete: ${file} (${sizeMB} MB, ${age} days old)`);
      } else {
        console.log(`  Deleting: ${file} (${sizeMB} MB, ${age} days old)`);
        fs.unlinkSync(filePath);
      }
      deleted++;
      totalSize += stats.size;
    } else {
      kept++;
    }
  });

  return { deleted, kept, size: totalSize };
}

function formatBytes(bytes) {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(2)} ${sizes[i]}`;
}

function cleanup(options) {
  console.log('\n🧹 Cleanup Utility\n');

  if (options.dryRun) {
    console.log('⚠️  DRY RUN MODE - No files will be deleted\n');
  }

  if (options.olderThan !== null) {
    console.log(`📅 Only deleting files older than ${options.olderThan} days\n`);
  }

  let totalDeleted = 0;
  let totalKept = 0;
  let totalSize = 0;

  // Clean output directory
  if (options.target === 'all' || options.target === 'output') {
    console.log('📂 Cleaning output/ directory...\n');
    const outputResult = cleanDirectory(OUTPUT_DIR, options.olderThan, options.dryRun);
    totalDeleted += outputResult.deleted;
    totalKept += outputResult.kept;
    totalSize += outputResult.size;
    console.log('');
  }

  // Clean temp directory
  if (options.target === 'all' || options.target === 'temp') {
    console.log('📂 Cleaning .temp/ directory...\n');
    const tempResult = cleanDirectory(TEMP_DIR, options.olderThan, options.dryRun);
    totalDeleted += tempResult.deleted;
    totalKept += tempResult.kept;
    totalSize += tempResult.size;
    console.log('');
  }

  // Summary
  console.log('📊 Summary:\n');
  console.log(`  Files ${options.dryRun ? 'to be deleted' : 'deleted'}: ${totalDeleted}`);
  console.log(`  Files kept: ${totalKept}`);
  console.log(`  Space ${options.dryRun ? 'to be freed' : 'freed'}: ${formatBytes(totalSize)}`);

  if (options.dryRun && totalDeleted > 0) {
    console.log('\n💡 Tip: Run without --dry-run to actually delete files');
  }

  console.log('');
}

function main() {
  const options = parseArgs();
  cleanup(options);
}

main();
