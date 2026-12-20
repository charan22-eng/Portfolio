const fs=require('node:fs');
const src=fs.readFileSync('assets/portrait.png').toString('base64');
fs.writeFileSync('assets/offline.js',"window.offlinePortrait='data:image/png;base64,"+src+"';\n");
