const fs = require('fs');
const path = require('path');

function findJsxFiles(dir) {
  const files = fs.readdirSync(dir);
  const result = [];
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !filePath.includes('node_modules')) {
      result.push(...findJsxFiles(filePath));
    } else if (file.endsWith('.jsx')) {
      result.push(filePath);
    }
  });
  
  return result;
}

console.log('Applying comprehensive fix...\n');

const jsxFiles = findJsxFiles('src');
let fixedCount = 0;

jsxFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Remove :  from import statements
    content = content.replace(/from\s+['"]\s*([^'"]*?):\s*['"]/g, "from '$1'");
    content = content.replace(/from\s+["']\s*([^"'"]*?):\s*["']/g, 'from "$1"');
    
    // Fix object properties: key'value' -> key: 'value'
    content = content.replace(/([{,]\s*)(\w+)'([^']+)'/g, "$1$2: '$3'");
    
    // Fix empty string properties: key'' -> key: ''
    content = content.replace(/([{,]\s*)(\w+)''/g, "$1$2: ''");
    
    if (content !== original) {
      fs.writeFileSync(file, content, 'utf8');
      console.log(`✓ Fixed: ${file}`);
      fixedCount++;
    }
  } catch (error) {
    console.error(`✗ Error: ${file}`, error.message);
  }
});

console.log(`\nFixed ${fixedCount} files`);

