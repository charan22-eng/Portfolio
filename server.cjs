const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const args=process.argv;
const opt=(k,d)=>args.includes(k)?args[args.indexOf(k)+1]:d;
const port=Number(opt('--port',4173)),host=opt('--host','127.0.0.1');
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.png':'image/png','.webp':'image/webp','.pdf':'application/pdf','.ttf':'font/ttf'};
const server=module.exports=http.createServer((req,res)=>{
  let file=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html';
  const type=types[path.extname(file)];
  if(!type||!/^((vendor|assets)\/)?[\w.-]+$/.test(file)){res.writeHead(404);res.end();return}
  fs.readFile(path.join(__dirname,file),(err,data)=>{
    if(err){res.writeHead(404);res.end();return}
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-cache'});res.end(data);
  });
});
server.listen(port,host,()=>console.log('Serving portfolio on http://'+host+':'+server.address().port));
