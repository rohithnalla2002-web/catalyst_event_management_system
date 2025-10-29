import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const pagesDir = path.join(__dirname, '../src/pages');
const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.tsx') && file !== 'Test.tsx');

let updatedCount = 0;

files.forEach(file => {
  const filePath = path.join(pagesDir, file);
  const content = fs.readFileSync(filePath, 'utf8');
  
  // Skip if CSS import already exists
  const hasCssImport = content.includes("import '../css/pages/") || content.includes('import "../css/pages/');
  if (hasCssImport) {
    console.log(`✓ ${file} - CSS import already exists`);
    return;
  }
  
  // Convert filename to CSS path
  const fileName = file.replace('.tsx', '');
  const pageName = fileName.toLowerCase().replace(/([A-Z])/g, '-$1').substring(1);
  const cssImport = `import '../css/pages/${pageName}.css'`;
  
  // Find the last import statement
  const importLines = content.split('\n');
  let lastImportIndex = 0;
  for (let i = 0; i < importLines.length; i++) {
    if (importLines[i].startsWith('import ')) {
      lastImportIndex = i;
    }
  }
  
  // Add CSS import after the last import
  const newContent = [
    ...importLines.slice(0, lastImportIndex + 1),
    cssImport,
    ...importLines.slice(lastImportIndex + 1)
  ].join('\n');
  
  fs.writeFileSync(filePath, newContent);
  console.log(`✓ Added CSS import to ${file}`);
  updatedCount++;
});

console.log(`\nUpdated ${updatedCount} files`);

