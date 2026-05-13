# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Comprehensive documentation (5 new guides)
  - QUICK-REFERENCE.md - Command cheat sheet
  - WORKING-THEMES-GUIDE.md - Theme comparison and recommendations
  - CUSTOM-FIELDS-GUIDE.md - Automation fields guide
  - META-ATTRIBUTES.md - Theme auto-selection guide
  - CONTRIBUTING.md - Contribution guidelines
- Cleanup utility (`npm run cleanup`) for managing output files
- Input validation for resume paths (prevents directory traversal attacks)
- Process exit cleanup for temp files
- CHANGELOG.md for version tracking

### Changed
- Updated .gitignore to use pattern matching for personal resumes
- Improved temp file cleanup with try-finally blocks
- Updated Puppeteer configuration (headless: 'new' → headless: true)
- Enhanced execSync calls with JSON.stringify for proper shell escaping
- Package.json now includes complete metadata (description, author, repository, keywords)

### Fixed
- License mismatch (package.json now uses MIT to match LICENSE.md)
- Security vulnerability in execSync calls (now properly escaped)
- Temp file accumulation on generation failures
- Deprecated Puppeteer headless syntax

### Removed
- Legacy npm scripts with hardcoded personal paths (serve, validate)

### Security
- Added input validation to prevent directory traversal attacks
- Improved shell command sanitization with JSON.stringify
- Fixed potential command injection in execSync calls

## [1.0.0] - 2026-05-13

### Added
- Initial release
- 9 working themes (elegant, flat, macchiato, academic, stackoverflow, classy, onepage-plus, stackoverflowed, straightforward)
- Custom fields support for job application automation
- Meta attributes for theme auto-selection
- Batch generation from config file
- Resume diff tool for comparing variants
- Live preview with auto-reload
- Resume validation against JSON Resume schema
- Custom field extraction for automation scripts
- Puppeteer rendering for custom themes (academic, stackoverflow, classy)
- Resume initialization from templates
- Multi-variant resume management

### Features
- ✅ Multiple Resume Variants - Maintain base and company-specific versions
- ✅ 9 Working Themes - Professional, modern, academic styles
- ✅ Custom Fields - Store automation data (EEO, work auth, technical screening)
- ✅ Auto Theme Detection - Set preferred theme with `meta.theme`
- ✅ Batch Generation - Generate multiple resumes at once
- ✅ Live Preview - Preview with auto-reload
- ✅ Diff Tool - Compare resume variants
- ✅ Automation Ready - Extract fields for Selenium/Playwright scripts

### Known Issues
- 4 themes are broken (even, professional, lowmess, waterfall) - 69% success rate
- No automated tests
- React/React-DOM dependencies unused (planned for future UI)
- phantom-html-to-pdf dependency unused (legacy)

---

## Version History Notes

### Versioning Strategy

This project follows [Semantic Versioning](https://semver.org/):
- **MAJOR** version for incompatible API changes
- **MINOR** version for new functionality (backwards compatible)
- **PATCH** version for bug fixes (backwards compatible)

### Release Process

1. Update CHANGELOG.md with changes
2. Update version in package.json
3. Commit changes: `git commit -m "chore: release v1.1.0"`
4. Tag release: `git tag -a v1.1.0 -m "Release version 1.1.0"`
5. Push: `git push && git push --tags`

### Upcoming Releases

**v1.1.0** (Planned)
- Test suite with Jest
- ESLint + Prettier configuration
- GitHub Actions CI/CD pipeline
- Remove broken theme dependencies
- Interactive theme selector

**v1.2.0** (Planned)
- Web UI for resume editing
- Resume templates library
- PDF file size optimization
- Theme preview before generation

**v2.0.0** (Future)
- Breaking: Require Node.js 18+
- Breaking: New JSON schema for custom fields
- AI-powered resume optimization
- Cloud storage integration
- Multi-language support

---

## Migration Guides

### Migrating from 1.0.0 to 1.1.0

No breaking changes. Simply update:

```bash
git pull origin main
npm install
```

New features are backwards compatible. Old resumes continue to work.

---

## Links

- [GitHub Repository](https://github.com/WhiteboxHub/project-avatar-resume-json-cli)
- [Issue Tracker](https://github.com/WhiteboxHub/project-avatar-resume-json-cli/issues)
- [Documentation](README.md)
