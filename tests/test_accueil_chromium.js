// Carte AMIDOMAR — accueil dans le volet (TESTS_FONCTIONNELS.md §30, v2.64 ; remplace la fenêtre « 4 étapes »)
//   node test_accueil_chromium.js   — Playwright requis
// Réseau coupé sauf LIMTM simulé (Var 83). Point en mer : 43.2678, 6.6228.
// Captures : /tmp/amidomar_accueil_*.png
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
const TITRE="Bienvenue sur la carte des mouillages individuels d'AMIDOMAR";

async function ouvrir(b, vp, query){
  const page=await b.newPage({viewport:vp});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith('http://127.0.0.1:8760/')) return route.continue();
    if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
      return route.fulfill({status:200,contentType:'application/json',
        body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
    return route.abort();
  });
  await page.goto('http://127.0.0.1:8760/index.html'+(query||''),{waitUntil:'load'});
  await page.waitForTimeout(2500);
  return {page,pe};
}
const etat = page => page.evaluate(()=>{
  const p=document.getElementById('coords-popup'), e=document.getElementById('env-block');
  const vis = el => !!el && el.offsetParent !== null && el.getBoundingClientRect().height > 0;
  const t=e.querySelector('.accueil-titre');
  return { visible:p.classList.contains('visible'), accueil:p.classList.contains('accueil'), reduit:p.classList.contains('reduit'),
           titre: t ? t.textContent : '', titreVisible: vis(t),
           texte: [...e.querySelectorAll('.accueil-texte')].map(x=>x.textContent.replace(/\s+/g,' ')).join(' | '),
           sousTitres: [...e.querySelectorAll('h3.accueil-sous-titre')].map(x=>x.textContent).join(' | '),
           ordre: [...e.querySelectorAll('[class^=accueil-]')].map(x=>x.className.replace('accueil-','')).join(','), encadre: ((e.querySelector('.accueil-encadre')||{}).textContent || '').replace(/\s+/g,' '),
           note: (e.querySelector('.accueil-note')||{}).textContent || '', liste: e.querySelectorAll('.accueil-liste li').length,
           fenetre: !!document.getElementById('guide') || document.getElementById('modale').classList.contains('ouverte'),
           effacer: vis(document.getElementById('coords-fermer')), reduire: vis(document.getElementById('coords-reduire')),
           report: vis(document.getElementById('report-block')), voisins: vis(document.getElementById('boat-block')),
           verdict: !!e.querySelector('.env-verdict'), repere: !!document.querySelector('.maplibregl-marker'),
           focus: document.activeElement ? (document.activeElement.tagName+'.'+document.activeElement.className).slice(0,60) : '',
           resume: (document.querySelector('#coords-resume .coords-resume-compte')||{}).textContent || '',
           hauteur: Math.round(p.getBoundingClientRect().height) };
});
const aller = async (page, txt) => { await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
  await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */ };

(async()=>{
  await new Promise(r=>srv.listen(8760,r));
  const b=await chromium.launch();

  console.log('--- §30.1  Au chargement ---');
  let {page,pe} = await ouvrir(b,{width:1440,height:900});
  let s = await etat(page);
  chk('aucune fenêtre : le volet est ouvert sur l\'accueil', s.visible && s.accueil && !s.fenetre && s.titreVisible, JSON.stringify(s));
  chk('titre « Bienvenue… » (v2.72)', s.titre === TITRE, s.titre);
  chk('v2.72 : deux paragraphes, nouvelle demande puis poursuite ou instruction', s.sousTitres === "Nouvelle demande ? | Poursuite d'occupation ou instruction ?", s.sousTitres);
  chk('consignes : cliquer en mer, saisir les coordonnées', /Cliquez en mer, à l'endroit souhaité/.test(s.texte) && /si une demande y est possible/.test(s.texte) && /Saisissez les coordonnées GPS/.test(s.texte), s.texte);
  chk('encadré ports et ZMEL, dans le paragraphe « Nouvelle demande ? »', /Avez-vous pensé au port ou à la zone de mouillages organisés \(ZMEL\) \?/.test(s.encadre) && s.ordre === 'titre,texte,sous-titre,texte,encadre,sous-titre,texte,note', s.ordre);
  chk('note : les rayons d\'évitage sont des estimations', /rayons d'évitage sont des estimations/.test(s.note), s.note);
  chk('pas de point : « Effacer le point » masqué ; pas de « Réduire » sur grand écran (v2.68, panneau permanent)', !s.effacer && !s.reduire);
  chk('ni coordonnées à copier, ni section voisins, ni bandeau, ni repère', !s.report && !s.voisins && !s.verdict && !s.repere);
  chk('le focus n\'est pas pris au chargement', !/accueil-titre|coords/.test(s.focus), s.focus);
  chk('grand écran (v2.68) : l\'accueil est dans le panneau permanent, à gauche de la carte et du bouton des territoires', await page.evaluate(()=>{const p=document.getElementById('coords-popup').getBoundingClientRect(), t=document.getElementById('btn-territoires').getBoundingClientRect(), m=document.getElementById('map').getBoundingClientRect(); return p.left === 0 && p.right <= m.left + 1 && p.right <= t.left;}), s.hauteur+' px');
  await page.setViewportSize({width:900,height:800}); await page.waitForTimeout(800);
  s = await etat(page);
  chk('écran moyen (900 px) : volet flottant, « Réduire » présent, accueil à la hauteur de son texte, bouton des territoires dégagé', s.reduire && s.hauteur < 600 && await page.evaluate(()=>{const p=document.getElementById('coords-popup').getBoundingClientRect(), t=document.getElementById('btn-territoires').getBoundingClientRect(); return t.right <= p.left || p.bottom <= t.top;}), s.hauteur+' px');
  await page.click('#btn-territoires'); await page.waitForTimeout(300);
  chk('v2.72 : écran moyen, la liste des territoires s\'ouvre au-dessus de l\'accueil', await page.evaluate(()=>{const l=[...document.querySelectorAll('.territoire-btn')]; return l.length>0 && l.every(x=>{const r=x.getBoundingClientRect(), d=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return x===d || x.contains(d);});}));
  await page.click('#btn-territoires'); await page.waitForTimeout(300);
  await page.screenshot({path:'/tmp/amidomar_accueil_ordinateur.png'});
  await page.keyboard.press('Escape'); await page.waitForTimeout(200);
  chk('Échap sur l\'accueil : rien ne se ferme', (await etat(page)).accueil);

  console.log('--- §30.2  Réduire ---');
  await page.click('#coords-reduire'); await page.waitForTimeout(300);
  s = await etat(page);
  chk('barre réduite au titre de l\'accueil', s.reduit && s.resume === TITRE, s.resume);
  await page.click('#coords-resume'); await page.waitForTimeout(300);

  console.log('--- §30.3  Un emplacement remplace l\'accueil, « Effacer le point » y ramène ---');
  await aller(page,'43.2678, 6.6228');
  s = await etat(page);
  chk('réponse affichée : plus d\'accueil, bandeau, « Effacer le point » visible', !s.accueil && s.hauteur > 400 && !s.titre && s.verdict && s.effacer, JSON.stringify(s));
  await page.click('#coords-fermer'); await page.waitForTimeout(300);
  s = await etat(page);
  chk('« Effacer le point » : repère retiré, retour à l\'accueil', s.accueil && s.titre === TITRE && !s.repere && !s.verdict && !s.report && !s.voisins, JSON.stringify(s));
  await aller(page,'43.2678, 6.6228');
  await page.click('#coords-reduire'); await page.waitForTimeout(200);
  await page.click('#guide-rouvrir'); await page.waitForTimeout(300);
  s = await etat(page);
  chk('« ? » : retour à l\'accueil déplié, focus sur le titre', s.accueil && !s.reduit && !s.repere && /accueil-titre/.test(s.focus), s.focus);
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
  await page.close();

  console.log('--- §30.4  ?vue=existant : vue retirée en v2.75, l\'adresse ouvre la carte normale ---');
  ({page,pe} = await ouvrir(b,{width:1440,height:900},'?vue=existant'));
  s = await etat(page);
  chk('?vue=existant : accueil normal (« Bienvenue… »), plus de liste de consignes', s.accueil && /^Bienvenue sur la carte/.test(s.titre) && s.liste === 0, s.titre+' / '+s.liste);
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
  await page.close();

  console.log('--- §30.5  Téléphone et carte embarquée ---');
  ({page,pe} = await ouvrir(b,{width:390,height:844}));
  s = await etat(page);
  chk('téléphone : accueil dans le volet du bas, 60 % de l\'écran au plus', s.accueil && s.hauteur > 0 && s.hauteur <= Math.round(844*0.6)+1, s.hauteur+' px');
  chk('téléphone : pas de débordement horizontal', await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth));
  chk('téléphone : la recherche et les boutons de carte restent cliquables', await page.evaluate(()=>['guide-rouvrir','btn-fond','btn-couches'].every(id=>{const el=document.getElementById(id), r=el.getBoundingClientRect(); const d=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return d===el || el.contains(d);})));
  await page.screenshot({path:'/tmp/amidomar_accueil_telephone.png'});
  await page.close();
  ({page,pe} = await ouvrir(b,{width:1000,height:700},'?embed'));
  s = await etat(page);
  chk('carte embarquée (?embed) : accueil dans le volet, focus non pris, page non défilée', s.accueil && !/accueil-titre/.test(s.focus) && await page.evaluate(()=>scrollY===0), s.focus);
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));

  console.log('RESULTAT §30 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
  await b.close(); srv.close(); process.exit(ko?1:0);
})();
