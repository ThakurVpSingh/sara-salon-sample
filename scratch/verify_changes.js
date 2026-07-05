const fs = require('fs');
const c = fs.readFileSync('sara-v4-work.html', 'utf8');

console.log('3D Virtual Tour Live:', c.includes('3D Virtual Tour Live'));
console.log('In Motion:', c.includes('In Motion'));
console.log('scroll-padding-top:', c.includes('scroll-padding-top:72px'));
console.log('manifest link:', c.includes('rel="manifest"'));
console.log('apple-mobile-web-app-capable:', c.includes('apple-mobile-web-app-capable'));
console.log('apple-touch-icon:', c.includes('apple-touch-icon'));
console.log('serviceWorker register:', c.includes('serviceWorker.register'));
console.log('hero-scroll hidden on mobile:', c.includes('.hero-scroll{display:none !important}'));

// Check PWA files exist
console.log('manifest.json exists:', fs.existsSync('manifest.json'));
console.log('sw.js exists:', fs.existsSync('sw.js'));
console.log('icon-192.png exists:', fs.existsSync('assets/icon-192.png'));
console.log('icon-512.png exists:', fs.existsSync('assets/icon-512.png'));

// Check scroll indicator is between marquee and about
const heroScrollIdx = c.indexOf('class="hero-scroll"');
const marqueeIdx = c.indexOf('class="marquee-strip"');
const aboutIdx = c.indexOf('id="about"');
console.log('Scroll after marquee:', heroScrollIdx > marqueeIdx);
console.log('Scroll before about:', heroScrollIdx < aboutIdx);
