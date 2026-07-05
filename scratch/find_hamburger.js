const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
const content = fs.readFileSync(filepath, 'utf8');
const lines = content.split('\n');

lines.forEach((line, idx) => {
  if (line.includes('hamburger') || line.includes('addEventListener') || line.includes('scroll') || line.includes('navbar')) {
    if (line.length < 300) {
      console.log(`${idx + 1}: ${line.trim()}`);
    }
  }
});
