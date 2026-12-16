// Carte AMIDOMAR — bandeaux de réponse, ligne des zones, repli en rouge et
// rubrique du bas (TESTS_FONCTIONNELS.md §36, v2.78)
//   node test_bandeaux_chromium.js   — Playwright requis
// Réseau coupé sauf la limite terre-mer simulée : le département rendu dépend
// de la longitude demandée (Var à l'est de 5°, Côtes-d'Armor au nord de 48,3°,
// Morbihan sinon). Points :
//   - 47.70703, -3.32736 : dans la zone Riantec — Stervins (Morbihan) → vert ;
//   - 47.6124, -3.2148   : Morbihan hors zone → rouge, zones les plus proches ;
//   - 48.795, -2.985     : Côtes-d'Armor → rouge, liste d'attente ;
//   - 43.045, 6.155      : Var hors zone, fiche en brouillon → rouge, sans « Nouvelle demande ».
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
const PORT=8771;
(async()=>{
 await new Promise(r=>srv.listen(PORT,r));
 const b=await chromium.launch(); const page=await b.newPage({viewport:{width:1440,height:900}});
 const pe=[]; page.on('pageerror',e=>pe.push(e.message));
 let dep='56';
 await page.route('**/*', async route => {
   const u = route.request().url();
   if (u.startsWith('http://127.0.0.1:'+PORT+'/')) return route.continue();
   if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
     return route.fulfill({status:200,contentType:'application/json',
       body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:dep}}]) : FC([])});
   return route.abort();
 });
 await page.goto('http://127.0.0.1:'+PORT+'/index.html',{waitUntil:'load'});
 await page.waitForTimeout(2500);
 await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
 const aller = async (txt, d) => { dep=d; await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
   await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); };
 const etat = () => page.evaluate(()=>{
   const e=document.getElementById('env-block'), v=e.querySelector('.env-verdict');
   const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
   const txt = el => el ? el.textContent.replace(/\s+/g,' ').trim() : '';
   const paras=[...e.querySelectorAll('.env-verdict-para')].map(p=>({
     intro: p.firstChild ? p.firstChild.textContent.trim() : '',
     liens: [...p.querySelectorAll('button')].filter(vis).map(x=>txt(x)),
     texte: txt(p) }));
   const hs=[...e.querySelectorAll('h2.popup-section')];
   return { classe: v ? (/env-verdict--(\w+)/.exec(v.className)||[])[1] : '',
     titre: txt(e.querySelector('.env-verdict-titre')), ligne: txt(e.querySelector('.env-verdict-texte')), paras,
     cartoucheSensible: !!e.querySelector('.env-verdict-cartouche[data-cle="sensible"]'),
     soulignes: [...e.querySelectorAll('.env-verdict-saut')].filter(vis).every(x=>/underline/.test(getComputedStyle(x).textDecorationLine)),
     noms: hs.map(h=>h.firstChild.textContent.trim()), visibles: hs.map(vis),
     rattachement: !!e.querySelector('.popup-rattachement') || /Emplacement rattaché/.test(e.textContent),
     zones: txt(e.querySelector('.env-carte--ddtm, .env-carte--ddtm-ok, .env-carte--ddtm-pro')),
     proches: [...e.querySelectorAll('.env-carte--zones > .env-liste--proches .env-zone-lien')].filter(vis).length,
     toutesBouton: txt(e.querySelector('.env-carte--zones > .env-toggle-bloc')),
     toutesOuvert: vis(e.querySelector('.env-carte--zones > .env-detail-bloc')),
     lienAttente: [...e.querySelectorAll('.env-carte--fixe a')].filter(vis).map(a=>txt(a)).join('|'),
     etiquettes: [...e.querySelectorAll('.env-vig-etiquette')].map(x=>txt(x)),
     repli: txt(e.querySelector('.env-autres-toggle')), replie: e.classList.contains('env-replie'),
     repliAria: (e.querySelector('.env-autres-toggle')||{getAttribute(){return '';}}).getAttribute('aria-expanded'),
     nonVerifVisible: vis(e.querySelector('.env-nonverif')), voisinsVisible: vis(document.getElementById('boat-block')),
     basTitre: txt(document.getElementById('demande-titre')), basVisible: vis(document.getElementById('report-block')),
     nouvelle: vis(document.getElementById('demande-nouvelle')), bouton: vis(document.getElementById('dn-commencer')),
     poursuite: vis(document.getElementById('demande-poursuite')), poursuiteTxt: txt(document.getElementById('demande-poursuite')),
     consigne: txt(document.querySelector('#report-block .demande-texte')),
     coords: vis(document.getElementById('coords-row')) ? txt(document.getElementById('coords-row')) : '',
     masque: vis(document.getElementById('report-masque')),
     focus: document.activeElement ? (document.activeElement.id || document.activeElement.className) : '' };
 });
 const TITRE_NON="Nouvelle demande d'autorisation impossible dans cette zone";

 // ---------- vert ----------
 await aller('47.70703, -3.32736','56');
 let s = await etat();
 chk('vert : titre inchangé, ligne « Sous réserve de validation de la DDTM. »', s.classe==='ok' && s.titre==="Demande d'autorisation possible dans cette zone" && s.ligne==='Sous réserve de validation de la DDTM.', s.classe+' / '+s.titre+' / '+s.ligne);
 chk('vert : « Avant votre demande, vérifiez : » → Mouillages voisins, Profondeur et fond (Zone sensible absente, réseau coupé)',
   s.paras[0] && s.paras[0].intro==='Avant votre demande, vérifiez :' && s.paras[0].liens.join('|')==='Mouillages voisins|Profondeur et fond', JSON.stringify(s.paras[0]));
 chk('vert : « Pour effectuer votre demande : » → Nouvelle demande, Poursuite d’occupation',
   s.paras[1] && s.paras[1].intro==='Pour effectuer votre demande :' && s.paras[1].liens.join('|')==='Nouvelle demande|Poursuite d’occupation', JSON.stringify(s.paras[1]));
 chk('vert : liens soulignés, plus de cartouche « Zone sensible »', s.soulignes && !s.cartoucheSensible);
 chk('lignes : « Zones autorisées par la DDTM du Morbihan », « Zone sensible », « Mouillages voisins », « Profondeur et fond »',
   s.noms.join('|')==='Zones autorisées par la DDTM du Morbihan|Zone sensible|Profondeur et fond' || s.noms.join('|')==='Zones autorisées par la DDTM du Morbihan|Zone sensible|Mouillages voisins|Profondeur et fond', s.noms.join('|'));
 chk('plus de « Emplacement rattaché à »', !s.rattachement);
 chk('vert : « Cet emplacement est dans une zone autorisée (Riantec — Stervins) » + « Voir les autres zones »',
   /^Cet emplacement est dans une zone autorisée \(Riantec — Stervins\)/.test(s.zones) && /Voir les autres zones/.test(s.zones), s.zones.slice(0,120));
 chk('vert : rien de replié, pas de bouton « Autres informations »', !s.repli && !s.replie && s.nonVerifVisible && s.voisinsVisible);
 chk('bas : « Pour effectuer votre demande », deux parties, bouton et coordonnées',
   s.basTitre==='Pour effectuer votre demande' && s.nouvelle && s.bouton && s.poursuite && s.poursuiteTxt==="Demande de poursuite d'occupation ?" &&
   s.consigne==='Reportez ces informations dans le formulaire de poursuite :' && /47\.707030, -3\.327360/.test(s.coords), JSON.stringify([s.basTitre,s.nouvelle,s.bouton,s.poursuite,s.consigne,s.coords]));
 // liens du bandeau
 await page.click('.env-verdict-saut[data-saut="fond"]'); await page.waitForTimeout(400);
 let f = await page.evaluate(()=>({cls:document.activeElement.className, top:Math.round(document.activeElement.getBoundingClientRect().top), haut:Math.round(document.getElementById('coords-popup').getBoundingClientRect().top)}));
 chk('lien « Profondeur et fond » : la ligne reçoit le focus et remonte dans le panneau', /popup-section--precision/.test(f.cls) && f.top < 600, JSON.stringify(f));
 await page.click('.env-verdict-saut[data-saut="nouvelle"]'); await page.waitForTimeout(400);
 chk('lien « Nouvelle demande » → sous-titre « Nouvelle demande d\'occupation ? »', await page.evaluate(()=>document.activeElement.id==='demande-nouvelle'));
 await page.click('.env-verdict-saut[data-saut="poursuite"]'); await page.waitForTimeout(400);
 chk('lien « Poursuite d’occupation » → sous-titre « Demande de poursuite d\'occupation ? »', await page.evaluate(()=>document.activeElement.id==='demande-poursuite'));
 await page.screenshot({path:'/tmp/amidomar_bandeaux_vert.png'});

 // ---------- rouge, hors zone (Morbihan) ----------
 await aller('47.6124, -3.2148','56');
 s = await etat();
 chk('rouge hors zone : titre commun, « La DDTM n’en délivre que dans ses zones autorisées. »', s.classe==='non' && s.titre===TITRE_NON && s.ligne==='La DDTM n’en délivre que dans ses zones autorisées.', s.classe+' / '+s.ligne);
 chk('rouge hors zone : « Pour une nouvelle demande, consultez : » → zones les plus proches, ZMEL et ports',
   s.paras[0] && s.paras[0].intro==='Pour une nouvelle demande, consultez :' && s.paras[0].liens[0]==='Zones autorisées les plus proches' && /ZMEL et ports sur la carte/.test(s.paras[0].texte), JSON.stringify(s.paras[0]));
 chk('rouge hors zone : « Vous avez déjà une autorisation ici ? » → Poursuite d’occupation',
   s.paras[1] && s.paras[1].intro==='Vous avez déjà une autorisation ici ?' && s.paras[1].liens.join('|')==='Poursuite d’occupation', JSON.stringify(s.paras[1]));
 chk('rouge hors zone : trois zones les plus proches affichées d\'office, « Voir toutes les zones » replié',
   s.proches===3 && s.toutesBouton==='Voir toutes les zones' && !s.toutesOuvert, s.proches+' / '+s.toutesBouton);
 chk('rouge hors zone : la phrase de règle n\'est pas répétée sous la ligne', !/n'est possible que dans une zone autorisée/.test(s.zones), s.zones.slice(0,100));
 chk('rouge : « Autres informations sur cet emplacement » replie le reste', s.repli==='Autres informations sur cet emplacement' && s.replie && s.repliAria==='false' && !s.nonVerifVisible && !s.voisinsVisible && s.visibles[0] && !s.visibles[1], JSON.stringify([s.repli,s.replie,s.repliAria,s.nonVerifVisible,s.voisinsVisible,s.visibles]));
 chk('rouge : coordonnées données pour la poursuite, sans « Nouvelle demande » ni bouton, sans paragraphe « non proposées »',
   s.basVisible && !s.nouvelle && !s.bouton && s.poursuite && /47\.612400, -3\.214800/.test(s.coords) && !s.masque, JSON.stringify([s.basVisible,s.nouvelle,s.bouton,s.poursuite,s.coords,s.masque]));
 const zmelLien = await page.evaluate(()=>{ const x=document.querySelector('.env-verdict-alt button'); return {lien: !x.hidden, zmel: document.getElementById('tg-zmel').checked, ports: document.getElementById('tg-ports').checked}; });
 if (zmelLien.lien) { await page.click('.env-verdict-alt button'); await page.waitForTimeout(500); }
 const apres = await page.evaluate(()=>({lien: !document.querySelector('.env-verdict-alt button').hidden, zmel: document.getElementById('tg-zmel').checked, ports: document.getElementById('tg-ports').checked, texte: getComputedStyle(document.querySelector('.env-verdict-alt-texte')).display}));
 chk('« ZMEL et ports sur la carte » : lien tant qu\'une couche est décochée, texte une fois les deux affichées',
   zmelLien.lien === !(zmelLien.zmel && zmelLien.ports) && apres.zmel && apres.ports && !apres.lien && apres.texte!=='none', JSON.stringify([zmelLien,apres]));
 await page.click('.env-carte--zones > .env-toggle-bloc'); await page.waitForTimeout(300);
 s = await etat();
 chk('« Voir toutes les zones » ouvre la liste complète', s.toutesOuvert && s.toutesBouton==='Masquer toutes les zones', s.toutesBouton);
 await page.click('.env-autres-toggle'); await page.waitForTimeout(300);
 s = await etat();
 chk('le bouton déplie « Non vérifié ici », Zone sensible, Mouillages voisins, Profondeur et fond', !s.replie && s.repliAria==='true' && s.nonVerifVisible && s.voisinsVisible && s.visibles.every(Boolean), JSON.stringify([s.replie,s.repliAria,s.visibles]));
 await page.click('.env-autres-toggle'); await page.waitForTimeout(200);
 await page.click('.env-verdict-saut[data-saut="zones"]'); await page.waitForTimeout(300);
 chk('lien « Zones autorisées les plus proches » → ligne des zones', await page.evaluate(()=>/popup-section--regles/.test(document.activeElement.className)));
 await page.screenshot({path:'/tmp/amidomar_bandeaux_rouge.png'});

 // ---------- rouge, DDTM sans zone (Côtes-d'Armor) ----------
 await aller('48.795, -2.985','22');
 s = await etat();
 chk('22 : « La DDTM ne délivre plus de nouvelle autorisation dans ce département. »', s.classe==='non' && s.titre===TITRE_NON && s.ligne==='La DDTM ne délivre plus de nouvelle autorisation dans ce département.', s.ligne);
 chk('22 : « Liste d’attente de la DDTM » puis ZMEL et ports ; paragraphe du titulaire',
   s.paras[0] && s.paras[0].liens[0]==='Liste d’attente de la DDTM' && s.paras[1] && s.paras[1].liens.join('|')==='Poursuite d’occupation', JSON.stringify(s.paras));
 chk('22 : ligne « Zones autorisées par la DDTM des Côtes-d\'Armor », phrase « Aucune zone ouverte… », un seul lien d\'inscription, affiché d\'office',
   s.noms[0]==="Zones autorisées par la DDTM des Côtes-d'Armor" && /^Aucune zone ouverte aux nouvelles demandes dans ce département/.test(s.zones) && s.lienAttente.split('|').length===1 && s.lienAttente!=='', s.noms[0]+' / '+s.lienAttente);
 chk('22 : coordonnées données (poursuite), pas de « Nouvelle demande »', s.basVisible && !s.nouvelle && !s.bouton && /48\.795000, -2\.985000/.test(s.coords) && !s.masque, s.coords);

 // ---------- rouge, Var (fiche en brouillon) ----------
 await aller('43.045, 6.155','83');
 s = await etat();
 chk('83 hors zone (brouillon) : rouge, ligne « Zones autorisées par la DDTM du Var », pas de « Nouvelle demande » sous un bandeau rouge',
   s.classe==='non' && s.noms[0]==='Zones autorisées par la DDTM du Var' && !s.nouvelle && !s.bouton && s.poursuite && !!s.coords, JSON.stringify([s.classe,s.noms[0],s.nouvelle,s.bouton,s.coords]));

 // ---------- barre réduite ----------
 await page.setViewportSize({width:390,height:800}); await page.waitForTimeout(600);
 dep='56';
 await page.evaluate(async()=>{ const lng=-3.32736, lat=47.70703; map.jumpTo({center:[lng,lat],zoom:15}); await new Promise(r=>setTimeout(r,1500)); traiterPointCarte({lng,lat}, map.project([lng,lat])); });
 await page.waitForTimeout(9000);
 const r = await page.evaluate(()=>{ const p=document.getElementById('coords-popup'); const vis = el => !!el && el.offsetParent !== null;
   return {reduit:p.classList.contains('reduit'), para:[...document.querySelectorAll('.env-verdict-para')].some(vis), titre:vis(document.querySelector('.env-verdict-titre'))}; });
 chk('téléphone, volet réduit : titre du bandeau visible, paragraphes de liens masqués', r.reduit && r.titre && !r.para, JSON.stringify(r));

 chk('aucune erreur JavaScript', pe.length===0, pe.join(' ; '));
 console.log('RESULTAT §36 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
 await b.close(); srv.close(); process.exit(ko?1:0);
})();
