#!/usr/bin/env node

/**
 * Data Integrity & Parity Audit Script
 * Verifies that curriculum entries have valid structure, distinct media URLs,
 * and matching metadata.
 */

const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../js/data.js');
const rawCode = fs.readFileSync(dataPath, 'utf8');

// Safe eval in sandbox context
let parsedData;
try {
  const sandbox = {};
  const fn = new Function('window', rawCode + '; return typeof curriculumData !== "undefined" ? curriculumData : window.curriculumData;');
  parsedData = fn(sandbox);
} catch (err) {
  console.error('❌ Failed to parse js/data.js:', err.message);
  process.exit(1);
}

if (!parsedData) {
  console.error('❌ curriculumData object not found in js/data.js');
  process.exit(1);
}

console.log('🔍 Auditing Great Books Curriculum Data...\n');

let totalBooks = 0;
let errors = 0;
let warnings = 0;

const ytMap = new Map();
const archiveMap = new Map();

for (const grade of ['9', '10', '11', '12']) {
  const gradeData = parsedData[grade];
  if (!gradeData) {
    console.error(`❌ Grade ${grade} is missing from curriculumData!`);
    errors++;
    continue;
  }

  console.log(`📚 Grade ${grade}: "${gradeData.title}" (${gradeData.books?.length || 0} entries)`);

  if (!Array.isArray(gradeData.books) || gradeData.books.length === 0) {
    console.error(`  ❌ Grade ${grade} has no books array!`);
    errors++;
    continue;
  }

  gradeData.books.forEach((book, idx) => {
    totalBooks++;
    const label = `Grade ${grade} #${idx + 1} (${book.author} - ${book.title})`;

    // Check required fields
    if (!book.week) { console.error(`  ❌ [${label}] Missing 'week'`); errors++; }
    if (!book.semester) { console.error(`  ❌ [${label}] Missing 'semester'`); errors++; }
    if (!book.author) { console.error(`  ❌ [${label}] Missing 'author'`); errors++; }
    if (!book.title) { console.error(`  ❌ [${label}] Missing 'title'`); errors++; }
    if (!book.desc) { console.error(`  ❌ [${label}] Missing 'desc'`); errors++; }
    if (!book.textUrl) { console.error(`  ❌ [${label}] Missing 'textUrl'`); errors++; }

    // Check Audio block
    if (!book.audio) {
      console.warn(`  ⚠️  [${label}] Missing 'audio' block`);
      warnings++;
    } else {
      if (book.audio.youtubeUrl) {
        if (ytMap.has(book.audio.youtubeUrl)) {
          console.error(`  ❌ Duplicate YouTube URL detected:\n     Link: ${book.audio.youtubeUrl}\n     Used by: "${label}" AND "${ytMap.get(book.audio.youtubeUrl)}"`);
          errors++;
        } else {
          ytMap.set(book.audio.youtubeUrl, label);
        }
      }

      if (book.audio.archiveUrl) {
        if (archiveMap.has(book.audio.archiveUrl)) {
          // Check if it's the exact same author multi-volume or a real clash
          const prev = archiveMap.get(book.audio.archiveUrl);
          if (!prev.includes(book.author)) {
            console.warn(`  ⚠️  Shared Archive.org URL between different authors:\n     Link: ${book.audio.archiveUrl}\n     Used by: "${label}" AND "${prev}"`);
            warnings++;
          }
        } else {
          archiveMap.set(book.audio.archiveUrl, label);
        }
      }
    }
  });
}

console.log('\n========================================');
console.log(`Total Works Audited: ${totalBooks}`);
console.log(`Errors Found:        ${errors}`);
console.log(`Warnings Found:      ${warnings}`);
console.log('========================================\n');

if (errors > 0) {
  console.error(`❌ Audit FAILED with ${errors} error(s).`);
  process.exit(1);
} else {
  console.log('✅ Audit PASSED: All curriculum entries valid and distinct!');
  process.exit(0);
}
