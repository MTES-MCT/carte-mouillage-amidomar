// Carte AMIDOMAR — détail déplié sous sa ligne (TESTS_FONCTIONNELS.md §22, v2.62 ; remplace la vue détail de la v2.44)
//   node test_detail_deplie_chromium.js   — Playwright requis
// Point : 43.045, 6.155 (Var, hors zone, à l'est de Giens). Réseau coupé sauf :
// LIMTM simulé (83) et WFS « habitat » de l'OFB simulé (un herbier de posidonie),
// pour avoir à la fois la règle locale et un point de vigilance.
// Captures : /tmp/amidomar_vue_*.png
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
 await new Promise(r=>srv.listen(8746,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8746/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8746/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };
 const etat = () => page.evaluate(()=>{
   const p=document.getElementById('coords-popup'), e=document.getElementById('env-block');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   const dansVolet = el => { if (!vis(el)) return false; const r=el.getBoundingClientRect(), q=p.getBoundingClientRect(); return r.top >= q.top - 1 && r.top < q.bottom; };
   const bz=e.querySelector('.env-carte--ddtm .env-toggle-bloc'), bv=e.querySelector('.env-vigilance .env-toggle-bloc'), l=e.querySelector('.env-verdict-lien');
   return { vigilanceVisible: vis(e.querySelector('h2.popup-section--vigilance')),
            reglesVisible: vis(e.querySelector('h2.popup-section--regles')),
            verdictVisible: vis(e.querySelector('.env-verdict')),
            reportVisible: vis(document.getElementById('report-block')),
            listeZonesVisible: vis(e.querySelector('.env-carte--ddtm > .env-detail-bloc')),   // v2.78 : la liste complète ; les plus proches sont affichées d'office
            prochesVisible: vis(e.querySelector('.env-liste--proches')),
            carteZonesALEcran: dansVolet(e.querySelector('.env-carte--ddtm')),
            detailVigVisible: vis(e.querySelector('.env-vigilance .env-detail-bloc')),
            bz: bz ? bz.textContent+'|'+bz.getAttribute('aria-expanded') : '', bv: bv ? bv.textContent+'|'+bv.getAttribute('aria-expanded') : '',
            lien: l ? l.textContent+'|'+l.getAttribute('aria-expanded') : '',
            ouverteZ: !!e.querySelector('.env-carte--ddtm.env-carte--ouverte'),
            restes: !!document.querySelector('.env-vue-entete, .env-vue-retour, .en-vue'),
            haut: Math.round(p.getBoundingClientRect().top), hauteur: Math.round(p.getBoundingClientRect().height) };
 });

 await aller('43.045, 6.155');
 console.log('--- §22.1  Synthèse, tout replié ---');
 let s = await etat();
 const cadre0 = {haut:s.haut, hauteur:s.hauteur};
 chk('verdict, règles, environnement visibles ; aucun détail déplié', s.verdictVisible && s.reglesVisible && s.vigilanceVisible && s.prochesVisible && !s.listeZonesVisible && !s.detailVigVisible, JSON.stringify(s));
 chk('libellés « Voir toutes les zones » (v2.78), « Voir ce que ça implique », « Voir les règles locales », aria-expanded=false',
     s.bz === 'Voir toutes les zones|false' && s.bv === 'Voir ce que ça implique|false' && s.lien === '', s.bz+' / '+s.bv+' / '+s.lien);
 const chev = () => page.evaluate(()=>getComputedStyle(document.querySelector('.env-carte--ddtm .env-toggle-bloc'),'::after').content);
 chk('chevron vers le bas tant que c\'est replié', /▾/.test(await chev()), await chev());

 console.log('--- §22.2  « Voir les zones » déplie sous la carte ---');
 await page.locator('#env-block .env-carte--ddtm .env-toggle-bloc').click(); await page.waitForTimeout(300);
 s = await etat();
 chk('la liste des zones est dépliée dans sa carte, marquée ouverte', s.listeZonesVisible && s.ouverteZ, JSON.stringify(s));
 chk('le reste du panneau reste là (verdict, environnement) : plus de vue à part', s.verdictVisible || s.vigilanceVisible, JSON.stringify(s));
 chk('bouton « Masquer toutes les zones », lien du bandeau « Masquer les règles locales », aria-expanded=true',
     s.bz === 'Masquer toutes les zones|true', s.bz+' / '+s.lien);
 chk('chevron vers le haut une fois déplié', /▴/.test(await chev()), await chev());
 chk('filet à gauche du détail déplié', await page.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('.env-carte--ddtm > .env-detail-bloc')).borderLeftWidth) >= 3));
 chk('aucun reste de la vue détail (lien de retour, rappel)', !s.restes);
 chk('le panneau ne bouge pas (bord haut et hauteur identiques)', s.haut === cadre0.haut && s.hauteur === cadre0.hauteur, JSON.stringify({avant:cadre0, apres:{haut:s.haut,hauteur:s.hauteur}}));
 await page.screenshot({path:'/tmp/amidomar_deplie_zones.png'});
 await page.locator('#env-block .env-liste--proches .env-zone-lien').first().click(); await page.waitForTimeout(700);
 chk('clic sur une zone : la liste reste dépliée (on enchaîne les zones)', (await etat()).listeZonesVisible);

 console.log('--- §22.3  « Masquer les zones » replie ---');
 await page.locator('#env-block .env-carte--ddtm .env-toggle-bloc').click(); await page.waitForTimeout(300);
 s = await etat();
 chk('liste repliée, libellés et aria-expanded revenus', !s.listeZonesVisible && !s.ouverteZ && s.bz === 'Voir toutes les zones|false', s.bz+' / '+s.lien);

 console.log('--- §22.4  « Voir ce que ça implique » ---');
 await page.locator('#env-block .env-vigilance .env-toggle-bloc').click(); await page.waitForTimeout(300);
 s = await etat();
 chk('détail de l\'environnement déplié sous sa liste, règles toujours présentes', s.detailVigVisible && s.reglesVisible && s.bv === 'Masquer ce que ça implique|true', JSON.stringify(s));
 chk('la règle locale n\'est pas touchée', s.bz === 'Voir toutes les zones|false', s.bz);
 chk('le détail porte l\'étiquette du point', await page.evaluate(()=>/Espèce protégée/.test(document.querySelector('.env-vigilance .env-detail-bloc').textContent)));
 await page.screenshot({path:'/tmp/amidomar_deplie_environnement.png'});
 await page.keyboard.press('Escape'); await page.waitForTimeout(300);
 chk('Échap efface le point et ramène à l\'accueil (v2.64)', await page.evaluate(()=>document.getElementById('coords-popup').classList.contains('accueil') && !document.querySelector('.maplibregl-marker')));

 console.log('--- §22.5  Plus de lien dans le bandeau (v2.76) ; lien de la ligne et nouveau clic ---');
 await aller('43.045, 6.155');
 await page.evaluate(()=>{ document.getElementById('coords-popup').scrollTop = 0; });
 s = await etat();
 chk('le bandeau n\'a plus de lien « Voir les règles locales » (v2.76)', s.lien === '', s.lien);
 await page.locator('#env-block .env-carte--ddtm .env-toggle-bloc').click(); await page.waitForTimeout(400);
 s = await etat();
 chk('le lien de la ligne « Zones autorisées » déplie la règle, sous sa ligne', s.listeZonesVisible && s.carteZonesALEcran && s.bz === 'Masquer toutes les zones|true', JSON.stringify(s));
 await page.locator('#env-block .env-carte--ddtm .env-toggle-bloc').click(); await page.waitForTimeout(300);
 s = await etat();
 chk('second clic sur le lien : replié', !s.listeZonesVisible && s.bz === 'Voir toutes les zones|false', s.bz);
 await page.locator('#env-block .env-carte--ddtm .env-toggle-bloc').click(); await page.waitForTimeout(300);
 await aller('43.2678, 6.6228');
 s = await etat();
 chk('un nouvel emplacement repart replié pour les zones ; conseil de l\'habitat ouvert d\'office sous le bandeau orange (v2.79)', !s.listeZonesVisible && s.detailVigVisible && await page.evaluate(()=>!document.querySelector('#env-block .env-carte--ddtm-ok.env-carte--ouverte')), JSON.stringify(s));

 console.log('--- §22.6  Téléphone ---');
 await page.setViewportSize({width:390, height:844}); await page.waitForTimeout(1600);
 await page.click('#coords-poignee'); await page.waitForTimeout(400);   // v2.71 : le volet haut recouvre la recherche, on l'abaisse pour chercher
 await aller('43.045, 6.155');
 await page.click('#coords-poignee'); await page.waitForTimeout(400);   // v2.70 : la réponse arrive en position basse, on ouvre le détail
 s = await etat(); const tel0 = {haut:s.haut, hauteur:s.hauteur};
 chk('téléphone : volet haut, collé au bas de l\'écran (v2.71)', s.hauteur > Math.round(844*0.6) && s.haut + s.hauteur === 844, s.haut+' + '+s.hauteur+' px');
 await page.locator('#env-block .env-vigilance .env-toggle-bloc').click(); await page.waitForTimeout(300);
 s = await etat();
 chk('téléphone : le détail se déplie, le volet ne bouge pas', s.detailVigVisible && s.haut === tel0.haut && s.hauteur === tel0.hauteur, JSON.stringify({avant:tel0, apres:{haut:s.haut,hauteur:s.hauteur}}));
 chk('téléphone : pas de débordement horizontal', await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth && document.getElementById('coords-popup').scrollWidth <= document.getElementById('coords-popup').clientWidth + 1));
 await page.screenshot({path:'/tmp/amidomar_deplie_telephone.png'});

 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §22 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
