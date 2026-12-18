// Carte AMIDOMAR — place du bloc « Mouillages voisins » en rendu réel (TESTS_FONCTIONNELS.md §15, v2.34 ; ordre fixe, cartouches et état chiffré : v2.61)
//   node test_mouillages_voisins_chromium.js   — Playwright requis
// Point : 43.2678, 6.6228 (Var, zone 1 La Bouillabaisse, AOT simulée à ~70 m).
// Réseau coupé sauf : LIMTM simulé (département 83) et, dans le cas « avec contexte »,
// nature du fond simulée (Sables) pour faire apparaître « Précision sur la zone » (v2.40 ; « Contexte environnemental » avant).
// Captures : /tmp/amidomar_voisins_*.png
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

async function cas(b, avecFond, nom){
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith('http://127.0.0.1:8744/')) return route.continue();
    if (avecFond && u.includes('natures_fond_50000'))
      return route.fulfill({status:200,contentType:'application/json',body:FC([{type:'Feature',properties:{typelem:'NFS'}}])});
    if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
      return route.fulfill({status:200,contentType:'application/json',
        body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
    return route.abort();
  });
  await page.goto('http://127.0.0.1:8744/index.html',{waitUntil:'load'});
  await page.waitForTimeout(2500);
  await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
  await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN,'43.2678, 6.6228',{delay:10});
  await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */
  const ordre = await page.evaluate(()=>[...document.getElementById('coords-contenu').querySelectorAll('h2.popup-section')]
      .filter(h=>h.offsetParent!==null).map(h=>h.textContent.trim()));
  console.log('   ordre :', ordre.join(' → '));
  const i=t=>ordre.findIndex(x=>x.startsWith(t));
  chk(nom+' : « Mouillages voisins » visible', i('Mouillages voisins')>=0);
  // v2.61 : quatre sections fixes, toujours dans cet ordre.
  chk(nom+' : ordre Zones autorisées, Zone sensible, Mouillages voisins, Profondeur et fond (v2.78)',
      i('Zones autorisées')===0 && i('Zone sensible')===1 && i('Mouillages voisins')===2 && i('Profondeur et fond')===3, ordre.join(' | '));
  // v2.61 : « Non vérifié ici » est remonté juste sous le bandeau ; v2.76 : ouvert, il dit que les voisins sont simulés.
  chk(nom+' : « Non vérifié ici » ouvert, juste sous le bandeau, voisins simulés cités (v2.76)', await page.evaluate(()=>{const n=document.querySelector('#env-block .env-nonverif');
      return !!n && n.open && n.previousElementSibling && n.previousElementSibling.classList.contains('env-verdict') && /Non vérifié ici \(\d+\)/.test(n.querySelector('summary').textContent) && /Mouillages voisins : positions simulées/.test(n.textContent);}));
  chk(nom+' : état chiffré « n à moins de 100 m, le plus proche à x m »', /^\d+ à moins de 100 m, le plus proche à \d+ m\.$/.test(await page.evaluate(()=>document.getElementById('voisins-etat').textContent)),
      await page.evaluate(()=>document.getElementById('voisins-etat').textContent));
  chk(nom+' : mention « positions simulées » visible', await page.evaluate(()=>{const m=document.querySelector('#boat-block .voisins-simule');return !!m && m.offsetParent!==null && /positions simulées/.test(m.textContent);}));
  const cart=()=>page.evaluate(()=>{const c=document.querySelector('#env-block .env-verdict .env-verdict-cartouche--collision');return c?{t:c.textContent,rouge:c.classList.contains('env-verdict-cartouche--rouge')}:null;});
  let c0=await cart();
  chk(nom+' : cartouche « rayon d\'évitage à vérifier » dans le bandeau avant la saisie', !!c0 && /rayon d'évitage à vérifier/.test(c0.t) && !c0.rouge, JSON.stringify(c0));
  chk(nom+' : la mention est en bas du bandeau, avec le triangle d\'attention (v2.82)', await page.evaluate(()=>{const c=document.querySelector('#env-block .env-verdict-cartouche--collision'); const p=getComputedStyle(c,'::before'); return c.parentNode.lastElementChild===c && p.width==='18px' && /url\(/.test(p.maskImage||p.webkitMaskImage||'');}));
  chk(nom+' : la mention est dans un cartouche blanc, texte de la couleur du bandeau (v2.85)', await page.evaluate(()=>{const c=document.querySelector('#env-block .env-verdict-cartouche--collision'); const s=getComputedStyle(c), b=getComputedStyle(c.closest('.env-verdict')); return s.backgroundColor==='rgb(255, 255, 255)' && s.color===b.backgroundColor;}));
  chk(nom+' : badge « À compléter » visible tant que la longueur est vide', await page.evaluate(()=>!document.getElementById('voisins-badge').hidden));
  const cls = await page.evaluate(()=>document.getElementById('proximite-block').className);
  chk(nom+' : bloc orange (jaune-box) tant que la longueur est vide', cls==='jaune-box', cls);
  await page.screenshot({path:'/tmp/amidomar_voisins_'+(avecFond?'contexte':'sans_contexte')+'.png'});
  // v2.61 : une fois la longueur saisie, le risque remonte en cartouche rouge.
  await page.fill('#in-loa','12'); await page.fill('#in-depth','5'); await page.waitForTimeout(300);
  c0=await cart();
  chk(nom+' : cartouche rouge « Risque de collision » après la saisie', !!c0 && /^Risque de collision/.test(c0.t) && c0.rouge, JSON.stringify(c0));
  chk(nom+' : le risque de collision est au même endroit, même triangle (v2.82)', await page.evaluate(()=>{const c=document.querySelector('#env-block .env-verdict-cartouche--collision'); const p=getComputedStyle(c,'::before'); return c.parentNode.lastElementChild===c && p.width==='18px' && /url\(/.test(p.maskImage||p.webkitMaskImage||'');}));
  chk(nom+' : titre du bandeau inchangé', /Demande d'autorisation possible dans cette zone/.test(await page.evaluate(()=>document.querySelector('#env-block .env-verdict-titre').textContent)));
  await page.fill('#in-loa',''); await page.waitForTimeout(300);
  c0=await cart();
  chk(nom+' : longueur effacée, le cartouche redevient « à vérifier »', !!c0 && !c0.rouge, JSON.stringify(c0));
  chk(nom+' : aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
  await page.close();
}
// v2.61 : sans voisin à moins de 100 m, la section reste là et le dit. Point : 43.20, 6.70 (Var, hors zone, loin de toute AOT simulée).
async function sansVoisin(b){
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.startsWith('http://127.0.0.1:8744/')) return route.continue();
    if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
      return route.fulfill({status:200,contentType:'application/json',
        body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
    return route.abort();
  });
  await page.goto('http://127.0.0.1:8744/index.html',{waitUntil:'load'});
  await page.waitForTimeout(2500);
  await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
  await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN,'43.20, 6.70',{delay:10});
  await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */
  const e=await page.evaluate(()=>({
    visible: document.getElementById('boat-block').offsetParent!==null,
    etat: document.getElementById('voisins-etat').textContent,
    form: document.getElementById('proximite-block').offsetParent!==null,
    badge: document.getElementById('voisins-badge').hidden,
    cart: !!document.querySelector('#env-block .env-verdict-cartouche--collision'),
    env: (document.querySelector('#env-block h2.popup-section--vigilance + .env-ligne-etat')||{}).textContent||'',
    titres: [...document.querySelectorAll('#coords-contenu h2.popup-section')].filter(h=>h.offsetParent!==null).map(h=>h.textContent.trim())
  }));
  chk('sans voisin : section « Mouillages voisins » affichée', e.visible);
  chk('sans voisin : « Aucun à moins de 100 m. »', e.etat==='Aucun à moins de 100 m.', e.etat);
  chk('sans voisin : pas de formulaire, pas de badge, pas de cartouche', !e.form && e.badge && !e.cart, JSON.stringify(e));
  chk('sans voisin : « Zone sensible » dit son état quand rien n\'est repéré', /Aucune zone sensible/.test(e.env), e.env);
  chk('sans voisin : les quatre sections sont là', ['Zones autorisées','Zone sensible','Mouillages voisins','Profondeur et fond'].every((t,k)=>(e.titres[k]||'').startsWith(t)), e.titres.join(' | '));
  chk('sans voisin : aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
  await page.close();
}
// v2.61 : si le fichier des positions arrive après le clic, la section dit « Vérification en cours… » puis se met à jour seule.
async function chargementTardif(b){
  const page=await b.newPage({viewport:{width:1440,height:900}});
  const pe=[]; page.on('pageerror',e=>pe.push(e.message));
  let lacher; const retenue=new Promise(r=>lacher=r);
  await page.route('**/*', async route => {
    const u = route.request().url();
    if (u.includes('aot-existantes.geojson')) { await retenue; return route.continue(); }
    if (u.startsWith('http://127.0.0.1:8744/')) return route.continue();
    if (u.includes('services.data.shom.fr') && u.includes('LIMTM'))
      return route.fulfill({status:200,contentType:'application/json',
        body: /DWITHIN/.test(decodeURIComponent(u)) ? FC([{type:'Feature',properties:{numdep:'83'}}]) : FC([])});
    return route.abort();
  });
  await page.goto('http://127.0.0.1:8744/index.html',{waitUntil:'load'});
  await page.waitForTimeout(2500);
  await page.evaluate(()=>{const g=document.getElementById('guide-fermer');if(g)g.click();});
  await page.fill(SEL_IN,''); await page.click(SEL_IN); await page.type(SEL_IN,'43.2678, 6.6228',{delay:10});
  await page.waitForTimeout(1200); await page.click(SEL_R); await page.waitForTimeout(9000); await page.evaluate(()=>{const b=document.querySelector('.env-autres-toggle[aria-expanded="false"]');if(b)b.click();}); /* v2.78 : sous un bandeau rouge, le reste est replié */
  const etat=()=>page.evaluate(()=>({t:document.getElementById('voisins-etat').textContent,
    form:document.getElementById('proximite-block').offsetParent!==null,
    cart:(document.querySelector('#env-block .env-verdict-cartouche--collision')||{}).textContent||null}));
  let e=await etat();
  chk('chargement tardif : « Vérification en cours… » tant que les positions manquent, jamais « Aucun »', e.t==='Vérification en cours…' && !e.form, JSON.stringify(e));
  lacher(); await page.waitForTimeout(2500);
  e=await etat();
  chk('chargement tardif : la section se met à jour seule (état chiffré, formulaire, cartouche)', /^\d+ à moins de 100 m/.test(e.t) && e.form && /à vérifier/.test(e.cart||''), JSON.stringify(e));
  chk('chargement tardif : aucune pageerror', pe.length===0, pe.slice(0,2).join(' / '));
  await page.close();
}
(async()=>{
  await new Promise(r=>srv.listen(8744,r));
  const b=await chromium.launch();
  console.log('--- Avec contexte environnemental (nature du fond simulée) ---'); await cas(b,true,'avec contexte');
  console.log('--- Sans contexte établi ---');                               await cas(b,false,'sans contexte');
  console.log('--- Sans voisin à moins de 100 m (v2.61) ---');               await sansVoisin(b);
  console.log('--- Positions chargées après le clic (v2.61) ---');           await chargementTardif(b);
  console.log('RESULTAT §15 (Chromium) : '+ok+' OK, '+ko+' ECHEC');
  await b.close(); srv.close();
})();
