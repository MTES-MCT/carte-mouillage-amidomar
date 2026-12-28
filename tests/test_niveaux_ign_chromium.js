// Carte AMIDOMAR — niveaux de zoom demandés à l'IGN pour les calques nature (TESTS_FONCTIONNELS.md §37, v2.86)
//   node test_niveaux_ign_chromium.js   — Playwright requis
// Réseau coupé, sauf les tuiles « Patrinat » : un faux serveur IGN répond comme le
// vrai (PNG du niveau 6 au niveau 16, 404 ailleurs) et note chaque niveau demandé.
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(d?' — '+d:''));};
const PNG=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAIAAACQd1PeAAAADElEQVR4nGP4z8AAAAMBAQDJ/pLvAAAAAElFTkSuQmCC','base64');   // un pixel rouge
const COUCHES={natura_sic:'Patrinat_SIC',natura_zps:'Patrinat_ZPS',pnm:'Patrinat_PNM',znieff_mer:'Patrinat_ZNIEFF1_MER',apb:'Patrinat_APB'};
(async()=>{
 await new Promise(r=>srv.listen(8786,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1280,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 let vus=[];
 await page.route('**/*', async route => {
   const u=route.request().url();
   if (u.startsWith('http://127.0.0.1:8786/')) return route.continue();
   const m=u.match(/LAYER=(Patrinat_\w+).*TILEMATRIX=(\d+)/);
   if (m) { const z=+m[2]; vus.push([m[1],z]);
     const h={'access-control-allow-origin':'*'};
     return z>=6&&z<=16 ? route.fulfill({status:200,contentType:'image/png',headers:h,body:PNG})
                        : route.fulfill({status:404,contentType:'text/xml',headers:h,body:'<ExceptionReport/>'}); }
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8786/index.html',{waitUntil:'load'});
 await page.waitForTimeout(3000);
 const hors=()=>[...new Set(vus.filter(([,z])=>z<6||z>16).map(v=>v.join(' niveau ')))].join(', ');
 const bornes=()=>page.evaluate(ids=>ids.map(i=>{const s=map.getStyle().sources[i];return s?s.minzoom+'-'+s.maxzoom:'absente';}).join(' '),Object.keys(COUCHES));
 const BON=Array(5).fill('6-16').join(' ');
 let x=await bornes(); chk('les cinq calques IGN sont bornés aux niveaux 6 à 16', x===BON, x);
 chk('ouverture : des tuiles sont demandées, aucune hors des niveaux servis', vus.length>0 && !hors(), vus.length+' demandes '+hors());
 // La ZNIEFF est masquée par défaut : on l'affiche pour l'éprouver aussi.
 await page.evaluate(()=>map.setLayoutProperty('znieff_mer-layer','visibility','visible'));
 // Un calque affiché à la fois : le centre de la carte doit virer au rouge de la fausse tuile.
 const dessines=async ids=>{ const montrer=(i,v)=>map.setLayoutProperty(i+'-layer','visibility',v?'visible':'none');
   const lire=()=>new Promise(r=>{map.once('render',()=>{const gl=map.painter.context.gl,p=new Uint8Array(4);
     gl.readPixels(gl.drawingBufferWidth>>1,gl.drawingBufferHeight>>1,1,1,gl.RGBA,gl.UNSIGNED_BYTE,p);r([...p]);});map.triggerRepaint();});
   const att=ms=>new Promise(r=>setTimeout(r,ms)), res=[];
   ids.forEach(i=>montrer(i,false)); await att(400); const nu=await lire();
   for(const i of ids){ montrer(i,true); await att(700); const p=await lire(); if(p[0]-p[1]>80 && p[0]-p[1]>nu[0]-nu[1]+50) res.push(i); montrer(i,false); }
   ids.forEach(i=>montrer(i,true)); return res; };
 const tour=async nom=>{ for (const z of [3.5,5,8,12,15,16.5,18]) {
   vus=[]; await page.evaluate(z=>map.jumpTo({center:[-2.85,47.58],zoom:z}),z); await page.waitForTimeout(900);
   chk(nom+', zoom '+z+' : aucune demande hors des niveaux servis', !hors(), vus.length+' demandes '+hors());
   if (z>=16) { const n=await page.evaluate(dessines,Object.keys(COUCHES));
     chk(nom+', zoom '+z+' : les cinq calques restent dessinés (niveau 16 agrandi)', n.length===5, n.join(' ')); }
 } };
 await tour('photo aérienne');
 await page.evaluate(()=>document.querySelector('[data-fond=simple]').click()); await page.waitForTimeout(2500);
 x=await bornes(); chk('bornes conservées après changement de fond', x===BON, x);
 await tour('fond simple');
 chk('aucune erreur JavaScript', !pe.length, pe.join(' | '));
 console.log(`\n${ok} OK, ${ko} échec(s)`); await b.close(); srv.close(); process.exit(ko?1:0);
})();
