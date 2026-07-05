const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
const content = fs.readFileSync(filepath, 'utf8');
const lines = content.split('\n');

console.log("Total lines:", lines.length);

lines.forEach((line, idx) => {
  const lineNum = idx + 1;
  // Search for comments or section headings
  if (line.includes('═══') || line.includes('id=') || line.includes('class="services"') || line.toLowerCase().includes('services')) {
    if (line.length < 300) { // skip lines with base64 data
      console.log(`${lineNum}: ${line.trim()}`);
    }
  }
});
