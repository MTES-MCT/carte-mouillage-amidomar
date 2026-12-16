// Carte AMIDOMAR — le repère prend la couleur de la réponse (TESTS_FONCTIONNELS.md §32, v2.66)
//   node test_repere_couleur_chromium.js   — Playwright requis
// Réseau coupé sauf LIMTM simulé (83). En zone : 43.2678, 6.6228 ; hors zone : 43.045, 6.155.
// Captures : /tmp/amidomar_repere_*.png
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const SEL_IN='.cartefacile-ctrl-search__input', SEL_R='.cartefacile-ctrl-search__result';
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(d?' — '+d:''));};
const FC=f=>JSON.stringify({type:'FeatureCollection',features:f});
(async()=>{
 await new Promise(r=>srv.listen(8762,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8762/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8762/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };


 const lire = () => page.evaluate(()=>{
   const m=document.querySelector('.maplibregl-marker'), v=document.querySelector('#env-block .env-verdict');
   return { repere: !!m, couleur: m ? m.dataset.couleur : '', fills: m ? [...m.querySelectorAll('svg [data-teinte]')].map(n=>n.getAttribute('fill')) : [],
            rougeAncien: m ? !!m.querySelector('svg [fill="#e53935"]') : false, verdict: v ? v.className : '' };
 });
 console.log('--- §32.1  Demande possible : repère vert ---');
 await aller('43.2678, 6.6228');
 let s = await lire();
 chk('bandeau vert → repère vert #18753c', /env-verdict--ok/.test(s.verdict) && s.couleur === '#18753c' && s.fills.length >= 1 && s.fills.every(f=>f==='#18753c'), JSON.stringify(s));
 chk('plus de rouge #e53935 dans le repère', !s.rougeAncien);
 await page.screenshot({path:'/tmp/amidomar_repere_vert.png'});
 console.log('--- §32.2  Demande impossible : repère rouge ---');
 await aller('43.045, 6.155');
 s = await lire();
 chk('bandeau rouge → repère rouge #ce0500 (le même repère, déplacé)', /env-verdict--non/.test(s.verdict) && s.couleur === '#ce0500' && s.fills.every(f=>f==='#ce0500'), JSON.stringify(s));
 await page.screenshot({path:'/tmp/amidomar_repere_rouge.png'});
 console.log('--- §32.3  Pendant la vérification : gris ---');
 const g = await page.evaluate(async()=>{ const vus=[]; const t=setInterval(()=>{ const m=document.querySelector('.maplibregl-marker'); const c=m?m.dataset.couleur:'aucun'; if(vus[vus.length-1]!==c) vus.push(c); },2);
   await traiterPointCarte({lng:6.6228,lat:43.2678}, map.project([6.6228,43.2678])); await new Promise(r=>setTimeout(r,3000)); clearInterval(t); return vus; });
 chk('après le clic : repère gris #6a6a6a tant que la réponse n\'est pas connue, jamais la couleur du point précédent', g.includes('#6a6a6a') && !g.includes('#ce0500'), g.join(' → '));
 await page.waitForTimeout(9000);
 chk('… puis vert une fois la réponse connue', (await lire()).couleur === '#18753c');
 console.log('--- §32.4  Effacer, puis nouveau point ---');
 await page.click('#coords-fermer'); await page.waitForTimeout(300);
 chk('« Effacer le point » : plus de repère', !(await lire()).repere);
 await aller('43.045, 6.155');
 chk('nouveau repère après effacement : rouge', (await lire()).couleur === '#ce0500');
 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §32 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
