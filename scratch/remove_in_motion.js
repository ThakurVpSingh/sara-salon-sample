const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
let content = fs.readFileSync(filepath, 'utf8');

// Regex to match the label with optional spaces/newlines
const newContent = content.replace(/<div class="svc-stage-label">\s*<span class="svc-rec-dot"><\/span>\s*In Motion\s*<\/div>/g, '');

fs.writeFileSync(filepath, newContent, 'utf8');

console.log("All 'In Motion' labels removed successfully!");
