import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Get all TSX files in src/pages
const pagesDir = path.join(__dirname, '../src/pages');
const cssDir = path.join(__dirname, '../src/css/pages');
const files = fs.readdirSync(pagesDir).filter(file => file.endsWith('.tsx') && file !== 'Test.tsx');

console.log(`Found ${files.length} pages to process\n`);

files.forEach(file => {
  const fileName = file.replace('.tsx', '');
  const pageName = fileName.toLowerCase().replace(/([A-Z])/g, '-$1').substring(1); // Convert PascalCase to kebab-case
  const cssFileName = `${pageName}.css`;
  const cssFilePath = path.join(cssDir, cssFileName);
  
  // Check if CSS file already exists
  if (fs.existsSync(cssFilePath)) {
    console.log(`✓ ${file} - CSS file already exists (${cssFileName})`);
    return;
  }
  
  // Create a minimal CSS file
  const cssContent = `/* ${fileName} Page Styles */

.${pageName}-wrapper {
  /* Add your styles here */
}

/* TODO: Extract inline styles from ${file} and move them here */
`;

  fs.writeFileSync(cssFilePath, cssContent);
  console.log(`✓ Created ${cssFileName} for ${file}`);
});

console.log(`\nCreated CSS files in ${cssDir}`);
console.log('\nNext: Run "node scripts/add-css-imports.mjs" to add imports');

