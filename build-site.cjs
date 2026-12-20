const fs = require('node:fs');
const path = require('node:path');

// Publish only browser-facing files. Keep logs, local bundles and tests out of Vercel's output.
const root = __dirname;
const out = path.join(root, 'dist');
const files = [
  'index.html', 'style.css', 'app.js', 'data.js', 'portrait.js', 'play.js',
  'assets/console.png', 'assets/geist.ttf', 'assets/OFL.txt', 'assets/pine.webp',
  'assets/portrait.png', 'assets/Sri-Charan-Resmai.pdf', 'assets/viaduct.webp',
  'vendor/gsap.min.js', 'vendor/ScrollTrigger.min.js',
];
for (const file of files) {
  const destination = path.join(out, file);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(path.join(root, file), destination);
}
console.log(`Built ${files.length} static files in dist.`);
