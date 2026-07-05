const fs = require('fs');
const path = require('path');

const filepath = 'c:\\Users\\vaibh\\Downloads\\Salon\\sara-v4-work.html';

let content = fs.readFileSync(filepath, 'utf8');

// Find start of hero-slides
let start_idx = content.indexOf('<div class="hero-slides" id="heroSlides">');
if (start_idx === -1) {
  start_idx = content.indexOf('  <div class="hero-slides" id="heroSlides">');
}

// Find start of hero-content
let end_idx = content.indexOf('<div class="hero-content">');
if (end_idx === -1) {
  end_idx = content.indexOf('  <div class="hero-content">');
}

if (start_idx === -1 || end_idx === -1) {
  console.log(`Error: Markers not found. start_idx=${start_idx}, end_idx=${end_idx}`);
  process.exit(1);
}

const replacement = `  <div class="hero-tour-label">
    <div class="tour-dot"></div>
    3D Virtual Tour Live
  </div>
  <!-- 3D AR Panorama Canvas Container -->
  <div id="hero-3d-canvas" style="position:absolute;inset:0;z-index:1;background:#050302;"></div>
  <div class="hero-overlay" style="z-index:2;"></div>
  <div class="hero-vignette" style="z-index:3;pointer-events:none;"></div>
  
  <!-- Floating Hotspots -->
  <div class="hotspot" id="hotspot-hair" style="display:none;">
    <button class="hotspot-trigger" aria-label="Hair Styling Station info">✦</button>
    <div class="hotspot-card">
      <h3>Styling Stations</h3>
      <p>Luxury Italian leather chairs, gold-framed mirrors, and master stylists ready to transform your look.</p>
      <a href="#services">View Services</a>
    </div>
  </div>
  <div class="hotspot" id="hotspot-nails" style="display:none;">
    <button class="hotspot-trigger" aria-label="Nail Lounge info">✦</button>
    <div class="hotspot-card">
      <h3>Nail Art Bar</h3>
      <p>Our dedicated lounge for custom nail extensions, manicures, and premium gel nail art.</p>
      <a href="#services">Nail Menu</a>
    </div>
  </div>
  <div class="hotspot" id="hotspot-spa" style="display:none;">
    <button class="hotspot-trigger" aria-label="Private Spa Room info">✦</button>
    <div class="hotspot-card">
      <h3>Skincare & Spa Rooms</h3>
      <p>Private luxury cabins for relaxing facials, organic skincare, and therapeutic body massages.</p>
      <a href="#services">Spa Services</a>
    </div>
  </div>
  <div class="hotspot" id="hotspot-lounge" style="display:none;">
    <button class="hotspot-trigger" aria-label="Reception Lounge info">✦</button>
    <div class="hotspot-card">
      <h3>Reception & Lounge</h3>
      <p>A welcoming space where you can enjoy artisanal coffee, tea, and consult with our experts.</p>
      <a href="#booking">Book Now</a>
    </div>
  </div>

  <!-- Interactive 3D Controls -->
  <div class="hero-3d-controls" style="position: absolute; bottom: 85px; left: 3.5rem; z-index: 10; display: flex; gap: 0.75rem;">
    <button id="btn-3d-rotate" class="btn-ghost" style="padding: 0.4rem 1rem; font-size: 0.65rem; border-radius: 1px; letter-spacing: 0.1em; background: rgba(18, 17, 16, 0.6); backdrop-filter: blur(5px); border-color: rgba(197, 168, 128, 0.4); text-transform: uppercase;">Pause Rotation</button>
    <button id="btn-3d-hotspots" class="btn-ghost" style="padding: 0.4rem 1rem; font-size: 0.65rem; border-radius: 1px; letter-spacing: 0.1em; background: rgba(18, 17, 16, 0.6); backdrop-filter: blur(5px); border-color: rgba(197, 168, 128, 0.4); text-transform: uppercase;">Hide Info Spots</button>
  </div>

`;

const new_content = content.substring(0, start_idx) + replacement + content.substring(end_idx);

fs.writeFileSync(filepath, new_content, 'utf8');

console.log("Replacement successful!");
