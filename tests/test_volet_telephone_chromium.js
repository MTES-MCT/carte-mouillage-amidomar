// Carte AMIDOMAR — volet à deux positions sur téléphone (TESTS_FONCTIONNELS.md §34, v2.70)
//   node test_volet_telephone_chromium.js   — Playwright requis
// 390 × 844. Réseau coupé sauf LIMTM simulé (83). En zone : 43.2678, 6.6228 ; hors zone : 43.045, 6.155.
// Captures : /tmp/amidomar_volet_*.png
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
 await new Promise(r=>srv.listen(8766,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:390,height:844}, hasTouch:true});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8766/')) return route.continue();
   if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs'))
     return route.fulfill({status:200,contentType:'application/json', body: u.includes('herbiers_emprise_simple')
       ? FC([{type:'Feature',properties:{herbier:'Posidonie',subtitle:'Posidonie : espèce protégée. Pour mouiller j’évite les zones sombres, j’ancre dans les zones sableuses.',url:''}}]) : FC([])});
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8766/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };



 const lire = () => page.evaluate(()=>{
   const p=document.getElementById('coords-popup'), g=document.getElementById('coords-poignee'), e=document.getElementById('env-block');
   const vis=el=>!!el && el.offsetParent!==null && el.getBoundingClientRect().height>0;
   const r=p.getBoundingClientRect(), m=document.querySelector('.maplibregl-marker');
   return { bas:p.classList.contains('reduit'), accueil:p.classList.contains('accueil'), hauteur:Math.round(r.height), haut:Math.round(r.top), bord:Math.round(r.bottom), gauche:Math.round(r.left), droite:Math.round(r.right), carteHaut:Math.round(document.getElementById('map-wrap').getBoundingClientRect().top), sources:(()=>{const a=document.querySelector('.maplibregl-ctrl-attrib'); if(!a) return null; const q=a.getBoundingClientRect(); return {ouvert:a.classList.contains('maplibregl-compact-show'), bas:Math.round(q.bottom), visible:getComputedStyle(a).visibility!=='hidden', largeur:Math.round(q.width)};})(),
            poignee:vis(g), etat:g.getAttribute('aria-expanded'), nom:g.getAttribute('aria-label'), poigneeH:Math.round(g.getBoundingClientRect().height),
            reduire:vis(document.getElementById('coords-reduire')), resume:vis(document.getElementById('coords-resume')), resumeTxt:document.getElementById('coords-resume-compte').textContent,
            effacer:vis(document.getElementById('coords-fermer')),
            bandeau:vis(e.querySelector('.env-verdict')), titre:(e.querySelector('.env-verdict-titre')||{}).textContent||'', cartouche:vis(e.querySelector('.env-verdict-cartouche')),
            lien:vis(e.querySelector('.env-verdict-lien')), sections:[...e.querySelectorAll('h2.popup-section')].filter(vis).length,
            nonVerif:vis(e.querySelector('.env-nonverif')), report:vis(document.getElementById('report-block')),
            repereVisible: m ? m.getBoundingClientRect().bottom < r.top : null, focus:document.activeElement ? document.activeElement.id : '' };
 });
 console.log('--- §34.1  Accueil : position haute, poignée ---');
 let s = await lire();
 chk('accueil en position haute, poignée visible, pas de bouton « Réduire »', s.accueil && !s.bas && s.poignee && !s.reduire && s.etat==='true' && s.nom==='Réduire le détail', JSON.stringify(s));
 chk('poignée : au moins 24 px de haut', s.poigneeH >= 24, s.poigneeH+' px');
 await page.click('#coords-poignee'); await page.waitForTimeout(300);
 s = await lire();
 chk('accueil réduit : pas de bandeau, la ligne de résumé porte le titre de l\'accueil', s.bas && s.resume && /Bienvenue sur la carte/.test(s.resumeTxt) && s.etat==='false' && s.nom==='Afficher le détail', JSON.stringify(s));
 await page.click('#coords-poignee'); await page.waitForTimeout(300);
 // v2.85 : toucher la recherche replie l'accueil (place pour le clavier).
 await page.click('.cartefacile-ctrl-search__input'); await page.waitForTimeout(300);
 s = await lire();
 chk('recherche touchée sur l\'accueil : l\'accueil se replie, le champ garde la main (v2.85)', s.accueil && s.bas && await page.evaluate(()=>document.activeElement.classList.contains('cartefacile-ctrl-search__input')), JSON.stringify(s));
 await page.click('#coords-poignee'); await page.waitForTimeout(300);
 console.log('--- §34.2  Une réponse arrive en position basse ---');
 await aller('43.2678, 6.6228');
 s = await lire();
 chk('réponse : volet en position basse', s.bas && s.etat==='false', JSON.stringify(s));
 chk('position basse : bandeau entier (titre et cartouche), « Effacer le point », poignée', s.bandeau && /Habitat sensible/.test(s.titre) /* v2.79 : herbier simulé, bandeau orange */ && s.cartouche && s.effacer && s.poignee);
 chk('v2.71 : volet collé au bas et aux deux bords de l\'écran', s.bord===844 && s.gauche===0 && s.droite===390, JSON.stringify(s));
 chk('v2.71 : sources repliées en bouton « i », posé au-dessus du volet', s.sources && !s.sources.ouvert && s.sources.visible && s.sources.largeur < 60 && s.sources.bas <= s.haut, JSON.stringify(s.sources)+' volet '+s.haut);
 chk('position basse : ni sections, ni « Non vérifié ici », ni coordonnées, ni ligne de résumé, ni lien du bandeau', s.sections===0 && !s.nonVerif && !s.report && !s.resume && !s.lien, JSON.stringify(s));
 chk('position basse : moins de 40 % de l\'écran, le repère reste visible au-dessus', s.hauteur < 844*0.4 && s.repereVisible === true, s.hauteur+' px');
 await page.screenshot({path:'/tmp/amidomar_volet_bas.png'});
 console.log('--- §34.3  Position haute ---');
 await page.click('#coords-poignee'); await page.waitForTimeout(400);
 s = await lire();
 chk('toucher la poignée : position haute, tout le détail, du bandeau « Prototype » au bas de l\'écran (v2.71)', !s.bas && s.sections===4 && s.nonVerif && s.report && !s.lien /* v2.76 : plus de lien dans le bandeau */ && Math.abs(s.haut - s.carteHaut) <= 1 && s.bord===844 && s.etat==='true', JSON.stringify(s));
 chk('le focus reste sur la poignée', s.focus === 'coords-poignee', s.focus);
 await page.screenshot({path:'/tmp/amidomar_volet_haut.png'});
 await page.focus('#coords-poignee'); await page.keyboard.press('Enter'); await page.waitForTimeout(300);
 chk('clavier (Entrée sur la poignée) : retour en position basse', (await lire()).bas);
 console.log('--- §34.4  Glissement ---');
 const glisser = async dy => { const b=await page.locator('#coords-poignee').boundingBox(); const x=b.x+b.width/2, y=b.y+b.height/2;
   await page.mouse.move(x,y); await page.mouse.down(); await page.mouse.move(x,y+dy/2,{steps:3}); await page.mouse.move(x,y+dy,{steps:3}); await page.mouse.up(); await page.waitForTimeout(400); };
 await glisser(-80);
 chk('glisser la poignée vers le haut : position haute', !(await lire()).bas);
 await glisser(80);
 chk('glisser vers le bas : position basse (et pas de double bascule)', (await lire()).bas);
 await glisser(8);
 chk('petit mouvement (8 px) : compte comme un toucher, bascule en position haute', !(await lire()).bas);
 console.log('--- §34.5  Nouvelle réponse, effacement ---');
 // v2.71 : en position haute le volet recouvre la recherche — on vérifie qu'elle
 // est bien recouverte, puis on rabaisse le volet pour chercher.
 const recouverte = await page.evaluate(() => { const i=document.querySelector('.cartefacile-ctrl-search__input').getBoundingClientRect(); const e=document.elementFromPoint(i.left+20, i.top+i.height/2); return !!e && !!e.closest('#coords-popup'); });
 chk('v2.71 : position haute, la recherche est recouverte par le volet', recouverte);
 await page.click('#coords-poignee'); await page.waitForTimeout(400);
 await page.waitForTimeout(600);
 const rep = await page.evaluate(() => { const m=document.querySelector('.maplibregl-marker').getBoundingClientRect(), v=document.getElementById('coords-popup').getBoundingClientRect(), c=document.getElementById('map-wrap').getBoundingClientRect(); return {haut:Math.round(m.top), bas:Math.round(m.bottom), volet:Math.round(v.top), carte:Math.round(c.top)}; });
 chk('v2.71 : après un passage en position haute, le repère est resté visible au-dessus du volet', rep.haut >= rep.carte + 60 && rep.bas <= rep.volet, JSON.stringify(rep));
 await aller('43.045, 6.155');
 s = await lire();
 chk('nouveau point alors que le volet était haut : retour en position basse, bandeau rouge', s.bas && /impossible/.test(s.titre), s.titre);
 await page.click('#coords-fermer'); await page.waitForTimeout(300);
 s = await lire();
 chk('« Effacer le point » depuis la position basse : accueil en position haute', s.accueil && !s.bas && s.etat==='true');
 chk('pas de débordement horizontal', await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
 console.log('--- §34.6  Ordinateur : rien ne change ---');
 await page.setViewportSize({width:1440,height:900}); await page.waitForTimeout(1000);
 chk('1440 px : pas de poignée', !(await lire()).poignee);
 await page.setViewportSize({width:900,height:800}); await page.waitForTimeout(800);
 s = await lire();
 chk('900 px : pas de poignée, bouton « Réduire » présent', !s.poignee && s.reduire);
 chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
 console.log('RESULTAT §34 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
