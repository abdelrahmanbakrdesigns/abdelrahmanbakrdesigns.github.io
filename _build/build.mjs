// بيولد صفحات الموقع الثابتة + index.html + sitemap.xml من assets/site.js و _build/template.html
// التشغيل من جذر الريبو:  node _build/build.mjs   (محتاج playwright + chromium)
import {createRequire} from 'module';
import http from 'http';import fs from 'fs';import path from 'path';import crypto from 'crypto';
const require=createRequire(import.meta.url),{chromium}=require('playwright');
const root=path.resolve(import.meta.dirname,'..'),site='https://abdelrahmanbakrdesigns.github.io';
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const ver=f=>crypto.createHash('md5').update(read(f)).digest('hex').slice(0,8);
const esc=s=>s.replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
let tpl=read('_build/template.html').replace('site.css?v=0','site.css?v='+ver('assets/site.css')).replace('site.js?v=0','site.js?v='+ver('assets/site.js'));
const types={'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.png':'image/png','.html':'text/html'};
const srv=http.createServer((q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]),f=path.join(root,p);if(p==='/'){r.setHeader('content-type','text/html');return r.end(tpl)}if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}r.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');fs.createReadStream(f).pipe(r)}).listen(0);
await new Promise(r=>srv.once('listening',r));
const b=await chromium.launch(),pg=await b.newPage({viewport:{width:1440,height:900}});
await pg.goto(`http://localhost:${srv.address().port}/`,{waitUntil:'domcontentloaded'});
const shell=await pg.evaluate(()=>({nav:document.querySelector('#nav').innerHTML,ft:document.querySelector('#ft').innerHTML,dr:document.querySelector('#drawer').innerHTML}));
const routes=await pg.evaluate(()=>window.__routes()),today=new Date().toISOString().slice(0,10),urls=[];
for(const r of routes){
 const m=await pg.evaluate(r=>window.__ssr(r),r);
 const u=r==='home'?'/':r.startsWith('project-')?`/projects/${r.slice(8)}/`:`/${r}/`;
 const title=esc(m.title),desc=esc(m.d.slice(0,220)),img=site+'/'+(m.img||'assets/projects/badya/bedroom.webp');
 let h=tpl.replace('<html ',`<html data-page="${r}" `).replace(/<title>.*?<\/title>/,()=>`<title>${title}</title>`)
  .replace(/(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]*/g,(_,a)=>a+desc)
  .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]*/g,(_,a)=>a+title)
  .replace(/(<meta (?:property="og:image"|name="twitter:image") content=")[^"]*/g,(_,a)=>a+img)
  .replace(/(<link rel="canonical" href=")[^"]*/,(_,a)=>a+site+u).replace(/(<meta property="og:url" content=")[^"]*/,(_,a)=>a+site+u)
  .replace('id="nav"></nav>',()=>`id="nav">${shell.nav}</nav>`).replace('id="drawer"></div>',()=>`id="drawer">${shell.dr}</div>`).replace('id="ft"></div>',()=>`id="ft">${shell.ft}</div>`)
  .replace('<main id="app"></main>',()=>`<main id="app">${m.html}</main>`);
 const out=path.join(root,u,'index.html');fs.mkdirSync(path.dirname(out),{recursive:true});fs.writeFileSync(out,h);urls.push([u,r==='home'?'1.0':/^(projects|packages|abroad|testimonials|calculator)$/.test(r)?'0.9':'0.7']);
}
for(const u of ['/services/2d-design/','/services/3d-design/','/matabekh/'])urls.push([u,'0.8']);
fs.writeFileSync(path.join(root,'sitemap.xml'),`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u,p])=>`  <url><loc>${site}${u}</loc><lastmod>${today}</lastmod><priority>${p}</priority></url>`).join('\n')}\n</urlset>\n`);
await b.close();srv.close();console.log(routes.length+' pages');
