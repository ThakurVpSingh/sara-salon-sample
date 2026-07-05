const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
const content = fs.readFileSync(filepath, 'utf8');

const regex = /<div class="svc-stage">([\s\S]*?)<\/div>/g;
let match;
let count = 0;

while ((match = regex.exec(content)) !== null) {
  count++;
  console.log(`--- Stage ${count} ---`);
  console.log(match[1].trim());
  console.log();
}
