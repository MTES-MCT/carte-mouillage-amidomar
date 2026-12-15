// Carte AMIDOMAR — boutons de carte façon cartes.gouv.fr (TESTS_FONCTIONNELS.md §24, v2.52)
//   node test_outils_carte_chromium.js   — Playwright requis
// Réseau coupé sauf LIMTM simulé (83). Point 43.045, 6.155 (Var, hors zone).
// Vérifie la place de chaque bouton (« ? » à gauche de la recherche, fond et
// couches en haut à droite, plein écran et zoom en bas à droite avec
// l'échelle à leur gauche, territoires en bas à gauche), qu'aucun n'est
// recouvert (panneau du point, panneaux ouverts, téléphone), qu'ils répondent,
// et le message « En construction » des territoires d'outre-mer.
// Captures : /tmp/amidomar_outils_*.png
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const SEL_IN='.cartefacile-ctrl-search__input', SEL_R='.cartefacile-ctrl-search__result';
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(c||!d?'':' — '+d));};
const FC=f=>JSON.stringify({type:'FeatureCollection',features:f});
const IDS = ['guide-rouvrir','btn-fond','btn-couches','btn-plein-ecran','btn-zoom-plus','btn-zoom-moins','btn-territoires'];

(async()=>{
 await new Promise(r=>srv.listen(8748,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8748/')) return route.continue();
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8748/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(8000); };
 // Pour chaque bouton : coin MapLibre qui le contient, rectangle, et ce qui est
 // réellement dessiné en son centre (un bouton recouvert ne reçoit pas le clic).
 const etat = () => page.evaluate(IDS=>{
   const R = el => { const r = el.getBoundingClientRect(); return {l:Math.round(r.left), t:Math.round(r.top), r:Math.round(r.right), b:Math.round(r.bottom), w:Math.round(r.width), h:Math.round(r.height)}; };
   const res = { btn:{} };
   for (const id of IDS) {
     const el = document.getElementById(id);
     if (!el) { res.btn[id] = null; continue; }
     const r = el.getBoundingClientRect();
     const dessus = document.elementFromPoint(r.left + r.width/2, r.top + r.height/2);
     const cs = getComputedStyle(el);
     res.btn[id] = { coin: (el.closest('[class*="maplibregl-ctrl-top-"], [class*="maplibregl-ctrl-bottom-"]')||{className:''}).className.replace('maplibregl-ctrl-','').trim(),
                     rect: R(el), libre: !!dessus && (dessus === el || el.contains(dessus)),
                     sur: dessus ? (dessus.id || dessus.className || dessus.tagName).toString().slice(0,60) : null,
                     bg: cs.backgroundColor, col: cs.color, rad: cs.borderRadius };
   }
   const p = document.getElementById('coords-popup');
   res.popup = p.classList.contains('visible') ? R(p) : null;
   res.recherche = R(document.querySelector('.cartefacile-ctrl-search'));
   res.echelle = R(document.querySelector('.maplibregl-ctrl-scale'));
   res.guideOuvert = p.classList.contains('accueil') && !document.getElementById('guide');   // v2.64 : l'accueil est dans le volet
   res.focusAccueil = !!document.activeElement && document.activeElement.classList.contains('accueil-titre');
   res.panneaux = Object.fromEntries(['fond-panel','layer-panel','territoires-panel'].map(id => { const e = document.getElementById(id); return [id, e.hidden ? null : R(e)]; }));
   res.anciens = { geoloc: !!document.querySelector('.maplibregl-ctrl-geolocate'), boussole: !!document.querySelector('.maplibregl-ctrl-compass'),
                   zoomMapLibre: !!document.querySelector('.maplibregl-ctrl-zoom-in'), colonne: !!document.getElementById('panels-droite') };
   const m = document.getElementById('territoire-message');
   res.message = m && !m.hidden ? m.textContent.trim().replace(/\s+/g,' ') : null;
   return res;
 }, IDS);
 const libres = (s, ids=IDS) => ids.filter(k => !(s.btn[k] && s.btn[k].libre)).map(k => k + (s.btn[k] ? ' sous ' + s.btn[k].sur : ''));
 const chevauche = (a, z) => a && z && !(a.r <= z.l || a.l >= z.r || a.b <= z.t || a.t >= z.b);

 console.log('--- §24.1  Ordinateur : place et aspect des boutons ---');
 let s = await etat();
 chk('« me localiser », boussole, zoom MapLibre et colonne « Couches affichées » retirés',
     !s.anciens.geoloc && !s.anciens.boussole && !s.anciens.zoomMapLibre && !s.anciens.colonne, JSON.stringify(s.anciens));
 chk('« ? » en haut à gauche, à gauche de la recherche, même ligne',
     s.btn['guide-rouvrir'].coin === 'top-left' && s.btn['guide-rouvrir'].rect.r <= s.recherche.l && s.btn['guide-rouvrir'].rect.t === s.recherche.t, JSON.stringify([s.btn['guide-rouvrir'], s.recherche]));
 chk('Fond de carte puis Couches en haut à droite',
     s.btn['btn-fond'].coin === 'top-right' && s.btn['btn-couches'].coin === 'top-right' && s.btn['btn-fond'].rect.b <= s.btn['btn-couches'].rect.t, JSON.stringify([s.btn['btn-fond'], s.btn['btn-couches']]));
 chk('plein écran au-dessus du zoom + / −, en bas à droite',
     ['btn-plein-ecran','btn-zoom-plus','btn-zoom-moins'].every(k => s.btn[k].coin === 'bottom-right')
     && s.btn['btn-plein-ecran'].rect.b <= s.btn['btn-zoom-plus'].rect.t && s.btn['btn-zoom-plus'].rect.b <= s.btn['btn-zoom-moins'].rect.t, JSON.stringify(s.btn));
 chk('l\'échelle à gauche du zoom, en bas', s.echelle.r <= s.btn['btn-zoom-moins'].rect.l && s.echelle.b <= s.btn['btn-zoom-moins'].rect.b + 2, JSON.stringify(s.echelle));
 chk('territoires en bas à gauche', s.btn['btn-territoires'].coin === 'bottom-left', JSON.stringify(s.btn['btn-territoires']));
 chk('boutons 48 × 48, fond blanc, picto Bleu France, coins 4 px',
     IDS.filter(k => k !== 'btn-zoom-plus' && k !== 'btn-zoom-moins').every(k => s.btn[k].rect.w === 48 && s.btn[k].rect.h === 48 && s.btn[k].bg === 'rgb(255, 255, 255)' && s.btn[k].col === 'rgb(0, 0, 145)' && s.btn[k].rad === '4px')
     && s.btn['btn-zoom-plus'].rect.w === 48 && s.btn['btn-zoom-plus'].rect.h === 48, JSON.stringify(s.btn));
 chk('pastille du nombre de couches affichées sur « Couches »', await page.evaluate(()=>/^\d+$/.test(document.querySelector('#btn-couches .amd-pastille').textContent)));
 chk('aucun bouton recouvert', libres(s).length === 0, libres(s).join(','));
 await aller('43.045, 6.155');
 s = await etat();
 chk('point ouvert : le panneau du point ne recouvre aucun bouton (territoires compris)',
     s.popup && libres(s).length === 0 && !IDS.some(k => chevauche(s.btn[k].rect, s.popup)), libres(s).join(',') + ' ' + JSON.stringify(s.popup));
 await page.screenshot({path:'/tmp/amidomar_outils_ordinateur.png'});

 console.log('--- §24.2  Panneaux ouverts par les boutons ---');
 await page.click('#btn-couches'); await page.waitForTimeout(300);
 s = await etat();
 chk('Couches : le panneau s\'ouvre à gauche des boutons, aligné sur leur haut, bouton en Bleu France',
     s.panneaux['layer-panel'] && s.panneaux['layer-panel'].r <= s.btn['btn-couches'].rect.l && Math.abs(s.panneaux['layer-panel'].t - s.btn['btn-fond'].rect.t) <= 1
     && ['rgb(0, 0, 145)','rgb(18, 18, 255)'].includes(s.btn['btn-couches'].bg), JSON.stringify([s.panneaux, s.btn['btn-couches']]));
 chk('Couches ouvert : les boutons de droite restent libres', libres(s, ['btn-fond','btn-couches','btn-plein-ecran','btn-zoom-plus','btn-zoom-moins']).length === 0, libres(s).join(','));
 const entete = await page.evaluate(()=>{ const t=document.querySelector('#layer-panel .amd-panneau-tete'); const c=getComputedStyle(t);
   return { bg:c.backgroundColor, h:Math.round(t.getBoundingClientRect().height), titre:t.textContent.trim(), cases:document.querySelectorAll('#layer-panel input[type=checkbox]').length }; });
 chk('en-tête bleu clair #E3E3FD de 48 px « Couches », cases des couches présentes',
     entete.bg === 'rgb(227, 227, 253)' && entete.h === 48 && entete.titre === 'Couches' && entete.cases > 5, JSON.stringify(entete));
 await page.screenshot({path:'/tmp/amidomar_outils_couches.png'});
 await page.click('#btn-fond'); await page.waitForTimeout(300);
 s = await etat();
 chk('ouvrir Fond de carte referme Couches (un panneau par côté)', s.panneaux['fond-panel'] && !s.panneaux['layer-panel']);
 await page.keyboard.press('Escape'); await page.waitForTimeout(200);
 s = await etat();
 const focus = await page.evaluate(()=>document.activeElement && document.activeElement.id);
 chk('Échap referme le panneau et rend le focus au bouton', !s.panneaux['fond-panel'] && focus === 'btn-fond', 'focus=' + focus);

 console.log('--- §24.3  Les boutons fonctionnent ---');
 const zoom = () => page.evaluate(()=>map.getZoom());
 const z0 = await zoom();
 await page.click('#btn-zoom-plus'); await page.waitForTimeout(900);
 const z1 = await zoom();
 await page.click('#btn-zoom-moins'); await page.waitForTimeout(900);
 const z2 = await zoom();
 chk('zoom + puis zoom − répondent', z1 > z0 + 0.5 && z2 < z1 - 0.5, z0.toFixed(2)+' → '+z1.toFixed(2)+' → '+z2.toFixed(2));
 await page.click('#btn-plein-ecran'); await page.waitForTimeout(600);
 const pe1 = await page.evaluate(()=>({ fs: !!document.fullscreenElement, label: document.getElementById('btn-plein-ecran').getAttribute('aria-label'), bandeau: getComputedStyle(document.getElementById('bandeau')).display, proto: getComputedStyle(document.getElementById('proto')).display }));
 chk('plein écran : page entière, bandeau RF masqué, mention de prototype gardée', pe1.fs && pe1.label === 'Quitter le plein écran' && pe1.bandeau === 'none' && pe1.proto !== 'none', JSON.stringify(pe1));
 await page.click('#btn-plein-ecran'); await page.waitForTimeout(600);
 chk('second clic : sortie du plein écran', await page.evaluate(()=>!document.fullscreenElement));
 await page.click('#guide-rouvrir'); await page.waitForTimeout(400);
 s = await etat();
 chk('« ? » ramène à l\'accueil dans le volet, focus sur son titre (v2.64)', s.guideOuvert && s.focusAccueil);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();}); await page.waitForTimeout(300);

 console.log('--- §24.4  Sélecteur de territoires ---');
 await page.evaluate(()=>document.getElementById('coords-fermer') && document.getElementById('coords-fermer').click()); await page.waitForTimeout(300);
 await page.click('#btn-territoires'); await page.waitForTimeout(300);
 s = await etat();
 const noms = await page.evaluate(()=>[...document.querySelectorAll('.territoire-btn')].map(b=>b.textContent.trim()));
 chk('8 territoires, avec silhouette', noms.join('|') === 'France hexagonale|Corse|Guadeloupe|Martinique|Guyane|La Réunion|Saint-Pierre-et-Miquelon|Mayotte'
     && await page.evaluate(()=>[...document.querySelectorAll('.territoire-btn svg path')].every(p=>p.getAttribute('d').length > 50)), noms.join('|'));
 chk('le panneau s\'ouvre à droite du bouton, aligné sur son bas', s.panneaux['territoires-panel'] && s.panneaux['territoires-panel'].l >= s.btn['btn-territoires'].rect.r
     && Math.abs(s.panneaux['territoires-panel'].b - s.btn['btn-territoires'].rect.b) <= 1, JSON.stringify(s.panneaux['territoires-panel']));
 const centre = () => page.evaluate(()=>{ const c = map.getCenter(); return [c.lng, c.lat]; });
 await page.click('.territoire-btn[data-territoire="971"]'); await page.waitForTimeout(500);
 s = await etat(); let c = await centre();
 chk('Guadeloupe : carte recadrée, panneau refermé', c[0] > -62 && c[0] < -60.8 && c[1] > 15.7 && c[1] < 16.6 && !s.panneaux['territoires-panel'], c.map(x=>x.toFixed(2)).join(','));
 chk('Guadeloupe : message « En construction »', s.message && s.message.startsWith("🚧 En construction : AMIDOMAR n'est pas encore disponible dans ce territoire."), s.message);
 await page.screenshot({path:'/tmp/amidomar_outils_guadeloupe.png'});
 for (const [cle, nom, test] of [['972','Martinique',c=>c[1]>14.3&&c[1]<14.95],['973','Guyane',c=>c[1]>2&&c[1]<6],['974','La Réunion',c=>c[1]<-20.8&&c[1]>-21.5],
                                 ['975','Saint-Pierre-et-Miquelon',c=>c[1]>46.7&&c[1]<47.2],['976','Mayotte',c=>c[1]<-12.6&&c[1]>-13.1]]) {
   await page.click('#btn-territoires'); await page.waitForTimeout(200);
   await page.click(`.territoire-btn[data-territoire="${cle}"]`); await page.waitForTimeout(400);
   s = await etat(); c = await centre();
   chk(nom + ' : recadrée, message affiché', test(c) && !!s.message, c.map(x=>x.toFixed(2)).join(',') + ' ' + s.message);
 }
 await page.click('#territoire-message button'); await page.waitForTimeout(200);
 chk('la croix referme le message', !(await etat()).message);
 for (const [cle, nom, test] of [['corse','Corse',c=>c[0]>8.4&&c[0]<9.7&&c[1]>41.3&&c[1]<43.1],['hexagone','France hexagonale',c=>c[0]>-2&&c[0]<5&&c[1]>45&&c[1]<48.5]]) {
   await page.click('#btn-territoires'); await page.waitForTimeout(200);
   await page.click('.territoire-btn[data-territoire="972"]'); await page.waitForTimeout(300);   // message affiché…
   await page.click('#btn-territoires'); await page.waitForTimeout(200);
   await page.click(`.territoire-btn[data-territoire="${cle}"]`); await page.waitForTimeout(400);
   s = await etat(); c = await centre();
   chk(nom + ' : recadrée, sans message (et le message d\'outre-mer disparaît)', test(c) && !s.message, c.map(x=>x.toFixed(2)).join(',') + ' ' + s.message);
 }

 console.log('--- §24.5  Téléphone : une colonne de boutons à droite ---');
 await aller('43.045, 6.155');
 await page.setViewportSize({width:390, height:844}); await page.waitForTimeout(1600);
 await page.click('#coords-poignee'); await page.waitForTimeout(400);   // v2.71 : position basse (la position haute recouvre les boutons, c'est voulu)
 s = await etat();
 chk('fond, couches, territoires, plein écran, zoom : colonne en haut à droite, dans cet ordre',
     ['btn-fond','btn-couches','btn-territoires','btn-plein-ecran','btn-zoom-plus','btn-zoom-moins'].every(k => s.btn[k].coin === 'top-right')
     && ['btn-fond','btn-couches','btn-territoires','btn-plein-ecran','btn-zoom-plus','btn-zoom-moins'].every((k,i,a) => i === 0 || s.btn[a[i-1]].rect.b <= s.btn[k].rect.t), JSON.stringify(s.btn));
 chk('« ? » à gauche de la recherche, la recherche ne touche pas la colonne', s.btn['guide-rouvrir'].coin === 'top-left' && s.recherche.r < s.btn['btn-fond'].rect.l, JSON.stringify([s.recherche, s.btn['btn-fond']]));
 chk('téléphone, point ouvert, position basse : le volet ne recouvre aucun bouton', s.popup && libres(s).length === 0, libres(s).join(',') + ' ' + JSON.stringify(s.popup));
 await page.click('#btn-couches'); await page.waitForTimeout(300);
 await page.click('#btn-territoires'); await page.waitForTimeout(300);
 s = await etat();
 chk('téléphone : un seul panneau ouvert à la fois', s.panneaux['territoires-panel'] && !s.panneaux['layer-panel'], JSON.stringify(s.panneaux));
 await page.screenshot({path:'/tmp/amidomar_outils_telephone.png'});
 await page.keyboard.press('Escape');
 await page.setViewportSize({width:1440, height:900}); await page.waitForTimeout(1600);
 s = await etat();
 chk('retour à l\'écran large : chaque bouton retrouve son coin', s.btn['btn-territoires'].coin === 'bottom-left' && s.btn['btn-zoom-plus'].coin === 'bottom-right' && libres(s).length === 0, libres(s).join(',') + JSON.stringify(s.btn));

 chk('aucune erreur JavaScript', pe.length === 0, pe.join(' | '));
 console.log('\nRESULTAT §24 : ' + ok + ' OK, ' + ko + ' ECHEC');
 await b.close(); srv.close(); process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
