// Bundle the static page into one document for local previews and sharing.
const fs=require('node:fs');
const read=file=>fs.readFileSync(file,'utf8');
const uri=(file,type)=>'data:'+type+';base64,'+fs.readFileSync('assets/'+file).toString('base64');
const scripts=[];
let html=read('index.html')
 .replace(/<link rel="preload".*?>/,'')
 .replace('<link rel="stylesheet" href="style.css">',()=>'<style>'+read('style.css').replace('assets/geist.ttf',uri('geist.ttf','font/ttf'))+'</style>')
 .replace(/<script defer src="([^"]+)"><\/script>/g,(_,file)=>{
   let body=read(file);
   if(file==='portrait.js'){
     body=body.replace("face.src='assets/portrait.png'","face.src=window.offlinePortrait")
       .replace("if(location.protocol==='file:')","if(!window.offlinePortrait)")
       .replace("'url(assets/portrait.png) center 55% / auto 72% no-repeat'","'url('+face.src+') center 55% / auto 72% no-repeat'");
   }
   if(file==='data.js')body=body.replace('assets/console.png',uri('console.png','image/png'))
     .replace('assets/pine.webp',uri('pine.webp','image/webp')).replace('assets/viaduct.webp',uri('viaduct.webp','image/webp'));
   scripts.push(body);return '';
 })
 .replaceAll('href="assets/Sri-Charan-Resmai.pdf" target="_blank"','download="Sri-Charan-Resmai.pdf" href="'+uri('Sri-Charan-Resmai.pdf','application/pdf')+'"');
scripts.unshift(read('assets/offline.js'));
html=html.replace('</body>',()=>scripts.map(s=>'<script>'+s.replace(/<\/script/gi,'<\\/script')+'\n</script>').join('\n')+'</body>');
fs.writeFileSync('Sri-Charan-Portfolio.html',html);
