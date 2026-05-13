# Resume JSON

Create and manage multiple resume versions using JSON Resume format with various themes. **Now with custom fields for application automation!**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE.md)
[![Node.js](https://img.shields.io/badge/node-%3E%3D14-brightgreen.svg)](https://nodejs.org/)

**Quick Links:**
- 📖 [Setup Guide](SETUP.md) - First-time setup
- 🚀 [Quick Reference](QUICK-REFERENCE.md) - Command cheat sheet
- 🎨 [Theme Guide](WORKING-THEMES-GUIDE.md) - Theme recommendations
- 🤖 [Custom Fields](CUSTOM-FIELDS-GUIDE.md) - Automation reference
- 🎯 [Meta Attributes](META-ATTRIBUTES.md) - Theme auto-selection
- 🤝 [Contributing](CONTRIBUTING.md) - How to contribute

## About

Manage multiple resume variants (base, company-specific) in JSON format and export to PDF/HTML using [JSON Resume](https://jsonresume.org/schema/) standard.

**NEW:** Store automation data (EEO, work authorization, technical screening, etc.) in `custom_fields` - automatically stripped from PDFs but available for job application automation.

## Directory Structure

```
resume-json/
├── src/
│   ├── resumes/              # Resume data organized by person
│   │   ├── thomas/           # Example user
│   │   │   └── base.json     # Base resume
│   │   └── yourname/         # Your resumes (gitignored by default)
│   │       ├── base.json     # Base resume
│   │       └── company.json  # Company-specific variant
│   ├── templates/            # Resume template with custom fields
│   │   └── resume-template.json
│   └── operations/           # CLI tools
│       ├── init.js           # Create new resumes
│       ├── extract.js        # Extract custom fields
│       ├── generate.js       # Generate PDFs/HTML
│       ├── diff.js           # Compare resumes
│       ├── validate.js       # Validate resumes
│       ├── preview.js        # Live preview
│       └── batch.js          # Batch generation
├── output/                   # Generated PDFs/HTMLs (gitignored)
└── package.json
```

## Features

- ✅ **Multiple Resume Variants** - Maintain base and company-specific versions
- ✅ **9 Working Themes** - Professional, modern, academic styles
- ✅ **Custom Fields** - Store automation data (EEO, work auth, technical screening)
- ✅ **Auto Theme Detection** - Set preferred theme with `meta.theme`
- ✅ **Batch Generation** - Generate multiple resumes at once
- ✅ **Live Preview** - Preview with auto-reload
- ✅ **Diff Tool** - Compare resume variants
- ✅ **Automation Ready** - Extract fields for Selenium/Playwright scripts

## Setup

```bash
# Clone this project
git clone https://github.com/WhiteboxHub/project-avatar-resume-json-cli
cd project-avatar-resume-json-cli

# Install resume-cli globally
npm install -g resume-cli

# Install dependencies
npm install

# Create your first resume
npm run init yourname/base

# Generate PDF
npm run generate yourname/base
```

## Quick Start

### 🆕 Create New Resume

```bash
# Create from template (includes custom_fields and meta.theme)
npm run init yourname/base

# Create from existing resume
npm run init yourname/google --from yourname/base

# Copy custom fields too
npm run init yourname/amazon --from yourname/base --copy-custom-fields
```

**Tip:** Set `meta.theme` in your resume JSON to auto-select your preferred theme:
```json
{
  "meta": {
    "theme": "elegant",
    "lastModified": "2026-05-13"
  }
}
```

## Usage

### 📋 List Available Resumes

```bash
npm run list
```

Shows all resumes and themes available.

### 🚀 Generate Resumes

```bash
# Generate with auto-detected theme (from meta.theme in JSON)
npm run generate thomas/base

# Generate with defaults (macchiato theme if no meta.theme, PDF format)
npm run generate yourname/base

# Generate with specific theme and format (overrides meta.theme)
npm run generate yourname/base -- --theme elegant --format pdf
npm run generate yourname/company -- --theme flat --format html

# Show help
npm run generate -- --help
```

**Theme Selection Priority:**
1. `--theme` flag (if provided)
2. `meta.theme` field in resume JSON
3. `macchiato` (default)

**Output Format:** `output/{person}-{variant}-{theme}-{date}.{format}`

Example: `output/yourname-company-elegant-2026-05-13.pdf`

### 📦 Batch Generation

Generate multiple resumes at once using a config file:

```bash
# Create sample config
npm run batch init

# Edit batch-config.json, then run
npm run batch

# Use custom config
npm run batch my-config.json
```

**batch-config.json example:**
```json
{
  "jobs": [
    {
      "resume": "yourname/company1",
      "theme": "elegant",
      "format": "pdf",
      "description": "Company 1 application"
    },
    {
      "resume": "yourname/base",
      "theme": "macchiato",
      "format": "html"
    }
  ]
}
```

### 🔍 Compare Resumes

```bash
# Quick summary
npm run diff yourname/base yourname/company1

# Detailed field-by-field comparison
npm run diff yourname/base yourname/company1 -- --detailed
```

### ✅ Validate All Resumes

```bash
# Validate all resumes
npm run validate-all

# Validate specific resume
npm run validate-all yourname/base
```

### 📤 Extract Custom Fields (for Automation)

```bash
# Extract all custom fields
npm run extract yourname/base

# Extract specific section (EEO, legal, technical, etc.)
npm run extract yourname/base custom_fields.legal
npm run extract yourname/base custom_fields.technical_screening

# Compact JSON for scripts
npm run extract yourname/base --json
```

**Use Cases:**
- Selenium/Playwright automation scripts
- Browser extensions for form filling
- AI-powered application assistants

See [CUSTOM-FIELDS-GUIDE.md](CUSTOM-FIELDS-GUIDE.md) for complete documentation.

### 👀 Live Preview

```bash
# Preview with default theme
npm run preview yourname/base

# Preview with specific theme and port
npm run preview yourname/company -- --theme elegant --port 8080
```

Opens live preview at http://localhost:4000 with auto-reload.

### Available Themes

**✅ Fully Working (9 themes) - 69% Success Rate!**

#### Standard Themes (6) - Using resume-cli
- **elegant** ⭐ - Professional with great readability (170 KB)
- **flat** ⭐ - Clean minimalist design (96 KB)
- **macchiato** ⭐ - Default, most compatible (213 KB)
- **onepage-plus** - Compact single-page layout (306 KB)
- **stackoverflowed** ⭐ - Modern Stack Overflow style (186 KB)
- **straightforward** - Simple and direct (144 KB)

#### Custom Puppeteer Themes (3) ✨ NEW!
- **academic** ⭐ - Academic serif with EB Garamond (452 KB)
- **classy** ⭐ - Clean professional design (151 KB)
- **stackoverflow** ⭐ - Stack Overflow inspired (149 KB)

⭐ = Highly recommended for production use

**❌ Broken (4 themes) - Cannot be fixed:**

- **even** - npm dependency issues
- **professional** - Requires JSX transpilation  
- **lowmess** - Custom schema requirements
- **waterfall** - Schema incompatibility

**Recommendation:** All 9 working themes are production-ready. Use `macchiato`, `flat`, or `elegant` for standard use. Try `academic`, `classy`, or `stackoverflow` for variety!

### Legacy Commands

```bash
# Validate single resume (old way)
npm run validate

# Serve base resume (old way)
npm run serve
```

## Maintenance

### Cleanup Old Files

Remove old generated PDFs and temp files:

```bash
# Preview what would be deleted
npm run cleanup -- --dry-run

# Delete all files
npm run cleanup

# Delete files older than 30 days
npm run cleanup -- --older-than 30

# Clean only output directory
npm run cleanup output
```

### Version History

See [CHANGELOG.md](CHANGELOG.md) for version history and release notes.

## License

MIT License - see [LICENSE](LICENSE.md)

Made with :heart: by [sampath-velupula](https://github.com/whiteboxhub)
