# Custom Fields Guide

Complete guide to using `custom_fields` for job application automation.

## What are Custom Fields?

Custom fields allow you to store automation data (EEO information, work authorization, technical screening answers) in your resume JSON that:

- ✅ **Stored alongside** your resume content
- ✅ **Automatically stripped** from generated PDFs
- ✅ **Extractable** for automation scripts (Selenium, Playwright, browser extensions)
- ✅ **Validated** with your resume schema

**Important:** Custom fields are NOT shown in your PDF resume. They're for automation only.

---

## When to Use Custom Fields

Use custom fields when you need to:

1. **Automate job applications** - Fill forms with Selenium/Playwright
2. **Browser extensions** - Auto-fill application forms
3. **Track application data** - Store answers you commonly provide
4. **Standardize responses** - Consistent answers across applications

---

## Custom Fields Structure

```json
{
  "basics": { ... },
  "work": [ ... ],
  "education": [ ... ],
  
  "custom_fields": {
    "legal": { ... },
    "diversity_eeo": { ... },
    "work_preferences": { ... },
    "technical_screening": { ... },
    "compensation": { ... },
    "personal": { ... }
  }
}
```

---

## Standard Sections

### 1. Legal / Work Authorization

Questions about legal authorization to work.

```json
{
  "custom_fields": {
    "legal": {
      "work_auth_us": true,
      "work_auth_canada": false,
      "work_auth_eu": false,
      "sponsorship_required_now": false,
      "sponsorship_required_future": false,
      "security_clearance": null,
      "background_check_consent": true,
      "drug_test_consent": true,
      "non_compete_agreements": false
    }
  }
}
```

**Common fields:**
- `work_auth_us` - Authorized to work in US
- `sponsorship_required_now` - Need H1B/visa now
- `sponsorship_required_future` - Will need sponsorship
- `security_clearance` - Clearance level (null, "confidential", "secret", "top-secret")
- `background_check_consent` - Consent to background check

---

### 2. Diversity / EEO

Equal Employment Opportunity information (optional to provide).

```json
{
  "custom_fields": {
    "diversity_eeo": {
      "gender": "prefer-not-to-say",
      "race_ethnicity": "prefer-not-to-say",
      "veteran_status": "not-applicable",
      "disability_status": "no",
      "lgbtq": "prefer-not-to-say"
    }
  }
}
```

**Standard values:**
- `gender`: "male", "female", "non-binary", "prefer-not-to-say"
- `race_ethnicity`: "prefer-not-to-say", "asian", "black", "hispanic", "white", "other"
- `veteran_status`: "not-applicable", "veteran", "disabled-veteran", "prefer-not-to-say"
- `disability_status`: "yes", "no", "prefer-not-to-say"

**Note:** These fields are legally optional. Use "prefer-not-to-say" if uncomfortable.

---

### 3. Work Preferences

Preferences about work arrangement and location.

```json
{
  "custom_fields": {
    "work_preferences": {
      "remote": true,
      "hybrid": true,
      "onsite": false,
      "relocation_willing": true,
      "relocation_need_assistance": true,
      "travel_percentage_acceptable": 25,
      "preferred_locations": ["San Francisco", "Seattle", "Remote"],
      "start_date": "2026-07-01",
      "notice_period_weeks": 2
    }
  }
}
```

**Useful for:**
- Filtering roles by work arrangement
- Communicating relocation needs
- Setting travel expectations

---

### 4. Technical Screening

Answers to common technical screening questions.

```json
{
  "custom_fields": {
    "technical_screening": {
      "years_python": 10,
      "years_javascript": 8,
      "years_java": 5,
      "years_sql": 12,
      "years_react": 6,
      "years_kubernetes": 4,
      "years_aws": 7,
      "years_leadership": 5,
      "team_size_managed": 12,
      "cloud_certifications": ["AWS Solutions Architect", "GCP Professional"],
      "proficiency_docker": "expert",
      "proficiency_terraform": "advanced",
      "proficiency_golang": "intermediate"
    }
  }
}
```

**Proficiency levels:**
- `"beginner"` - Less than 1 year
- `"intermediate"` - 1-3 years
- `"advanced"` - 3-5 years
- `"expert"` - 5+ years

---

### 5. Compensation

Salary expectations and current compensation.

```json
{
  "custom_fields": {
    "compensation": {
      "current_salary": 150000,
      "expected_salary_min": 180000,
      "expected_salary_max": 220000,
      "currency": "USD",
      "current_equity": "0.15% vested",
      "current_bonus_percentage": 15,
      "open_to_equity": true,
      "total_comp_current": 180000
    }
  }
}
```

**Note:** Store as numbers for easy comparison. Currency should be ISO code.

---

### 6. Personal

Other personal information sometimes requested.

```json
{
  "custom_fields": {
    "personal": {
      "date_of_birth": "1990-05-15",
      "linkedin_url": "https://linkedin.com/in/yourname",
      "github_url": "https://github.com/yourname",
      "portfolio_url": "https://yourportfolio.com",
      "references_available": true,
      "how_did_you_hear": "LinkedIn"
    }
  }
}
```

---

## Extracting Custom Fields

### Extract All Custom Fields

```bash
npm run extract yourname/base
```

Output:
```
📋 Custom Fields from yourname/base

Legal:
  work_auth_us: true
  sponsorship_required_now: false
  
Diversity/EEO:
  gender: prefer-not-to-say
  veteran_status: not-applicable
  
... (full output)
```

---

### Extract Specific Section

```bash
npm run extract yourname/base custom_fields.legal
```

Output:
```json
{
  "work_auth_us": true,
  "sponsorship_required_now": false,
  "sponsorship_required_future": false,
  "security_clearance": null
}
```

---

### JSON Format (for scripts)

```bash
npm run extract yourname/base --json
```

Output:
```json
{
  "legal": { ... },
  "diversity_eeo": { ... },
  "work_preferences": { ... },
  "technical_screening": { ... },
  "compensation": { ... },
  "personal": { ... }
}
```

Pipe to scripts:
```bash
npm run extract yourname/base --json | jq '.legal.work_auth_us'
# Output: true
```

---

## Automation Examples

### Selenium (Python)

```python
import json
import subprocess

# Extract custom fields
result = subprocess.run(
    ['npm', 'run', 'extract', 'yourname/base', '--json'],
    capture_output=True,
    text=True
)
custom_fields = json.loads(result.stdout)

# Use in form filling
driver.find_element_by_id('work_auth').send_keys(
    'Yes' if custom_fields['legal']['work_auth_us'] else 'No'
)

driver.find_element_by_id('years_python').send_keys(
    str(custom_fields['technical_screening']['years_python'])
)
```

---

### Playwright (JavaScript)

```javascript
const { execSync } = require('child_process');

// Extract custom fields
const output = execSync('npm run extract yourname/base -- --json', {
  encoding: 'utf8'
});
const customFields = JSON.parse(output);

// Use in form filling
await page.fill('#salary_expectation', 
  customFields.compensation.expected_salary_min.toString()
);

await page.check('#remote_work', {
  checked: customFields.work_preferences.remote
});
```

---

### Browser Extension

```javascript
// background.js
chrome.storage.local.get(['customFields'], (result) => {
  const fields = result.customFields;
  
  // Auto-fill forms
  chrome.tabs.executeScript({
    code: `
      document.querySelector('[name="work_authorization"]').value = 
        '${fields.legal.work_auth_us ? 'yes' : 'no'}';
      document.querySelector('[name="years_experience"]').value = 
        '${fields.technical_screening.years_python}';
    `
  });
});
```

---

## Copy Custom Fields Between Resumes

When creating company-specific variants, you can copy custom fields:

```bash
# Create new resume and copy custom fields
npm run init yourname/google --from yourname/base --copy-custom-fields
```

This copies:
- All custom fields
- Base resume content

Then customize the resume content while keeping automation data.

---

## Verify Custom Fields Are Stripped

Custom fields are automatically stripped from PDF generation:

```bash
# Generate PDF
npm run generate yourname/base

# Custom fields are NOT in the PDF
# Only standard resume content appears
```

**Verification:**
1. Generate PDF
2. Open PDF
3. Search for your custom field values (e.g., salary numbers)
4. Should not appear anywhere in the PDF

---

## Best Practices

### 1. Keep It Current
Update custom fields when your situation changes:
- Got new certification → Update `technical_screening.cloud_certifications`
- Moved cities → Update `work_preferences.preferred_locations`
- Salary increased → Update `compensation.current_salary`

### 2. Use Standard Values
Stick to common values for fields like:
- Yes/No → `true`/`false` (not "yes"/"no" strings)
- Proficiency → "beginner", "intermediate", "advanced", "expert"
- Currency → ISO codes ("USD", "EUR", "GBP")

### 3. Separate by Company
If answers vary by company:
```bash
# Base has general preferences
npm run init yourname/google --from yourname/base

# Edit google variant with Google-specific preferences
# e.g., highlight Google Cloud Platform experience
```

### 4. Keep Sensitive Data Private
Add your resume folder to `.gitignore`:
```
# .gitignore
src/resumes/yourname/
```

### 5. Test Extraction
Before using in automation, test extraction:
```bash
npm run extract yourname/base --json | jq '.'
```

Verify structure matches your automation script expectations.

---

## Template with All Sections

See `src/templates/resume-template.json` for complete template with all custom field sections pre-populated with example values.

```bash
npm run init yourname/base
# Creates resume with full custom_fields template
```

---

## Troubleshooting

### Custom fields appear in PDF
**Should never happen.** If they do:
1. Check that you're using recent version
2. File a bug report with theme name

### Extraction returns empty
Check that:
- Custom fields exist in your JSON
- Path is correct: `custom_fields.<section>`
- JSON is valid (run `npm run validate-all`)

### Automation script can't parse JSON
Use `--json` flag:
```bash
npm run extract yourname/base --json
# NOT: npm run extract yourname/base
```

---

## Related Documentation

- [README.md](README.md) - Full documentation
- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) - Command reference
- [SETUP.md](SETUP.md) - Getting started

---

## Questions?

Open an issue: https://github.com/WhiteboxHub/project-avatar-resume-json-cli/issues
