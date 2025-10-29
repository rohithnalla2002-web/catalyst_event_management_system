const fs = require('fs');
const path = require('path');

// Recursively find all .tsx files
function findTsxFiles(dir, fileList = []) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !filePath.includes('node_modules')) {
      findTsxFiles(filePath, fileList);
    } else if (file.endsWith('.tsx')) {
      fileList.push(filePath);
    }
  });
  
  return fileList;
}

// Convert TypeScript syntax to JavaScript
function convertTsToJs(content) {
  let jsContent = content;
  
  // Remove type annotations from function parameters
  jsContent = jsContent.replace(/\(([^)]+):\s*([^)]+)\)/g, (match, params) => {
    // Remove type annotations from each parameter
    return '(' + params.replace(/\s*:\s*[A-Za-z0-9<>\{\}\[\]|&\s]+/g, '') + ')';
  });
  
  // Remove interface definitions
  jsContent = jsContent.replace(/^\s*interface\s+\w+\s*\{[\s\S]*?\}/gm, '');
  
  // Remove type assertions
  jsContent = jsContent.replace(/\s+as\s+[A-Za-z0-9<>\{\}\[\]|&\s]+/g, '');
  
  // Remove non-null assertions
  jsContent = jsContent.replace(/\!/g, '');
  
  // Remove type imports
  jsContent = jsContent.replace(/import\s+type\s+\{[^}]*\}\s+from\s+['"][^'"]+['"]/g, '');
  
  // Remove ReactNode type references
  jsContent = jsContent.replace(/\s*:\s*ReactNode/g, '');
  
  // Remove generic types like Array<T> to Array
  jsContent = jsContent.replace(/Array<[^>]+>/g, 'Array');
  
  // Remove Record<...> types
  jsContent = jsContent.replace(/Record<[^>]+>/g, 'Object');
  
  return jsContent;
}

// Update import statements to use .jsx
function updateImports(content) {
  let updated = content;
  
  // Update imports like: import Something from './Something'
  // to: import Something from './Something.jsx'
  const importRegex = /import\s+([\w\s,\{\}]+)\s+from\s+['"]([^'"]+)(\.tsx)?['"]/g;
  
  updated = updated.replace(importRegex, (match, imports, filePath) => {
    // Don't add extension if it already has .jsx or .js
    if (filePath.endsWith('.jsx') || filePath.endsWith('.js') || filePath.startsWith('.') === false) {
      return match;
    }
    
    // If no extension, add .jsx
    if (!filePath.includes('.')) {
      return match.replace(/['"]$/, '.jsx"');
    }
    
    return match;
  });
  
  return updated;
}

console.log('Starting conversion...\n');

// Find all .tsx files
const tsxFiles = findTsxFiles('src');

console.log(`Found ${tsxFiles.length} .tsx files\n`);

// Convert each file
let convertedCount = 0;
const convertedFiles = [];

tsxFiles.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const jsContent = convertTsToJs(content);
    const updatedImports = updateImports(jsContent);
    
    // Create .jsx file
    const jsxFile = file.replace(/\.tsx$/, '.jsx');
    fs.writeFileSync(jsxFile, updatedImports, 'utf8');
    
    convertedFiles.push({
      original: file,
      converted: jsxFile
    });
    
    convertedCount++;
    console.log(`✓ Converted: ${file}`);
  } catch (error) {
    console.error(`✗ Error converting ${file}:`, error.message);
  }
});

console.log(`\n${convertedCount} files converted successfully`);

// Now update all .jsx files to reference other .jsx files
console.log('\nUpdating imports in all files...');

findTsxFiles('src').forEach(file => {
  const jsxFile = file.replace(/\.tsx$/, '.jsx');
  
  if (fs.existsSync(jsxFile)) {
    try {
      let content = fs.readFileSync(jsxFile, 'utf8');
      let updated = false;
      
      // Update all imports to use .jsx extension
      const lines = content.split('\n');
      const updatedLines = lines.map(line => {
        // Match import statements without extension
        if (line.trim().startsWith('import') && line.includes('from')) {
          const importMatch = line.match(/from\s+['"]([^'"]+)['"]/);
          if (importMatch && !importMatch[1].endsWith('.jsx') && !importMatch[1].endsWith('.js') && !importMatch[1].endsWith('.css')) {
            updated = true;
            return line.replace(/from\s+['"]([^'"]+)['"]/, `from '$1.jsx'`);
          }
        }
        return line;
      });
      
      if (updated) {
        fs.writeFileSync(jsxFile, updatedLines.join('\n'), 'utf8');
        console.log(`✓ Updated imports in: ${jsxFile}`);
      }
    } catch (error) {
      console.error(`✗ Error updating ${jsxFile}:`, error.message);
    }
  }
});

console.log('\nConversion complete!');
console.log('\nNext steps:');
console.log('1. Review the converted .jsx files');
console.log('2. Update index.html to use main.jsx instead of main.tsx');
console.log('3. Update vite.config.ts or create vite.config.js');
console.log('4. Delete original .tsx files once verified');

