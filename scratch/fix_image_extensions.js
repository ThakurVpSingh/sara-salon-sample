const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
let content = fs.readFileSync(filepath, 'utf8');

// Replace all occurrences of assets/*.jpg with assets/*.png
const newContent = content
  .replace(/assets\/hair-cut\.jpg/g, 'assets/hair-cut.png')
  .replace(/assets\/hair-color\.jpg/g, 'assets/hair-color.png')
  .replace(/assets\/hair-keratin\.jpg/g, 'assets/hair-keratin.png')
  .replace(/assets\/hair-spa\.jpg/g, 'assets/hair-spa.png')
  .replace(/assets\/facials\.jpg/g, 'assets/facials.png')
  .replace(/assets\/manicure\.jpg/g, 'assets/manicure.png')
  .replace(/assets\/nail-art\.jpg/g, 'assets/nail-art.png')
  .replace(/assets\/threading\.jpg/g, 'assets/threading.png')
  .replace(/assets\/makeup\.jpg/g, 'assets/makeup.png');

fs.writeFileSync(filepath, newContent, 'utf8');

console.log("Image extensions fixed successfully!");
