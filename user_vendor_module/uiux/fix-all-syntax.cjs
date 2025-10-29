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
  // Fix: key'value' -> key: 'value'
  content = content.replace(/(\w+)'([^']+)'/g, "$1: '$2'");
  
  // Fix: key'' -> key: ''
  content = content.replace(/(\w+)''/g, "$1: ''");
  
  // Fix: 'available''offline' -> 'available' : 'offline'
  content = content.replace(/('available')''/g, "$1' : 'offline'");
  
  // Fix: condition ? 'value''value2' -> condition ? 'value' : 'value2'
  content = content.replace(/\?\s*'([^']+)'('([^']+)')/g, "? '$1' : '$2'");
  
  // Fix incomplete spread: ...formData, key) -> ...formData, key: )
  content = content.replace(/\.\.\.formData,\s*(\w+)\)/g, "...formData, $1: '' })");
  
  // Fix missing closing in object: { key: value) -> { key: value })
  content = content.replace(/(\{[^)]+)\}/g, (match) => {
    if (match.includes(')') && !match.endsWith('})')) {
      return match + '})';
    }
    return match;
  });
  
  // Fix: length) -> length: 5) or similar
  content = content.replace(/(\w+)\(\)\.map\(\(/g, (match, keyword) => {
    if (keyword === 'length') {
      return "length: 5 }).map((";
    }
    return match;
  });
  
  // Fix triple quotes in template literals
  content = content.replace(/`([^`]*'){3}`/g, (match) => {
    return match.replace(/([a-zA-Z_$])'('([a-zA-Z_$])/g, "$1' : '$2");
  });
  
  // Fix: onChange={(e) => setFormData({...formData, key} -> onChange={(e) => setFormData({...formData, key: e.target.value })
  content = content.replace(/setFormData\(\{\.\.\.formData,\s*(\w+)\}\)/g, 
    (match, key) => `setFormData({...formData, ${key}: e.target.value })`);
  
  // Fix incomplete method calls: formData.type)
  content = content.replace(/formData\.(\w+)\)/g, "formData.$1 : '' })");
  
  // Fix: { from'', to -> { from: '', to:
  content = content.replace(/(from)''/g, "$1: ''");
  content = content.replace(/(to)\)/g, "$1: '' }");
  
  // Fix conditional rendering with missing colons
  content = content.replace(/\(\?\s*'([^']+)''([^']+)'\)/g, "(? '$1' : '$2')");
  
  // Fix missing quotes in className conditions
  content = content.replace(/\$\{([^}]*)\s*''([^}]+)\}/g, "${$1' : '$2}");
  
  // Fix style objects missing colons
  content = content.replace(/(\w+):([^:,}]+),/g, (match) => {
    if (!match.includes(':') || match.includes('::')) {
      return match;
    }
    return match;
  });
  
  // Fix ternary with missing colon
  content = content.replace(/\?\s*['"](\w+)['"]''(\w+)['"]\)/g, "? '$1' : '$2')");
  
  // Fix missing closing braces in functions
  content = content.replace(/(\w+)\s*=>\s*\(([^)]+)\)/g, (match, param, body) => {
    if (!body.includes('return')) {
      return `${param} => (${body} ))`;
    }
    return match;
  });
  
  // Fix incomplete array brackets
  content = content.replace(/\[([^\]]+)\]/g, (match, content) => {
    if (!content.includes('}')) {
      return match;
    }
    return match;
  });
  
  return content;
}

console.log('Fixing syntax errors in all .jsx files...\n');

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

