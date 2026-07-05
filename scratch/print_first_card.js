const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
const content = fs.readFileSync(filepath, 'utf8');

// Find the first svc-card block
const startIdx = content.indexOf('<div class="svc-card');
const nextCardIdx = content.indexOf('<div class="svc-card', startIdx + 20);

console.log(content.substring(startIdx, nextCardIdx).trim());
