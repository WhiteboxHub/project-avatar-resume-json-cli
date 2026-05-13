#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');
const TEMPLATE_FILE = path.join(__dirname, '..', 'templates', 'resume-template.json');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

function parseArgs() {
  const args = process.argv.slice(2);

  if (args[0] === '--help' || args[0] === '-h' || args.length === 0) {
    showHelp();
    process.exit(0);
  }

  const resumePath = args[0];

  // Validate input to prevent directory traversal
  if (!resumePath || typeof resumePath !== 'string') {
    console.error('❌ Error: Invalid resume path');
    process.exit(1);
  }

  if (resumePath.includes('..') || resumePath.startsWith('/') || resumePath.includes('~')) {
    console.error('❌ Error: Invalid resume path - path traversal not allowed');
    process.exit(1);
  }

  const flags = {
    fromExisting: null,
    interactive: args.includes('--interactive') || args.includes('-i'),
    copyCustomFields: args.includes('--copy-custom-fields')
  };

  // Check for --from flag
  const fromIndex = args.indexOf('--from');
  if (fromIndex !== -1 && args[fromIndex + 1]) {
    const fromPath = args[fromIndex + 1];
    // Validate --from path
    if (fromPath.includes('..') || fromPath.startsWith('/') || fromPath.includes('~')) {
      console.error('❌ Error: Invalid --from path - path traversal not allowed');
      process.exit(1);
    }
    flags.fromExisting = fromPath;
  }

  return { resumePath, ...flags };
}

function showHelp() {
  console.log(`
Resume Initialization Tool

Usage:
  npm run init <person/variant> [options]

Options:
  --interactive, -i           Interactive mode with prompts
  --from <person/variant>     Copy from existing resume
  --copy-custom-fields        Copy custom_fields from source (with --from)
  --help, -h                  Show this help

Examples:
  # Create new resume with template
  npm run init john/base

  # Create from existing resume
  npm run init sampath/google --from sampath/base

  # Copy custom fields too
  npm run init sampath/amazon --from sampath/base --copy-custom-fields

  # Interactive mode
  npm run init jane/base --interactive

Description:
  Creates a new resume with JSON Resume structure and custom_fields
  for application automation (EEO, legal, technical screening, etc.)
  `);
}

function loadTemplate() {
  try {
    return JSON.parse(fs.readFileSync(TEMPLATE_FILE, 'utf8'));
  } catch (error) {
    console.error('❌ Error loading template:', error.message);
    process.exit(1);
  }
}

function loadExisting(resumePath) {
  const fullPath = path.join(RESUMES_DIR, `${resumePath}.json`);

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Resume not found: ${resumePath}`);
    process.exit(1);
  }

  try {
    return JSON.parse(fs.readFileSync(fullPath, 'utf8'));
  } catch (error) {
    console.error('❌ Error loading resume:', error.message);
    process.exit(1);
  }
}

function ensureDirectory(resumePath) {
  const parts = resumePath.split('/');
  if (parts.length < 2) {
    console.error('❌ Resume path must be in format: person/variant');
    process.exit(1);
  }

  const [person] = parts;
  const personDir = path.join(RESUMES_DIR, person);

  if (!fs.existsSync(personDir)) {
    fs.mkdirSync(personDir, { recursive: true });
  }

  return path.join(RESUMES_DIR, `${resumePath}.json`);
}

async function interactiveSetup(resume) {
  console.log('\n📋 Interactive Resume Setup\n');
  console.log('Press Enter to skip a field\n');

  // Basics
  const name = await question('Full Name: ');
  if (name) resume.basics.name = name;

  const email = await question('Email: ');
  if (email) resume.basics.email = email;

  const label = await question('Title/Label (e.g., "Senior Software Engineer"): ');
  if (label) resume.basics.label = label;

  // Custom fields - EEO
  console.log('\n--- EEO Information (Optional, for automation) ---');
  const gender = await question('Gender (male/female/non-binary/decline): ');
  if (gender) resume.custom_fields.eeo.gender = gender;

  const ethnicity = await question('Ethnicity (asian/white/black/hispanic/other/decline): ');
  if (ethnicity) resume.custom_fields.eeo.ethnicity = ethnicity;

  // Legal
  console.log('\n--- Legal / Work Authorization ---');
  const workAuth = await question('Authorized to work in US? (yes/no) [yes]: ');
  resume.custom_fields.legal.work_auth_us = workAuth !== 'no';

  const sponsorship = await question('Require sponsorship now? (yes/no) [no]: ');
  resume.custom_fields.legal.sponsorship_required_now = sponsorship === 'yes';

  // Technical
  console.log('\n--- Technical Screening (Years of experience) ---');
  const yearsLLM = await question('Years with LLMs: ');
  if (yearsLLM) resume.custom_fields.technical_screening.years_llm = parseInt(yearsLLM) || 0;

  const yearsPython = await question('Years with Python: ');
  if (yearsPython) resume.custom_fields.technical_screening.years_python = parseInt(yearsPython) || 0;

  return resume;
}

function updateMetadata(resume) {
  const now = new Date().toISOString().split('T')[0];
  if (!resume.custom_fields.metadata.created_date) {
    resume.custom_fields.metadata.created_date = now;
  }
  resume.custom_fields.metadata.last_updated = now;
  return resume;
}

async function createResume(resumePath, options) {
  const outputPath = ensureDirectory(resumePath);

  // Check if file exists
  if (fs.existsSync(outputPath)) {
    const overwrite = await question(`\n⚠️  Resume exists at ${resumePath}. Overwrite? (yes/no) [no]: `);
    if (overwrite !== 'yes') {
      console.log('\n❌ Cancelled\n');
      process.exit(0);
    }
  }

  let resume;

  // Load source
  if (options.fromExisting) {
    console.log(`\n📄 Loading from ${options.fromExisting}...`);
    resume = loadExisting(options.fromExisting);

    // Remove custom fields unless specifically copying them
    if (!options.copyCustomFields && resume.custom_fields) {
      console.log('   Removing custom_fields from source (use --copy-custom-fields to keep)');
      const template = loadTemplate();
      resume.custom_fields = template.custom_fields;
    }
  } else {
    console.log('\n📄 Creating from template...');
    resume = loadTemplate();
  }

  // Interactive setup
  if (options.interactive) {
    resume = await interactiveSetup(resume);
  }

  // Update metadata
  resume = updateMetadata(resume);

  // Write file
  fs.writeFileSync(outputPath, JSON.stringify(resume, null, 2));

  console.log(`\n✅ Resume created: ${resumePath}`);
  console.log(`   File: ${outputPath}`);
  console.log(`\nNext steps:`);
  console.log(`   1. Edit the file: ${outputPath}`);
  console.log(`   2. Validate: npm run validate-all ${resumePath}`);
  console.log(`   3. Generate PDF: npm run generate ${resumePath}\n`);

  rl.close();
}

async function main() {
  const config = parseArgs();

  try {
    await createResume(config.resumePath, config);
  } catch (error) {
    console.error('\n❌ Error:', error.message);
    rl.close();
    process.exit(1);
  }
}

main();
