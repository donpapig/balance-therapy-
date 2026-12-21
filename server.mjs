import {createServer} from 'node:http'
import {readFile,stat} from 'node:fs/promises'
import {extname} from 'node:path'
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4','.xml':'application/xml','.txt':'text/plain'}
createServer(async(req,res)=>{
 try{
  let path=new URL(req.url,'http://localhost').pathname
  if(!/^\/[A-Za-z0-9._/-]*$/.test(path)||path.includes('..')) throw Error()
  if((await stat('dist'+path)).isDirectory())path+='/index.html'
  let file=await readFile('dist'+path)
  const headers={'Content-Type':mime[extname(path)]||'application/octet-stream','Accept-Ranges':'bytes'}
  const range=req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
  if(range){
   const start=Number(range[1]),end=Math.min(Number(range[2]||file.length-1),file.length-1)
   if(start>end){res.writeHead(416);res.end();return}
   headers['Content-Range']='bytes '+start+'-'+end+'/'+file.length
   file=file.subarray(start,end+1)
  }
  res.writeHead(range?206:200,{...headers,'Content-Length':file.length});res.end(file)
 }catch{res.writeHead(404);res.end('404')}
}).listen(3000,'0.0.0.0')
