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

console.log('Applying final fixes...\n');

const jsxFiles = findJsxFiles('src');
let fixedCount = 0;

jsxFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Fix: key'value' -> key: 'value' in object literals
    // Only fix inside {...} context
    content = content.replace(/([{,]\s*)(\w+)'([^']+)'/g, "$1$2: '$3'");
    
    // Fix: key'' -> key: ''
    content = content.replace(/([{,]\s*)(\w+)''/g, "$1$2: ''");
    
    // Fix ternary with missing colon: 'a''b' -> 'a' : 'b'
    content = content.replace(/'\w+'\)''(\w+)'/g, "'$1' : '$2'");
    
    // Fix className template literals
    content = content.replace(/\$\{(\w+)\s*\}\s*=>\s*onClose/g, "active' } onClick={() => onClose");
    
    // Fix ternary with extra quotes
    content = content.replace(/\?'active':\s*''\)/g, "'active' : '' })");
    
    // Fix object destructuring: { type'value'
    content = content.replace(/\{(\s*\w+)'([^']+)'/g, "{$1: '$2'");
    
    // Fix incomplete expressions
    content = content.replace(/(\w+)\.(\w+)\.(\w+)/g, "$1.$2.$3");
    
    // Fix: onChange={(e) => setFormData({...formData, key} without closing
    content = content.replace(/setFormData\(\{\.\.\.formData,\s*(\w+)\}\)/g, 
      (match, key) => `setFormData({...formData, ${key}: e.target.value })`);
    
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

