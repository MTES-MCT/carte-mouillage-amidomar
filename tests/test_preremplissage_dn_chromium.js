// Carte AMIDOMAR — bouton « Commencer une première demande pour cet emplacement » (TESTS_FONCTIONNELS.md §23, v2.45)
//   node test_preremplissage_dn_chromium.js   — Playwright requis
// Réseau coupé sauf les services simulés par page.route (Shom LIMTM, nature du fond, API Carto).
// Les clés DN étant encore vides dans index.html, le harnais sert une COPIE EN MÉMOIRE
// de la page avec des clés fictives (« champ_GPS »…) : il vérifie la construction du lien,
// pas les vraies clés DN (à contrôler sur DN une fois relevées, §23.6).
// Capture : /tmp/amidomar_dn_bouton.png
const { chromium } = require('playwright');
const http=require('http'), fs=require('fs'), path=require('path');
const ROOT=path.resolve(__dirname,'..');
const T={'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.geojson':'application/json'};
const srv=http.createServer((q,r)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p==='/')p='/index.html';
 const f=path.join(ROOT,p);if(!f.startsWith(ROOT)||!fs.existsSync(f)){r.writeHead(404);return r.end();}
 r.writeHead(200,{'Content-Type':T[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r);});
const PORT=8761, SEL_IN='.cartefacile-ctrl-search__input', SEL_R='.cartefacile-ctrl-search__result';
let ok=0,ko=0; const chk=(l,c,d)=>{c?ok++:ko++;console.log((c?'OK   ':'ECHEC')+' | '+l+(d?' — '+d:''));};
const FC=f=>JSON.stringify({type:'FeatureCollection',features:f});

const HTML = fs.readFileSync(ROOT+'/index.html','utf8');
const CLES = { demarche:'demarche-test', gps:'champ_GPS', departement:'champ_DEP', commune:'champ_COM',
               lieuDit:'champ_LIEU', natura:'champ_N2000', naturaSite:'champ_SITE', rayon:'champ_RAYON', natureFond:'champ_FOND', herbier50m:'champ_HERBIER' };
function htmlConfigure() {
  // v2.73 : le fichier livré porte les vraies clés ; on les remplace par des clés fictives.
  let h = HTML.replace(/demarche: '[^']*',/, `demarche: '${CLES.demarche}',`);
  for (const k of Object.keys(CLES)) if (k !== 'demarche')
    h = h.replace(new RegExp(`(\\n\\s+${k}:\\s+)'[^']*'`), `$1'${CLES[k]}'`);
  return h;
}

/* o = { configure, numdep, fond (code Shom ou null), natura ('site' | 'deux' | 'vide' | 'panne'), query,
   ofb (v2.80) : { herbiers, maerl } → 'exact' (trouvé au point, donc aussi à 50 m) | '50m' (à 50 m seulement)
   | 'muet' (service coupé) ; absent = rien. Les requêtes reçues sont rangées dans page.ofbVues. */
async function ouvrir(b, o) {
  const page = await b.newPage({viewport:{width:1440,height:900}});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  page.ofbVues = [];
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith(`http://127.0.0.1:${PORT}/`)) {
      if (o.configure && /\/index\.html/.test(u))
        return route.fulfill({status:200, contentType:'text/html', body: htmlConfigure()});
      return route.continue();
    }
    if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
      return route.fulfill({status:200,contentType:'application/json',
        body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:o.numdep}}]) : FC([])});
    if (u.includes('natures_fond_50000'))
      return route.fulfill({status:200,contentType:'application/json',
        body: FC(o.fond ? [{type:'Feature',properties:{typelem:o.fond}}] : [])});
    if (u.includes('apicarto.ign.fr/api/nature/')) {
      if (o.natura === 'panne') return route.abort();
      // v2.83 : 'deux' = un site par zonage (habitats, oiseaux), dont un nom avec une virgule.
      if (o.natura === 'deux' && /natura-(habitat|oiseaux)/.test(u))
        return route.fulfill({status:200,contentType:'application/json',
          body: FC([{type:'Feature',properties:{sitename: u.includes('natura-habitat') ? 'Golfe du Morbihan, côte ouest de Rhuys' : 'Golfe du Morbihan'}}])});
      const site = o.natura === 'site' && u.includes('natura-habitat');
      return route.fulfill({status:200,contentType:'application/json',
        body: FC(site ? [{type:'Feature',properties:{sitename:'Site de test'}}] : [])});
    }
    if (u.includes('wxs.ofb.fr/geoserver/habitat/wfs')) {
      const d = decodeURIComponent(u); page.ofbVues.push(d);
      const k = /herbiers_emprise_simple/.test(d) ? 'herbiers' : /banc_maerl/.test(d) ? 'maerl' : 'coralligene';
      const etat = (o.ofb || {})[k], a50 = /DWITHIN/.test(d);
      if (etat === 'muet') return route.abort();
      const trouve = etat === 'exact' || (etat === '50m' && a50);
      const props = k === 'herbiers' ? {herbier:'Posidonie',subtitle:'message de test',url:''} : {legende:'Bancs de maërl'};
      return route.fulfill({status:200,contentType:'application/json',body:FC(trouve ? [{type:'Feature',properties:props}] : [])});
    }
    return route.abort();   // WFS de repli Natura compris : en « panne », tout échoue
  });
  await page.goto(`http://127.0.0.1:${PORT}/index.html${o.query!==undefined ? o.query : (o.configure ? '?test=1' : '')}`,{waitUntil:'load'});
  await page.waitForTimeout(2500);
  await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
  return { page, pe };
}
async function aller(page, txt) {
  await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN, txt, {delay:10});
  await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */
}
// Clique le bouton (l'onglet DN ouvert est coupé par page.route) et renvoie l'adresse construite.
async function lien(page) {
  return page.evaluate(()=>{
    const a=document.getElementById('dn-commencer');
    const visible = !a.hidden && a.offsetParent!==null;
    if (!visible) return { visible:false };
    a.addEventListener('click', e => e.preventDefault(), { once:true });   // pas d'onglet réel
    a.click();
    return { visible:true, href:a.href, target:a.target, rel:a.rel, texte:a.textContent.trim() };
  });
}
const liensVus = [];   // v2.80 : tous les liens construits, pour le contrôle « jamais Non »
const params = href => { liensVus.push(href); const u=new URL(href); const p={}; u.searchParams.forEach((v,k)=>{ (p[k]=p[k]||[]).push(v); }); return { chemin:u.pathname, p }; };

(async()=>{
  await new Promise(r=>srv.listen(PORT,r));
  const b = await chromium.launch();
  let page, pe, l;

  console.log('--- §23.1 Fichier livré, sans « ?test=1 » : bouton visible mais inactif (v2.73) ---');
  ({page,pe} = await ouvrir(b, {configure:false, numdep:'83', fond:'NFS', natura:'site'}));
  await aller(page, '43.2678, 6.6228');
  l = await lien(page);
  const inactif = await page.evaluate(()=>{const a=document.getElementById('dn-commencer'), n=document.getElementById('dn-commencer-note'); a.click();
    return {visible:!a.hidden && a.offsetParent!==null, href:a.getAttribute('href'), aria:a.getAttribute('aria-disabled'), texte:a.textContent.trim(), note:n.textContent, fond:getComputedStyle(a).backgroundColor};});
  chk('sans « ?test=1 » : bouton « Débuter ma demande » visible, grisé, sans lien (aria-disabled)', inactif.visible && inactif.href===null && inactif.aria==='true' && /^Débuter ma demande/.test(inactif.texte) && inactif.fond==='rgb(229, 229, 229)', JSON.stringify(inactif));
  chk('sans « ?test=1 » : note « Bientôt disponible », un clic n\'ouvre rien', /Bientôt disponible/.test(inactif.note) && page.context().pages().length===1, inactif.note);
  chk('bloc « à reporter » bien affiché (boutons Copier inchangés)', await page.evaluate(()=>document.getElementById('report-block').style.display!=='none'));
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  console.log('--- §23.2 Var, zone La Bouillabaisse, Natura trouvé, sables, rayon calculé ---');
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'83', fond:'NFS', natura:'site'}));
  await aller(page, '43.2678, 6.6228');
  l = await lien(page);
  chk('bouton visible', l.visible===true);
  chk('libellé', l.texte && l.texte.startsWith('Débuter ma demande'), l.texte);
  // v2.61 : site Natura 2000 au point, cartouche « zone sensible » dans le bandeau, titre inchangé.
  const cs = await page.evaluate(()=>{const c=document.querySelector('#env-block .env-verdict .env-verdict-cartouche--sensible');
    return {t:c?c.textContent:null, titre:(document.querySelector('#env-block .env-verdict-titre')||{}).textContent};});
  chk('plus de cartouche « Zone sensible » (v2.78) : le lien « Zone sensible » du bandeau le remplace', cs.t===null && await page.evaluate(()=>{const x=document.querySelector('#env-block .env-verdict-saut[data-saut="sensible"]'); return !!x && !x.hidden;}), JSON.stringify(cs));
  chk('nouvel onglet (target=_blank, noopener)', l.target==='_blank' && /noopener/.test(l.rel));
  let q = params(l.href); console.log('   lien :', decodeURIComponent(l.href));
  chk('adresse /commencer/<démarche>', l.href.startsWith('https://demarche.numerique.gouv.fr/commencer/demarche-test?'), q.chemin);
  chk('GPS « lat, lng » à 6 décimales', (q.p.champ_GPS||[])[0]==='43.267800, 6.622800', q.p.champ_GPS);
  chk('département 83', (q.p.champ_DEP||[])[0]==='83', q.p.champ_DEP);
  chk('commune [code postal, INSEE] de Saint-Tropez', JSON.stringify(q.p['champ_COM[]'])==='["83990","83119"]', JSON.stringify(q.p['champ_COM[]']));
  chk('lieu-dit de la zone', (q.p.champ_LIEU||[])[0]==='La Bouillabaisse', q.p.champ_LIEU);
  chk('Natura 2000 : true + nom du site', (q.p.champ_N2000||[])[0]==='true' && (q.p.champ_SITE||[])[0]==='Site de test');
  // v2.55 : l'étiquette du point de vigilance Natura 2000 est « Zone sensible » ; le détail annonce toujours l'étude d'incidence.
  const vigN = await page.evaluate(()=>{
    const li=[...document.querySelectorAll('#env-block .env-vig-item')].find(x=>/Site Natura 2000/.test(x.querySelector('.env-vig-nom').textContent));
    const bloc=document.querySelector('#env-block .env-vigilance .env-detail-bloc');
    return { etiquette: li ? (li.querySelector('.env-vig-etiquette') ? 'étiquette' : 'aucune') : null, titre: document.querySelector('#env-block h2.popup-section--vigilance').firstChild.textContent.trim(), detail: bloc ? bloc.textContent : '' };
  });
  chk('site Natura 2000 sous la ligne « Zone sensible », sans étiquette répétée (v2.78)', vigN.etiquette==='aucune' && vigN.titre==='Zone sensible', JSON.stringify([vigN.etiquette,vigN.titre]));
  chk('le détail annonce toujours l\'étude d\'incidence (v2.55)', /Une étude d'incidence sera réalisée/.test(vigN.detail), vigN.detail.slice(0,120));
  chk('nature du fond : tableau d\'un élément « Sable » (choix multiple, v2.84)', JSON.stringify(q.p['champ_FOND[]'])==='["Sable"]' && !q.p.champ_FOND, JSON.stringify(q.p['champ_FOND[]']));
  const ordre = await page.evaluate(()=>{const a=document.getElementById('dn-commencer'), c=document.querySelector('#report-block .report-cadre'), n=document.getElementById('dn-commencer-note'); return {avant: !!(a.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING), note:n.textContent, noteVisible:!n.hidden};});
  chk('bouton placé avant les valeurs à recopier, avertissement « en cours de test » dessous (v2.73)', ordre.avant && ordre.noteVisible && /en cours de test/.test(ordre.note) && /ne sera pas instruit/.test(ordre.note), JSON.stringify(ordre));
  chk('pas de rayon tant que le calcul n\'est pas fait', !q.p.champ_RAYON);
  await page.evaluate(()=>{ const s=(id,v)=>{const e=document.getElementById(id); e.value=v; e.dispatchEvent(new Event('input',{bubbles:true}));};
                            s('in-loa','8'); s('in-depth','4'); });
  await page.waitForTimeout(500);
  l = await lien(page); q = params(l.href);
  chk('rayon après calcul : 4 × 1,5 + 8 = 14 m', (q.p.champ_RAYON||[])[0]==='14', q.p.champ_RAYON);
  await page.evaluate(()=>document.getElementById('dn-commencer').scrollIntoView());
  await page.screenshot({path:'/tmp/amidomar_dn_bouton.png'});
  chk('aucune donnée du navire dans le lien (longueur, colonne)', !/(^|[=&])8([&]|$)/.test(new URL(l.href).search) && !/loa|longueur|immat/i.test(l.href));
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  // v2.78 : sous un bandeau rouge (Var hors zone compris, même en brouillon) le bouton n'est plus proposé.
  // Le cas « hors zone » se joue donc dans un département sans fiche (bandeau neutre).
  console.log('--- §23.3 Hors zone, département sans fiche (29), graviers, Natura vérifié vide ---');
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'29', fond:'NFG', natura:'vide'}));
  await aller(page, '43.20, 6.70');
  chk('pas de site Natura 2000 : ni cartouche ni lien « Zone sensible » dans le bandeau (v2.78)', await page.evaluate(()=>!document.querySelector('#env-block .env-verdict-cartouche--sensible') && !document.querySelector('#env-block .env-verdict-saut[data-saut="sensible"]:not([hidden])')));
  l = await lien(page); q = params(l.href||'https://x/');
  chk('bouton visible', l.visible===true);
  chk('Natura 2000 : false, sans nom de site', (q.p.champ_N2000||[])[0]==='false' && !q.p.champ_SITE);
  chk('graviers : pas de nature du fond', !q.p.champ_FOND && !q.p['champ_FOND[]']);
  chk('hors zone : ni commune ni lieu-dit', !q.p['champ_COM[]'] && !q.p.champ_LIEU);
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  console.log('--- §23.4 Services muets : Natura en panne, Shom sans donnée ---');
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'29', fond:null, natura:'panne'}));
  await aller(page, '43.20, 6.70');
  l = await lien(page); q = params(l.href||'https://x/');
  chk('bouton visible (GPS seul suffit)', l.visible===true && !!q.p.champ_GPS);
  chk('Natura injoignable : ni oui ni non', !q.p.champ_N2000 && !q.p.champ_SITE, JSON.stringify(q.p.champ_N2000));
  chk('fond non cartographié : rien', !q.p.champ_FOND && !q.p['champ_FOND[]']);
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  console.log('--- §23.5 Nouvelle demande fermée sous un bandeau rouge (Côtes-d\'Armor, Var hors zone) ; ?vue=existant ignoré (v2.75) ---');
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'22', fond:'NFS', natura:'vide'}));
  await aller(page, '48.80, -3.00');
  l = await lien(page);
  chk('22 : bouton absent, coordonnées données pour la poursuite (v2.78)', l.visible===false && await page.evaluate(()=>document.getElementById('demande-nouvelle').hidden && document.getElementById('coords-row').offsetParent!==null));
  await page.close();
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'83', fond:'NFS', natura:'vide'}));
  await aller(page, '43.20, 6.70');
  l = await lien(page);
  chk('83 hors zone (fiche en brouillon) : bandeau rouge, donc bouton absent (v2.78)', l.visible===false);
  await page.close();
  ({page,pe} = await ouvrir(b, {configure:true, numdep:'83', fond:'NFS', natura:'vide', query:'?vue=existant&test=1'}));
  await aller(page, '43.2678, 6.6228');
  l = await lien(page);
  chk('?vue=existant (vue retirée en v2.75) : le bouton est là, comme sur la carte normale', l.visible===true);
  await page.evaluate(()=>document.getElementById('coords-fermer').click());
  chk('« Effacer le point » : bouton caché', await page.evaluate(()=>document.getElementById('dn-commencer').hidden));
  await page.close();

  console.log('--- §23.7 Fichier livré avec « ?test=1 » : vraies clés (v2.73) ---');
  ({page,pe} = await ouvrir(b, {configure:false, numdep:'83', fond:'NFS', natura:'site', query:'?test=1'}));
  await aller(page, '43.2678, 6.6228');
  l = await lien(page); q = params(l.href||'https://x/');
  chk('bouton visible et actif avec « ?test=1 »', l.visible===true && await page.evaluate(()=>!document.getElementById('dn-commencer').hasAttribute('aria-disabled')));
  chk('adresse de la démarche en test', q.chemin==='/commencer/ad6910fa-75ca-4a1b-a1b7-d0c6b65ea73a', q.chemin);
  const cles = Object.keys(q.p).sort();
  chk('six champs envoyés : GPS, commune, lieu-dit, Natura 2000, nom du site (v2.83), nature du fond ; pas de département', cles.length===6 && cles.every(k=>/^champ_Q2hhbXAt[A-Za-z0-9]+(\[\])?$/.test(k)), cles.join(' '));
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  console.log('--- §23.8 Herbier ou maërl à moins de 50 m : « Oui » ou rien (v2.80) ---');
  const vigilance = p => p.evaluate(()=>[...document.querySelectorAll('#env-block .env-vig-nom')].map(x=>x.textContent).filter(x=>/herbier|maërl/i.test(x)).length);
  const CAS = [ // libellé, point, OFB simulé, valeur attendue, points de vigilance herbier / maërl attendus, nature du fond attendue (v2.81 ; Shom : sables sauf mention)
    ['posidonie au point',                        '43.2678, 6.6228',  {herbiers:'exact'},                'Oui', 1, '["Sable","Herbier (posidonie, zostère)"]'],
    ['posidonie à moins de 50 m, rien au point',  '43.0320, 6.1700',  {herbiers:'50m'},                  'Oui', 0, '["Sable"]'],
    ['maërl au point',                            '48.3000, -4.4500', {maerl:'exact'},                   'Oui', 1, '["Sable","Maërl"]'],
    ['maërl à moins de 50 m, rien au point',      '48.3006, -4.4500', {maerl:'50m'},                     'Oui', 0, '["Sable"]'],
    ['rien à moins de 50 m',                      '48.3012, -4.4500', {},                                null,  0, '["Sable"]'],
    ['herbiers muets, maërl trouvé',              '48.3006, -4.4500', {herbiers:'muet', maerl:'50m'},    'Oui', 0, '["Sable"]'],
    ['herbiers muets, maërl vide',                '48.3012, -4.4500', {herbiers:'muet'},                 null,  0, '["Sable"]'],
    ['les deux couches muettes',                  '48.3000, -4.4500', {herbiers:'muet', maerl:'muet'},   null,  0, '["Sable"]'],
    ['maërl au point, sables et graviers (essai de Nicolas)','47.76827, -4.00691',{maerl:'exact'},         'Oui', 1, '["Sable","Maërl"]', 'NFSG'],   // v2.84
    ['maërl au point, graviers seuls',            '48.3000, -4.4500', {maerl:'exact'},                   'Oui', 1, '["Maërl"]', 'NFG'],
    ['posidonie au point, sables vaseux (v2.84)', '43.2678, 6.6228',  {herbiers:'exact'},                'Oui', 1, '["Sable","Vase","Herbier (posidonie, zostère)"]', 'NFSV'],
    ['maërl au point, Shom sans donnée',          '48.3000, -4.4500', {maerl:'exact'},                   'Oui', 1, '["Maërl"]', null],
    ['herbier et maërl au point, roche',          '48.3000, -4.4500', {herbiers:'exact', maerl:'exact'}, 'Oui', 2, '["Roche","Herbier (posidonie, zostère)","Maërl"]', 'NFRoche'],
    ['maërl à moins de 50 m, graviers',           '48.3006, -4.4500', {maerl:'50m'},                     'Oui', 0, undefined, 'NFG'] ];
  for (const [nom, point, ofb, attendu, nbVig, fondAttendu, fond='NFS'] of CAS) {
    ({page,pe} = await ouvrir(b, {configure:true, numdep:'29', fond, natura:'site', ofb}));   // 29 : pas de règle locale, bouton toujours proposé
    await aller(page, point);
    l = await lien(page); q = params(l.href||'https://x/');
    chk(nom+' : '+(attendu ? '« Oui »' : 'valeur absente'), l.visible===true && JSON.stringify(q.p.champ_HERBIER)===(attendu ? '["Oui"]' : undefined) && !q.p['champ_HERBIER[]'], JSON.stringify(q.p.champ_HERBIER));
    chk(nom+' : autres valeurs toujours envoyées, '+nbVig+' point de vigilance herbier / maërl à l\'écran', !!q.p.champ_GPS && (q.p.champ_N2000||[])[0]==='true' && await vigilance(page)===nbVig, String(await vigilance(page)));
    chk(nom+' : nature du fond '+(fondAttendu||'absente'), JSON.stringify(q.p['champ_FOND[]'])===fondAttendu && !q.p.champ_FOND, JSON.stringify(q.p['champ_FOND[]']));
    if (nom === 'posidonie à moins de 50 m, rien au point') {
      const r50 = page.ofbVues.filter(u=>/DWITHIN/.test(u));
      chk('recherche à 50 m : herbiers et maërl seulement, pas le coralligène', r50.length===2 && !r50.some(u=>/coralligene/.test(u)), r50.length+' requêtes');
      chk('rayon corrigé en mètres Mercator : 68.4 à 43,032° (50 / cos)', r50.every(u=>/DWITHIN\(geom,SRID=4326;POINT\(6\.17 43\.032\),68\.4,meters\)/.test(u)), (r50[0]||'').split('CQL_FILTER=')[1]);
    }
    chk(nom+' : aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();
  }
  ({page,pe} = await ouvrir(b, {configure:false, numdep:'83', fond:'NFS', natura:'site', query:'?test=1', ofb:{herbiers:'exact'}}));
  await aller(page, '43.2678, 6.6228');
  l = await lien(page); q = params(l.href||'https://x/');
  chk('fichier livré : « Oui » sur la vraie clé de la question', JSON.stringify(q.p.champ_Q2hhbXAtNzIxOTMxNQ)==='["Oui"]', JSON.stringify(q.p.champ_Q2hhbXAtNzIxOTMxNQ));
  await page.close();
  chk('« Non » n\'apparaît dans aucun des liens construits', liensVus.length>10 && !liensVus.some(h=>/=non(&|$)/i.test(h)), liensVus.length+' liens');

  console.log('--- §23.9 Nom du ou des sites Natura 2000 : vraie clé, « ; » entre deux sites (v2.83) ---');
  const SITE = 'champ_Q2hhbXAtNzM1MjY1MA';
  for (const [nom, natura, attendu] of [ ['un site', 'site', '["Site de test"]'],
      ['deux sites, un nom avec une virgule', 'deux', '["Golfe du Morbihan, côte ouest de Rhuys ; Golfe du Morbihan"]'],
      ['hors site', 'vide', undefined], ['service muet', 'panne', undefined] ]) {
    ({page,pe} = await ouvrir(b, {configure:false, numdep:'29', fond:'NFS', natura, query:'?test=1'}));
    await aller(page, '43.00, 6.40');
    l = await lien(page); q = params(l.href||'https://x/');
    chk(nom+' : '+(attendu||'aucun nom envoyé'), l.visible===true && !!q.p.champ_Q2hhbXAtNjMxNDY4Mg && JSON.stringify(q.p[SITE])===attendu, JSON.stringify(q.p[SITE]));
    chk(nom+' : aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();
  }

  console.log('--- §23.10 Nature du fond par code Shom, « Sable » et « Vase » séparés : vraie clé (v2.84) ---');
  const FOND = 'champ_Q2hhbXAtNzIxOTE3MQ[]';
  const TABLE = { 'Sable':'NFS NFSF NFSG NFGS NFSFG', 'Vase':'NFV NFGV NFVG', 'Sable+Vase':'NFSV NFSFV NFVS NFVSF NFSGV NFSSi NFSFSi',
                  'Sable+Roche':'NFCS NFSC NFSFC', 'Roche':'NFRoche NFC NFCG NFGC NFCV', '':'NFG' };
  const OPTIONS_DN = ['Sable','Vase','Herbier (posidonie, zostère)','Matte morte de posidonie','Maërl','Roche','Je ne sais pas'];   // relevées le 17/12/2026
  ({page,pe} = await ouvrir(b, {configure:false, numdep:'29', fond:'NFS', natura:'vide', query:'?test=1'}));
  for (const [opts, codes] of Object.entries(TABLE)) for (const code of codes.split(' ')) {
    // Chaîne réelle réponse du Shom → lien : seule la réponse du service est remplacée.
    const href = await page.evaluate(async code => { const f = window.fetch;
      window.fetch = async () => new Response(JSON.stringify({features:[{properties:{typelem:code}}]}));
      try { const fond = await interrogerNatureFond({lat:48.3, lng:-4.45}); return adresseDN({lat:48.3, lng:-4.45, fond}, null); } finally { window.fetch = f; } }, code);
    const recu = params(href).p[FOND];
    chk(code+' → '+(opts||'rien'), (recu||[]).join('+')===opts, JSON.stringify(recu));
  }
  const tables = await page.evaluate(()=>({carte:Object.keys(NATURES_FOND).sort().join(), dn:Object.keys(DN_PREREMPLISSAGE.natureFond).sort().join(),
    options:[...new Set(Object.values(DN_PREREMPLISSAGE.natureFond).flat().concat(Object.values(DN_PREREMPLISSAGE.fondHabitat)))]}));
  chk('tous les codes connus de la carte ont leur correspondance DN', tables.carte===tables.dn);
  chk('toutes les options envoyées existent dans le formulaire', tables.options.every(x=>OPTIONS_DN.includes(x)), tables.options.join(', '));
  chk('« Sable ou vase » n\'est dans aucun des liens construits', !liensVus.some(h=>/sable ou vase/i.test(decodeURIComponent(h).replace(/\+/g,' '))), liensVus.length+' liens');
  chk('aucune pageerror', pe.length===0, pe.slice(0,2).join(' / ')); await page.close();

  console.log('RESULTAT §23 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
  await b.close(); srv.close();
  process.exit(ko?1:0);
})();
