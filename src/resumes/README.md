# Resumes Directory

## Structure

Each person gets their own directory with multiple variants:

```
resumes/
├── thomas/              # Example user
│   └── base.json
└── yourname/            # Your resumes (add to .gitignore)
    ├── base.json        # Base resume
    ├── company1.json    # Company-specific variant
    └── company2.json    # Another variant
```

## Getting Started

### Create Your First Resume

```bash
# From project root
npm run init yourname/base
```

This creates `src/resumes/yourname/base.json` with:
- Complete JSON Resume structure
- `custom_fields` for automation
- `meta.theme` for auto theme selection

### Create Variants

```bash
# Create company-specific version
npm run init yourname/google --from yourname/base

# Copy custom fields too
npm run init yourname/amazon --from yourname/base --copy-custom-fields
```

## Privacy

Add your personal resumes to `.gitignore`:

```gitignore
# Personal resumes
src/resumes/yourname/
```

The example `thomas/` directory is public to show the structure.

## Resume Format

Each JSON file follows [JSON Resume schema](https://jsonresume.org/schema/) with extensions:

### Standard Fields
- `basics` - Name, email, phone, location, profiles
- `work` - Work experience
- `education` - Education history
- `skills` - Technical skills
- `projects` - Personal projects
- `awards`, `volunteer`, `languages`, `interests`

### Extensions

#### meta (optional)
Auto theme selection:
```json
{
  "meta": {
    "theme": "elegant",
    "lastModified": "2026-05-13"
  }
}
```

#### custom_fields (optional)
Data for job application automation:
```json
{
  "custom_fields": {
    "eeo": {
      "gender": "decline",
      "ethnicity": "decline"
    },
    "legal": {
      "work_auth_us": true,
      "sponsorship_required_now": false
    },
    "technical_screening": {
      "years_python": 10,
      "years_kubernetes": 5
    },
    "application_logistics": {
      "willing_to_relocate": "yes",
      "expected_salary_min": 150000
    }
  }
}
```

Custom fields are **automatically stripped** from PDFs but available for automation scripts.

## Commands

```bash
# Generate PDF
npm run generate yourname/base

# Extract custom fields for automation
npm run extract yourname/base custom_fields.legal --json

# Compare variants
npm run diff yourname/base yourname/google

# Validate
npm run validate-all yourname/base

# Preview
npm run preview yourname/base
```

## Documentation

- [CUSTOM-FIELDS-GUIDE.md](../../CUSTOM-FIELDS-GUIDE.md) - Complete custom fields reference
- [META-ATTRIBUTES.md](../../META-ATTRIBUTES.md) - Meta attributes guide
- [README.md](../../README.md) - Main documentation
- [WORKING-THEMES-GUIDE.md](../../WORKING-THEMES-GUIDE.md) - Theme selection guide

## Example

See `thomas/base.json` for a complete example with:
- All standard JSON Resume fields
- `meta.theme` set to `elegant`
- Full work history and projects
- Skills organized by category
