const fs = require('fs');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';
let content = fs.readFileSync(filepath, 'utf8');

// Define image mappings for each service
const mappings = {
  "Hair Cutting &amp; Styling": { img: "assets/hair-cut.jpg", alt: "Hair Cutting & Styling" },
  "Colour &amp; Highlights": { img: "assets/hair-color.jpg", alt: "Colour & Highlights" },
  "Keratin &amp; Smoothening": { img: "assets/hair-keratin.jpg", alt: "Keratin & Smoothening" },
  "Hair Spa &amp; Scalp Therapy": { img: "assets/hair-spa.jpg", alt: "Hair Spa & Scalp Therapy" },
  "Facials &amp; Skincare": { img: "assets/facials.jpg", alt: "Facials & Skincare" },
  "Manicure &amp; Pedicure": { img: "assets/manicure.jpg", alt: "Manicure & Pedicure" },
  "Nail Art &amp; Extensions": { img: "assets/nail-art.jpg", alt: "Nail Art & Extensions" },
  "Threading &amp; Waxing": { img: "assets/threading.jpg", alt: "Threading & Waxing" },
  "Bridal &amp; Party Makeup": { img: "assets/makeup.jpg", alt: "Bridal & Party Makeup" }
};

// We will split the file by `<div class="svc-card` and process each card
const parts = content.split('<div class="svc-card');

for (let i = 1; i < parts.length; i++) {
  // Extract the card content
  let cardContent = parts[i];
  
  // Find the service name
  let nameMatch = cardContent.match(/<div class="svc-name">(.*?)<\/div>/);
  if (nameMatch) {
    const serviceName = nameMatch[1].trim();
    const map = mappings[serviceName];
    
    if (map) {
      console.log(`Mapping ${serviceName} -> ${map.img}`);
      // Find the first <div class="svc-stage"> and insert the image wrapper and overlay
      const stageIdx = cardContent.indexOf('<div class="svc-stage">');
      if (stageIdx !== -1) {
        const insertPos = stageIdx + '<div class="svc-stage">'.length;
        const injection = `
        <div class="svc-img-wrapper">
          <img src="${map.img}" alt="${map.alt}" class="svc-img" loading="lazy">
        </div>
        <div class="svc-stage-overlay"></div>`;
        
        parts[i] = cardContent.substring(0, insertPos) + injection + cardContent.substring(insertPos);
      } else {
        console.log(`Warning: svc-stage not found for ${serviceName}`);
      }
    } else {
      console.log(`Warning: No image mapping found for service name: ${serviceName}`);
    }
  } else {
    console.log("Warning: svc-name not found in card part", i);
  }
}

// Rejoin and write back
const newContent = parts.join('<div class="svc-card');
fs.writeFileSync(filepath, newContent, 'utf8');

console.log("Services HTML update successful!");
