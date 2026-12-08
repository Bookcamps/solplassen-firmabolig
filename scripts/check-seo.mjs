import assert from 'node:assert/strict';
import {readFile,stat} from 'node:fs/promises';
import {origin,headers} from './site-config.mjs';
const base=process.argv.find(value=>value.startsWith('http'));
const preview=process.argv.includes('--preview');
const html=base?await fetch(base).then(r=>{assert.equal(r.status,200);for(const [name,value] of Object.entries(headers))assert.equal(r.headers.get(name),value,name);return r.text();}):await readFile('dist/index.html','utf8');
assert.match(html,/<html lang="nb">/);assert.equal((html.match(/<h1[ >]/g)||[]).length,1);
assert.match(html,/<main>/);assert.match(html,/<title>[^<]+<\/title>/);
assert.ok(html.includes(`rel="canonical" href="${origin}/"`));
assert.match(html,/<meta name="description" content="[^"]+"/);
assert.equal(html.includes('noindex'),preview);
assert.match(html,/Hytter for bedrifter og arbeidslag/);
const sitemap=base?await fetch(new URL('/sitemap.xml',base)).then(r=>r.text()):await readFile('dist/sitemap.xml','utf8');
assert.equal(sitemap.includes(`<loc>${origin}/</loc>`),!preview);
const robots=base?await fetch(new URL('/robots.txt',base)).then(r=>r.text()):await readFile('dist/robots.txt','utf8');
assert.match(robots,/Allow: \//);assert.equal(robots.includes('Sitemap:'),!preview);
for(const match of html.matchAll(/(?:src|href)="([^"#]+)"/g)){
 const value=match[1];if(/^(https?:|mailto:|tel:|#)/.test(value))continue;
 if(base)assert.equal((await fetch(new URL(value,base))).status,200,value);
 else assert.ok((await stat('dist/'+value.replace(/^\//,''))).isFile(),value);
}
if(base){
 for(const path of ['/does-not-exist','/.env','/.git/config'])assert.equal((await fetch(new URL(path,base))).status,404,path);
 assert.equal((await fetch(new URL('/img/solplassen-delingsbilde-v2.png',base))).status,200);
}else assert.ok((await stat('dist/img/solplassen-delingsbilde-v2.png')).size>0);
console.log('PASS: raw HTML, metadata, assets, sitemap, robots'+(base?', HTTP security headers and 404s':''));
