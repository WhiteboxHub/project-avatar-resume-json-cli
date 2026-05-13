# Quick Reference

Command cheat sheet for resume-json CLI.

## Common Commands

### Initialize Resume
```bash
# Create from template
npm run init yourname/base

# Copy from existing resume
npm run init yourname/google --from yourname/base

# Copy with custom fields
npm run init yourname/amazon --from yourname/base --copy-custom-fields
```

### Generate Resume
```bash
# Auto-detect theme from meta.theme
npm run generate yourname/base

# Specify theme and format
npm run generate yourname/base -- --theme elegant --format pdf
npm run generate yourname/base -- --theme flat --format html

# Show help
npm run generate -- --help
```

### List Resources
```bash
# List all resumes and themes
npm run list
```

### Batch Generation
```bash
# Create config file
npm run batch init

# Run batch generation
npm run batch

# Use custom config
npm run batch my-config.json
```

### Compare Resumes
```bash
# Quick summary
npm run diff yourname/base yourname/google

# Detailed comparison
npm run diff yourname/base yourname/google -- --detailed
```

### Validation
```bash
# Validate all resumes
npm run validate-all

# Validate specific resume
npm run validate-all yourname/base
```

### Extract Custom Fields
```bash
# Extract all custom fields
npm run extract yourname/base

# Extract specific section
npm run extract yourname/base custom_fields.legal
npm run extract yourname/base custom_fields.technical_screening

# JSON format for scripts
npm run extract yourname/base --json
```

### Preview
```bash
# Default theme and port
npm run preview yourname/base

# Specific theme and port
npm run preview yourname/base -- --theme elegant --port 8080
```

## File Paths

| Location | Description |
|----------|-------------|
| `src/resumes/yourname/` | Your resume JSON files |
| `output/` | Generated PDFs and HTML files |
| `src/templates/resume-template.json` | Template for new resumes |
| `batch-config.json` | Batch generation configuration |

## Output Format

Generated files follow this pattern:
```
{person}-{variant}-{theme}-{date}.{format}
```

Example: `sampath-google-elegant-2026-05-13.pdf`

## Theme Selection Priority

1. `--theme` flag (if provided)
2. `meta.theme` field in resume JSON
3. `macchiato` (default)

## Available Themes

**Standard (6):**
- `elegant` - Professional with great readability ⭐
- `flat` - Clean minimalist design ⭐
- `macchiato` - Default, most compatible ⭐
- `onepage-plus` - Compact single-page layout
- `stackoverflowed` - Modern Stack Overflow style ⭐
- `straightforward` - Simple and direct

**Custom Puppeteer (3):**
- `academic` - Academic serif with EB Garamond ⭐
- `classy` - Clean professional design ⭐
- `stackoverflow` - Stack Overflow inspired ⭐

⭐ = Highly recommended

## Quick Tips

- Set `meta.theme` in your resume JSON to avoid specifying theme every time
- Add your resume folder to `.gitignore` to keep it private
- Use batch generation for multiple job applications
- Run `npm run validate-all` before generating to catch errors
- Use `--detailed` flag with diff to see field-by-field changes

## Common Patterns

### Job Application Workflow
```bash
# Create company-specific variant
npm run init yourname/company --from yourname/base

# Edit src/resumes/yourname/company.json (customize for role)

# Validate
npm run validate-all yourname/company

# Generate
npm run generate yourname/company

# Compare with base to verify changes
npm run diff yourname/base yourname/company --detailed
```

### Multi-Company Batch
```bash
# Set up batch config
npm run batch init

# Edit batch-config.json with all companies

# Generate all at once
npm run batch
```

## Need More Details?

- [README.md](README.md) - Full documentation
- [SETUP.md](SETUP.md) - First-time setup guide
- [WORKING-THEMES-GUIDE.md](WORKING-THEMES-GUIDE.md) - Theme recommendations
- [CUSTOM-FIELDS-GUIDE.md](CUSTOM-FIELDS-GUIDE.md) - Automation fields guide
- [META-ATTRIBUTES.md](META-ATTRIBUTES.md) - Theme auto-selection guide
