// Carte AMIDOMAR — panneau permanent à gauche sur grand écran (TESTS_FONCTIONNELS.md §33, v2.68)
//   node test_panneau_permanent_chromium.js   — Playwright requis
// Réseau coupé sauf LIMTM simulé (83). Point : 43.2678, 6.6228.
// Captures : /tmp/amidomar_panneau_*.png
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
 await new Promise(r=>srv.listen(8765,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8765/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8765/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };



 const geo = () => page.evaluate(()=>{
   const R=el=>{const r=el.getBoundingClientRect(); return {l:Math.round(r.left),t:Math.round(r.top),r:Math.round(r.right),b:Math.round(r.bottom)};};
   const p=document.getElementById('coords-popup'), vis=el=>!!el && el.offsetParent!==null;
   const m=document.querySelector('.maplibregl-marker');
   return { popup:R(p), carte:R(document.getElementById('map')), toile:R(map.getCanvas()), wrap:R(document.getElementById('map-wrap')),
            recherche:R(document.querySelector('.cartefacile-ctrl-search')), aide:R(document.getElementById('guide-rouvrir')), terr:R(document.getElementById('btn-territoires')),
            reduire:vis(document.getElementById('coords-reduire')), reduit:p.classList.contains('reduit'), opacite:getComputedStyle(p).opacity,
            repere: m ? Math.round(m.getBoundingClientRect().left) : null, h:innerHeight, w:innerWidth,
            defile: document.documentElement.scrollWidth <= innerWidth };
 });
 console.log('--- §33.1  Grand écran (1440 px) : accueil ---');
 let g = await geo();
 chk('le panneau est une colonne de 420 px collée au bord gauche, du haut de la carte au bas de l\'écran', g.popup.l===0 && g.popup.r===420 && g.popup.t===g.wrap.t && g.popup.b===g.h && g.opacite==='1', JSON.stringify(g.popup));
 chk('la carte commence à droite du panneau : rien n\'est recouvert', g.carte.l===420 && g.toile.l===420 && g.carte.r===g.w, JSON.stringify(g.carte));
 chk('recherche, « ? » et bouton des territoires sont sur la carte, à droite du panneau', g.recherche.l>=420 && g.aide.l>=420 && g.terr.l>=420 && g.recherche.r < g.w-60);
 chk('pas de bouton « Réduire »', !g.reduire);
 chk('pas de défilement horizontal', g.defile);
 await page.screenshot({path:'/tmp/amidomar_panneau_accueil.png'});
 console.log('--- §33.2  Une réponse ---');
 await aller('43.2678, 6.6228');
 g = await geo();
 chk('le panneau garde sa place et sa taille avec une réponse', g.popup.l===0 && g.popup.r===420 && g.popup.t===g.wrap.t && g.popup.b===g.h, JSON.stringify(g.popup));
 chk('le repère est sur la carte, hors du panneau', g.repere !== null && g.repere > 420, String(g.repere));
 chk('le contenu long défile dans le panneau', await page.evaluate(()=>{const p=document.getElementById('coords-popup'); return getComputedStyle(p).overflowY==='auto' && p.scrollHeight >= p.clientHeight;}));
 await page.screenshot({path:'/tmp/amidomar_panneau_reponse.png'});
 await page.click('#btn-territoires'); await page.waitForTimeout(300);
 chk('le sélecteur de territoires s\'ouvre sur la carte, pas sous le panneau', await page.evaluate(()=>{const q=[...document.querySelectorAll('.amd-panneau')].find(x=>!x.hidden); return !!q && q.getBoundingClientRect().left >= 420;}));
 await page.click('#btn-territoires'); await page.waitForTimeout(200);
 console.log('--- §33.3  Passage sous 1 000 px, puis retour ---');
 await page.setViewportSize({width:900,height:800}); await page.waitForTimeout(1200);
 g = await geo();
 chk('900 px : volet flottant comme avant (carte pleine largeur, « Réduire » présent)', g.carte.l===0 && g.popup.l===66 && g.reduire, JSON.stringify(g.popup));
 await page.click('#coords-reduire'); await page.waitForTimeout(300);
 chk('900 px : le volet se réduit', (await geo()).reduit);
 await page.setViewportSize({width:1440,height:900}); await page.waitForTimeout(1200);
 g = await geo();
 chk('retour à 1440 px : le volet réduit est déplié d\'office, panneau permanent en place', !g.reduit && g.popup.l===0 && g.popup.r===420 && g.carte.l===420, JSON.stringify(g.popup));
 console.log('--- §33.4  Seuil ---');
 await page.setViewportSize({width:1000,height:700}); await page.waitForTimeout(1000);
 g = await geo();
 chk('1 000 px : panneau permanent, 580 px de carte, recherche entière dans la carte', g.carte.l===420 && g.recherche.l>=420 && g.recherche.r <= g.w-56 && g.defile, JSON.stringify(g.recherche));
 await page.setViewportSize({width:390,height:844}); await page.waitForTimeout(1000);
 g = await geo();
 chk('téléphone (390 px) : volet collé en bas (v2.71), carte pleine largeur', g.carte.l===0 && g.popup.l===0 && g.popup.b === g.h, JSON.stringify(g.popup));
 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §33 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
