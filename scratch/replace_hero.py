import os

filepath = r"c:\Users\vaibh\Downloads\Salon\sara-v4-work.html"

with open(filepath, "r", encoding="utf-8") as f:
    content = f.read()

# Find start of hero-slides
start_idx = content.find('<div class="hero-slides" id="heroSlides">')
if start_idx == -1:
    # Try with spaces
    start_idx = content.find('  <div class="hero-slides" id="heroSlides">')

# Find start of hero-content
end_idx = content.find('<div class="hero-content">')
if end_idx == -1:
    end_idx = content.find('  <div class="hero-content">')

if start_idx == -1 or end_idx == -1:
    print(f"Error: Markers not found. start_idx={start_idx}, end_idx={end_idx}")
    exit(1)

# We want to replace everything from start_idx up to end_idx
replacement = """  <div class="hero-tour-label">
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

"""

new_content = content[:start_idx] + replacement + content[end_idx:]

with open(filepath, "w", encoding="utf-8") as f:
    f.write(new_content)

print("Replacement successful!")
