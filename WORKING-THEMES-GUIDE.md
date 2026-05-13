# Working Themes Guide

Complete guide to the 9 working themes in resume-json.

## Success Rate: 69% (9/13 themes)

Out of 13 installed themes, **9 work perfectly** and 4 are broken due to dependency or schema issues.

---

## ⭐ Recommended Themes

### 1. elegant
**Best for:** Traditional corporate roles, senior positions

**Characteristics:**
- Professional serif typography
- Excellent readability
- Good information density
- Clean section separators

**File size:** ~170 KB

**Use when:**
- Applying to Fortune 500 companies
- Senior/executive positions
- Conservative industries (finance, legal, healthcare)

```bash
npm run generate yourname/base -- --theme elegant
```

---

### 2. flat
**Best for:** Tech startups, design roles, modern companies

**Characteristics:**
- Minimalist sans-serif design
- High whitespace
- Modern aesthetic
- Clean lines

**File size:** ~96 KB (smallest)

**Use when:**
- Applying to startups
- Design or creative roles
- Tech companies with modern culture

```bash
npm run generate yourname/base -- --theme flat
```

---

### 3. macchiato
**Best for:** General purpose, default choice

**Characteristics:**
- Balanced design
- Most compatible
- Good readability
- Widely tested

**File size:** ~213 KB

**Use when:**
- Unsure which theme to use
- Need maximum compatibility
- First resume generation

```bash
npm run generate yourname/base -- --theme macchiato
```

---

### 4. academic
**Best for:** Academic positions, research roles, PhD applications

**Characteristics:**
- EB Garamond serif font
- Academic paper styling
- Publication-focused layout
- Custom Puppeteer rendering

**File size:** ~452 KB (largest, includes fonts)

**Use when:**
- Applying to universities
- Research scientist positions
- PostDoc applications
- Publications are primary focus

```bash
npm run generate yourname/base -- --theme academic
```

---

### 5. stackoverflow
**Best for:** Developer roles, open-source contributions

**Characteristics:**
- Stack Overflow inspired design
- Code-friendly layout
- Technical aesthetic
- Custom Puppeteer rendering

**File size:** ~149 KB

**Use when:**
- Software engineering roles
- Companies that value open-source
- Technical leadership positions

```bash
npm run generate yourname/base -- --theme stackoverflow
```

---

## Other Working Themes

### 6. classy
**Best for:** Versatile professional use

**Characteristics:**
- Clean modern design
- Good balance of whitespace and content
- Custom Puppeteer rendering

**File size:** ~151 KB

```bash
npm run generate yourname/base -- --theme classy
```

---

### 7. stackoverflowed
**Best for:** Similar to stackoverflow but via resume-cli

**Characteristics:**
- Stack Overflow style
- Standard rendering (resume-cli)
- Alternative to custom stackoverflow theme

**File size:** ~186 KB

```bash
npm run generate yourname/base -- --theme stackoverflowed
```

---

### 8. onepage-plus
**Best for:** When space is limited, compact resumes

**Characteristics:**
- Optimized for single page
- Dense information layout
- Good for experienced professionals

**File size:** ~306 KB

```bash
npm run generate yourname/base -- --theme onepage-plus
```

---

### 9. straightforward
**Best for:** Simple, no-frills presentation

**Characteristics:**
- Basic layout
- Straightforward design (as name suggests)
- Good fallback option

**File size:** ~144 KB

```bash
npm run generate yourname/base -- --theme straightforward
```

---

## ❌ Broken Themes (DO NOT USE)

These themes are installed but will fail:

1. **even** - npm dependency issues
2. **professional** - Requires JSX transpilation
3. **lowmess** - Custom schema requirements
4. **waterfall** - Schema incompatibility

---

## Theme Comparison Matrix

| Theme | Style | Best For | File Size | Rendering |
|-------|-------|----------|-----------|-----------|
| **elegant** ⭐ | Professional Serif | Corporate, Senior | 170 KB | resume-cli |
| **flat** ⭐ | Minimal Sans | Startups, Design | 96 KB | resume-cli |
| **macchiato** ⭐ | Balanced | General Purpose | 213 KB | resume-cli |
| **academic** ⭐ | Academic Serif | Research, PhD | 452 KB | Puppeteer |
| **stackoverflow** ⭐ | Technical | Developer Roles | 149 KB | Puppeteer |
| **classy** ⭐ | Modern Clean | Versatile | 151 KB | Puppeteer |
| stackoverflowed | Technical | Alt Developer | 186 KB | resume-cli |
| onepage-plus | Compact | Space-Limited | 306 KB | resume-cli |
| straightforward | Basic | Simple | 144 KB | resume-cli |

---

## Auto-Select Theme with meta.theme

Set your preferred theme in the resume JSON:

```json
{
  "meta": {
    "theme": "elegant",
    "lastModified": "2026-05-13"
  },
  "basics": {
    ...
  }
}
```

Now you can generate without specifying theme:

```bash
npm run generate yourname/base
# Uses 'elegant' automatically
```

---

## Testing Themes

Generate your resume with all working themes to compare:

```bash
# Create a batch config
cat > test-themes-config.json << 'EOF'
{
  "jobs": [
    {"resume": "yourname/base", "theme": "elegant", "format": "pdf"},
    {"resume": "yourname/base", "theme": "flat", "format": "pdf"},
    {"resume": "yourname/base", "theme": "macchiato", "format": "pdf"},
    {"resume": "yourname/base", "theme": "academic", "format": "pdf"},
    {"resume": "yourname/base", "theme": "stackoverflow", "format": "pdf"},
    {"resume": "yourname/base", "theme": "classy", "format": "pdf"}
  ]
}
EOF

# Generate all
npm run batch test-themes-config.json
```

Check `output/` folder and compare the PDFs.

---

## Recommendations by Industry

| Industry | Primary Choice | Alternative |
|----------|---------------|-------------|
| **Finance/Banking** | elegant | macchiato |
| **Tech/Startups** | flat | stackoverflow |
| **Academia/Research** | academic | elegant |
| **Consulting** | elegant | classy |
| **Design/Creative** | flat | classy |
| **Healthcare** | elegant | straightforward |
| **Legal** | elegant | macchiato |
| **Engineering** | stackoverflow | flat |
| **General** | macchiato | elegant |

---

## Tips

1. **Always test before sending** - Generate and review the PDF before submitting
2. **Match company culture** - Conservative companies prefer elegant, modern companies prefer flat
3. **File size matters** - For online forms with size limits, use flat (96 KB)
4. **Puppeteer themes are slower** - academic, stackoverflow, classy take longer to generate
5. **When in doubt** - Use macchiato or elegant

---

## Need Help?

- [README.md](README.md) - Full documentation
- [QUICK-REFERENCE.md](QUICK-REFERENCE.md) - Command cheat sheet
- [GitHub Issues](https://github.com/WhiteboxHub/project-avatar-resume-json-cli/issues)
