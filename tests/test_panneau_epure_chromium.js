// Carte AMIDOMAR — panneau épuré et sources repliées (TESTS_FONCTIONNELS.md §35, v2.76)
//   node test_panneau_epure_chromium.js   — Playwright requis
// Point : 43.045, 6.155 (Var). Réseau coupé sauf LIMTM simulé (83) et WFS « habitat »
// de l'OFB simulé (un herbier de posidonie).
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
 await new Promise(r=>srv.listen(8767,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8767/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8767/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };

 await aller('43.045, 6.155');
 const s = await page.evaluate(()=>{
   const e=document.getElementById('env-block');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   const cs = (el,p,ps) => el ? getComputedStyle(el, ps||null).getPropertyValue(p) : '';
   const nv=e.querySelector('.env-nonverif'), v=e.querySelector('.env-verdict'), t=e.querySelector('.env-verifie-titre');
   const hs=[...e.querySelectorAll('h2.popup-section')].filter(vis);
   const vig=e.querySelector('.env-vigilance'), li=e.querySelector('.env-vig-item'), tg=vig&&vig.querySelector('.env-toggle-bloc');
   const lignes = nv ? nv.querySelectorAll('.env-nonverif-corps > .env-carte, .env-nonverif-corps > .env-nonverif-ligne').length : 0;
   return {
     nvOuvert: !!nv && nv.open && vis(nv.querySelector('.env-nonverif-corps')),
     nvSousBandeau: !!nv && (nv.previousElementSibling === v || nv.previousElementSibling.classList.contains('env-autres-toggle')),   // v2.78 : sous un bandeau rouge, derrière « Autres informations »
     nvTitre: nv ? nv.querySelector('summary').textContent.trim() : '', lignes,
     nvVoisins: nv ? (nv.querySelector('#nonverif-voisins')||{}).textContent || '' : '',
     titre: t ? t.textContent.trim() : '', titreAvant: !!t && !!hs[0] && (t.compareDocumentPosition(hs[0]) & 4) > 0,
     noms: hs.map(h=>h.firstChild.textContent.trim()), etats: hs.map(h=>h.dataset.etat||''),
     signeEnv: cs(e.querySelector('h2.popup-section--vigilance'),'content','::before'),
     couleurEnv: cs(e.querySelector('h2.popup-section--vigilance'),'color'),
     lienBandeau: !!e.querySelector('.env-verdict-lien'),
     compte: !!e.querySelector('h2.popup-section--vigilance .popup-compte'),
     vigBord: cs(vig,'border-left-width'), vigFond: cs(vig,'background-color'),
     etiquetteAvant: !!li && li.firstElementChild.classList.contains('env-vig-etiquette'),
     etiquetteBord: cs(li&&li.querySelector('.env-vig-etiquette'),'border-top-width'),
     lienBord: cs(tg,'border-top-width'), lienSouligne: /underline/.test(cs(tg,'text-decoration-line')), lienBloc: cs(tg,'display'),
     pastille: vis(e.querySelector('.env-vig-item .env-couche')),
     simule: vis(document.querySelector('#boat-block .voisins-simule')), voisins: (document.getElementById('voisins-etat')||{}).textContent||'',
   };
 });
 chk('« Non vérifié ici » : ouvert, sous le bandeau (v2.78 : sous « Autres informations » quand le bandeau est rouge)', s.nvOuvert && s.nvSousBandeau, JSON.stringify([s.nvOuvert,s.nvSousBandeau]));
 chk('… son titre compte ses lignes', s.lignes>=1 && s.nvTitre==='Non vérifié ici ('+s.lignes+')', s.nvTitre+' / '+s.lignes);
 chk('… et il dit que les mouillages voisins sont des positions simulées', /Mouillages voisins : positions simulées sur ce prototype\./.test(s.nvVoisins), s.nvVoisins);
 chk('titre « Ce que la carte a vérifié » avant la première ligne', s.titre==='Ce que la carte a vérifié' && s.titreAvant, s.titre);
 chk('quatre lignes, dans l\'ordre', s.noms.join('|')==='Zones autorisées par la DDTM du Var|Zone sensible|Mouillages voisins|Profondeur et fond', s.noms.join('|'));
 chk('chaque ligne porte un état', s.etats.every(x=>['ok','alerte','ko','inconnu','mesure'].includes(x)), s.etats.join('|'));
 chk('Zone sensible (v2.78, ex « Environnement ») avec un herbier : signe « ! », nom en orange', s.etats[1]==='alerte' && /!/.test(s.signeEnv) && s.couleurEnv==='rgb(179, 64, 0)', s.signeEnv+' '+s.couleurEnv);
 chk('Profondeur et fond : signe de mesure ou « non vérifié »', ['mesure','inconnu'].includes(s.etats[3]), s.etats[3]);
 chk('plus de lien « Voir les règles locales » dans le bandeau', !s.lienBandeau);
 chk('plus de compteur à côté de « Environnement »', !s.compte);
 chk('Environnement sans encadré ni fond', s.vigBord==='0px' && /rgba\(0, 0, 0, 0\)|transparent/.test(s.vigFond), s.vigBord+' '+s.vigFond);
 chk('l\'étiquette précède le nom, sans pastille autour', s.etiquetteAvant && s.etiquetteBord==='0px', s.etiquetteBord);
 chk('« Voir ce que ça implique » : un lien souligné sur sa ligne', s.lienBord==='0px' && s.lienSouligne && s.lienBloc==='block', [s.lienBord,s.lienSouligne,s.lienBloc].join(' '));
 chk('la pastille de couche reste à côté du nom (v2.65)', s.pastille);
 chk('mention « positions simulées » du bloc : seulement avec des voisins', s.simule === !/^Aucun/.test(s.voisins.trim()), s.voisins+' / '+s.simule);

 // Le lien de la ligne « Zones autorisées » déplie le détail sur place
 const zone = await page.evaluate(()=>{const c=document.querySelector('#env-block .env-carte--ddtm, #env-block .env-carte--ddtm-ok, #env-block .env-carte--ddtm-pro');
   const b=c&&c.querySelector('.env-toggle-bloc'); if(!b) return null; b.click(); const d=c.querySelector('.env-detail-bloc');
   return { ouvert: !d.hidden, libelle: b.textContent.trim(), etat: document.querySelector('h2.popup-section--regles').dataset.etat };});
 chk('le lien de la ligne « Zones autorisées » déplie la règle locale', !!zone && zone.ouvert && /^Masquer/.test(zone.libelle), JSON.stringify(zone));

 // Sources de la carte
 const a1 = await page.evaluate(()=>{const a=document.querySelector('#map-wrap .maplibregl-ctrl-attrib'), m=document.querySelector('#map-wrap .amd-navigation');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   return { compact:a.classList.contains('maplibregl-compact'), ouvert:a.hasAttribute('open')||a.classList.contains('maplibregl-compact-show'),
            hauteur:Math.round(a.getBoundingClientRect().height), largeur:Math.round(a.getBoundingClientRect().width),
            mention: vis(m) ? m.textContent.trim() : '', texte:a.textContent };});
 chk('sources repliées derrière le bouton « i » à 1 440 px', a1.compact && !a1.ouvert && a1.largeur<=40, JSON.stringify([a1.compact,a1.ouvert,a1.largeur]));
 chk('« Ne pas utiliser pour la navigation » reste affiché à côté', a1.mention==='Ne pas utiliser pour la navigation', a1.mention);
 chk('les mentions obligatoires sont toujours dans les sources', /doi:10\.17183\/LIMTM/.test(a1.texte) && /HOM_GEOL_NATURES_FOND_50/.test(a1.texte) && /non certifiés pour la navigation/.test(a1.texte));
 await page.click('#map-wrap .maplibregl-ctrl-attrib-button'); await page.waitForTimeout(300);
 const a2 = await page.evaluate(()=>{const a=document.querySelector('#map-wrap .maplibregl-ctrl-attrib'), m=document.querySelector('#map-wrap .amd-navigation'), i=a.querySelector('.maplibregl-ctrl-attrib-inner');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   return { inner: vis(i) && /LIMTM/.test(i.textContent), mention: vis(m) };});
 chk('un clic sur « i » affiche les sources, la mention courte s\'efface', a2.inner && !a2.mention, JSON.stringify(a2));

 // v2.77 : entre 701 et 999 px, le panneau flottant est collé au bas de l'écran
 await page.setViewportSize({width:850,height:700}); await page.waitForTimeout(700);
 const bas = async()=>page.evaluate(()=>{const p=document.getElementById('coords-popup').getBoundingClientRect(), t=document.querySelector('#map-wrap .maplibregl-ctrl-bottom-left .amd-ctrl').getBoundingClientRect(),
   r=document.querySelector('#map-wrap .cartefacile-ctrl-search').getBoundingClientRect();
   return { ecart: Math.round(innerHeight-p.bottom), gauche: Math.round(p.left), haut: Math.round(p.top), recherche: Math.round(r.bottom), terr: Math.round(t.right),
            rayon: getComputedStyle(document.getElementById('coords-popup')).borderRadius, reduit: document.getElementById('coords-popup').classList.contains('reduit') };});
 const f1 = await bas();
 chk('850 px : le panneau flottant touche le bas de l\'écran', f1.ecart===0 && /^8px 8px 0px 0px$/.test(f1.rayon), JSON.stringify(f1));
 chk('… il reste à droite du bouton des territoires et sous la recherche', f1.gauche>=f1.terr && f1.haut>=f1.recherche, JSON.stringify(f1));
 await page.click('#coords-reduire'); await page.waitForTimeout(500);
 const f2 = await bas();
 chk('… la barre réduite touche aussi le bas, à droite du bouton des territoires', f2.reduit && f2.ecart===0 && f2.gauche>=f2.terr, JSON.stringify(f2));

 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §35 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
