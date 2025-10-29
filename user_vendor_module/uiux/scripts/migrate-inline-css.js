// Script to help track CSS migration progress
// Run this to see which pages still need migration

const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, '../src/pages');
const cssDir = path.join(__dirname, '../src/css/pages');

// Get all TSX files
const files = fs.readdirSync(pagesDir)
  .filter(file => file.endsWith('.tsx'))
  .sort();

console.log('=== Pages Migration Status ===\n');

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  const hasInlineStyles = content.includes('style={{');
  
  const cssFile = file.replace('.tsx', '.css');
  const cssPath = path.join(cssDir, cssFile);
  const hasCssFile = fs.existsSync(cssPath);
  
  const cssImport = file.replace('.tsx', '.css');
  const hasCssImport = content.includes(`import.*${cssImport}`);
  
  let status = '❌ Not Started';
  if (hasInlineStyles && hasCssFile && hasCssImport) {
    status = '✅ Complete';
  } else if (hasCssFile) {
    status = '⚠️  CSS Created (need to import)';
  } else if (hasInlineStyles) {
    status = '⏳ Need to migrate';
  } else {
    status = '✅ No inline styles';
  }
  
  console.log(`${status.padEnd(30)} ${file}`);
});

console.log('\n=== Summary ===');
const totalFiles = files.length;
const filesWithInlineStyles = files.filter(file => {
  const content = fs.readFileSync(path.join(pagesDir, file), 'utf8');
  return content.includes('style={{');
}).length;

console.log(`Total pages: ${totalFiles}`);
console.log(`Pages with inline styles: ${filesWithInlineStyles}`);

