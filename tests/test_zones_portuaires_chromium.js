// Carte AMIDOMAR — zones portuaires du Shom (TESTS_FONCTIONNELS.md §29, v2.58 et v2.59)
//   node test_zones_portuaires_chromium.js   — Playwright requis
// Serveur HTTP local, réseau externe coupé. Le WFS du Shom (hrbare_polygon)
// est simulé par page.route : une zone nommée à Douarnenez, une zone sans nom
// avec une information `ninfom` contenant du HTML (à neutraliser), et une zone
// qui recouvre une vraie ZMEL (Étel - Le Pradic) pour la priorité.
// Vérifie : couche et légende, fenêtre au clic (avec et sans nom), pas de
// repère ; couche décochée → zone toujours reconnue (zones portuaires ET ZMEL) ;
// ZMEL prioritaire ; plus aucune trace des ports fictifs ; picto « Informations
// portuaires » non cliquable ; Shom en panne → statut ✗ et clic normal.
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(c||!d?'':' — '+d));};
const carre=(x,y,d)=>({type:'Polygon',coordinates:[[[x-d,y-d],[x+d,y-d],[x+d,y+d],[x-d,y+d],[x-d,y-d]]]});
const PORT_X=-4.33, PORT_Y=48.096, ANON_X=-4.10, ANON_Y=47.97, CONC_X=-3.91, CONC_Y=47.87;

async function ouvrir(b, shomOk, etel) {
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  const appels=[];
  await page.route('**/*', route => {
    const u=route.request().url();
    if (u.startsWith('http://127.0.0.1:8752/')) return route.continue();
    if (u.includes('services.data.shom.fr') && u.includes('hrbare_polygon')) {
      appels.push(u);
      if (!shomOk) return route.abort();
      const f=[
        {type:'Feature',properties:{objnam:'Douarnenez harbour',nobjnm:'Port de Douarnenez',ninfom:null},geometry:carre(PORT_X,PORT_Y,0.01)},
        {type:'Feature',properties:{objnam:null,nobjnm:null,ninfom:'Limite du port <b>de</b> Larvor'},geometry:carre(ANON_X,ANON_Y,0.01)},
        {type:'Feature',properties:{objnam:null,nobjnm:null,ninfom:'Limite du port de Concarneau'},geometry:carre(CONC_X,CONC_Y,0.01)}];
      if (etel) f.push({type:'Feature',properties:{objnam:null,nobjnm:'Port recouvrant',ninfom:null},geometry:carre(etel[0],etel[1],0.02)});
      return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({type:'FeatureCollection',features:f})});
    }
    return route.abort();
  });
  await page.goto('http://127.0.0.1:8752/index.html',{waitUntil:'load'});
  await page.waitForFunction(() => typeof demarre !== 'undefined' && demarre, null, { timeout: 30000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => { const g=document.getElementById('guide-fermer'); if (g) g.click(); });
  return { page, pe, appels };
}
// Clic carte : le même chemin que map.on('click').
const cliquer=(page,x,y)=>page.evaluate(async ([x,y])=>{
  fermerModale(); await traiterPointCarte({lng:x,lat:y}, map.project([x,y]));
  // v2.63 : la réponse est dans le volet (bandeau bleu), plus dans une fenêtre.
  const e=document.getElementById('env-block'), v=e.querySelector('.env-verdict--info'), p=document.getElementById('coords-popup');
  const vis=el=>!!el && el.offsetParent!==null;
  return { ouverte: p.classList.contains('visible') && vis(v),
           fenetre: document.getElementById('modale').classList.contains('ouverte'),
           titre: v ? v.querySelector('.env-verdict-titre').textContent : '',
           sous: v ? v.querySelector('.env-verdict-texte').textContent : '',
           texte: (e.querySelector('.env-zone-texte')||{}).innerHTML || '',
           note: (e.querySelector('.env-zone-note')||{}).textContent || '',
           couche: ((e.querySelector('.env-zone-couche')||{}).textContent || '').trim(), coucheLien: !!e.querySelector('.env-zone-couche .env-couche-afficher:not([hidden])'),
           sections: [...e.querySelectorAll('h2.popup-section')].filter(vis).length,   // visibles : le bloc « voisins », masqué, vit dans #env-block
           report: vis(document.getElementById('report-block')),
           reduit: p.classList.contains('reduit'),
           resume: (document.querySelector('#coords-resume .coords-resume-compte')||{}).textContent || '',
           repere: !!marker };
},[x,y]);

(async()=>{
  await new Promise(r=>srv.listen(8752,r));
  const b=await chromium.launch();

  // Un point à l'intérieur d'une vraie ZMEL (Étel - Le Pradic), trouvé dans le fichier publié.
  const prep=await ouvrir(b,false,null);
  const etel=await prep.page.evaluate(()=>{
    const f=zonesChargees.zmel.find(z=>z.properties.nom_zmel==='Etel' && z.properties.lieu_dit_s==='Le Pradic');
    const r=(f.geometry.type==='MultiPolygon'?f.geometry.coordinates[0]:f.geometry.coordinates)[0];
    for (let i=1;i<r.length-1;i++){ const x=(r[0][0]+r[i][0]+r[i+1][0])/3, y=(r[0][1]+r[i][1]+r[i+1][1])/3;
      const z=zoneAuPoint({lng:x,lat:y},'zmel'); if (z===f) return [x,y]; }
    return null; });
  await prep.page.close();
  chk('point intérieur à la ZMEL Étel - Le Pradic trouvé', !!etel);

  console.log('--- §29.1  Couche et légende ---');
  const { page, pe, appels } = await ouvrir(b,true,etel);
  const c=await page.evaluate(()=>({
    src: !!map.getSource('zonesport'), fill: !!map.getLayer('zonesport-fill'), line: !!map.getLayer('zonesport-line'),
    op: map.getPaintProperty('zonesport-fill','fill-opacity'), col: map.getPaintProperty('zonesport-line','line-color'),
    vis: map.getLayoutProperty('zonesport-fill','visibility'),
    label: document.getElementById('tg-zonesport') && document.getElementById('tg-zonesport').parentElement.textContent,
    st: document.getElementById('st-zonesport').textContent, n: zonesChargees.zonesport.length,
    portsVis: map.getLayoutProperty('ports-layer','visibility'), portsCb: document.getElementById('tg-ports').checked,
    pictoPort: document.getElementById('tg-ports').parentElement.querySelector('svg.layer-dot.cliquable'),
    pictoZp: document.getElementById('tg-zonesport').parentElement.querySelector('svg.layer-dot.cliquable'),
    pictoZmel: !!document.getElementById('tg-zmel').parentElement.querySelector('svg.layer-dot.cliquable'),
    pts: !!map.getSource('ports-pts') || !!map.getLayer('ports-pts-c'),
    fictif: typeof modalePort !== 'undefined' || typeof portsData !== 'undefined' }));
  chk('WFS hrbare_polygon interrogé, propertyName limité', appels.length===1 && /propertyName=objnam,nobjnm,ninfom,geometry/.test(appels[0]), appels[0]);
  chk('source et couches zonesport / -fill / -line', c.src && c.fill && c.line);
  chk('aplat vert léger (0,15) et contour #006700', c.op===0.15 && c.col==='#006700', c.op+' '+c.col);
  chk('cochée par défaut', c.vis==='visible', c.vis);
  chk('case « Zones portuaires » dans la légende, statut ✓', /Zones portuaires/.test(c.label||'') && c.st==='✓', c.st);
  chk('4 zones simulées chargées', c.n===4, String(c.n));
  chk('« Informations portuaires » décochée par défaut (v2.59)', c.portsVis==='none' && c.portsCb===false, c.portsVis+' '+c.portsCb);
  chk('picto « Informations portuaires » non cliquable', c.pictoPort===null);
  chk('picto « Zones portuaires » non cliquable', c.pictoZp===null);
  chk('picto ZMEL toujours cliquable', c.pictoZmel);
  chk('plus de pastilles ni de fenêtre de ports fictifs', !c.pts && !c.fictif);

  console.log('--- §29.2  Clic dans une zone portuaire ---');
  let m=await cliquer(page,PORT_X,PORT_Y);
  chk('réponse dans le volet, titre « Zone portuaire : Port de Douarnenez » (nom français)', m.ouverte && m.titre==='Zone portuaire : Port de Douarnenez', m.titre);
  chk('v2.63 : bandeau bleu, sous-titre « auprès du gestionnaire du port », aucune fenêtre', m.sous==='Ici, la demande se fait auprès du gestionnaire du port.' && !m.fenetre, m.sous);
  chk('v2.63 : version simple — ni sections, ni coordonnées à copier', m.sections===0 && !m.report, JSON.stringify({sections:m.sections,report:m.report}));
  await page.evaluate(()=>document.getElementById('coords-reduire').click()); await page.waitForTimeout(200);
  chk('v2.63 : barre réduite « Zone portuaire »', await page.evaluate(()=>document.querySelector('#coords-resume .coords-resume-compte').textContent)==='Zone portuaire');
  chk('texte : capitainerie et DDTM, sans la phrase sur l\'ancre', /dépend du gestionnaire du port/.test(m.texte) && /capitainerie du\s+port ou de la DDTM/.test(m.texte) && !/ancre/.test(m.texte), m.texte);
  chk('v2.65 : ligne « Sur la carte : Zones portuaires », lien masqué (couche cochée)', /Sur la carte : Zones portuaires/.test(m.couche) && !m.coucheLien, m.couche);
  chk('note : Shom, 2021, Licence Ouverte, ni capacité ni contact', /Shom, 2021, Informations portuaires, Licence Ouverte/.test(m.note) && /ni capacité d'accueil ni contact/.test(m.note), m.note);
  chk('aucun repère posé', !m.repere);
  m=await cliquer(page,ANON_X,ANON_Y);
  chk('v2.63 : une nouvelle réponse redéplie le volet réduit', m.ouverte && !m.reduit);
  chk('zone sans nom : titre « Zone portuaire »', m.titre==='Zone portuaire', m.titre);
  chk('information du Shom ajoutée, HTML neutralisé', /Information du Shom : Limite du port &lt;b&gt;de&lt;\/b&gt; Larvor/.test(m.texte), m.texte);

  m=await cliquer(page,CONC_X,CONC_Y);
  chk('sans nom, note « Limite du port de Concarneau » : titre « Zone portuaire : Port de Concarneau » (v2.59)', m.titre==='Zone portuaire : Port de Concarneau', m.titre);
  chk('… et la note n\'est pas répétée dans le texte', !/Information du Shom/.test(m.texte), m.texte.slice(-120));

  console.log('--- §29.3  Priorité et couche décochée ---');
  m=await cliquer(page,etel[0],etel[1]);
  chk('ZMEL dans une zone portuaire : la réponse ZMEL l\'emporte', /^Zone de mouillages et d’équipements légers : Etel - Le Pradic/.test(m.titre), m.titre);
  await page.evaluate(()=>{ for (const id of ['tg-zonesport','tg-zmel']) { const cb=document.getElementById(id); if (cb.checked) cb.click(); } });
  const vis=await page.evaluate(()=>[map.getLayoutProperty('zonesport-fill','visibility'),map.getLayoutProperty('zmel-fill','visibility')]);
  chk('les deux couches sont bien masquées', vis[0]==='none' && vis[1]==='none', vis.join(','));
  m=await cliquer(page,PORT_X,PORT_Y);
  chk('couche décochée : zone portuaire toujours reconnue', m.ouverte && m.titre==='Zone portuaire : Port de Douarnenez' && !m.repere, m.titre);
  m=await cliquer(page,etel[0],etel[1]);
  chk('couche décochée : ZMEL toujours reconnue', m.ouverte && /Etel - Le Pradic/.test(m.titre) && !m.repere, m.titre);
  chk('aucune erreur de page', pe.length===0, pe.join(' | '));
  await page.close();

  console.log('--- §29.4  Shom en panne ---');
  const p2=await ouvrir(b,false,null);
  const s2=await p2.page.evaluate(()=>({ st: document.getElementById('st-zonesport').textContent,
    titre: document.getElementById('st-zonesport').title, src: !!map.getSource('zonesport') }));
  chk('statut ✗ « Service injoignable », pas de source', s2.st==='✗' && /Service injoignable/.test(s2.titre) && !s2.src, s2.st+' '+s2.titre);
  m=await cliquer(p2.page,PORT_X,PORT_Y);
  chk('clic à Douarnenez : pas de fenêtre de port', !(m.ouverte && /Zone portuaire/.test(m.titre)), m.titre);
  chk('aucune erreur de page', p2.pe.length===0, p2.pe.join(' | '));

  console.log(`\nRESULTAT §29 : ${ok} OK, ${ko} ECHEC`);
  await b.close(); srv.close(); process.exit(ko?1:0);
})();
