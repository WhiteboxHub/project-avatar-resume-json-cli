#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');

const AVAILABLE_THEMES = [
  'academic',
  'classy',
  'elegant',
  'even',
  'flat',
  'lowmess',
  'macchiato',
  'onepage-plus',
  'professional',
  'stackoverflow',
  'stackoverflowed',
  'straightforward',
  'waterfall'
];

function parseArgs() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(args.length === 0 ? 1 : 0);
  }

  const resumePath = args[0];
  let theme = 'macchiato';
  let port = 4000;

  for (let i = 1; i < args.length; i += 2) {
    const flag = args[i];
    const value = args[i + 1];

    if (flag === '--theme' || flag === '-t') {
      theme = value;
    } else if (flag === '--port' || flag === '-p') {
      port = parseInt(value, 10);
    }
  }

  return { resumePath, theme, port };
}

function showHelp() {
  console.log(`
Resume Preview Tool

Usage:
  npm run preview <person/variant> [options]

Options:
  --theme, -t <theme>    Theme to use (default: macchiato)
  --port, -p <port>      Port for preview server (default: 4000)

Examples:
  npm run preview sampath/base
  npm run preview sampath/walmart --theme elegant
  npm run preview sindhu/base --theme flat --port 8080

Description:
  Starts a live preview server with automatic reload.
  Open http://localhost:4000 in your browser.
  Changes to the resume file will auto-refresh.

Available themes:
  ${AVAILABLE_THEMES.join(', ')}
  `);
}

function findResumeFile(resumePath) {
  const fullPath = path.join(RESUMES_DIR, `${resumePath}.json`);

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Error: Resume not found at ${resumePath}`);
    console.error(`   Expected: ${fullPath}`);
    process.exit(1);
  }

  return fullPath;
}

function validateTheme(theme) {
  if (!AVAILABLE_THEMES.includes(theme)) {
    console.error(`❌ Error: Unknown theme '${theme}'`);
    console.error(`   Available: ${AVAILABLE_THEMES.join(', ')}`);
    process.exit(1);
  }
}

function startPreview(resumeFile, theme, port) {
  console.log(`\n🚀 Starting Resume Preview Server...\n`);
  console.log(`   Resume: ${path.relative(RESUMES_DIR, resumeFile)}`);
  console.log(`   Theme:  ${theme}`);
  console.log(`   Port:   ${port}\n`);
  console.log(`🌐 Open: http://localhost:${port}\n`);
  console.log(`💡 Press Ctrl+C to stop\n`);

  const server = spawn(
    'resume',
    ['serve', '--resume', resumeFile, '--theme', theme, '--port', port.toString()],
    {
      stdio: 'inherit',
      cwd: process.cwd()
    }
  );

  server.on('error', (error) => {
    console.error(`\n❌ Failed to start preview server:`);
    console.error(`   ${error.message}\n`);
    process.exit(1);
  });

  server.on('close', (code) => {
    if (code !== 0 && code !== null) {
      console.log(`\n⚠️  Preview server exited with code ${code}\n`);
    }
  });

  // Handle Ctrl+C
  process.on('SIGINT', () => {
    console.log('\n\n👋 Stopping preview server...\n');
    server.kill();
    process.exit(0);
  });
}

function main() {
  const config = parseArgs();

  const resumeFile = findResumeFile(config.resumePath);
  validateTheme(config.theme);

  startPreview(resumeFile, config.theme, config.port);
}

main();
