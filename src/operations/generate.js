#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const { stripCustomFields } = require('./stripCustomFields');

const RESUMES_DIR = path.join(__dirname, '..', 'resumes');
const OUTPUT_DIR = path.join(__dirname, '..', '..', 'output');
const TEMP_DIR = path.join(__dirname, '..', '..', '.temp');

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

// Themes that need custom rendering with Puppeteer
const PUPPETEER_THEMES = ['academic', 'stackoverflow', 'classy'];

function parseArgs() {
  const args = process.argv.slice(2);

  if (args.length === 0 || args[0] === '--help' || args[0] === '-h') {
    showHelp();
    process.exit(0);
  }

  if (args[0] === 'list') {
    return { command: 'list' };
  }

  // Expected format: sampath/walmart --theme elegant --format pdf
  const resumePath = args[0];
  const options = {
    theme: null, // Will be set from meta.theme or default to 'macchiato'
    format: 'pdf'
  };

  for (let i = 1; i < args.length; i += 2) {
    const flag = args[i];
    const value = args[i + 1];

    if (flag === '--theme' || flag === '-t') {
      options.theme = value;
    } else if (flag === '--format' || flag === '-f') {
      options.format = value;
    }
  }

  return {
    command: 'generate',
    resumePath,
    ...options
  };
}

function showHelp() {
  console.log(`
Resume Generator CLI

Usage:
  npm run generate <person/variant> [options]
  npm run generate list

Commands:
  generate <person/variant>    Generate resume from specified path
  list                         List all available resumes and themes

Options:
  --theme, -t <theme>         Theme to use (overrides meta.theme in JSON)
  --format, -f <format>       Output format: pdf or html (default: pdf)

Theme Selection Priority:
  1. --theme flag (if provided)
  2. meta.theme field in resume JSON
  3. macchiato (default)

Examples:
  npm run generate thomas/base                                    # Uses meta.theme from JSON
  npm run generate sampath/walmart -- --theme elegant --format pdf
  npm run generate sindhu/base -- --theme macchiato --format html
  npm run generate list

Available themes:
  ${AVAILABLE_THEMES.join(', ')}
  `);
}

function listResumes() {
  console.log('\n📄 Available Resumes:\n');

  const persons = fs.readdirSync(RESUMES_DIR, { withFileTypes: true })
    .filter(dirent => dirent.isDirectory())
    .map(dirent => dirent.name);

  persons.forEach(person => {
    const personDir = path.join(RESUMES_DIR, person);
    const variants = fs.readdirSync(personDir)
      .filter(file => file.endsWith('.json'))
      .map(file => file.replace('.json', ''));

    console.log(`  ${person}/`);
    variants.forEach(variant => {
      console.log(`    - ${person}/${variant}`);
    });
  });

  console.log(`\n🎨 Available Themes:\n`);
  AVAILABLE_THEMES.forEach(theme => {
    console.log(`  - ${theme}`);
  });

  console.log('');
}

function findResumeFile(resumePath) {
  // Validate input to prevent directory traversal
  if (!resumePath || typeof resumePath !== 'string') {
    console.error(`❌ Error: Invalid resume path`);
    process.exit(1);
  }

  // Check for directory traversal attempts
  if (resumePath.includes('..') || resumePath.startsWith('/') || resumePath.includes('~')) {
    console.error(`❌ Error: Invalid resume path - path traversal not allowed`);
    process.exit(1);
  }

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

function generateOutputPath(resumePath, theme, format) {
  const timestamp = new Date().toISOString().split('T')[0];
  const sanitizedPath = resumePath.replace('/', '-');
  const filename = `${sanitizedPath}-${theme}-${timestamp}.${format}`;

  if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  }

  return path.join(OUTPUT_DIR, filename);
}

function generateResume(resumePath, theme, format) {
  const resumeFile = findResumeFile(resumePath);

  // Load resume to check for meta.theme if theme not specified
  const resume = JSON.parse(fs.readFileSync(resumeFile, 'utf8'));

  if (!theme && resume.meta?.theme) {
    theme = resume.meta.theme;
    console.log(`\n🎨 Using theme from meta.theme: ${theme}`);
  } else if (!theme) {
    theme = 'macchiato';
  }

  validateTheme(theme);

  const outputPath = generateOutputPath(resumePath, theme, format);

  console.log(`\n🚀 Generating Resume...`);
  console.log(`   Input:  ${resumePath}`);
  console.log(`   Theme:  ${theme}`);
  console.log(`   Format: ${format}`);
  console.log(`   Output: ${path.relative(process.cwd(), outputPath)}\n`);

  // Create temp directory if needed
  if (!fs.existsSync(TEMP_DIR)) {
    fs.mkdirSync(TEMP_DIR, { recursive: true });
  }

  // Strip custom_fields for validation and generation (resume already loaded above)
  const cleanedResume = stripCustomFields(resume);
  const tempResumeFile = path.join(TEMP_DIR, `${path.basename(resumeFile)}`);
  fs.writeFileSync(tempResumeFile, JSON.stringify(cleanedResume, null, 2));

  try {
    // Validate using stripped version
    console.log('📋 Validating schema...');
    execSync(`resume validate --resume ${JSON.stringify(tempResumeFile)}`, {
      stdio: 'inherit',
      cwd: process.cwd()
    });

    // Check if this theme needs Puppeteer rendering (use temp file)
    if (PUPPETEER_THEMES.includes(theme) && format === 'pdf') {
      console.log('\n📦 Using custom Puppeteer renderer...');
      const generatePDFPath = path.join(__dirname, 'generatePDF.js');
      execSync(
        `node ${JSON.stringify(generatePDFPath)} ${JSON.stringify(tempResumeFile)} ${theme} ${JSON.stringify(outputPath)}`,
        {
          stdio: 'inherit',
          cwd: process.cwd()
        }
      );
    } else if (PUPPETEER_THEMES.includes(theme) && format === 'html') {
      // For HTML, use direct rendering (use temp file)
      console.log('\n📦 Using custom HTML renderer...');
      const renderThemePath = path.join(__dirname, 'renderTheme.js');
      execSync(
        `node ${JSON.stringify(renderThemePath)} ${JSON.stringify(tempResumeFile)} ${theme} > ${JSON.stringify(outputPath)}`,
        {
          stdio: 'inherit',
          cwd: process.cwd(),
          shell: true
        }
      );
      console.log(`✅ HTML generated: ${outputPath}`);
    } else {
      // Use standard resume-cli export (use temp file)
      console.log('\n📦 Exporting...');
      execSync(
        `resume export --resume ${JSON.stringify(tempResumeFile)} --theme ${theme} --format ${format} ${JSON.stringify(outputPath)}`,
        {
          stdio: 'inherit',
          cwd: process.cwd()
        }
      );
    }

    console.log(`\n✅ Success! Generated: ${path.relative(process.cwd(), outputPath)}\n`);
  } catch (error) {
    console.error('\n❌ Generation failed\n');
    process.exit(1);
  } finally {
    // Always clean up temp file
    if (fs.existsSync(tempResumeFile)) {
      fs.unlinkSync(tempResumeFile);
    }
  }
}

function main() {
  const config = parseArgs();

  if (config.command === 'list') {
    listResumes();
  } else if (config.command === 'generate') {
    generateResume(config.resumePath, config.theme, config.format);
  }
}

main();
