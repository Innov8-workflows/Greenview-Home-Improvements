/* Greenview Home Improvements - single file build
   Injects base64 data URIs into template.html and writes ../index.html
   Run:  node _src/build.js      (from the project folder)
*/
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ASSETS = process.env.GV_ASSETS || path.join(__dirname, 'assets');

const mime = f => ({'.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.mp4':'video/mp4'})[path.extname(f).toLowerCase()] || 'application/octet-stream';
const uri  = f => 'data:' + mime(f) + ';base64,' + fs.readFileSync(path.join(ASSETS, f)).toString('base64');

const MAP = {
  FAVICON:   'favicon.png',
  LOGO:      'logo.webp',        // light background version, used in the navbar and footer
  LOGO_DARK: 'logo-dark.webp',   // transparent white and lime version, used on the hero photo
  HERO_A:  'lg-resin-1.webp',
  HERO_B:  'lg-roof-1.webp',
  HERO_C:  'lg-patio-paving-1.webp',
  TR_1:    'lg-tree-removal-01.webp',
  TR_2:    'lg-UPVC-install-1.webp',
  TR_3:    'lg-fencing-1.webp',
  CTA_BG:  'lg-artifical-grass-1.webp',
  ABOUT:   'about-van.webp',
  G1:      'sm-resin-1.webp',
  G2:      'sm-roof-1.webp',
  G3:      'sm-patio-paving-1.webp',
  G4:      'sm-fencing-1.webp',
  G5:      'sm-artifical-grass-1.webp',
  G6:      'sm-UPVC-install-1.webp',
  G7:      'sm-tree-removal-01.webp',
};

let html = fs.readFileSync(path.join(__dirname, 'template.html'), 'utf8');

// cache each file once so repeats (roof, resin) do not double the payload cost of encoding
const cache = {};
for (const [token, file] of Object.entries(MAP)) {
  if (!cache[file]) cache[file] = uri(file);
  const before = html;
  html = html.split('{{' + token + '}}').join(cache[file]);
  if (before === html) console.warn('WARN token not found in template: ' + token);
}

const left = html.match(/\{\{[A-Z0-9_]+\}\}/g);
if (left) { console.error('ERROR unreplaced tokens: ' + [...new Set(left)].join(', ')); process.exit(1); }

const out = path.join(ROOT, 'index.html');
fs.writeFileSync(out, html);
console.log('built ' + out + '  ' + (fs.statSync(out).size / 1048576).toFixed(2) + ' MB');
