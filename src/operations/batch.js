#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');
const CONFIG_FILE = path.join(process.cwd(), 'batch-config.json');

function parseArgs() {
  const args = process.argv.slice(2);

  if (args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
  }

  if (args[0] === 'init') {
    return { command: 'init' };
  }

  const configPath = args[0] || CONFIG_FILE;

  return {
    command: 'run',
    configPath
  };
}

function showHelp() {
  console.log(`
Batch Resume Generation Tool

Usage:
  npm run batch [config-file]       Generate multiple resumes from config
  npm run batch init                Create sample batch-config.json

Examples:
  npm run batch                     # Uses batch-config.json
  npm run batch my-config.json      # Uses custom config
  npm run batch init                # Create sample config

Config File Format (batch-config.json):
  {
    "jobs": [
      {
        "resume": "sampath/base",
        "theme": "elegant",
        "format": "pdf"
      },
      {
        "resume": "sampath/walmart",
        "theme": "macchiato",
        "format": "pdf"
      }
    ]
  }

Description:
  Generate multiple resume/theme/format combinations in one command.
  Useful for preparing resumes for different applications.
  `);
}

function createSampleConfig() {
  const sampleConfig = {
    jobs: [
      {
        resume: "sampath/base",
        theme: "elegant",
        format: "pdf",
        description: "Base resume with elegant theme"
      },
      {
        resume: "sampath/walmart",
        theme: "macchiato",
        format: "pdf",
        description: "Walmart-specific resume"
      },
      {
        resume: "sampath/snowflake",
        theme: "flat",
        format: "pdf",
        description: "Snowflake-specific resume"
      },
      {
        resume: "sindhu/base",
        theme: "professional",
        format: "pdf",
        description: "Sindhu's resume"
      }
    ]
  };

  if (fs.existsSync(CONFIG_FILE)) {
    console.log(`\n⚠️  ${CONFIG_FILE} already exists`);
    console.log(`   Delete it first or use a different filename\n`);
    process.exit(1);
  }

  fs.writeFileSync(CONFIG_FILE, JSON.stringify(sampleConfig, null, 2));

  console.log(`\n✅ Created ${CONFIG_FILE}\n`);
  console.log(`   Edit the config file and run: npm run batch\n`);
}

function loadConfig(configPath) {
  if (!fs.existsSync(configPath)) {
    console.error(`❌ Config file not found: ${configPath}`);
    console.error(`   Create one with: npm run batch init\n`);
    process.exit(1);
  }

  try {
    const config = JSON.parse(fs.readFileSync(configPath, 'utf8'));

    if (!config.jobs || !Array.isArray(config.jobs)) {
      console.error(`❌ Invalid config: must have 'jobs' array`);
      process.exit(1);
    }

    return config;
  } catch (error) {
    console.error(`❌ Failed to parse config: ${error.message}`);
    process.exit(1);
  }
}

function validateJob(job, index) {
  if (!job.resume) {
    console.error(`❌ Job ${index + 1}: missing 'resume' field`);
    return false;
  }

  const resumeFile = path.join(RESUMES_DIR, `${job.resume}.json`);
  if (!fs.existsSync(resumeFile)) {
    console.error(`❌ Job ${index + 1}: resume not found: ${job.resume}`);
    return false;
  }

  job.theme = job.theme || 'macchiato';
  job.format = job.format || 'pdf';

  return true;
}

function generateResume(job) {
  const generateScript = path.join(__dirname, 'generate.js');

  try {
    execSync(
      `node "${generateScript}" ${job.resume} --theme ${job.theme} --format ${job.format}`,
      {
        stdio: 'inherit',
        cwd: process.cwd()
      }
    );
    return true;
  } catch (error) {
    return false;
  }
}

function runBatch(configPath) {
  const config = loadConfig(configPath);

  console.log(`\n📦 Batch Resume Generation\n`);
  console.log(`   Config: ${configPath}`);
  console.log(`   Jobs:   ${config.jobs.length}\n`);

  // Validate all jobs first
  console.log(`🔍 Validating jobs...\n`);
  const validJobs = [];

  for (let i = 0; i < config.jobs.length; i++) {
    const job = config.jobs[i];
    const description = job.description || `${job.resume} (${job.theme || 'macchiato'})`;

    process.stdout.write(`   ${(i + 1).toString().padStart(2)}. ${description.padEnd(50)} `);

    if (validateJob(job, i)) {
      console.log('✅');
      validJobs.push({ ...job, index: i + 1, description });
    } else {
      console.log('❌');
    }
  }

  if (validJobs.length === 0) {
    console.log(`\n❌ No valid jobs to run\n`);
    process.exit(1);
  }

  if (validJobs.length < config.jobs.length) {
    console.log(`\n⚠️  Skipping ${config.jobs.length - validJobs.length} invalid job(s)\n`);
  }

  // Generate resumes
  console.log(`\n🚀 Generating ${validJobs.length} resume(s)...\n`);

  const results = [];
  for (const job of validJobs) {
    console.log(`\n${'='.repeat(70)}`);
    console.log(`📄 Job ${job.index}: ${job.description}`);
    console.log('='.repeat(70));

    const success = generateResume(job);
    results.push({ job, success });
  }

  // Summary
  console.log(`\n${'='.repeat(70)}`);
  console.log(`📊 Batch Summary`);
  console.log('='.repeat(70));

  const successful = results.filter(r => r.success).length;
  const failed = results.filter(r => !r.success).length;

  console.log(`\n   Total:      ${results.length}`);
  console.log(`   Successful: ${successful}`);
  console.log(`   Failed:     ${failed}\n`);

  if (failed > 0) {
    console.log(`❌ Some jobs failed\n`);
    process.exit(1);
  } else {
    console.log(`✅ All jobs completed successfully!\n`);
  }
}

function main() {
  const config = parseArgs();

  if (config.command === 'init') {
    createSampleConfig();
  } else {
    runBatch(config.configPath);
  }
}

main();
