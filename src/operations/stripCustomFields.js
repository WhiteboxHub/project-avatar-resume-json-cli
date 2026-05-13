#!/usr/bin/env node

const fs = require('fs');

/**
 * Strip custom_fields from resume before passing to themes
 * Themes expect standard JSON Resume schema only
 */
function stripCustomFields(resume) {
  const cleaned = { ...resume };
  delete cleaned.custom_fields;
  return cleaned;
}

/**
 * Load resume and strip custom fields
 */
function loadAndStrip(resumePath) {
  const resume = JSON.parse(fs.readFileSync(resumePath, 'utf8'));
  return stripCustomFields(resume);
}

module.exports = { stripCustomFields, loadAndStrip };

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 1) {
    console.log('Usage: node stripCustomFields.js <resumePath>');
    process.exit(1);
  }

  const [resumePath] = args;
  const cleaned = loadAndStrip(resumePath);
  console.log(JSON.stringify(cleaned, null, 2));
}
