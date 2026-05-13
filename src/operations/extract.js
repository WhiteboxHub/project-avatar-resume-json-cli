#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');

function parseArgs() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(args.length === 0 ? 1 : 0);
  }

  const resumePath = args[0];
  const field = args[1] || 'custom_fields';
  const format = args.includes('--json') ? 'json' : 'pretty';

  return { resumePath, field, format };
}

function showHelp() {
  console.log(`
Resume Field Extraction Tool

Usage:
  npm run extract <person/variant> [field] [options]

Arguments:
  person/variant    Resume to extract from
  field             Field to extract (default: custom_fields)

Options:
  --json           Output as compact JSON (for automation)
  --help, -h       Show this help

Examples:
  # Extract all custom fields
  npm run extract sampath/base

  # Extract specific field
  npm run extract sampath/base custom_fields.eeo
  npm run extract sampath/base custom_fields.legal
  npm run extract sampath/base custom_fields.technical_screening

  # Extract for automation (compact JSON)
  npm run extract sampath/base --json

  # Extract standard fields
  npm run extract sampath/base basics.name
  npm run extract sampath/base basics.email

Field Paths:
  custom_fields                    All custom fields
  custom_fields.eeo                EEO information
  custom_fields.legal              Legal/work authorization
  custom_fields.technical_screening Technical experience
  custom_fields.application_logistics  Application details
  custom_fields.metadata           Metadata
  basics.name                      Name
  basics.email                     Email
  basics.phone                     Phone
  `);
}

function loadResume(resumePath) {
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

function getNestedField(obj, path) {
  return path.split('.').reduce((current, key) => {
    return current?.[key];
  }, obj);
}

function extractField(resumePath, fieldPath, format) {
  const resume = loadResume(resumePath);
  const value = getNestedField(resume, fieldPath);

  if (value === undefined) {
    console.error(`❌ Field not found: ${fieldPath}`);
    process.exit(1);
  }

  if (format === 'json') {
    console.log(JSON.stringify(value));
  } else {
    console.log(JSON.stringify(value, null, 2));
  }
}

function main() {
  const config = parseArgs();
  extractField(config.resumePath, config.field, config.format);
}

main();
