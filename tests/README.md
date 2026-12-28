# Harnais de test de la carte AMIDOMAR

Les harnais que `TESTS_FONCTIONNELS.md` demande d'exécuter avant toute
livraison de `index.html`. Ils vivaient jusqu'ici dans le dossier de
travail de Claude, donc perdus à chaque session et réécrits de zéro à chaque
fois — avec les mêmes pièges redécouverts à chaque réécriture. Ils sont ici
pour que ça n'arrive plus.

**Dans le dépôt de la carte depuis le 14/11/2026** (auparavant
`scripts/tests-carte/`, hors dépôt). Publiés avec le site par GitHub Pages,
mais jamais chargés par la carte : ce sont des outils de vérification.

**Installation, une fois par poste** (Node.js requis) :

```bash
cd tests && npm install && npx playwright install chromium
```

`node_modules/` et `.tmp/` sont ignorés par Git.

Tous résolvent `../index.html` par un chemin **relatif à ce dossier** :
ils tournent aussi bien depuis le Terminal de Nicolas que depuis une session
Claude, sans rien configurer.

## Les scripts

| Script | Couvre | Comment |
|---|---|---|
| `harness_integrite.js` | §6.1 syntaxe, §6.1bis exécution réelle, §6.1quinquies focus, §6.3 `rayonEvitage` | `node harness_integrite.js` |
| `test_recherche_gps.js` | §10.1 à §10.4bis — parseur de coordonnées, virgule, inversion, contrat du provider | `node test_recherche_gps.js` |
| `test_donnees_aot.py` | Intégrité de `data/aot-existantes.geojson` et du jeu `SECOURS` (§16) | `python3 test_donnees_aot.py` |
| `test_interface_chromium.js` | §10.5 à §10.9bis — déroulant, sélection, équivalence clic rejoué / vrai clic | `node test_interface_chromium.js` — **Playwright requis** |
| `test_regles_locales.js` | §17 et §21.1 (bandeau de verdict, v2.40) — `decisionCoordonnees`, `zoneReserveePro`, trois états de la carte de règle locale, données `ddtm-messages.json` / `zones-aot.geojson` | `node test_regles_locales.js` |
| `test_regles_locales_chromium.js` | §17.5 — rendu réel des cas hors zone 83, en zone 83, hors zone 56, en zone 56 (v2.38), 22, Shom simulé par `page.route`, hauteur rendue du paragraphe de masquage | `node test_regles_locales_chromium.js` — **Playwright requis** |
| `test_mouillages_voisins_chromium.js` | §15 — quatre sections fixes dans l'ordre (v2.61), « Non vérifié ici » sous le bandeau, état chiffré des voisins, mention « positions simulées », cartouches du bandeau avant et après la saisie, cas sans voisin à moins de 100 m | `node test_mouillages_voisins_chromium.js` — **Playwright requis** |
| `test_habitats_chromium.js` | §20 — légende « Habitats sensibles » (4 cases, Ifremer retiré), points de vigilance au clic (v2.40) (posidonie, maërl, coralligène), rien au point, OFB en panne ; aucun champ nominatif demandé (v2.39) | `node test_habitats_chromium.js` — **Playwright requis** |
| `test_faune_chromium.js` | §20 bis — sites sensibles pour les oiseaux et les phoques de l'OFB (v2.43) : point au clic, message repris tel quel, HTML du message neutralisé (liens reconstruits, balises retirées), rien au point, OFB en panne | `node test_faune_chromium.js` — **Playwright requis** |
| `test_interdit_chromium.js` | §21.4 — interdiction au point sous le bandeau commun (v2.48) : APB simulé en zone ouverte (phrase de l'APB, « Voir le détail de la zone ») et hors zone (la règle locale prime), vue détail, barre réduite | `node test_interdit_chromium.js` — **Playwright requis** |
| `test_outils_carte_chromium.js` | §24 — boutons de carte façon cartes.gouv.fr (v2.52) : place et aspect, panneaux Fond de carte / Couches / Territoires, zoom, plein écran, message « en construction » en outre-mer, colonne unique sur téléphone ; aucun recouvert | `node test_outils_carte_chromium.js` — **Playwright requis** |
| `test_terre_chromium.js` | §26 — un clic à terre efface le point précédent (v2.54) : repère, position, coordonnées, phrase « hors zone », coche du guide, cercle d'évitage, bandeau rouge (v2.63) ; point de départ en zone (83) puis hors zone (56) | `node test_terre_chromium.js` — **Playwright requis** |
| `test_detail_deplie_chromium.js` | §22 — détail déplié sous sa ligne (v2.62, remplace la vue détail) : « Voir… » / « Masquer… », chevron, filet, lien du bandeau synchronisé, amené à l'écran, nouvel emplacement replié, téléphone | `node test_detail_deplie_chromium.js` — **Playwright requis** |
| `test_zmel_chromium.js` | §13 et §22 — ZMEL (v2.56) : 701 contours réellement chargés, source et couches, réponse dans le volet sur une vraie ZMEL (Étel, v2.63), note Cerema / Géolittoral, aucune erreur de page | `node test_zmel_chromium.js` — **Playwright requis** |
| `test_zones_portuaires_chromium.js` | §29 — zones portuaires du Shom (v2.58) : WFS simulé, couche et légende, réponse dans le volet au clic (v2.63 ; avec et sans nom, `ninfom` échappé), ZMEL prioritaire, ZMEL et zones portuaires reconnues couche décochée, plus de ports fictifs, Shom en panne | `node test_zones_portuaires_chromium.js` — **Playwright requis** |
| `test_accessibilite_couches_chromium.js` | §25 — lisibilité sur la photo aérienne (v2.53) : couches de travail au-dessus des zonages, liseré des zones AOT, ZMEL hachurées (carte et légende), cercle du plaisancier en tirets quand il chevauche, conservation au changement de fond | `node test_accessibilite_couches_chromium.js` — **Playwright requis** |
| `test_accueil_chromium.js` | §30 — accueil dans le volet (v2.64) : pas de fenêtre au chargement, textes, « Effacer le point » masqué, retour à l'accueil (Effacer, « ? »), vue `?vue=existant`, téléphone, `?embed` sans focus | `node test_accueil_chromium.js` — **Playwright requis** |
| `test_pastilles_couches_chromium.js` | §31 — pastilles de couche dans le volet et lien « Afficher sur la carte » (v2.65) | `node test_pastilles_couches_chromium.js` — **Playwright requis** |
| `test_repere_couleur_chromium.js` | §32 — le repère prend la couleur de la réponse (v2.66) : vert, rouge, gris pendant la vérification | `node test_repere_couleur_chromium.js` — **Playwright requis** |
| `test_panneau_permanent_chromium.js` | §33 — panneau permanent à gauche au-dessus de 1 000 px (v2.68) : colonne fixe, carte à droite, pas de « Réduire », retour au volet flottant en dessous | `node test_panneau_permanent_chromium.js` — **Playwright requis** |
| `test_volet_telephone_chromium.js` | §34 — volet à deux positions sur téléphone (v2.70) : poignée, position basse à l'arrivée d'une réponse, glissement, clavier | `node test_volet_telephone_chromium.js` — **Playwright requis** |
| `test_panneau_epure_chromium.js` | §35 — panneau épuré (v2.76), panneau flottant collé au bas à 850 px (v2.77) : « Non vérifié ici » ouvert, titre, signe et état de chaque ligne, liens « Voir… », sources repliées derrière « i », mention « Ne pas utiliser pour la navigation » | `node test_panneau_epure_chromium.js` — **Playwright requis** |
| `test_bandeaux_chromium.js` | §36 — bandeaux de réponse (v2.78) : paragraphes de liens du vert et du rouge, ligne « Zones autorisées par la DDTM du … », zones les plus proches d'office, repli « Autres informations sur cet emplacement », rubrique « Pour effectuer votre demande », coordonnées données en rouge pour la poursuite ; bandeau orange « habitat sensible » (v2.79) | `node test_bandeaux_chromium.js` — **Playwright requis** |
| `test_niveaux_ign_chromium.js` | §37 — calques nature de l'IGN demandés seulement aux niveaux servis, 6 à 16 (v2.86) : tous zooms, deux fonds, calques toujours dessinés de près | `node test_niveaux_ign_chromium.js` — **Playwright requis** |
| `test_zones_secteurs_chromium.js` | §19.2 — liste des zones rangée Secteur → Commune → Zone, zones proches, rendu et clics (v2.37) | `node test_zones_secteurs_chromium.js` — **Playwright requis** |
| `test_preremplissage_dn_chromium.js` | §23 — bouton « Commencer une première demande » (v2.45) : caché sans clés DN, lien construit avec des clés fictives (GPS, département, commune, lieu-dit, Natura, rayon, fond), services muets, bouton absent ; herbier ou maërl à moins de 50 m, « Oui » ou rien, jamais « Non » (v2.80) ; nom du ou des sites Natura 2000, « ; » entre deux (v2.83) ; nature du fond par code Shom, « Sable » et « Vase » séparés (v2.84) | `node test_preremplissage_dn_chromium.js` — **Playwright requis** |
| `stub.js` | Le stub DOM partagé par les deux harnais Node | — |
| `tirage_aot.js` | Régénérer les 248 positions simulées d'AOT | à coller dans la console de la carte **publiée** |

Les harnais `*_chromium.js` ont besoin de Playwright (version figée dans
`package.json`, installé sur le Mac de Nicolas le 14/11/2026). Les autres
n'ont besoin que de Node et de Python.

**Point clos le 19/11/2026 (v2.42)** : `test_interface_chromium.js` s'arrêtait au
§10.7 depuis la v2.38 — c'était un chevauchement réel : le panneau du point
recouvrait le champ de recherche, et la liste des résultats passait dessous.
Corrigé dans la carte (hauteur bornée, liste au premier plan) : 22/22.

## Ce que ces harnais ne vérifient pas

Ils tournent **réseau coupé** : pas de fond de carte, pas de trait terre-mer,
pas d'API Carto. La chaîne complète au-dessus de l'eau (§10.10) et l'arrivée de
loin sur un port (§10.12) ne se vérifient que dans un navigateur réel, sur la
version publiée. Ne pas conclure d'un harnais au vert que la carte fonctionne.

## Trois pièges, pour ne pas les repayer

1. **Le déroulant de recherche est en retard d'un cran.** Vider le champ ne vide
   pas la liste : les entrées de la requête précédente restent affichées pendant
   le debounce. Un harnais qui attend « au moins une entrée » lit donc la réponse
   d'avant — et peut passer au vert pour la mauvaise raison. Attendre que le
   contenu **change**.
2. **Les fonctions sont en liaison lexicale.** `parserCoordonnees`, `GpsGeocoder`
   et leurs voisines sont des `const` au niveau racine : invisibles depuis le
   sandbox `vm` sans la ligne de pont `globalThis.__t = {…}` ajoutée en fin de
   script. Sans elle, les tests échouent sur le harnais et non sur le code.
3. **Une lacune de stub ressemble à un bug.** `getSource()` qui rend `undefined`,
   `querySelector()` qui rend `null`, `window` sans `addEventListener`,
   `parentElement` absent : chacune arrête l'exécution à un endroit plausible.
   Une exception **après** un `await` imputable au stub n'est pas bloquante ;
   une exception dans la phase synchrone l'est jusqu'à preuve du contraire.

## Le tirage des AOT

`tirage_aot.js` ne tourne **que** dans la console de la carte publiée : le WFS
du Shom n'autorise le CORS que depuis cette origine, et ni cette machine ni le
conteneur Claude n'atteignent `services.data.shom.fr`. Il est déterministe
(graine 20261029) : le rejouer redonne le fichier livré. Méthode, mesures et
contrôles : `data/SOURCES.md` §10.
