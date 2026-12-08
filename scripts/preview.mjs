import {createServer} from 'node:http';
import {readFile, stat} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';
import {headers} from './site-config.mjs';
const root=resolve(process.argv[2] || 'dist');
const port=Number(process.argv[3] || 3222);
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml','.txt':'text/plain'};
createServer(async(req,res)=>{
  for(const [key,value] of Object.entries(headers)) res.setHeader(key,value);
  try{
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if(pathname.split('/').some(part=>part.startsWith('.'))) throw Error('hidden');
    let file=resolve(root,`.${pathname}`);
    if(file!==root && !file.startsWith(root+sep)) throw Error('outside root');
    if((await stat(file)).isDirectory()) file=resolve(file,'index.html');
    const body=await readFile(file);
    res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');res.end(body);
  }catch{res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Ikke funnet');}
}).listen(port,'127.0.0.1',()=>console.log(`Preview http://127.0.0.1:${port}`));
