const fs = require('fs');
const path = require('path');

function findTsxFiles(dir) {
  const files = fs.readdirSync(dir);
  const result = [];
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory() && !filePath.includes('node_modules')) {
      result.push(...findTsxFiles(filePath));
    } else if (file.endsWith('.tsx')) {
      result.push(filePath);
    }
  });
  
  return result;
}

console.log('Finding all .tsx files...\n');

const tsxFiles = findTsxFiles('src');
console.log(`Found ${tsxFiles.length} .tsx files to delete\n`);

let deletedCount = 0;

tsxFiles.forEach(file => {
  try {
    // Check if corresponding .jsx file exists
    const jsxFile = file.replace(/\.tsx$/, '.jsx');
    if (fs.existsSync(jsxFile)) {
      fs.unlinkSync(file);
      console.log(`✓ Deleted: ${file}`);
      deletedCount++;
    } else {
      console.log(`⚠ Skipped (no .jsx counterpart): ${file}`);
    }
  } catch (error) {
    console.error(`✗ Error deleting ${file}:`, error.message);
  }
});

console.log(`\n${deletedCount} files deleted successfully`);

