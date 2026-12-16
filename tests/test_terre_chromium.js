// Carte AMIDOMAR — un clic à terre efface le point précédent (TESTS_FONCTIONNELS.md §26, v2.54)
//   node test_terre_chromium.js   — Playwright requis
// Réseau coupé sauf LIMTM simulé (rattachement : Var 83, puis Morbihan 56). Réseau coupé, la détection terre /
// mer n'a pas de fond à lire : on choisit d'abord un emplacement EN MER par la
// recherche (même chemin de code qu'un clic), puis on simule un clic À TERRE
// en forçant estSurLEau → false et le trait terre-mer du Shom → indisponible
// (le comportement prudent : « vous êtes à terre »).
// Deux emplacements de départ :
//   - 43.2678, 6.6228 : zone 1 (La Bouillabaisse), coordonnées affichées ;
//   - 47.50, -3.05 (baie de Quiberon, 56) : hors zone, phrase « Coordonnées
//     GPS non proposées… » (la fiche 83 est encore en brouillon : pas de phrase).
// Défaut corrigé en v2.54 : le clic à terre sortait avant le nettoyage, et
// laissait l'ancien repère, son cercle, la phrase et les coches du guide.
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
const A_TERRE="Attention, vous êtes à terre. Positionnez votre mouillage sur une étendue d'eau.";

let numdep = '83';
(async()=>{
 await new Promise(r=>srv.listen(8749,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:8749/')) return route.continue();
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:8749/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };
 const etat = () => page.evaluate(()=>{
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   const src = map.getSource('mon-cercle');
   return { marqueurs: document.querySelectorAll('.maplibregl-marker').length,
            position: position,
            report: vis(document.getElementById('report-block')),
            masque: !document.getElementById('report-masque').hidden,
            masqueTexte: document.getElementById('report-masque').textContent,
            accueil: document.getElementById('coords-popup').classList.contains('accueil'),
            cercle: src && src._data && src._data.features ? src._data.features.length : -1,
            // v2.63 : le message est un bandeau rouge du volet (titre + phrase), plus la ligne #coords-hint.
            hint: [...document.querySelectorAll('#env-block .env-verdict--non .env-verdict-titre, #env-block .env-verdict--non .env-verdict-texte')].map(x=>x.textContent).join(' '),
            ligne: hint.textContent,
            terre: document.getElementById('coords-popup').classList.contains('terre') };
 });
 // Clic « à terre » : on garde le vrai geste (clic souris sur la carte, donc le
 // vrai écouteur) et on ne force que les deux verdicts terre / mer.
 const clicATerre = async () => {
   await page.evaluate(()=>{ estSurLEau = () => false; interrogerTraitTerreMer = async () => null; });
   await page.mouse.click(760, 260); await page.waitForTimeout(1500);
 };
 const restaurer = () => page.reload({waitUntil:'load'}).then(()=>page.waitForTimeout(2500))
   .then(()=>page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();}));

 console.log('--- §26.1  Emplacement en zone, puis clic à terre ---');
 await aller('43.2678, 6.6228');
 let s = await etat();
 chk('départ : un repère et les coordonnées affichées', s.marqueurs === 1 && s.report && !!s.position, JSON.stringify(s));
 chk('départ : le volet montre la réponse, pas l\'accueil (v2.64 ; les coches du guide ont disparu)', !s.accueil);
 await clicATerre();
 s = await etat();
 chk('à terre : message « vous êtes à terre »', s.terre && s.hint === A_TERRE, s.hint);
 chk('à terre : bandeau rouge, l\'ancienne ligne de texte est vide (v2.63)', s.ligne === '', s.ligne);
 chk('à terre : plus aucun repère sur la carte', s.marqueurs === 0, s.marqueurs + ' repère(s)');
 chk('à terre : plus de position retenue', s.position === null, JSON.stringify(s.position));
 chk('à terre : pas de coordonnées', !s.report);
 chk('à terre : cercle d\'évitage vide', s.cercle <= 0, String(s.cercle));
 await page.screenshot({path:'/tmp/amidomar_terre_zone.png'});

 console.log('--- §26.2  Emplacement hors zone, puis clic à terre ---');
 numdep = '56';
 await restaurer();
 await aller('47.50, -3.05');
 s = await etat();
 chk('départ : plus de phrase « Coordonnées GPS non proposées… » (v2.78 : les coordonnées sont données)', !s.masque && s.masqueTexte==='', s.masqueTexte);
 await clicATerre();
 s = await etat();
 chk('à terre : message « vous êtes à terre »', s.hint === A_TERRE, s.hint);
 chk('à terre : la phrase du point précédent a disparu', !s.masque, s.masqueTexte);
 chk('à terre : plus aucun repère', s.marqueurs === 0, s.marqueurs + ' repère(s)');

 chk('aucune pageerror', pe.length === 0, pe.join(' | '));
 console.log('RESULTAT §26 (Chromium) : ' + ok + ' OK, ' + ko + ' ECHEC');
 await b.close(); srv.close(); process.exit(ko ? 1 : 0);
})();
