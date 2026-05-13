# Meta Attributes Guide

Guide to using the `meta` section for theme auto-selection and metadata.

## What is the meta Section?

The `meta` section is an optional top-level field in your resume JSON that stores metadata about the resume itself:

```json
{
  "meta": {
    "theme": "elegant",
    "lastModified": "2026-05-13",
    "version": "2.1",
    "notes": "Updated for senior roles"
  },
  "basics": { ... },
  "work": [ ... ]
}
```

---

## Auto-Theme Selection

The most important `meta` field is `theme`, which enables automatic theme selection.

### Without meta.theme

You must specify theme every time:

```bash
npm run generate yourname/base -- --theme elegant
npm run generate yourname/base -- --theme flat
npm run generate yourname/base -- --theme stackoverflow
```

### With meta.theme

Set once, use forever:

```json
{
  "meta": {
    "theme": "elegant"
  }
}
```

Now generate without theme flag:

```bash
npm run generate yourname/base
# Automatically uses 'elegant' theme
```

---

## Theme Selection Priority

When generating a resume, theme is selected in this order:

1. **`--theme` flag** (if provided) - Highest priority
2. **`meta.theme` field** (if present in JSON)
3. **`macchiato`** - Default fallback

### Examples

**Scenario 1: No flag, no meta.theme**
```bash
npm run generate yourname/base
# Uses: macchiato (default)
```

**Scenario 2: Has meta.theme, no flag**
```json
{ "meta": { "theme": "elegant" } }
```
```bash
npm run generate yourname/base
# Uses: elegant (from meta.theme)
```

**Scenario 3: Has meta.theme AND flag**
```json
{ "meta": { "theme": "elegant" } }
```
```bash
npm run generate yourname/base -- --theme flat
# Uses: flat (flag overrides meta.theme)
```

---

## Setting meta.theme

### Method 1: Edit JSON directly

```json
{
  "meta": {
    "theme": "elegant"
  },
  "basics": {
    "name": "Your Name",
    ...
  }
}
```

### Method 2: Start with template

```bash
npm run init yourname/base
# Creates resume with meta section included
```

Then edit the theme value.

---

## Available Theme Values

Set `meta.theme` to any working theme:

**Standard themes:**
- `"elegant"` - Professional serif
- `"flat"` - Minimalist
- `"macchiato"` - Balanced default
- `"onepage-plus"` - Compact
- `"stackoverflowed"` - Technical
- `"straightforward"` - Simple

**Puppeteer themes:**
- `"academic"` - Academic serif
- `"classy"` - Modern clean
- `"stackoverflow"` - Developer-focused

See [WORKING-THEMES-GUIDE.md](WORKING-THEMES-GUIDE.md) for theme details.

---

## Per-Variant Themes

Different resume variants can have different themes:

**Base resume - Conservative**
```json
// src/resumes/yourname/base.json
{
  "meta": {
    "theme": "elegant"
  }
}
```

**Startup resume - Modern**
```json
// src/resumes/yourname/startup.json
{
  "meta": {
    "theme": "flat"
  }
}
```

**Developer resume - Technical**
```json
// src/resumes/yourname/developer.json
{
  "meta": {
    "theme": "stackoverflow"
  }
}
```

Now each generates with its preferred theme:

```bash
npm run generate yourname/base       # Uses elegant
npm run generate yourname/startup    # Uses flat
npm run generate yourname/developer  # Uses stackoverflow
```

---

## Other meta Fields

While `theme` is the only field with functional behavior, you can add other metadata:

### lastModified

Track when resume was last updated:

```json
{
  "meta": {
    "theme": "elegant",
    "lastModified": "2026-05-13"
  }
}
```

Useful for knowing if resume is stale.

---

### version

Version your resume iterations:

```json
{
  "meta": {
    "theme": "elegant",
    "version": "3.2",
    "lastModified": "2026-05-13"
  }
}
```

Helpful for tracking major rewrites.

---

### notes

Add notes about this variant:

```json
{
  "meta": {
    "theme": "flat",
    "notes": "Optimized for FAANG applications - emphasizes scale and distributed systems"
  }
}
```

Reminds you of the variant's purpose.

---

### canonical / company

Tag the intended use:

```json
{
  "meta": {
    "theme": "stackoverflow",
    "company": "Google",
    "role": "Senior Software Engineer",
    "lastModified": "2026-05-13"
  }
}
```

Useful when managing many variants.

---

## Full meta Example

```json
{
  "meta": {
    "theme": "elegant",
    "version": "4.1",
    "lastModified": "2026-05-13",
    "company": "Microsoft",
    "role": "Principal Engineer",
    "notes": "Focus on Azure experience and leadership. Removed early career details.",
    "canonical": false
  },
  "basics": {
    "name": "Your Name",
    ...
  }
}
```

---

## Batch Generation with meta.theme

When using batch generation, `meta.theme` provides smart defaults:

**batch-config.json:**
```json
{
  "jobs": [
    {
      "resume": "yourname/base",
      "format": "pdf"
      // No theme specified - uses meta.theme
    },
    {
      "resume": "yourname/startup",
      "format": "pdf"
      // No theme specified - uses meta.theme
    },
    {
      "resume": "yourname/google",
      "theme": "flat",
      "format": "pdf"
      // Explicit theme overrides meta.theme
    }
  ]
}
```

Result:
- `yourname/base` → Uses theme from its `meta.theme`
- `yourname/startup` → Uses theme from its `meta.theme`
- `yourname/google` → Uses `flat` (batch config override)

---

## Benefits of Using meta.theme

### 1. Consistency
Each variant always generates with its intended theme.

### 2. Less Typing
```bash
# Without meta.theme
npm run generate yourname/base -- --theme elegant

# With meta.theme
npm run generate yourname/base
```

### 3. Batch Generation
Simplify batch configs by not specifying theme for every job.

### 4. Documentation
`meta` section serves as documentation for the variant's purpose.

### 5. Reduced Errors
Can't accidentally generate with wrong theme if it's set in JSON.

---

## Common Patterns

### Pattern 1: Base + Variants

```
base.json           → meta.theme: "elegant" (conservative)
├─ google.json      → meta.theme: "flat" (modern)
├─ finance.json     → meta.theme: "elegant" (conservative)
└─ startup.json     → meta.theme: "stackoverflow" (technical)
```

### Pattern 2: Single Theme Everywhere

All variants use same theme:

```json
// All files have:
{
  "meta": {
    "theme": "elegant"
  }
}
```

Maintains consistent branding across applications.

### Pattern 3: Test Multiple Themes

Base resume tests different themes:

```bash
# Temporarily override to test
npm run generate yourname/base -- --theme flat
npm run generate yourname/base -- --theme stackoverflow

# Find preferred, then set meta.theme permanently
```

---

## Troubleshooting

### Theme not auto-detected

Check:
1. `meta` section exists at top level (not nested in `basics`)
2. Theme name is spelled correctly
3. Theme is in available themes (see [WORKING-THEMES-GUIDE.md](WORKING-THEMES-GUIDE.md))

**Correct:**
```json
{
  "meta": {
    "theme": "elegant"
  },
  "basics": { ... }
}
```

**Wrong:**
```json
{
  "basics": {
    "meta": {
      "theme": "elegant"
    }
  }
}
```

---

### Invalid theme name

If you see:
```
❌ Error: Unknown theme 'elegnat'
   Available: elegant, flat, macchiato, ...
```

Check spelling in `meta.theme`.

---

### meta.theme ignored

If `meta.theme` is ignored, you likely specified `--theme` flag which takes priority.

Remove the flag to use `meta.theme`:

```bash
# This ignores meta.theme
npm run generate yourname/base -- --theme flat

# This uses meta.theme
npm run generate yourname/base
```

---

## JSON Schema Note

The `meta` section is part of the [JSON Resume schema](https://jsonresume.org/schema/) standard. Other JSON Resume tools recognize it.

Official fields:
- `canonical` - URL to latest version
- `version` - Version identifier
- `lastModified` - Date of last modification

Our `theme` field is a custom extension specific to this tool.

---

## Related Documentation

- [WORKING-THEMES-GUIDE.md](WORKING-THEMES-GUIDE.md) - Theme details
- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) - Command reference
- [README.md](README.md) - Full documentation

---

## Questions?

Open an issue: https://github.com/WhiteboxHub/project-avatar-resume-json-cli/issues
