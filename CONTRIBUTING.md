# Contributing to Resume JSON CLI

Thank you for your interest in contributing! This guide will help you get started.

## Ways to Contribute

1. **Report bugs** - Open an issue with reproduction steps
2. **Suggest features** - Describe use case and benefits
3. **Improve documentation** - Fix typos, clarify instructions
4. **Submit code** - Bug fixes, new features, tests
5. **Add themes** - Create or fix resume themes
6. **Share use cases** - How you use the tool

---

## Getting Started

### 1. Fork and Clone

```bash
# Fork the repository on GitHub, then:
git clone https://github.com/YOUR-USERNAME/project-avatar-resume-json-cli
cd project-avatar-resume-json-cli

# Add upstream remote
git remote add upstream https://github.com/WhiteboxHub/project-avatar-resume-json-cli
```

### 2. Install Dependencies

```bash
# Install resume-cli globally
npm install -g resume-cli

# Install project dependencies
npm install
```

### 3. Create a Branch

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-description
```

---

## Development Workflow

### Testing Your Changes

**Test with example resume:**
```bash
npm run generate thomas/base
```

**Test new features:**
```bash
# Create test resume
npm run init test/mytest

# Edit src/resumes/test/mytest.json

# Test your feature
npm run generate test/mytest
```

**Validate all resumes:**
```bash
npm run validate-all
```

### Code Style

- Use Node.js best practices
- Keep functions small and focused
- Add helpful comments for complex logic
- Follow existing code formatting
- Include error handling

**Example:**
```javascript
function generateResume(resumePath, theme, format) {
  // Validate inputs
  if (!resumePath) {
    throw new Error('Resume path is required');
  }
  
  // Load and process
  const resume = loadResume(resumePath);
  
  // Handle errors gracefully
  try {
    return exportResume(resume, theme, format);
  } catch (error) {
    console.error(`Failed to generate: ${error.message}`);
    process.exit(1);
  }
}
```

### File Organization

```
project-avatar-resume-json-cli/
├── src/
│   ├── operations/          # CLI commands
│   │   ├── generate.js      # PDF/HTML generation
│   │   ├── batch.js         # Batch processing
│   │   ├── diff.js          # Resume comparison
│   │   └── ...
│   ├── themes/              # Custom theme renderers
│   ├── templates/           # Resume templates
│   └── resumes/            # Example resumes
├── output/                  # Generated files (gitignored)
└── docs/                    # Documentation (*.md files)
```

---

## Types of Contributions

### Bug Fixes

**Before submitting:**
1. Check if issue already exists
2. Verify it's reproducible
3. Test your fix with multiple resumes/themes

**Commit message:**
```
fix: resolve PDF generation error with academic theme

- Add error handling for missing font files
- Fallback to default font if custom font fails
- Add test case for font loading

Fixes #123
```

---

### New Features

**Before implementing:**
1. Open an issue to discuss the feature
2. Get feedback on approach
3. Ensure it fits project scope

**Feature checklist:**
- [ ] Implements feature completely
- [ ] Includes help text (`--help`)
- [ ] Updates relevant documentation
- [ ] Works with existing resume formats
- [ ] Handles errors gracefully
- [ ] Tests with multiple themes

**Example feature: Add JSON validation**
```bash
# File: src/operations/validate-json.js

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function validateJSON(resumePath) {
  // Implementation
}

// Help text
function showHelp() {
  console.log(`
Resume JSON Validator

Usage:
  npm run validate-json <person/variant>

Description:
  Validates JSON syntax before schema validation.
  `);
}
```

Update `package.json`:
```json
{
  "scripts": {
    "validate-json": "node src/operations/validate-json.js"
  }
}
```

Update documentation.

---

### Documentation

**Types of doc improvements:**
- Fix typos or grammar
- Add examples
- Clarify confusing sections
- Update outdated information
- Add troubleshooting tips

**Docs to update when adding features:**
- `README.md` - Main documentation
- `QUICK-REFERENCE.md` - Command cheat sheet
- Relevant guides (`SETUP.md`, etc.)

---

### Themes

**Adding a new theme:**

1. **Test if theme works with resume-cli:**
```bash
npm install jsonresume-theme-yourtheme
resume export --theme yourtheme --resume src/resumes/thomas/base.json output/test.pdf
```

2. **If it works, add to package.json:**
```json
{
  "dependencies": {
    "jsonresume-theme-yourtheme": "^1.0.0"
  }
}
```

3. **Add to available themes list:**
```javascript
// src/operations/generate.js
const AVAILABLE_THEMES = [
  'academic',
  'classy',
  'elegant',
  'yourtheme',  // Add here
  // ...
];
```

4. **Test generation:**
```bash
npm run generate thomas/base -- --theme yourtheme
```

5. **Update documentation:**
- Add to `WORKING-THEMES-GUIDE.md`
- Update theme count in `README.md`

**If theme requires custom rendering (Puppeteer):**

1. Create renderer:
```javascript
// src/themes/yourtheme.js
const React = require('react');
const ReactDOMServer = require('react-dom/server');

function render(resume) {
  // Your theme implementation
  return ReactDOMServer.renderToStaticMarkup(<YourTheme resume={resume} />);
}

module.exports = { render };
```

2. Add to Puppeteer themes list:
```javascript
// src/operations/generate.js
const PUPPETEER_THEMES = ['academic', 'stackoverflow', 'classy', 'yourtheme'];
```

3. Test with Puppeteer:
```bash
npm run generate thomas/base -- --theme yourtheme
```

---

## Pull Request Process

### 1. Prepare Your PR

**Checklist:**
- [ ] Code works and is tested
- [ ] Documentation updated
- [ ] Commit messages are clear
- [ ] No merge conflicts
- [ ] Follows existing code style

### 2. Create Pull Request

**Title format:**
- `feat: add batch generation support`
- `fix: resolve theme loading error`
- `docs: update installation guide`
- `chore: update dependencies`

**Description template:**
```markdown
## Description
Brief description of changes.

## Motivation
Why is this change needed?

## Changes
- List of specific changes
- Include file changes

## Testing
How was this tested?

## Screenshots
If UI/output changes, include before/after.

## Checklist
- [ ] Documentation updated
- [ ] Tested with multiple resumes/themes
- [ ] No breaking changes (or documented)
```

### 3. Review Process

- Maintainers will review within 1 week
- Address feedback in new commits
- Once approved, PR will be merged
- Your contribution will be credited

---

## Coding Guidelines

### Error Handling

Always handle errors gracefully:

```javascript
// Good
try {
  const resume = JSON.parse(fs.readFileSync(path, 'utf8'));
  return resume;
} catch (error) {
  console.error(`❌ Error: Failed to load resume at ${path}`);
  console.error(`   ${error.message}`);
  process.exit(1);
}

// Bad
const resume = JSON.parse(fs.readFileSync(path, 'utf8'));
```

### User-Friendly Messages

Use clear, helpful error messages:

```javascript
// Good
console.error(`❌ Error: Resume not found at ${resumePath}`);
console.error(`   Expected: ${fullPath}`);
console.error(`   Run 'npm run list' to see available resumes`);

// Bad
console.error('File not found');
```

### CLI Help Text

Every command should have `--help`:

```javascript
function showHelp() {
  console.log(`
Command Name

Usage:
  npm run command <args> [options]

Options:
  --flag, -f <value>    Description

Examples:
  npm run command example/path
  npm run command example/path --flag value

Description:
  Detailed description of what command does.
  `);
}
```

---

## Testing

Currently, the project has no automated tests. **We welcome testing contributions!**

### Manual Testing

Test your changes with:

1. **Example resumes:**
```bash
npm run generate thomas/base
```

2. **Multiple themes:**
```bash
for theme in elegant flat macchiato; do
  npm run generate thomas/base -- --theme $theme
done
```

3. **Edge cases:**
- Empty sections
- Missing optional fields
- Long text values
- Special characters

### Future: Automated Testing

We plan to add:
- Jest for unit tests
- Integration tests for commands
- PDF validation tests

**To contribute:**
1. Set up Jest
2. Write tests for core functions
3. Add to CI/CD pipeline

---

## Documentation Standards

### Markdown Style

- Use ATX-style headers (`#`, `##`, `###`)
- Include code fences with language: ` ```bash `, ` ```json `
- Use tables for comparisons
- Add horizontal rules (`---`) between major sections

### Example Format

```markdown
## Feature Name

Brief description.

### Usage

\```bash
npm run command args
\```

### Options

| Option | Description | Default |
|--------|-------------|---------|
| --flag | What it does | value |

### Examples

\```bash
npm run command example
\```

---
```

---

## Issue Reporting

### Bug Reports

Include:
- **Description** - What went wrong?
- **Steps to reproduce** - How to trigger the bug?
- **Expected behavior** - What should happen?
- **Actual behavior** - What actually happened?
- **Environment** - OS, Node version, npm version
- **Logs** - Full error messages

**Template:**
```markdown
**Bug Description:**
PDF generation fails with academic theme.

**Steps to Reproduce:**
1. Run `npm run generate sampath/base -- --theme academic`
2. See error

**Expected:**
PDF generates successfully.

**Actual:**
Error: Cannot find module 'eb-garamond'

**Environment:**
- OS: macOS 14.2
- Node: v18.16.0
- npm: 9.8.1

**Logs:**
[Full error output here]
```

### Feature Requests

Include:
- **Use case** - Why do you need this?
- **Proposed solution** - How should it work?
- **Alternatives** - What are other options?
- **Additional context** - Examples, mockups

---

## Community Guidelines

### Be Respectful

- Treat others with respect
- Welcome newcomers
- Provide constructive feedback
- Assume good intentions

### Be Helpful

- Answer questions when you can
- Share your use cases
- Help test features
- Review pull requests

### Be Patient

- Maintainers are volunteers
- Reviews take time
- Not all features may be accepted
- Some bugs are complex

---

## Questions?

- **General questions:** Open a [GitHub Discussion](https://github.com/WhiteboxHub/project-avatar-resume-json-cli/discussions)
- **Bug reports:** Open an [Issue](https://github.com/WhiteboxHub/project-avatar-resume-json-cli/issues)
- **Security issues:** Email maintainers directly

---

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

## Thank You!

Every contribution, no matter how small, helps make this project better. Thank you for taking the time to contribute! 🎉
