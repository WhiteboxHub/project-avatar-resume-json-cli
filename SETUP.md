# Setup Guide

Quick start guide for new users.

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

## Installation

### 1. Clone Repository

```bash
git clone https://github.com/sampath-velupula/resume-json.git
cd resume-json
```

### 2. Install Dependencies

```bash
# Install global CLI
npm install -g resume-cli

# Install project dependencies
npm install
```

### 3. Verify Installation

```bash
# Should show available commands
npm run

# Test with example resume
npm run generate thomas/base
```

Output: `output/thomas-base-elegant-2026-05-13.pdf`

## Create Your First Resume

### Step 1: Initialize

```bash
npm run init yourname/base
```

This creates `src/resumes/yourname/base.json` with complete template.

### Step 2: Edit Your Resume

Open `src/resumes/yourname/base.json` and fill in:

**Required:**
- `basics.name`
- `basics.email`
- `basics.phone`
- `work` array (at least one entry)
- `education` array

**Optional but Recommended:**
- `meta.theme` - Your preferred theme
- `custom_fields` - For job application automation
- `skills`, `projects`, `awards`

**Example:**
```json
{
  "meta": {
    "theme": "elegant"
  },
  "basics": {
    "name": "Your Name",
    "email": "you@email.com",
    "phone": "555-1234",
    "label": "Software Engineer",
    "summary": "Experienced engineer with..."
  },
  "work": [
    {
      "name": "Company Name",
      "position": "Senior Engineer",
      "startDate": "2020-01",
      "summary": "Led team of 5...",
      "highlights": [
        "Built system that...",
        "Reduced latency by 40%"
      ]
    }
  ]
}
```

### Step 3: Generate PDF

```bash
npm run generate yourname/base
```

Output: `output/yourname-base-elegant-2026-05-13.pdf`

### Step 4: Add to .gitignore

Keep your resume private:

```bash
# Open .gitignore and add:
src/resumes/yourname/
```

## Next Steps

### Create Company-Specific Variants

```bash
# Copy base resume
npm run init yourname/google --from yourname/base

# Edit src/resumes/yourname/google.json
# Customize for Google (emphasize relevant experience)

# Generate
npm run generate yourname/google
```

### Try Different Themes

```bash
# See all themes
npm run generate list

# Try different themes
npm run generate yourname/base -- --theme flat
npm run generate yourname/base -- --theme stackoverflow
npm run generate yourname/base -- --theme academic
```

### Set Default Theme

Edit your resume JSON:
```json
{
  "meta": {
    "theme": "elegant"
  }
}
```

Now `npm run generate yourname/base` uses elegant automatically.

### Add Custom Fields for Automation

```json
{
  "custom_fields": {
    "legal": {
      "work_auth_us": true,
      "sponsorship_required_now": false
    },
    "technical_screening": {
      "years_python": 10,
      "years_kubernetes": 5
    }
  }
}
```

Extract for automation:
```bash
npm run extract yourname/base custom_fields.legal --json
```

## Common Issues

### "resume: command not found"

Install resume-cli globally:
```bash
npm install -g resume-cli
```

### "Cannot find module"

Install dependencies:
```bash
npm install
```

### "Error: Resume not found"

Check the path:
```bash
# Wrong:
npm run generate base.json

# Correct:
npm run generate yourname/base
```

### Theme Not Working

Try a different theme:
```bash
npm run generate list  # See all themes
npm run generate yourname/base -- --theme flat
```

## File Locations

- **Your resumes**: `src/resumes/yourname/*.json`
- **Generated PDFs**: `output/*.pdf`
- **Template**: `src/templates/resume-template.json`
- **Configuration**: `package.json`, `.gitignore`

## Learn More

- **[README.md](README.md)** - Full documentation
- **[CUSTOM-FIELDS-GUIDE.md](CUSTOM-FIELDS-GUIDE.md)** - Automation fields
- **[META-ATTRIBUTES.md](META-ATTRIBUTES.md)** - Theme selection
- **[WORKING-THEMES-GUIDE.md](WORKING-THEMES-GUIDE.md)** - Theme recommendations
- **[QUICK-REFERENCE.md](QUICK-REFERENCE.md)** - Command cheat sheet

## Need Help?

1. Check [documentation](README.md)
2. See [example resume](src/resumes/thomas/base.json)
3. Open an [issue](https://github.com/sampath-velupula/resume-json/issues)

## Success!

You should now have:
- ✅ Resume JSON file created
- ✅ PDF generated
- ✅ Ready to customize and generate variants

**Happy job hunting! 🚀**
