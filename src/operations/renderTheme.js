#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { stripCustomFields } = require('./stripCustomFields');

// Direct theme renderers for problematic themes
function renderTheme(resumePath, theme) {
  let resume = JSON.parse(fs.readFileSync(resumePath, 'utf8'));

  // Strip custom_fields before rendering (themes don't understand them)
  resume = stripCustomFields(resume);

  let themeModule;
  let themePath;

  // Try to load theme
  try {
    themePath = path.join(__dirname, '..', '..', 'node_modules', `jsonresume-theme-${theme}`);
    themeModule = require(themePath);
  } catch (error) {
    console.error(`Error loading theme ${theme}:`, error.message);
    return null;
  }

  // Check if theme has render function
  if (typeof themeModule.render !== 'function') {
    console.error(`Theme ${theme} does not export a render function`);
    return null;
  }

  try {
    return themeModule.render(resume);
  } catch (error) {
    console.error(`Error rendering theme ${theme}:`, error.message);
    return null;
  }
}

// Export for use in generate.js
module.exports = { renderTheme };

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 2) {
    console.log('Usage: node renderTheme.js <resumePath> <theme>');
    process.exit(1);
  }

  const [resumePath, theme] = args;
  const html = renderTheme(resumePath, theme);

  if (html) {
    console.log(html);
  } else {
    process.exit(1);
  }
}
