const fs = require('fs');
const path = require('path');

function getAllTsxFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      getAllTsxFiles(filePath, fileList);
    } else if (file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Function to convert TypeScript syntax to JavaScript
function convertTsToJs(content) {
  // Remove TypeScript-specific syntax
  let jsContent = content
    // Remove type annotations from function parameters: (param: type) => (param)
    .replace(/\s*:\s*[A-Za-z0-9<>\{\}\[\]|&\s]+\s*(?=\)|,|$)/g, '')
    // Remove interface definitions
    .replace(/^\s*interface\s+\w+\s*\{[^}]*\}/gm, '')
    // Remove type assertions: as Type
    .replace(/\s+as\s+[A-Za-z0-9<>\{\}\[\]|&\s]+/g, '')
    // Remove React.ReactNode, ReactNode etc
    .replace(/: ReactNode/g, '')
    // Remove explicit type declarations like : string
    .replace(/\s*:\s*(string|number|boolean|any|void|object|Array<[^>]+>|Record<[^>]+>)\s*/g, ' ')
    // Clean up multiple spaces
    .replace(/\s{2,}/g, ' ')
    // Remove unused imports
    .replace(/^import\s+type\s+.*$/gm, '');
    
  return jsContent;
}

// Get all .tsx files
const tsxFiles = getAllTsxFiles('src');

console.log(`Found ${tsxFiles.length} .tsx files to convert`);

tsxFiles.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const jsContent = convertTsToJs(content);
    
    // Create .jsx file
    const jsxFile = file.replace('.tsx', '.jsx');
    fs.writeFileSync(jsxFile, jsContent, 'utf8');
    
    console.log(`Converted: ${file} -> ${jsxFile}`);
  } catch (error) {
    console.error(`Error converting ${file}:`, error.message);
  }
});

// Update imports in all .jsx files to use .jsx extensions
const jsxFiles = getAllTsxFiles('src').map(f => f.replace('.tsx', '.jsx'));

jsxFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Update imports to use .jsx extensions
    content = content.replace(
      /from\s+['"]\.\/([^'"]+)['"]/g,
      (match, p1) => {
        if (!p1.includes('.')) {
          return match; // Don't change imports without extensions
        }
        return match; // Preserve original import
      }
    );
    
    // Update imports from './SomeFile' to './SomeFile.jsx'
    content = content.replace(
      /from\s+['"]\.\/[^'"\.]+['"]/g,
      (match) => {
        if (!match.includes('../')) {
          return match.replace(/['"]$/, '.jsx"');
        }
        return match;
      }
    );
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated imports in: ${file}`);
  } catch (error) {
    console.error(`Error updating imports in ${file}:`, error.message);
  }
});

console.log('\nConversion complete!');
console.log('Now you need to:');
console.log('1. Delete all .tsx files manually or with: find src -name "*.tsx" -delete');
console.log('2. Update all imports in .jsx files to reference .jsx instead of .tsx');

