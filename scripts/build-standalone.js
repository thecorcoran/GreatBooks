#!/usr/bin/env node

/**
 * Great Books Single-File Standalone Bundler
 * Compiles index.html, css/styles.css, js/data.js, and js/app.js into GreatBooks_Standalone_Preview.html
 */

const fs = require('fs');
const path = require('path');

const rootDir = path.join(__dirname, '..');
const indexHtmlPath = path.join(rootDir, 'index.html');
const cssPath = path.join(rootDir, 'css/styles.css');
const dataJsPath = path.join(rootDir, 'js/data.js');
const appJsPath = path.join(rootDir, 'js/app.js');
const outputPath = path.join(rootDir, 'GreatBooks_Standalone_Preview.html');

console.log('📦 Bundling standalone single-file preview...');

let html = fs.readFileSync(indexHtmlPath, 'utf8');
const css = fs.readFileSync(cssPath, 'utf8');
const dataJs = fs.readFileSync(dataJsPath, 'utf8');
const appJs = fs.readFileSync(appJsPath, 'utf8');

// Replace external CSS link with inline <style>
html = html.replace(
  /<link\s+rel=["']stylesheet["']\s+href=["']css\/styles\.css["']\s*\/?>/i,
  `<style>\n${css}\n</style>`
);

// Replace JS script tags with inline <script>
html = html.replace(
  /<script\s+src=["']js\/data\.js["']\s*><\/script>\s*<script\s+src=["']js\/app\.js["']\s*><\/script>/i,
  `<script>\n${dataJs}\n\n${appJs}\n</script>`
);

fs.writeFileSync(outputPath, html, 'utf8');
console.log(`✅ Standalone bundle successfully generated at: ${outputPath} (${(fs.statSync(outputPath).size / 1024).toFixed(1)} KB)`);
