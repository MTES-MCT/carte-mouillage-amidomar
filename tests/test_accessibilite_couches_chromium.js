// Carte AMIDOMAR — v2.53 : lisibilité des couches sur la photo aérienne
// (audit d'accessibilité du 27/11/2026) : couches de travail au-dessus des
// zonages, cercle du plaisancier en tirets quand il chevauche, liserés blancs,
// ZMEL hachurées (carte et légende).
//   node test_accessibilite_couches_chromium.js     (TESTS_FONCTIONNELS.md §25)
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const T = { '.html':'text/html', '.js':'application/javascript', '.css':'text/css',
            '.json':'application/json', '.geojson':'application/json' };
const srv = http.createServer((q, r) => {
  let p = decodeURIComponent(q.url.split('?')[0]); if (p === '/') p = '/index.html';
  const f = path.join(ROOT, p);
  if (!f.startsWith(ROOT) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
});
let ok = 0, ko = 0;
const chk = (l, c, d) => { c ? ok++ : ko++; console.log((c ? 'OK   ' : 'ECHEC') + ' | ' + l + (d !== undefined ? ' — ' + d : '')); };
const LAUNCH = process.env.CHROME ? { executablePath: process.env.CHROME } : {};
// v2.58 : les pastilles de ports fictifs (ports-pts-halo, ports-pts-c) sont retirées.
const DESSUS = ['aot-cercles-fill','aot-cercles-line','aot-points-c',
                'mon-cercle-fill','mon-cercle-halo','mon-cercle-line'];

(async () => {
  await new Promise(r => srv.listen(8744, r));
  const b = await chromium.launch(LAUNCH);
  const page = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const pe = []; page.on('pageerror', e => pe.push(e.message));
  await page.goto('http://127.0.0.1:8744/index.html', { waitUntil: 'load' });
  await page.waitForFunction(() => typeof demarre !== 'undefined' && demarre, null, { timeout: 30000 });
  await page.waitForTimeout(2500);
  await page.evaluate(() => { const g = document.getElementById('guide-fermer'); if (g) g.click(); });

  console.log('--- §25.1  Ordre de dessin ---');
  const ordre = await page.evaluate(() => map.getStyle().layers.map(l => l.id));
  const fin = ordre.slice(-DESSUS.length);
  chk('les 6 couches de travail sont les dernières dessinées, dans l\'ordre', JSON.stringify(fin) === JSON.stringify(DESSUS), fin.join(','));
  const iTuile = Math.max(...ordre.map((id, i) => /-layer$/.test(id) ? i : -1));
  chk('aot-points-c au-dessus de toutes les couches en tuiles', ordre.indexOf('aot-points-c') > iTuile);

  console.log('--- §25.2  Zones AOT : liseré blanc sous le contour ---');
  const z = await page.evaluate(() => ({
    halo: map.getLayer('zones_aot-halo') && map.getPaintProperty('zones_aot-halo', 'line-color'),
    w: map.getLayer('zones_aot-halo') && map.getPaintProperty('zones_aot-halo', 'line-width'),
    sous: map.getStyle().layers.findIndex(l => l.id === 'zones_aot-halo') + 1 ===
          map.getStyle().layers.findIndex(l => l.id === 'zones_aot-line'),
    contour: JSON.stringify(map.getPaintProperty('zones_aot-line', 'line-color')) }));
  chk('couche zones_aot-halo blanche, 5 px, opaque (v2.67 ; avant : 3,5 px à 80 %)', z.halo === '#ffffff' && z.w === 5 && await page.evaluate(()=>map.getPaintProperty('zones_aot-halo','line-opacity')) === 1, z.halo + ' ' + z.w);
  chk('liseré juste sous le contour', z.sous);
  chk('contour Bleu France #000091, 2 px (gris pour les professionnels) — v2.67, avant : orange #b34000', z.contour.includes('#000091') && !z.contour.includes('#b34000') && z.contour.includes('#6a6a6a') && await page.evaluate(()=>map.getPaintProperty('zones_aot-line','line-width')) === 2);

  console.log('--- §25.3  ZMEL hachurées ---');
  const h = await page.evaluate(() => ({
    pat: map.getPaintProperty('zmel-fill', 'fill-pattern'), img: map.hasImage('hachure-zmel'),
    ligne: map.getPaintProperty('zmel-line', 'line-color'),
    legende: !!document.querySelector('#layer-panel svg pattern[id="hach-zmel"]'),
    autres: JSON.stringify(map.getPaintProperty('zones_aot-fill', 'fill-pattern')), imgZ: map.hasImage('hachure-zones_aot') && map.hasImage('hachure-zones_aot-pro'),
    legendeZ: (document.querySelector('#layer-panel svg pattern[id="hach-zones_aot"] line')||{getAttribute(){return ''}}).getAttribute('stroke') }));
  chk('zmel-fill en motif hachure-zmel, image chargée', h.pat === 'hachure-zmel' && h.img, h.pat);
  chk('contour ZMEL plein #f9a825 conservé', h.ligne === '#f9a825');
  const lis = await page.evaluate(() => ['zmel','zonesport'].map(id => { const ids = map.getStyle().layers.map(l => l.id);
    return { id, halo: map.getLayer(id+'-halo') ? map.getPaintProperty(id+'-halo','line-color')+' '+map.getPaintProperty(id+'-halo','line-width')+' '+map.getPaintProperty(id+'-halo','line-opacity') : 'absent',
             sous: ids.indexOf(id+'-halo') + 1 === ids.indexOf(id+'-line'), w: map.getLayer(id+'-line') && map.getPaintProperty(id+'-line','line-width'),
             vis: map.getLayer(id+'-halo') && map.getLayoutProperty(id+'-halo','visibility') }; }));
  lis.forEach(l => chk('v2.74 : ' + l.id + ' — liseré blanc opaque de 5 px juste sous un contour de 2 px', l.halo === '#ffffff 5 1' && l.sous && l.w === 2, JSON.stringify(l)));
  const dec = await page.evaluate(async () => { document.getElementById('tg-zmel').click(); await new Promise(r => setTimeout(r, 300));
    const a = map.getLayoutProperty('zmel-halo','visibility'); document.getElementById('tg-zmel').click(); await new Promise(r => setTimeout(r, 300));
    return [a, map.getLayoutProperty('zmel-halo','visibility')]; });
  chk('v2.74 : case ZMEL décochée → le liseré disparaît avec la couche, puis revient', dec[0] === 'none' && dec[1] === 'visible', dec.join(' / '));
  chk('vignette de légende ZMEL hachurée', h.legende);
  chk('v2.67 : zones AOT hachurées — motif Bleu France, motif gris pour les professionnels, images chargées', /hachure-zones_aot-pro/.test(h.autres) && /"hachure-zones_aot"/.test(h.autres) && /professionnels/.test(h.autres) && h.imgZ, h.autres);
  chk('v2.67 : vignette de légende des zones AOT hachurée en Bleu France', h.legendeZ === '#000091', h.legendeZ);

  console.log('--- §25.4  Cercle du plaisancier : tirets en cas de chevauchement ---');
  const c = await page.evaluate(async () => {
    const a = aotPositions[0].p;
    document.getElementById('in-loa').value = '9';
    document.getElementById('in-depth').value = '5';
    position = [a[0] + 0.0002, a[1]]; formNavireRequis = true; recalculer();
    await new Promise(r => setTimeout(r, 300));
    const f1 = (map.getSource('mon-cercle').serialize().data.features || [])[0] || {};
    const res1 = { conflit: (f1.properties || {}).conflit, couleur: (f1.properties || {}).couleur };
    position = [a[0] + 0.5, a[1] - 0.5]; recalculer();   // loin de tout mouillage
    await new Promise(r => setTimeout(r, 300));
    const f2 = (map.getSource('mon-cercle').serialize().data.features || [])[0] || {};
    return { res1, res2: { conflit: (f2.properties || {}).conflit, couleur: (f2.properties || {}).couleur },
      dash: JSON.stringify(map.getPaintProperty('mon-cercle-line', 'line-dasharray')),
      halo: map.getPaintProperty('mon-cercle-halo', 'line-color') };
  });
  chk('près d\'un mouillage : conflit = true, rouge', c.res1.conflit === true && c.res1.couleur === '#c9191e', JSON.stringify(c.res1));
  chk('loin : conflit = false, vert', c.res2.conflit === false && c.res2.couleur === '#18753c', JSON.stringify(c.res2));
  chk('tirets pilotés par « conflit »', c.dash.includes('conflit') && c.dash.includes('[2,1.5]'), c.dash);
  chk('liseré blanc sous le cercle', c.halo === '#ffffff');

  console.log('--- §25.5  Changer de fond garde l\'ordre et les liserés ---');
  await page.click('#btn-fond').catch(() => {});
  await page.waitForTimeout(300);
  await page.evaluate(() => changerFond('simple'));
  await page.waitForTimeout(2500);
  const apres = await page.evaluate(() => { const ids = map.getStyle().layers.map(l => l.id);
    return { fin: ids.slice(-6), halo: ids.includes('zones_aot-halo'), pat: map.getPaintProperty('zmel-fill', 'fill-pattern'),
             img: map.hasImage('hachure-zmel'), imgZ: map.hasImage('hachure-zones_aot') && map.hasImage('hachure-zones_aot-pro') }; });
  chk('Simple : couches de travail toujours dessus', JSON.stringify(apres.fin) === JSON.stringify(DESSUS), apres.fin.join(','));
  chk('Simple : liseré des zones AOT présent', apres.halo);
  chk('Simple : hachures ZMEL toujours là (motif et image)', apres.pat === 'hachure-zmel' && apres.img);
  chk('Simple : hachures des zones AOT toujours là (images)', apres.imgZ);

  chk('aucune pageerror', pe.length === 0, pe.join(' | '));
  console.log('RESULTAT §25 (Chromium) : ' + ok + ' OK, ' + ko + ' ECHEC');
  await b.close(); srv.close(); process.exit(ko ? 1 : 0);
})();
