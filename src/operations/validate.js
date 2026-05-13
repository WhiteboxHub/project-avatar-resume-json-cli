#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');

function parseArgs() {
  const args = process.argv.slice(2);

  if (args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
  }

  if (args.length === 0 || args[0] === 'all') {
    return { mode: 'all' };
  }

  return {
    mode: 'specific',
    resumePath: args[0]
  };
}

function showHelp() {
  console.log(`
Resume Validation Tool

Usage:
  npm run validate-all              Validate all resumes
  npm run validate-all all          Validate all resumes
  npm run validate-all <person/variant>   Validate specific resume

Examples:
  npm run validate-all
  npm run validate-all sampath/walmart
  npm run validate-all sindhu/base

Description:
  Validates resume(s) against JSON Resume schema.
  Catches errors before generation.
  `);
}

function findAllResumes() {
  const resumes = [];
  const persons = fs.readdirSync(RESUMES_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  persons.forEach(person => {
    const personDir = path.join(RESUMES_DIR, person);
    const files = fs.readdirSync(personDir)
      .filter(file => file.endsWith('.json'));

    files.forEach(file => {
      const variant = file.replace('.json', '');
      resumes.push({
        path: `${person}/${variant}`,
        fullPath: path.join(personDir, file)
      });
    });
  });

  return resumes;
}

function validateResume(resumePath, fullPath) {
  try {
    execSync(`resume validate --resume "${fullPath}"`, {
      stdio: 'pipe',
      cwd: process.cwd()
    });
    return { success: true };
  } catch (error) {
    return {
      success: false,
      error: error.stdout ? error.stdout.toString() : error.message
    };
  }
}

function validateAll() {
  const resumes = findAllResumes();

  console.log(`\n🔍 Validating ${resumes.length} resumes...\n`);

  const results = resumes.map(resume => {
    process.stdout.write(`   ${resume.path.padEnd(30)} `);
    const result = validateResume(resume.path, resume.fullPath);

    if (result.success) {
      console.log('✅');
      return { ...resume, success: true };
    } else {
      console.log('❌');
      return { ...resume, success: false, error: result.error };
    }
  });

  const failed = results.filter(r => !r.success);
  const passed = results.filter(r => r.success);

  console.log(`\n📊 Results:`);
  console.log(`   Passed: ${passed.length}`);
  console.log(`   Failed: ${failed.length}`);

  if (failed.length > 0) {
    console.log(`\n❌ Failures:\n`);
    failed.forEach(result => {
      console.log(`   ${result.path}:`);
      const errorLines = result.error.split('\n').filter(line => line.trim());
      errorLines.forEach(line => {
        console.log(`     ${line}`);
      });
      console.log('');
    });
    process.exit(1);
  } else {
    console.log(`\n✅ All resumes are valid!\n`);
  }
}

function validateOne(resumePath) {
  const fullPath = path.join(RESUMES_DIR, `${resumePath}.json`);

  if (!fs.existsSync(fullPath)) {
    console.error(`❌ Error: Resume not found at ${resumePath}`);
    console.error(`   Expected: ${fullPath}`);
    process.exit(1);
  }

  console.log(`\n🔍 Validating ${resumePath}...\n`);

  const result = validateResume(resumePath, fullPath);

  if (result.success) {
    console.log(`✅ Resume is valid!\n`);
  } else {
    console.log(`❌ Validation failed:\n`);
    console.log(result.error);
    console.log('');
    process.exit(1);
  }
}

function main() {
  const config = parseArgs();

  if (config.mode === 'all') {
    validateAll();
  } else {
    validateOne(config.resumePath);
  }
}

main();
