#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const { renderTheme } = require('./renderTheme');

async function generatePDF(resumePath, theme, outputPath) {
  console.log('📄 Rendering HTML...');
  const html = renderTheme(resumePath, theme);

  if (!html) {
    throw new Error(`Failed to render theme ${theme}`);
  }

  console.log('🖨️  Converting to PDF with Puppeteer...');

  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: 'networkidle0' });

    // Get PDF options from theme if available
    let pdfOptions = {
      path: outputPath,
      format: 'A4',
      printBackground: true,
      margin: {
        top: '12mm',
        right: '14mm',
        bottom: '12mm',
        left: '14mm'
      }
    };

    // Try to get theme-specific PDF options
    try {
      const themePath = path.join(__dirname, '..', '..', 'node_modules', `jsonresume-theme-${theme}`);
      const themeModule = require(themePath);

      if (themeModule.pdfRenderOptions) {
        // Merge theme options with defaults
        if (themeModule.pdfRenderOptions.format) {
          pdfOptions.format = themeModule.pdfRenderOptions.format;
        }
        if (themeModule.pdfRenderOptions.margin) {
          pdfOptions.margin = themeModule.pdfRenderOptions.margin;
        }
        if (typeof themeModule.pdfRenderOptions.printBackground !== 'undefined') {
          pdfOptions.printBackground = themeModule.pdfRenderOptions.printBackground;
        }
      }
    } catch (e) {
      // Use defaults if theme doesn't specify options
    }

    await page.pdf(pdfOptions);
    console.log(`✅ PDF generated: ${outputPath}`);

  } finally {
    await browser.close();
  }
}

// CLI usage
if (require.main === module) {
  const args = process.argv.slice(2);
  if (args.length < 3) {
    console.log('Usage: node generatePDF.js <resumePath> <theme> <outputPath>');
    process.exit(1);
  }

  const [resumePath, theme, outputPath] = args;

  generatePDF(resumePath, theme, outputPath)
    .then(() => {
      console.log('Done!');
    })
    .catch((error) => {
      console.error('Error generating PDF:', error.message);
      process.exit(1);
    });
}

module.exports = { generatePDF };
