// Carte AMIDOMAR — ZMEL du Cerema / Géolittoral (TESTS_FONCTIONNELS.md §13 et §22, v2.56)
//   node test_zmel_chromium.js   — Playwright requis
// Serveur HTTP local (le fetch d'un fichier en file:// échoue en silence et
// retomberait sur le jeu de secours). Réseau externe coupé.
// Vérifie : 701 contours ZMEL réellement chargés (ni le secours à 3, ni l'ancien jeu à 647),
// source et couche présentes, modale sur une vraie ZMEL (Étel),
// repli sur l'ancien schéma, note « Cerema / Géolittoral », aucune erreur de page.
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(c||!d?'':' — '+d));};
(async()=>{
 await new Promise(r=>srv.listen(8751,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 await page.route('**/*', route => route.request().url().startsWith('http://127.0.0.1:8751/') ? route.continue() : route.abort());
 await page.goto('http://127.0.0.1:8751/index.html',{waitUntil:'load'});
 await page.waitForTimeout(3000);
 const r = await page.evaluate(async () => {
   const d = await (await fetch('data/zmel.geojson')).json();
   const etel = d.features.find(f => f.properties.nom_zmel === 'Etel' && f.properties.lieu_dit_s === 'Le Pradic');
   // v2.63 : la ZMEL répond dans le volet ; on lit ce que le volet affiche (repondreZone).
   const lire = z => { repondreZone(infosZmel(z)); const e=document.getElementById('env-block');
     return { titre: e.querySelector('.env-verdict--info .env-verdict-titre').textContent,
              sous: e.querySelector('.env-verdict--info .env-verdict-texte').textContent,
              texte: e.querySelector('.env-zone-texte').textContent,
              note: e.querySelector('.env-zone-note').textContent,
              couche: (e.querySelector('.env-zone-couche')||{}).textContent || '', picto: !!e.querySelector('.env-zone-couche svg.layer-dot'),
              fenetre: document.getElementById('modale').classList.contains('ouverte') }; };
   const reel = lire(etel.properties);
   const ancien = lire({ nom_zmel:'Ancienne', lieu_dit_s:'Anse', commune:'Quelque part', nb_postes_:'7' });
   const sans = lire({ nom_zmel:'Sans capacité', commune:'Ailleurs', nb_postes_:null });
   return { n: d.features.length, src: !!map.getSource('zmel'), fill: !!map.getLayer('zmel-fill'), line: !!map.getLayer('zmel-line'),
            reel, ancien, sans };
 });
 chk('fichier chargé : 701 contours (ni 3 de secours, ni 647)', r.n === 701, String(r.n));
 chk('source et couches zmel / zmel-fill / zmel-line présentes', r.src && r.fill && r.line);
 chk('vraie ZMEL (Étel) : titre « …: Etel - Le Pradic » (commune = nom, omise)', /: Etel - Le Pradic$/.test(r.reel.titre), r.reel.titre);
 chk('vraie ZMEL (Étel, postes « Non renseigné ») : pas de ligne capacité (v2.57)', !/Capacité d'accueil/.test(r.reel.texte), r.reel.texte.slice(-160));
 chk('v2.63 : réponse dans le volet, bandeau bleu, sous-titre « auprès du gestionnaire de la zone », pas de fenêtre', r.reel.sous === 'Ici, la demande se fait auprès du gestionnaire de la zone.' && !r.reel.fenetre, r.reel.sous);
 chk('v2.65 : ligne « Sur la carte : ZMEL » avec la pastille de la couche', /Sur la carte : ZMEL/.test(r.reel.couche) && r.reel.picto, r.reel.couche);
 chk('note : « Cerema / Géolittoral, millésime 2026 »', /Cerema \/ Géolittoral, millésime 2026/.test(r.reel.note), r.reel.note);
 chk('schéma des fichiers publiés : lieu-dit et capacité 7 lus', /: Ancienne - Anse - Quelque part$/.test(r.ancien.titre) && /Capacité d'accueil : 7 navires\./.test(r.ancien.texte), r.ancien.titre);
 chk('capacité absente : pas de ligne « Capacité d\'accueil »', !/Capacité d'accueil/.test(r.sans.texte));
 chk('aucune erreur de page', pe.length === 0, pe.join(' | '));
 console.log(`\nRESULTAT : ${ok} OK, ${ko} ECHEC`);
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
