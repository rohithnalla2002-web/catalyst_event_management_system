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

function fixSyntax(content) {
  // Fix object literal syntax: type'value' -> type: 'value'
  let fixed = content.replace(/(\w+)'([^']+)'/g, "$1: '$2'");
  
  // Fix object literal syntax: key'' -> key: ''
  fixed = fixed.replace(/(\w+)''/g, "$1: ''");
  
  // Fix object literal syntax: key) -> key: '') or fix closing
  fixed = fixed.replace(/(\w+)\)/g, (match, key) => {
    // Check if it's at the end of an object literal
    if (match.includes(',')) {
      return match;
    }
    // If it's a closing for an incomplete statement, fix it
    return key === 'details' && !content.includes(key + ':') ? `${key}: ''` : match;
  });
  
  // Fix missing spaces after colons in some cases
  fixed = fixed.replace(/([a-zA-Z_$][a-zA-Z0-9_$]*):([^\s'",])/g, "$1: $2");
  
  return fixed;
}

console.log('Fixing syntax errors in .jsx files...\n');

const jsxFiles = findJsxFiles('src');
let fixedCount = 0;

jsxFiles.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const fixed = fixSyntax(content);
    
    if (content !== fixed) {
      fs.writeFileSync(file, fixed, 'utf8');
      console.log(`✓ Fixed: ${file}`);
      fixedCount++;
    }
  } catch (error) {
    console.error(`✗ Error: ${file}`, error.message);
  }
});

console.log(`\nFixed ${fixedCount} files`);

