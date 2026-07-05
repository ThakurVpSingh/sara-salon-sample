const fs = require('fs');
const content = fs.readFileSync('c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html', 'utf8');
const lines = content.split('\n');
lines.forEach((line, idx) => {
  if (line.toLowerCase().includes('aurora')) {
    console.log(`${idx + 1}: ${line.trim()}`);
  }
});
