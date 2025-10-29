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

function fixImports(content) {
  // Remove .jsx from node_modules imports
  let fixed = content
    .replace(/from\s+['"]react\.jsx['"]/g, "from 'react'")
    .replace(/from\s+['"]react-dom\/client\.jsx['"]/g, "from 'react-dom/client'")
    .replace(/from\s+['"]react-router-dom\.jsx['"]/g, "from 'react-router-dom'")
    .replace(/from\s+['"]chart\.js\.jsx['"]/g, "from 'chart.js'");
  
  return fixed;
}

console.log('Fixing imports in .jsx files...\n');

const jsxFiles = findJsxFiles('src');
let fixedCount = 0;

jsxFiles.forEach(file => {
  try {
    const content = fs.readFileSync(file, 'utf8');
    const fixed = fixImports(content);
    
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

