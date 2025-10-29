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

console.log('Fixing syntax errors...\n');

const jsxFiles = findJsxFiles('src');
let fixedCount = 0;

jsxFiles.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    // Fix: key'value' -> key: 'value' (for object literals)
    content = content.replace(/(\w+)'([^']+)'/g, "$1: '$2'");
    
    // Fix: key'' -> key: ''
    content = content.replace(/(\w+)''/g, "$1: ''");
    
    // Fix missing closing parenthesis and brackets
    content = content.replace(/details\)/g, "details: '' })");
    content = content.replace(/type\.type/g, "type: formData.type");
    content = content.replace(/label\.label/g, "label: formData.label");
    content = content.replace(/details\.details/g, "details: formData.details");
    
    // Fix ternary operators with missing colons
    content = content.replace(/\?\s*'available''offline'/g, "? 'available' : 'offline'");
    content = content.replace(/'available''/g, "'available' : ");
    
    // Fix incomplete conditionals
    content = content.replace(/available'offline'/g, "'available' : 'offline'");
    
    // Fix missing closing in object destructuring
    content = content.replace(/\{ from'', to\)/g, "{ from: '', to: '' }");
    content = content.replace(/\{ type'Bank Account'/g, "{ type: 'Bank Account'");
    content = content.replace(/label''/g, "label: ''");
    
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

