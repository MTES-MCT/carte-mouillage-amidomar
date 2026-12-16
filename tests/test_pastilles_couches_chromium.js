// Carte AMIDOMAR — pastilles de couche et « Afficher sur la carte » dans le volet (TESTS_FONCTIONNELS.md §31, v2.65)
//   node test_pastilles_couches_chromium.js   — Playwright requis
// Point : 43.045, 6.155 (Var). Réseau coupé sauf LIMTM simulé (83) et WFS « habitat »
// de l'OFB simulé (un herbier de posidonie). Port et ZMEL : voir leurs harnais.
// Capture : /tmp/amidomar_pastilles.png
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
 await new Promise(r=>srv.listen(8761,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8761/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8761/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };

 const lire = () => page.evaluate(()=>{
   const e=document.getElementById('env-block');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   const ligne = [...e.querySelectorAll('.env-vig-item')].find(li=>/posidonie/i.test(li.textContent));
   const lien = ligne && ligne.querySelector('.env-couche-afficher');
   const hv = document.querySelector('h2.popup-section--voisins'), hz = e.querySelector('h2.popup-section--regles');
   return { ligne: !!ligne,
            picto: ligne ? (ligne.querySelector('.env-couche svg.layer-dot rect')||{getAttribute(){return ''}}).getAttribute('fill') : '',
            titre: ligne ? (ligne.querySelector('.env-couche')||{}).title : '',
            lienVisible: vis(lien), lienTexte: lien ? lien.textContent : '',
            coche: document.getElementById('tg-posidonie').checked,
            couche: map.getLayer('posidonie') ? (map.getLayoutProperty('posidonie','visibility')||'visible') : 'absente',
            voisinsPicto: !!hv.querySelector('.env-couche svg.layer-dot'), voisinsLien: vis(hv.querySelector('.env-couche-afficher')),
            zonePicto: !!(hz && hz.querySelector('.env-couche svg.layer-dot')), zoneLien: vis(hz && hz.querySelector('.env-couche-afficher')),
            nom: ligne ? ligne.querySelector('.env-vig-nom').childNodes[0].textContent : '' };
 });
 await aller('43.045, 6.155');
 console.log('--- §31.1  Pastille et lien sur une couche décochée ---');
 let s = await lire();
 chk('la ligne « Herbier de posidonie » porte la pastille de sa couche (vert #33a02c)', s.ligne && s.picto === '#33a02c' && /posidonie/i.test(s.titre), JSON.stringify(s));
 chk('le nom de la ligne est inchangé', s.nom === 'Herbier de posidonie', s.nom);
 chk('v2.69 : la pastille est à droite du nom, sur la même ligne', await page.evaluate(()=>{const li=[...document.querySelectorAll('#env-block .env-vig-item')].find(x=>/posidonie/i.test(x.textContent)); const n=li.querySelector('.env-vig-nom'), c=n.querySelector('.env-couche'); if(!c) return false; const r=document.createRange(); r.selectNodeContents(n.childNodes[0]); const t=r.getBoundingClientRect(), q=c.getBoundingClientRect(); return q.left >= t.right && Math.abs((q.top+q.bottom)/2-(t.top+t.bottom)/2) < 6;}));
 chk('couche décochée par défaut : lien « Afficher sur la carte » visible', !s.coche && s.lienVisible && s.lienTexte === 'Afficher sur la carte');
 await page.screenshot({path:'/tmp/amidomar_pastilles.png'});
 await page.click('.env-vig-item .env-couche-afficher'); await page.waitForTimeout(400);
 s = await lire();
 chk('clic : la case du panneau Couches est cochée, le lien disparaît (affichage réel de la couche : à vérifier en ligne, pas de fond de carte ici)', s.coche && !s.lienVisible, JSON.stringify(s));
 chk('le compteur du bouton Couches suit', await page.evaluate(()=>document.querySelector('#btn-couches .amd-pastille').textContent) === '10');
 await page.evaluate(()=>document.getElementById('tg-posidonie').click()); await page.waitForTimeout(300);
 s = await lire();
 chk('case décochée dans le panneau Couches : le lien revient dans le volet', !s.coche && s.lienVisible);

 console.log('--- §31.2  Titres de section ---');
 chk('« Mouillages voisins » : pastille des AOT, pas de lien (couche cochée)', s.voisinsPicto && !s.voisinsLien);
 await page.evaluate(()=>document.getElementById('tg-aot').click()); await page.waitForTimeout(300);
 chk('AOT décochées : le lien apparaît à côté du titre ; il recoche', (await lire()).voisinsLien);
 await page.click('h2.popup-section--voisins .env-couche-afficher'); await page.waitForTimeout(300);
 chk('… et disparaît après le clic', !(await lire()).voisinsLien && await page.evaluate(()=>document.getElementById('tg-aot').checked));
 chk('« Zone autorisée » (Var, règle par zones) : pastille des zones autorisées, pas de lien', s.zonePicto && !s.zoneLien, JSON.stringify(s));
 chk('les lignes sans couche n\'ont pas de pastille (sections « Profondeur et fond »)', await page.evaluate(()=>!document.querySelector('h2.popup-section--precision .env-couche')));

 // Port et ZMEL : ligne « Sur la carte : … » contrôlée dans test_zones_portuaires_chromium.js et test_zmel_chromium.js.
 chk('accueil : aucune pastille', await page.evaluate(()=>{document.getElementById('coords-fermer').click(); return !document.querySelector('#env-block .env-couche');}));
 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §31 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
