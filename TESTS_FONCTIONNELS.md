# Carte AMIDOMAR — Tests fonctionnels (à exécuter par Claude)

Ce document liste les tests fonctionnels que Claude doit exécuter lui-même
avant de proposer une évolution ou un déploiement de `index.html`
(dossier `/Claude/Amidomar/projet`).
Il est distinct de la checklist manuelle du §9 de
`DOCUMENTATION_FONCTIONNELLE.md` (destinée à un test humain en conditions
réelles, dans un navigateur) : ici, chaque test précise l'action, le
résultat attendu, et la méthode de vérification à la portée de Claude
(lecture du code, vérification de syntaxe, inspection logique, ou test
visuel quand un navigateur est disponible).

Ce fichier est complété au fil des évolutions (voir le skill
`amidomar-doc-sync`) : les tests existants ne sont retirés que si la
fonctionnalité correspondante a réellement disparu.

**Les harnais sont rangés dans `tests/`**, dans le dépôt de la carte *(depuis le
14/11/2026 ; auparavant `scripts/tests-carte/` hors dépôt)* :
`harness_integrite.js` (§6), `test_recherche_gps.js` (§10.1 à 4bis),
`test_interface_chromium.js` (§10.5 à 9bis, Playwright requis),
`test_donnees_aot.py` (§16), `test_regles_locales.js` et
`test_regles_locales_chromium.js` (§17), `test_fond_recherche_chromium.js` (§2 et §18, v2.36), `test_habitats_chromium.js` (§20, v2.39), `test_faune_chromium.js` (§20 bis, v2.43), `test_detail_deplie_chromium.js` (§22, v2.44), `test_outils_carte_chromium.js` (§24, refait en v2.52), `test_terre_chromium.js` (§26, v2.54), `stub.js` et `tirage_aot.js`. Leur `README.md`
dit ce qu'ils ne couvrent pas. **Les réécrire de zéro n'est plus nécessaire** :
les compléter l'est.

**Ajout du 8 déc. 2026 (sans changement du site)** : nouveau harnais `test_zmel_chromium.js` (§13 et §22, 701 contours chargés, fenêtre sur Étel, note Cerema / Géolittoral, aucune erreur) — **8/8** en local (HTTP réel, réseau externe coupé) ; `test_donnees_aot.py` OK.

**Dernière exécution : 30 nov. 2026 (v2.55) — point de vigilance Natura 2000 : étiquette « Zone sensible ».**
- §6 **OK**, §10 **59/59** Node ; Chromium **21/22** au premier passage (§10.7 « virgule ambiguë », l'aléa connu du géocodeur), puis **22/22**. §15 **13/13**, §16 **OK**, §17 + §19 + §21.1 **84/84**, §17.5 **17/17**, §18 **29/29**, §19.2 **9/9**, §20 **25/25**, §20 bis **19/19**, §21.4 **17/17**, §22 **24/24**, **§23 31/31** (2 contrôles ajoutés, §23.2 point 5), §24 **37/37**, §25 **17/17**, §26 **13/13**.
- **Vérifié en réel en local** (navigateur intégré, réseau ouvert) : Riantec — Les Salles (47.70555, -3.31865) → bandeau vert, points de vigilance « Site Natura 2000 — Massif dunaire Gâvres-Quiberon et zones humides associées » [Zone sensible] et « ZNIEFF » [Zone sensible] ; le détail annonce toujours l'étude d'incidence. Aucune erreur JavaScript.
- **Vérifié en réel sur la version publiée** (30 nov. 2026, commit `1104c80`, navigateur intégré) : libellé présent dans le code servi ; même point à Riantec — Les Salles → « Site Natura 2000 » [Zone sensible], « ZNIEFF » [Zone sensible], détail inchangé. Aucune erreur JavaScript.

**Exécution précédente : 27 nov. 2026 (v2.54) — un clic à terre efface le point précédent.**
- §6 **OK**, §10 **59/59** Node et **22/22** Chromium, §15 **13/13**, §16 **OK**, §17 + §19 + §21.1 **84/84**, §17.5 **17/17**, §18 **29/29**, §19.2 **9/9**, §20 **25/25**, §20 bis **19/19**, §21.4 **17/17**, §22 **24/24**, §23 **29/29**, §24 **37/37**, §25 **17/17**, **§26 (nouveau) 13/13**. Aucun échec au premier passage, sur le code fusionné avec la v2.53.
- `test_terre_chromium.js` lancé aussi sur la version d'avant la correction : **5 échecs**, qui reproduisent le défaut vu en ligne (repère restant, position retenue, étape cochée, phrase « hors zone » restante). Il prouve donc la correction.
- **Vérifié en réel en local** (navigateur intégré, réseau ouvert, Shom réel, fond Aérienne) : Riantec — Stervins, clic dans la zone → bandeau vert, coordonnées, repère ; clic sur les maisons au-dessus → « vous êtes à terre » seul, 0 repère, position vide, étape « en cours », pas de phrase « hors zone » ; nouveau clic dans la zone → bandeau vert et repère reviennent (vérifié avant fusion). Aucune erreur JavaScript.
- **Vérifié en réel sur la version publiée** (30 nov. 2026, commit `fe44636`, navigateur intégré, fond Aérienne) : correctif présent dans le code servi ; Riantec — Stervins, clic dans la zone → « Demande d'autorisation possible dans cette zone », 1 repère, étape cochée ; clic sur les maisons → « vous êtes à terre » seul, **0 repère**, position vide, étape « en cours », pas de phrase « hors zone ». Aucune erreur JavaScript.

**Exécution précédente : 27 nov. 2026 (v2.53) — couches plus lisibles sur la photo aérienne.**
- §6 : **OK**. §10 : **59/59** Node ; Chromium **20/22** au premier passage (§10.7 « 6.622611, 43.267710 », l'aléa connu du harnais), puis **22/22** deux fois de suite. §15 : **13/13**. §16 : **OK**. §17 + §19 + §21.1 : **84/84**, §17.5 **17/17**. §18 : **29/29**. §19.2 : **9/9**. §20 : **25/25**. §20 bis : **19/19**. §21.4 : **17/17**. §22 : **24/24**. §23 : **29/29**. §24 : **37/37**. §25 (nouveau) : **17/17**.
- **Vérifié en réel en local** (Mac, réseau ouvert, navigateur intégré, 1024 × 768) : Saint-Tropez, vrai clic près d'un mouillage existant, longueur 9 m, profondeur 5 m → « risque de collision », cercle rouge en tirets avec liseré blanc, au-dessus de la zone AOT ; zone AOT bordée de blanc ; ZMEL de Cavalaire hachurée sur l'aplat Natura 2000. Aucune exception JavaScript.
- **Vérifié en réel sur la version publiée** (27 nov. 2026, commit `9500b84`, navigateur intégré, 1024 × 768, onglet au premier plan) : démarrage en 1,9 s sur Aérienne ; les 8 couches de travail en dernier, `zones_aot-halo` présent, `zmel-fill` hachuré, vignette ZMEL hachurée ; Saint-Tropez, vrai clic près d'un mouillage, 9 m / 5 m → « risque de collision », `conflit = true`, cercle rouge en tirets bordé de blanc ; aucune exception JavaScript.

**Exécution précédente : 27 nov. 2026 (v2.52) — boutons de carte façon cartes.gouv.fr, sélecteur de territoires.**
- §6 (syntaxe, exécution réelle, 0 focus, `rayonEvitage`) : **OK**. §10 : **59/59** Node, **22/22** Chromium. §15 : **13/13**. §16 : **OK**. §17 + §19 + §21.1 : **84/84** Node, §17.5 **17/17**. §18 : **29/29** (adapté : panneau « Fond de carte »). §19.2 : **9/9**. §20 : **25/25**. §20 bis : **19/19**. §21.4 : **17/17**. §22 : **24/24**. §23 : **29/29**. §24 : **37/37** (réécrit pour la v2.52).
- **Aléa connu, sans lien avec la v2.52** : `test_interface_chromium.js` interroge en vrai le géocodeur de l'IGN ; quand il tarde plus de 6 s, le harnais relit l'ancienne liste et un ou deux contrôles du §10.7 échouent (« virgule ambiguë » ou « inversion »). Constaté le 27/11/2026 sur la v2.51 publiée comme sur la v2.52 (sur 3 passages : v2.51 1 échec, v2.52 2 échecs), puis 22/22 au passage complet ci-dessus. À rendre déterministe (simuler le géocodeur) dans une évolution à part.
- **Vérifié en réel en local** (Mac, réseau ouvert, navigateur intégré de l'app Claude, 800 px puis 375 × 812) : ouverture sur la photo aérienne, `sourcesFond` = `Ortho IGN, plan_ign`, pastille « 9 » ; panneaux Couches, Fond de carte et Territoires ouverts au clic ; Guadeloupe → recadrage et message « 🚧 En construction » ; recherche « 47.6945, -3.3480 » (rade de Lorient) → panneau complet (règles locales 56, vigilance, profondeur), bouton des territoires toujours visible ; aucune exception JavaScript, aucune alerte « Fond de carte indisponible ». **Non vérifié dans ce navigateur** : le plein écran (refusé par le navigateur intégré ; vérifié dans Playwright, §24.3).
- **Vérifié en réel sur la version publiée** (27 nov. 2026, commit `0413f9b`, navigateur intégré de l'app Claude, 1024 px de large) : ouverture sur Aérienne (`sourcesFond` = `Ortho IGN, plan_ign`), pastille « 9 » ; « ? » à gauche de la recherche, Fond de carte et Couches en haut à droite, plein écran et zoom en bas à droite, territoires en bas à gauche ; plus de géolocalisation ni de boussole ; 8 territoires, La Réunion → recadrage (55.53, -21.13) et message « 🚧 En construction », France hexagonale → message effacé ; panneau Couches : 14 sources ✓, Échap le referme ; recherche « 47.6945, -3.3480 » (rade de Lorient) → panneau du point complet, bord gauche à 66 px, bouton des territoires libre ; aucune erreur JavaScript. Non vérifiés en ligne : plein écran, téléphone réel.

**Exécution précédente : 27 nov. 2026 (v2.51) — fond Aérienne à l'ouverture.**
- §6 (syntaxe, exécution réelle, 0 focus, `rayonEvitage`) : **OK**. §10 : **59/59** Node, **22/22** Chromium. §15 : **13/13**. §16 : **OK**. §17 + §19 + §21.1 : **84/84** Node, §17.5 **17/17**. §18 : **28/28** (adapté : Aérienne cochée au chargement, bascule Aérienne → Simple → Aérienne). §19.2 : **9/9**. §20 : **25/25**. §20 bis : **19/19**. §21.4 : **17/17**. §22 : **24/24**. §23 : **29/29**. §24 : **13/13**.
- **Vérifié en réel en local** (Mac, réseau ouvert, navigateur intégré de l'app Claude) : à l'ouverture, orthophoto affichée, `fondActuel = aerial`, `sourcesFond` = `Ortho IGN, plan_ign`, pas d'alerte « Fond de carte indisponible ». Gâvres au zoom 15 : couches dessinées sur la photo ; clic en mer → popup complet (règles locales 56, ZNIEFF, profondeur Shom) ; clic dans le bourg → « vous êtes à terre » (carte fantôme). Aucune exception JavaScript (seuls des 404 de tuiles WMTS, déjà connus). **Constat** : au large (47.62, -3.80, zoom 14), tuiles orthophoto blanches — hors emprise IGN. Reste à vérifier sur la version publiée.
- **Vérifié en réel sur la version publiée** (27 nov. 2026, commit `f120a2f`, navigateur intégré de l'app Claude, 800 × 842) : `FOND_DEFAUT = aerial`, Aérienne cochée, `sourcesFond` = `Ortho IGN, plan_ign` ; démarrage en **1,2 s** (v2.50 servie en local : 0,8 s) ; Gâvres zoom 15 : orthophoto et couches dessinées ; clic en mer → popup complet (règles locales 56, ZNIEFF) ; clic dans le bourg → « vous êtes à terre » ; aucune exception JavaScript. **Constat** : ouverte dans un onglet en arrière-plan, la carte ne démarre qu'une fois l'onglet affiché (le navigateur suspend le rendu) — sans effet pour un usager qui regarde la page.

**Exécution antérieure : 20 nov. 2026 (v2.50) — Morbihan réduit à 8 zones sur réponses de la DDTM 56.**
- §6 **OK**, §10 **59/59** Node et **22/22** Chromium, §16 **OK**, §17 + §19 + §21.1 **84/84** (12 tests ajoutés ou revus pour le Morbihan), §17.5 **17/17**, §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **25/25**, §20 bis **19/19**, §21.4 **17/17**, §22 **24/24**, §23 **29/29**, §24 **13/13**. Aucun échec, aucun aléa au premier passage.
- **Vérifié en réel en local** (navigateur intégré, réseau ouvert) : fichier servi à 65 zones dont 8 du 56 ; en rade de Lorient, 7 polygones dessinés (Lorient, Lanester ×2, Riantec ×4), plus de Kersabu ; aucun polygone du 56 à Belle-Île ; aucune erreur JavaScript (sept réponses 404 de ressources distantes, sans lien avec les zones).
- **Vérifié en réel sur la version publiée** (20 nov. 2026, commit `001bf9f`, navigateur intégré, rattachement Shom réel) : fichiers servis à jour (65 zones dont 8 du 56 sur Lorient, Lanester, Riantec, Hœdic ; fiche 56 sans « avant-arrière » ; table des communes sans Sauzon) ; clic à Gâvres sur l'ancienne zone de Kersabu (47.70175, -3.32268) → « Emplacement rattaché à : Morbihan (56) », bandeau « Nouvelle demande d'autorisation impossible dans cette zone », carte « uniquement dans certaines zones autorisées », bloc « À reporter » masqué, plus de polygone orange. Non rejoué en ligne : clic dans Stervins (carte verte), couvert par le harnais Chromium.

**Exécution précédente : 19 nov. 2026 (v2.46) — « emplacement » au lieu de « point » (après la v2.45 « première demande » d'une autre session).**
- §6 **OK**, §10 **59/59** Node et **22/22** Chromium, §16 **OK**, §17 + §19 + §21.1 **72/72**, §17.5 **17/17**, §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **23/23**, §20 bis **19/19**, §22 **17/17**.

**Exécution précédente : 19 nov. 2026 (v2.44) — vue détail avec retour.**
- Sur la version fusionnée avec la v2.43 (sites faune) : §20 bis **19/19**.
- §6 **OK**, §10 **59/59** Node et **22/22** Chromium (premier passage 20/22 puis 21/22 sur l'aléa connu du déroulant en retard d'un cran, 22/22 au troisième), §16 **OK**, §17 + §19 + §21.1 **72/72**, §17.5 **17/17**, §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **23/23**, §22 (nouveau) **17/17**.
- Captures vérifiées : vue « Zones autorisées — Var (83) » et vue « Points de vigilance (1) », conformes à la maquette.
- Au point du harnais §22, le panneau tient sans défiler (défilement vérifié à 0). Contrôle complémentaire en local à Saint-Tropez zone 1 (mouillages voisins, fenêtre 1440 × 800) : panneau défilé à 150 px, vue vigilance ouverte (0), retour → 150 px ; longueur du navire saisie (9) conservée.

**Exécution précédente : 19 nov. 2026 (v2.43) — sites sensibles pour les oiseaux et les phoques.**
- §6 **OK**, §10 **59/59** Node et **22/22 Chromium**, §16 **OK**, §17 + §19 + §21.1 **72/72**, §17.5 **17/17**, §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **23/23**, §20 bis (nouveau) **19/19**.
- Rendu vérifié en local, vrai service de l'OFB : Kersabu (47.70175, -3.32268) → « Site sensible pour les oiseaux — PETITE MER DE GAVRE, période sensible : hiver », message OFB complet, verdict vert ; Var (43.2678, 6.6228) → aucun site ; requête 110 ms. Aucune erreur de console liée à l'OFB (seules erreurs : tuiles IGN hors couverture, préexistantes).

**Exécution précédente : 19 nov. 2026 (v2.42) — textes des règles locales, panneau sous la recherche.**
- §6 **OK**, §10 **59/59** Node et **22/22 Chromium** (de nouveau complet : le panneau ne recouvre plus le champ de recherche et la liste de résultats passe au-dessus), §16 **OK**, §17 + §19 + §21.1 **72/72**, §17.5 **17/17** (textes de masquage adaptés), §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **23/23**.
- Rendu vérifié en local (réseau ouvert) : Var zone 1 → « … dans cette zone (Saint-Tropez — La Bouillabaisse, zone 1) » + « Voir les autres zones » ; Morbihan hors zone → « … uniquement dans certaines zones autorisées » + nouveau paragraphe de masquage ; Côtes-d'Armor → « Voir la liste d'attente ». Haut du panneau sous le champ de recherche dans les trois cas. Une première tentative dans la baie de Quiberon est revenue sans département (réponse lente du Shom), réussie au second passage.

**Exécution précédente : 19 nov. 2026 (v2.41) — lien « Voir les règles locales » dans le bandeau.**
- §6 **OK**, §10 **59/59** Node, §16 **OK**, §17 + §19 + §21.1 **70/70**, §17.5 **17/17**, §15 **13/13**, §18 **27/27**, §19.2 **9/9**, §20 **23/23**. §10 Chromium : arrêt au §10.7 inchangé (point ouvert).
- Rendu vérifié en local à Hyères : « Voir les règles locales » sous le verdict rouge, plus de badge ; clic → détail de la règle ouvert, 0 `pageerror`.

**Exécution précédente : 18 nov. 2026 (v2.40) — repasse UX du panneau.**
- Mac de Nicolas, Playwright du dossier principal, réseau ouvert pour les harnais qui ne le coupent pas.
- §6 : **OK**. §10 : **59/59** Node. §16 : **OK**. §17 + §19 + §21.1 : **70/70** Node (11 nouveaux : bandeau de verdict). §17.5 **17/17**. §15 : **13/13** (adapté : « Précision sur la zone », « Non vérifié ici », badge « À compléter »). §18 : **27/27**. §19.2 : **9/9**. §20 : **23/23** (adapté aux points de vigilance).
- §10 Chromium : toujours arrêté au §10.7 (même cause qu'en v2.38 et v2.39, point ouvert de `tests/README.md`).
- **Vérifié en réel en local** (Chromium, réseau ouvert) : Hyères → bandeau rouge « Pas de nouvelle autorisation… dans cette zone » + « Information provisoire », 3 points de vigilance (Natura 2000, Herbier de posidonie, ZNIEFF) ; Saint-Tropez zone 1 → bandeau vert, « Mouillages voisins » avec badge « À compléter » ; golfe du Morbihan → bandeau rouge sans « provisoire », coordonnées retenues ; rade de Brest → bandeau neutre « Règles locales non renseignées ici », Banc de maërl ; barre réduite « Pas de nouvelle autorisation ici » / « 1 point de vigilance » ; bloc déplié et « Non vérifié ici » ouvert ; 390 px sans défilement horizontal ; 0 `pageerror`.

**Exécution précédente : 18 nov. 2026 (v2.39) — habitats sensibles de l'OFB.**
- Exécuté sur le Mac de Nicolas (Playwright du dossier principal `projet/tests/`, réseau **ouvert** pour les harnais qui ne le coupent pas).
- §6 : **OK**. §10 : **59/59** Node. §16 : **OK**. §17 + §19 : **59/59** Node, §17.5 **17/17** rendu (inventaires OFB simulés vides : coupés, ils ajoutaient la carte « vérification impossible » et le panneau recouvrait le champ de recherche). §15 : **11/11**. §18 : **27/27**. §19.2 : **9/9**. §20 (nouveau) : **22/22**.
- §10 Chromium (`test_interface_chromium.js`) : **s'arrête au §10.7** — le bouton « Réduire » du panneau intercepte le clic sur le champ de recherche. **Même arrêt sur la v2.38 non modifiée**, rejoué deux fois de suite : c'est le point ouvert de `tests/README.md`, révélé par le réseau ouvert (le panneau, plein de cartes, monte jusqu'au champ), pas une régression de la v2.39.
- **Vérifié en réel** (Chromium, réseau ouvert, carte servie en local) : les 4 cases « Habitats sensibles » en ✓ ; clic en rade d'Hyères (43.05, 6.2) → « Zone fragile : vigilance mouillage — herbier de posidonie » ; golfe du Morbihan (47.56049, -2.77289) → « … — herbier de zostère marine », détail = message OFB + « Brochure de l'OFB » + avertissement ; rade de Brest (48.30, -4.42) → « … — banc de maërl » ; tuiles visibles aux trois endroits ; 0 `pageerror`. Reste à vérifier sur la version publiée.

**Exécution précédente : 13 nov. 2026 (v2.38) — zones de mouillage autorisées du Morbihan.**
- §6 (syntaxe, exécution réelle, 0 focus, `rayonEvitage`) : **OK**. §10 : **59/59** Node, **22/22** Chromium (premier passage 20/22 sur §10.7 « 6.622611, 43.267710 », puis 22/22 deux fois de suite — le même aléa de harnais déjà noté le 6 nov., sans lien avec la v2.38 qui ne touche que deux chaînes de texte). §15 : **11/11**. §16 : **OK** (test adapté : le bloc Saint-Tropez ne lit plus que les zones `ddtm = 83`). §17 + §19 : **59/59** Node (dont 11 nouveaux tests 56, §17.7), §17.5 **17/17** rendu (Morbihan hors zone et en zone ajoutés). §18 : **27/27**. §19.2 : **9/9**.
- Chromium exécuté dans le conteneur cloud de Claude (Playwright), réseau externe coupé, Shom simulé : le rattachement réel au 56 reste à voir sur la version publiée (§17.6).
- **Vérifié en réel sur la version publiée** (13 nov. 2026, commit `45f699c`, navigateur intégré de l'app Claude, rattachement Shom réel) : fichiers servis à jour (72 zones dont 15 du 56, fiches 22/56/83) ; point 47.50, -3.05 → « Morbihan (56) », carte orange, bloc « À reporter » masqué et paragraphe « Le Morbihan ne délivre plus… » ; point 47.70703, -3.32736 → carte verte « (Riantec — Stervins) », coordonnées affichées. Console : aucune erreur JavaScript, seulement des 404 sur des tuiles WMTS `data.geopf.fr` (tuiles hors emprise des couches, sans effet). Les deux premiers points du §17.6 sont levés.

**Exécution précédente : 10 nov. 2026 (v2.37) — zones du Var rangées Secteur → Commune → Zone.**
- §6 (syntaxe, exécution réelle, 0 focus, `rayonEvitage`) : **OK**. §10 : **59/59** Node, **22/22** Chromium. §15 : **11/11**. §16 : **OK**. §17 + §19 : **47/47** Node, §17.5 **11/11** rendu. §18 : **27/27**.
- §19.2 (nouveau, `test_zones_secteurs_chromium.js`) : **9/9** — point à l'est de Giens : 3 zones proches (La Bergerie 180 m, La Badine 920 m, La Capte 1,6 km), deux secteurs repliés, Hyères dépliée → 10 zones, clics de recadrage sans exception.
- Chromium exécuté dans le conteneur cloud de Claude (Playwright), réseau externe coupé. Rendu téléphone (390 px) **non vérifié par harnais** : à 390 px le champ de recherche est recouvert par l'en-tête du panneau de couches et le harnais ne peut pas saisir — limite du harnais, pas de la v2.37 ; contrôle à faire sur la version publiée.

- **Vérifié en réel sur la version publiée** (10 nov. 2026, commit `dd2ca06`, navigateur intégré de l'app Claude, rattachement Shom réel) : point 43.045, 6.155 → « Var (83) », nouveau titre « délivre… », 3 zones proches (La Bergerie 180 m, La Badine 920 m, La Capte 1,6 km), deux secteurs repliés aux comptes attendus, Hyères → 10 zones, clic de recadrage sans refermer la liste, aucune erreur console. **Téléphone (375 × 812)** : panneau lisible, aucun débordement horizontal, comptes sur deux lignes au plus — le point laissé ouvert au §19.3 est levé.
**Exécution précédente : 6 nov. 2026 (v2.36) — champ de recherche façon cartes.gouv.fr, fond de carte dans la colonne.**
- §6 (syntaxe, exécution réelle, 0 focus, `rayonEvitage`) : **OK**. §10 : **59/59** Node, **22/22** Chromium (premier passage 20/22 sur §10.7 « 6.622611, 43.267710 » — même échec reproduit sur la v2.35 non modifiée, puis 22/22 au second passage : le harnais lit le déroulant avant sa mise à jour, à fiabiliser). §15 : **11/11**. §17 : **27/27** Node, **11/11** rendu.
- §18 (nouvelle section) : **27/27** — mesures du champ, picto, bloc « Fond de carte », bascule Aérienne → Simple sans perte de couche, clavier, clic après bascule.
- Chromium exécuté dans le conteneur cloud de Claude (Playwright + Chrome), faute de Playwright sur la VM du Mac. Fond IGN injoignable depuis ce conteneur : rendu visuel du fond **non vérifié** ici, à contrôler sur la version publiée.
- **Vérifié en réel sur la version publiée** (6 nov. 2026, commit `790c978`, navigateur intégré de l'app Claude) : placeholder et champ 48 px présents ; plus de sélecteur en bas à gauche ; passage en Aérienne → orthophoto affichée, **23/23 couches AMIDOMAR conservées** (Natura 2000, PNM, APB… dessinés par-dessus), `sourcesFond` = `Ortho IGN, plan_ign` ; retour en Simple → 321 couches, aucune perdue ; aucune exception JavaScript (seuls des 404 de ressources, déjà présents en v2.35).

**Exécution précédente : 3 nov. 2026 (v2.35) — 29 zones de l'ouest du Var.**
- §17 : **27/27** (compteurs portés à 57 zones / 16 communes, 56 dans la liste depuis une zone ; le test d'anneau accepte 3 sommets — deux triangles). §6, §10 (59/59), §16 : **OK**. Données seules, pas de rendu Chromium rejoué.

**Exécution précédente : 2 nov. 2026 (v2.33) — coordonnées retenues par une règle
locale, zones réservées aux professionnels, 24 zones de plus dans le Var.**
- §17 (nouvelle section) : **27/27** en Node (`test_regles_locales.js` — données,
  `decisionCoordonnees`, `zoneReserveePro`, les trois états de `blocReglesLocales`,
  `?vue=existant`), et **11/11** en rendu Chromium avec réseau Shom simulé
  (hors zone 83 publié, en zone 83, Côtes-d'Armor), 0 `pageerror`.
- §6.1, §6.1bis, §6.1quinquies, §6.3 : **OK**. §16 données : **OK** après ajustement — la zone 5 des Canebiers retirée du référentiel, les 13 AOT simulées qui s'y trouvaient restent sans nom de zone (37/50 en zone au lieu de 50/50, `test_donnees_aot.py` mis à jour).
- **§10 rejoué en entier** : 59/59 en Node, 22/22 en Chromium.
- **Défaut trouvé et corrigé en session** : le paragraphe `#report-masque` avait
  été inséré *dans* `#report-block`, donc masqué avec lui. Les tests Node le
  voyaient dans le DOM ; seul le rendu Chromium (hauteur rendue **0**) l'a
  révélé. D'où le test 17.5.3 : la hauteur rendue du paragraphe doit être > 0.
- **Vérifié en réel sur la version publiée (2 nov. 2026, 18 h, navigateur
  intégré de l'app Claude, rattachement Shom réel, 0 erreur console)** : baie
  de Saint-Brieuc (48.58, −2.72) → « Côtes-d'Armor (22) », carte orange,
  bloc « À reporter » masqué, paragraphe du 22 affiché, barre réduite sans
  coordonnées ; même point en `?vue=existant` → coordonnées affichées ; Var
  hors zone (43.20, 6.70) → coordonnées affichées (brouillon), 28 zones
  listées ; Var dans la zone 1 (43.2678, 6.6228) → carte verte, 27 zones
  listées, coordonnées affichées.
- Non couvert : le rendu gris d'une zone `professionnels` (aucune dans les
  données à ce jour — vérifié uniquement par mutation du GeoJSON dans le
  harnais).

**Exécution précédente : 30 oct. 2026 (v2.32) — repli du panneau de couches, chevrons,
et rejeu des AOT simulées.**
- §16 (nouvelle section) : **18/18** sur les données, **7/7** sur l'interface.
- §6.1 (syntaxe), §6.1bis (exécution réelle), §6.1quinquies (zéro focus) et
  §6.3 (`rayonEvitage`) : **OK**, harnais Node reconstruit (`vm`, globaux simulés,
  stub générique de nœud DOM par `Proxy`, `maplibregl.Map` avec `getSource`
  renvoyant un objet porteur de `setData`).
- **§10 (recherche par coordonnées GPS) rejoué en entier** : **59/59** en Node
  (tests 1, 1bis, 2, 2bis, 3, 4, 4bis) et **22/22** en Chromium headless
  (tests 5 à 9bis). Aucun défaut du code. Ce rejeu avait été **omis** dans la
  première passe du 30 oct., où seuls le §6 et les contrôles de données avaient
  été exécutés — omission signalée par Nicolas le jour même.
- Rendu complet en **Chromium headless** (Playwright, 1400 × 900), serveur local
  statique : **0 `pageerror`**. Les erreurs de console constatées sont toutes des
  échecs réseau sur les flux distants, bloqués depuis le conteneur de test.
- Vérifié en navigateur réel sur la carte **publiée** (version v2.31) avec les
  nouvelles positions injectées à la main dans une couche temporaire : les 50
  positions varoises tombent bien **dans** le polygone de la zone 1 (La
  Bouillabaisse), et celles de Bréhat longent le rivage.
- Non couvert, à reprendre après déploiement : le rendu des chevrons sur la
  version en ligne, et le repli par défaut constaté dans le navigateur de Nicolas.

**Exécution précédente : 15 oct. 2026 (v2.27) — réduction du popup, harnais Node/jsdom.**
- §12 (nouvelle section) : **22/22** — contrat d'accessibilité (ordre du DOM,
  nom accessible de la barre, `aria-expanded` sur les deux boutons), repli,
  redéploiement, accord singulier/pluriel, priorité de l'alerte de recoupement,
  libellés des états sans carte, « Effacer le point » et Échap depuis l'état réduit.
- Écriture reprise le même jour après une relecture UX/DSFR indépendante : trois
  défauts d'accessibilité, un avertissement perdu et un recadrage parasite.
  Les tests 12.2, 12.6, 12.10 et 12.17 gardent ces régressions — ne pas les retirer.
- §6.1 (syntaxe) et §6.1bis (exécution réelle) : **OK** — phase synchrone
  exécutée en entier, aucune exception.
- Rendu des deux états contrôlé en Chromium headless (900 px, 420 px, et à
  200 % d'agrandissement de texte).
- Non couvert par le harnais, à reprendre en réel : redéploiement au clic et
  absence de vol de focus — voir §12, dernière rubrique.

**Exécution précédente : 15 oct. 2026 (v2.26) — vue « mouillage existant », harnais Node/jsdom.**
- §11 (nouvelle section) : **9/9** sur les cinq formes d'URL — sans paramètre,
  `?vue=existant`, `?vue=nimportequoi`, `?embed`, `?embed&vue=existant`.
- §6.1 (syntaxe) et §6.1bis (exécution réelle) : **OK** sur les cinq formes —
  phase synchrone exécutée en entier, aucune exception.
- §6.1quinquies (vol de focus) : **OK** — 0 focus posé à l'initialisation dans
  chaque vue.
- Harnais : jsdom plutôt que des stubs DOM à la main (le test porte sur le
  contenu réellement construit dans le DOM), `maplibregl` / `CarteFacile` /
  `fetch` simulés. Les deux premiers échecs venaient des **assertions du
  harnais**, pas du code : la branche de vérification testait `search ===
  '?vue=existant'` et ne reconnaissait donc pas `?embed&vue=existant`.
- **Vérifié ensuite sur la version publiée** (navigateur réel, même jour) :
  §11.8 et §11.9 **OK**. `?vue=existant` affiche bien les 3 étapes ; la saisie de
  `43.267710, 6.622611` dans le champ de recherche centre la carte, ouvre le
  popup (règles locales Var 83, nature du fond, cultures marines, coordonnées
  reportables) et fait passer **l'étape 2 au ✓ pendant que l'étape 3 garde son
  numéro 3** — la numérotation `guideDecalage` tient en conditions réelles. Le
  bouton ❓ rouvre bien la modale « mouillage existant ». L'URL sans paramètre
  affiche toujours 4 étapes et le bouton « Commencer ». `window.scrollY` à 0 dans
  les deux vues. Seules erreurs de console : des 404 de tuiles, déjà connus.
- **Piège de déploiement rencontré** : juste après le push, GitHub Pages servait
  encore la version de la veille (`Last-Modified` du 14/10, `vueExistant` absent
  du fichier servi) alors que `git ls-remote origin main` correspondait déjà au
  commit local. Republication effective ~1 min plus tard. **Comparer le commit
  distant au commit local avant de conclure à une régression**, puis réessayer :
  un `fetch(location.pathname + '?cachebust=' + Date.now(), {cache:'reload'})`
  suivi d'un test sur le contenu servi tranche en une ligne.

**Exécution précédente : 14 oct. 2026 (v2.25.3) — zoom d'arrivée, sur la version publiée.**
- §10.4bis (plancher de zoom à 14) : **OK** en fenêtre 1440×900.
- §10.12 rejoué à ce nouveau zoom : **OK** — la modale de Port-Haliguen s'ouvre
  toujours, un cadrage plus large ne réduit pas la détection des entités.
- Harnais Node : 32/32, inchangé.
- Méthode : **juger un réglage visuel sur une fenêtre large**. Le volet de test
  à 800 px fait écraser la carte par le popup et le panneau de légende à *tous*
  les zooms — on y conclurait de travers.

**Exécution précédente : 14 oct. 2026 (v2.25.2) — vérification sur la version publiée.**
- §10.10 (chaîne complète au-dessus de l'eau) : **OK** sur `43.267710, 6.622611`.
- §10.12 (arrivée de loin, écouteurs de couche) : **ÉCHEC d'abord**, bug réel
  trouvé et corrigé en v2.25.2 — l'attente avant le clic rejoué passe de
  `isMoving()`/`areTilesLoaded()` à l'événement `idle` de MapLibre. Harnais Node
  rejoué après correctif : 32/32. **Rejoué sur la version publiée après
  déploiement du correctif (078757e, build Pages du 14/10 18 h 49) : OK** — la
  saisie `47.4869, -3.0997` après un passage par le Var ouvre bien la modale
  « Port de plaisance : Port-Haliguen — Commune : Quiberon », sans marqueur ni
  popup de coordonnées.
- Console de la version publiée : aucune erreur applicative. Les 404 relevés
  (126 sur `data.geopf.fr/wmts`, 79 sur le GéoIDE) sont les tuiles de
  superposition hors emprise, comportement documenté en v2.24 ; le bandeau
  « Fond de carte indisponible » ne s'affiche pas, ce qui vérifie au passage le
  correctif v2.24 en production — il n'avait jamais été déployé jusqu'ici.
- Enseignement : le test d'équivalence du §10.8 passait au vert pour une
  mauvaise raison (sans fond de carte, les deux gestes partent en branche
  « à terre » avant `queryRenderedFeatures`). Un harnais headless sans réseau ne
  peut pas couvrir ce qui dépend de ce que la carte a réellement peint.

**Exécution précédente : 14 oct. 2026 (v2.25) — recherche par coordonnées GPS.**
- Harnais Node.js (`vm`, globaux simulés) sur le fichier courant : §6.1 (syntaxe
  des deux blocs `<script>`) et §6.1bis (phase synchrone exécutée en entier, sans
  exception) — OK. Puis 32 assertions ciblées, **32/32** : §10.1 à §10.4
  (parseur sur les 5 formats et leurs variantes, inversion lat/lon, refus des
  libellés de lieu et des coordonnées hors bornes, contrat du provider).
- Chromium headless (Playwright, réseau externe coupé net par `page.route`),
  21 assertions, **21/21** : §10.5 à §10.9, dont §10.8, l'équivalence entre le
  clic synthétique et un vrai clic.
- **Limite de cette exécution** : réseau coupé, donc aucun fond de carte. La
  détection terre/eau n'a rien à lire et le pipeline part en branche « à terre »
  pour les deux gestes — ce qui prouve l'équivalence mais laisse la chaîne
  au-dessus de l'eau (zones protégées, nature du fond, coordonnées reportables)
  à vérifier en conditions réelles. Voir §10.10.
- **Non rejoué :** §1 à §5, §7, §8, §9. Le changement n'ajoute aucune donnée ni
  couche, ne touche ni le contrat terre/eau ni le trait terre-mer, et le corps du
  gestionnaire de clic est déplacé sans être modifié (renommage de `e.lngLat`
  en `lngLat` et de `e.point` en `point`, vérifié par comptage d'occurrences).
  Le chargement complet de la page ne lève aucune `pageerror`.

**Exécution précédente : 14 oct. 2026 — recalibrage du garde-fou de couverture.**
- Harnais Node.js sur le fichier courant (v2.19 + travaux v2.20 en cours) :
  §6.1 (syntaxe) et §6.1bis (phase synchrone complète, sans exception) — OK.
- Chromium headless (Playwright, services rejoués), 26 assertions, **26/26** :
  §1.1, §1.2, §1.3, §1.9, §1.24, §1.25, §1.27, §6.1bis, §6.1quater.
- Navigateur réel contre `services.data.shom.fr` : §1.28 (nouveau tableau de
  calibrage), §1.30 (**30 points de la baie du Mont-Saint-Michel, 0 `null`**,
  contre 8 sur 24 avec le rayon de 5 km) et §1.31 (**23 scénarios, 23/23**).
- **Non rejoué :** §2, §3, §4, §5 et §7. Le correctif ne change qu'une valeur de
  `CONFIG`, et le chargement complet de la page ne lève aucune `pageerror`.

**Exécution précédente : 13 oct. 2026 (v2.17) — refonte de la détection terre/mer.**
- Harnais Node.js (`vm`, globaux simulés) : §6.1 (syntaxe) et §6.1bis (phase
  synchrone exécutée en entier, sans exception ; 4 fetch locaux observés) — OK.
- Chromium headless (Playwright, serveur local, Shom et Géoplateforme rejoués),
  26 assertions, 26/26 : §1.1, §1.2, §1.3, §1.9, §1.24, §1.25, §1.27, §6.1bis,
  §6.1quater. Dont les sept cas de `estSurLEau` pilotés par stub
  (`queryRenderedFeatures`, `areTilesLoaded`, `couleurPixel`) et les quatre
  réponses possibles de `interrogerTraitTerreMer`. Les seules `console.error`
  restantes sont des artefacts du harnais (tuiles `.pbf` simulées par du JSON,
  `zmel.geojson` non recopié dans le bac à sable).
- Navigateur réel, sur la version publiée, avec le code corrigé extrait du
  fichier et injecté : §1.26 et §1.29 — **20 scénarios géographiques, 20/20**,
  latence Shom 28 à 124 ms. §1.28 (calibrage du rayon) exécuté en réel contre
  `services.data.shom.fr`.
- **Après déploiement (commit 6ca40a3), sur la version publiée :** les 20
  scénarios de §1.29 rejoués avec les fonctions réellement servies — 20/20,
  latence Shom 30 à 131 ms. Trois clics réels déclenchés sur la carte
  (`map.fire('click', …)`) : champ au sud de Caen et cap Blanc-Nez →
  popup `visible terre`, message « Attention, vous êtes à terre… », bloc
  « À reporter » masqué, aucun marqueur ; mer au large de Ouistreham →
  popup normale, marqueur posé, bloc « À reporter » visible. Aucune erreur
  JavaScript en console : les seules 4xx observées sont des tuiles WMTS
  `Patrinat_*` absentes hors couverture, antérieures à la v2.17.
- **Non rejoué cette fois :** §2, §3, §4, §5 et §7 (sélecteur de fond, couches à
  venir, libellés, cascade de clic, popup v2.16). La v2.17 ne touche qu'à
  `estSurLEau` et `interrogerTraitTerreMer`, et le chargement complet de la page
  dans Chromium ne lève aucune `pageerror`.

**Exécution précédente : 13 oct. 2026 (v2.16) — popup réorganisée.**
- Chromium headless (serveur local, réponses du Shom et de l'API Carto rejouées) :
  §7.1 à §7.9 — conformes, plus §6.1 (syntaxe) et §6.1bis (chargement complet,
  aucune `pageerror` ni `console.error`).
- Les suites v2.14 (7 tests, trait terre-mer) et v2.15 (8 tests, nature du fond)
  ont été rejouées intégralement : **aucune régression**. 26 tests au total.
- **La suite complète n'a pas été rejouée** : aucun déploiement proposé sur
  cette seule base.

**Exécution précédente : 12 oct. 2026 (v2.15) — nature du fond.**
- Lecture du code : §1.16, §1.17, §1.22 — conformes.
- Exécution réelle contre `services.data.shom.fr`, depuis un navigateur sur le
  poste de Nicolas : §1.23 (couverture par territoire) et établissement de la
  table des libellés par comparaison légende / couleur rendue — 23 des 24 codes
  confirmés à l'identique.
- Chromium headless (serveur local, réponses du Shom rejouées) : §1.18 à §1.21
  — conformes, plus §6.1bis (chargement complet, aucune `pageerror` ni
  `console.error`) et §6.1 (syntaxe). Les 7 tests de la v2.14 ont été rejoués :
  aucune régression.
- **La suite complète n'a pas été rejouée** : aucun déploiement proposé sur
  cette seule base.

**Exécution précédente : 12 oct. 2026 (v2.14) — tests du trait terre-mer uniquement.**
- Lecture du code : §1.9, §1.14 (garde de jeton après `interrogerAPB`) — conformes.
- Exécution réelle contre `services.data.shom.fr`, depuis un navigateur sur le
  poste de Nicolas : §1.10 — les quatre points de contrôle conformes
  (56 à 207 ms). Le conteneur d'exécution de Claude n'a pas accès à ce
  domaine : ce test ne peut pas être rejoué depuis le harnais headless, d'où
  le rejeu des réponses dans les tests suivants.
- Chromium headless (serveur local, réponses du Shom rejouées à l'identique) :
  §1.11, §1.12, §1.13, §1.14, §1.15 — conformes, et §6.1bis (chargement
  complet, aucune `pageerror` ni `console.error`). §6.1 (syntaxe) — OK.
- **La suite complète n'a pas été rejouée** : aucun déploiement n'est donc
  proposé sur cette seule base. À faire avant le prochain commit de
  publication.

**Dernière exécution complète : 5 oct. 2026 (v2.12), avant commit.**
- Lecture du code (script) : §1.1-1.4, §2.1-2.2, §3.1-3.3, §3.5, §4.1-4.4,
  §5.1-5.3, §5.5, §5.5bis, §5.5ter, §5.5septies, §5.9 à §5.9quinquies,
  §5.15, §6.1quater, §6.3 — conformes, sauf écarts de texte ci-dessous.
- Chromium headless (serveur local, services distants simulés) : scénario
  v2.12 de la modale d'accueil (§4.1) de bout en bout avec vrais clics
  souris, §3.4, §3.4bis, §5.4 à §5.14, §17, §18, §20, §21, §22, §6.1ter,
  §6.2 — conformes, aucune `pageerror`.
- Node.js : §6.1, §6.1bis (phase synchrone + `load`), §23 (a) et (b) — OK.
- **Écarts relevés, sans lien avec la v2.12, non corrigés** : §2.3 (le titre
  « Surcouches » reste affiché, liste vide ; le fond est libellé
  « Aérienne ») ; §5.5sexies F (si toutes les couches terrestres de repli
  échouent, `echec:true` bien que le résultat marin soit conservé — scénario
  à préciser) ; §6.1quater (les ZMEL portent `commune`, pas `nom_commune`,
  depuis v2.9 — texte du test à rafraîchir) ; §5.13 (« EXEMPLE FICTIF »
  subsiste dans `SECOURS` des cultures marines).
- **Non exécutables avant publication** (fonds de carte et services réels
  inaccessibles depuis l'environnement de test) : §1.5-1.8 (terre/eau sur
  tuiles réelles), §2.3 (vignettes), §3.6 (rendu), §5.4quater, §5.5quater,
  §19, §23 (version publiée) — à vérifier sur le site publié.

---

## 1. Détection terre/eau (`estSurLEau` et carte fantôme, puis trait terre-mer du Shom)

*Depuis la v2.14, la détection se fait en deux instances : les tests 1 à 8
portent sur la détection locale (carte fantôme), les tests 9 à 15 sur
l'arbitrage par le trait terre-mer du Shom. Les tests 30 et 31 portent sur le
recalibrage du 14/10/2026. Les tests 16 à 23 portent sur la
nature du fond affichée au clic (v2.15), qui s'appuie sur le même mécanisme
d'interrogation ponctuelle du Shom. Les tests 24 à 29 couvrent la refonte de
la v2.17 (inversion de la charge de la preuve et garde-fou de couverture).*


1. **Carte fantôme présente et configurée**
   - Action : lire la déclaration de `mapTerrain` dans `index.html`.
   - Attendu : `style: CarteFacile.mapStyles.simple`, `interactive: false`,
     `preserveDrawingBuffer: true`, conteneur positionné hors écran
     (`left:-99999px`), et un écouteur `map.on('move', ...)` qui synchronise
     `mapTerrain` via `jumpTo` (centre, zoom, bearing, pitch).
   - Vérification : lecture du code.

2. **`estSurLEau` interroge la carte fantôme, jamais la carte visible**
   - Action : lire le corps de `estSurLEau(lngLat)`.
   - Attendu : le point testé est `mapTerrain.project(lngLat)` et
     `queryRenderedFeatures` / `areTilesLoaded` sont appelés sur `mapTerrain`,
     jamais sur `map`.
   - Vérification : lecture du code.

3. **Confirmation par couleur**
   - Action : lire `couleurPixel` et `EAU_SIMPLE`.
   - Attendu (depuis le 18 septembre 2026) : `EAU_SIMPLE` contient une seule
     couleur, `{ r:151, g:205, b:213 }` — la couleur exacte `fill-color` de la
     couche `water` du style (`vendor/carte-facile.js`) —, tolérance de 6 par
     canal dans `couleursProches` ; lecture via `gl.readPixels` avec prise en
     compte du ratio `devicePixelRatio` et de l'inversion de l'axe Y.
     L'ancienne deuxième teinte (`{ r:199, g:228, b:219 }`) a été retirée : à
     7 près de `rgb(192,229,219)`, elle confirmait « eau » des points de terre
     (voir test 7). *Rectificatif du 13/10/2026 : `rgb(192,229,219)` n'est pas
     la couleur de couches `landcover_*` — ce socle n'existe pas sur cette
     carte — mais celle des zones découvrantes (estran, marais littoraux),
     rendues avec un objet `hydro_surf`. Le retrait de la teinte reste
     justifié ; la raison documentée en v1.6 était inexacte.*
   - Vérification : lecture du code.

4. **`TERRE` couvre aussi le socle générique OpenMapTiles**
   - Action : lire la regex `TERRE`.
   - Attendu (depuis le 18 septembre 2026) : en plus des couches IGN
     (`oro_relief`, `ocs_`, `bati_`, `routier_`, `ferre`), la regex couvre
     `landcover`, `landuse`, `building` et `aeroway`.
   - **Rectificatif du 13/10/2026 :** ce socle générique **n'existe pas** sur
     cette carte. `mapTerrain.getStyle().sources` ne compte qu'une source,
     `plan_ign`, et les `sourceLayer` réellement rencontrés sont `bati_surf`,
     `ocs_vegetation_surf`, `ocs_nature_sol_surf`, `routier_*`, `hydro_surf`,
     `hydro_reseau`, `toponyme_*`. Ces quatre noms restent dans `TERRE`, sans
     effet, au cas où le fond évoluerait — ils ne doivent plus être présentés
     comme une protection active.
   - Vérification : lecture du code + `mapTerrain.getStyle()` en console.

5. **Test visuel (si navigateur disponible) : clic à terre sur fond Simple** *(depuis la v2.51, la carte s'ouvre sur Aérien : le test 6 se fait sans bascule)*
   - Action : ouvrir la carte, sélectionner le fond Simple, cliquer sur une
     zone de relief/bâti loin de la mer.
   - Attendu : popup rouge « Vous êtes à terre », aucune coordonnée affichée.
   - Vérification : visuelle.

6. **Test visuel (si navigateur disponible) : clic à terre sur fond Aérien**
   - Action : basculer sur le fond Aérien, cliquer sur une zone de terre
     éloignée de toute route (le cas qui échouait avant la correction de la
     carte fantôme).
   - Attendu : même alerte « Vous êtes à terre » que sur le fond Simple.
   - Vérification : visuelle — **test de non-régression prioritaire**, c'est
     le bug corrigé le 16 septembre 2026.

7. **Test visuel (si navigateur disponible) : clic sur un marais ou une plage**
   - Action : cliquer sur une zone de marais, de plage ou de dune, à l'écart
     de tout bâti ou route (ex. le secteur signalé le 18 septembre 2026, au
     nord-est des Sables-d'Olonne, 46.505134, -1.629184).
   - Attendu : popup rouge « Vous êtes à terre », aucune coordonnée affichée —
     **avant le correctif du 18 septembre 2026, ce point affichait à tort des
     coordonnées et le bloc environnement (Natura 2000/ZNIEFF), comme si le
     clic avait eu lieu en mer.**
   - Vérification : visuelle — **test de non-régression prioritaire**.
   - Vérification alternative (sans navigateur) : reproduit et validé le
     18 septembre 2026 par un test d'exécution isolé de `TERRE`/`EAU_SIMPLE`/
     `couleursProches` (mêmes valeurs que le code, sourceLayer `landcover` et
     pixel `rgb(192,229,219)`) — résultat `false` (terre) avec le code
     corrigé, `true` (eau) reproduit avec l'ancien code. La validation
     visuelle de bout en bout sur les tuiles réelles reste à faire dès qu'un
     navigateur avec accès réseau normal est disponible.

8. **Clic sur l'eau, sur les deux fonds**
   - Action : cliquer sur une zone de mer, sur Simple puis sur Aérien.
   - Attendu : dans les deux cas, marqueur posé, coordonnées affichées,
     bouton Copier visible.
   - Vérification : visuelle.

9. **Forme de la requête au trait terre-mer du Shom (v2.14)**
   - Action : lire `WFS_SHOM` et `interrogerTraitTerreMer` dans `index.html`.
   - Attendu : type d'objet
     `LIMTM_2154_WFS:limite_terre_mer_france_metropolitaine_polygones` ;
     `outputFormat=application/json` ; `propertyName=id,numdep` (la géométrie
     n'est jamais rapatriée) ; `count=1` ; filtre
     `INTERSECTS(geom,SRID=4326;POINT(lng lat))` — **le préfixe `SRID=4326;`
     est obligatoire**, la couche étant en Lambert 93 ; `AbortController`
     borné par `CONFIG.delaiTraitTerreMer` ; renvoi de `null` (et non `false`)
     sur erreur HTTP, exception ou délai dépassé.
   - Vérification : lecture du code.

10. **Sens de la couche : zéro objet signifie « mer » (v2.14)**
    - Action : appeler le service en réel sur quatre points connus et vérifier
      le `surDPM` renvoyé.
    - Attendu : anse de Pen Hat (-4,6050 / 48,2870) → 0 objet, `surDPM` vrai ;
      bourg de Camaret (-4,5920 / 48,2795) → 1 objet, `surDPM` faux,
      `departement` = « 29 » ; estran de la baie du Mont-Saint-Michel
      (-1,6100 / 48,6330) → 0 objet, `surDPM` vrai ; rade d'Hyères
      (6,1300 / 43,0300) → 0 objet, `surDPM` vrai.
    - Vérification : exécution réelle contre `services.data.shom.fr` (depuis
      un navigateur ; le conteneur d'exécution de Claude n'a pas accès à ce
      domaine). **Test de non-régression prioritaire : une inversion de ce
      sens, ou la perte du préfixe `SRID=4326;`, ferait passer tous les
      clics à terre pour de la mer.**

11. **L'estran lève l'avertissement, la vraie terre le maintient (v2.14)**
    - Action : forcer la détection locale à répondre « terre » (patch de
      `mapTerrain.queryRenderedFeatures` renvoyant un `sourceLayer`
      `landcover_sand`), puis déclencher un clic sur un point d'estran, et un
      autre sur un point terrestre.
    - Attendu : estran → « Vérification de l'emplacement… » puis avertissement
      levé, classe `terre` retirée du popup, le clic se poursuit dans la
      cascade ; point terrestre → avertissement « Attention, vous êtes à
      terre. » maintenu, classe `terre` présente.
    - Vérification : exécution (Chromium headless, réponses du Shom rejouées
      à l'identique de celles relevées au test 10).

12. **Aucun appel réseau sur un clic en pleine eau (v2.14)**
    - Action : détection locale répondant « eau », déclencher un clic ;
      compter les requêtes `GetFeature` portant `LIMTM` vers
      `services.data.shom.fr`.
    - Attendu : **zéro** requête — le trait terre-mer n'est consulté que sur
      un verdict « terre ». Ne pas compter les tuiles « informations
      portuaires », servies par le même domaine.
    - Vérification : exécution (Chromium headless, interception réseau).

13. **Repli prudent si le Shom est indisponible (v2.14)**
    - Action : faire répondre le service en erreur (HTTP 500) ou le laisser
      dépasser le délai, puis cliquer sur un point d'estran avec une
      détection locale répondant « terre ».
    - Attendu : l'avertissement « Attention, vous êtes à terre. » est
      **maintenu** — comportement d'avant la v2.14. Un échec du service ne
      doit jamais laisser passer un clic qui aurait été refusé auparavant, ni
      bloquer l'interface.
    - Vérification : exécution (Chromium headless).

14. **Jeton de clic : c'est le dernier clic qui décide (v2.14)**
    - Action : déclencher deux clics coup sur coup, le premier sur un point
      terrestre, le second sur un point d'estran, sans attendre la réponse du
      premier.
    - Attendu : l'état final est celui du **second** clic (avertissement
      levé) ; la réponse du premier est abandonnée par le test
      `jeton !== jetonClic`. Vérifier aussi la présence de la même garde
      après l'attente `interrogerAPB`.
    - Vérification : exécution (Chromium headless) + lecture du code.

15. **Citation Shom-IGN présente dans l'attribution (v2.14)**
    - Action : charger la carte et lire le contenu de
      `.maplibregl-ctrl-attrib-inner`.
    - Attendu : la mention contient « Shom-IGN, 2021 », le lien
      `10.17183/LIMTM` et la clause « non certifié pour la navigation ». La
      couche n'étant pas affichée, cette mention vient de
      `attributionControl.customAttribution` et non d'une source de tuiles :
      elle disparaîtrait silencieusement si cette option était retirée.
    - Vérification : exécution (Chromium headless).

16. **Table des libellés de nature de fond (v2.15)**
    - Action : lire `NATURES_FOND` dans `index.html`.
    - Attendu : 24 codes, chacun associé à un libellé et à l'une des quatre
      familles `sable`, `vase`, `graviers`, `dur`. Les libellés proviennent de la
      légende officielle du service (`GetLegendGraphic`), **pas d'une déduction** :
      la correspondance a été établie le 12/10/2026 en comparant, pour chaque
      code, la couleur rendue par le WMS au point à celle de la pastille de
      légende — 23 correspondances exactes. Seul `NFSFC` est déduit.
    - **Si un libellé est modifié, refaire la vérification par la couleur**, ne
      pas se fier au schéma de nommage : `NFC` (Cailloutis) et `NFGV` (Graviers
      envasés) ont failli être confondus lors de l'établissement de la table.
    - Vérification : lecture du code, et re-test de couleur en cas de doute.

17. **Les trois cas de réponse sont bien distincts (v2.15)**
    - Action : lire `interrogerNatureFond` et `blocNatureFond`.
    - Attendu : un polygone trouvé → `{libelle, famille}` ; aucun polygone **ou
      code inconnu** → `{absent:true}` ; service en erreur, délai dépassé ou
      exception → `null`. Et côté affichage : libellé + conseil, « à vérifier »,
      ou **rien du tout** respectivement. Un `null` ne doit jamais produire de
      message d'erreur visible.
    - Vérification : lecture du code + exécution (tests 19 à 21).

18. **La nature du fond n'est demandée que si le mouillage n'est pas interdit (v2.15)**
    - Action : cliquer à terre (confirmé par le trait terre-mer), en cultures
      marines, en APB, puis sur un port et une ZMEL ; compter les requêtes
      `GetFeature` portant `natures_fond`.
    - Attendu : **zéro** requête dans tous ces cas. La couche n'est interrogée que
      sur la branche « clic sur l'eau, hors interdiction ».
    - Vérification : exécution (Chromium headless, interception réseau).

19. **Fond cartographié : libellé, conseil, lien et rappel herbiers (v2.15)**
    - Action : réponse `typelem = NFS`, puis `NFRoche`.
    - Attendu : « Nature du fond : Sables (Shom) » avec le conseil de la famille
      `sable` (« Idéal pour mouiller… ») et le lien « Voir les bonnes pratiques
      d'ancrage sur fond sableux » ; « Nature du fond : Roche (Shom) » avec le
      conseil `dur`. Dans les deux cas : lien vers la page « Bien mouiller » et la
      phrase « Cette carte ne représente pas les herbiers ».
    - Attendu aussi : **aucune appréciation de tenue d'ancre** dans les textes de
      `CONSEIL_FOND` — le produit n'est pas certifié pour la navigation.
    - Vérification : exécution (Chromium headless) + relecture des libellés.

20. **Fond non cartographié : message explicite, jamais un silence (v2.15)**
    - Action : réponse sans aucun objet, puis réponse avec un `typelem` inconnu.
    - Attendu, dans les deux cas : « Nature du fond : à vérifier. Le fond marin
      n'est pas cartographié à cet endroit : vérifiez-le sur place pour décider de
      votre dispositif d'ancrage. » Le code brut inconnu ne doit **jamais**
      apparaître à l'écran.
    - Vérification : exécution (Chromium headless).
    - **Test de non-régression prioritaire** : c'est le cas majoritaire dans les
      Côtes-d'Armor (3 % de couverture), l'un des territoires pilotes.

21. **Service indisponible : aucun bloc affiché (v2.15)**
    - Action : faire répondre le service en erreur (HTTP 500) ou dépasser le délai.
    - Attendu : le bloc environnement ne contient **aucune** mention « Nature du
      fond », et aucun message d'erreur. Le reste du clic est inchangé.
    - Vérification : exécution (Chromium headless).

22. **Aucune latence ajoutée au clic (v2.15)**
    - Action : lire le `Promise.all` du gestionnaire de clic.
    - Attendu : `interrogerNatureFond` est lancée **en parallèle** de
      `interrogerZonesProtegees`, jamais à la suite ; la garde
      `jeton !== jetonClic` est présente après l'attente.
    - Vérification : lecture du code + observation visuelle.

23. **Couverture réelle de la couche, par territoire pilote (v2.15)**
    - Action : tirer 30 points en mer au hasard dans chaque territoire pilote
      (via le trait terre-mer) et mesurer le taux de réponse de la couche.
    - Attendu, mesuré le 12/10/2026 : Morbihan 100 %, Var 97 %, Finistère 87 %,
      Ille-et-Vilaine 27 %, Côtes-d'Armor 3 %. **Un écart important à ces valeurs
      signale soit une panne du service, soit une mise à jour du produit** — dans
      le second cas, revérifier aussi la table des libellés (test 16).
    - Vérification : exécution réelle contre `services.data.shom.fr`, depuis un
      navigateur (le conteneur d'exécution de Claude n'a pas accès à ce domaine).

24. **La terre sans objet est bien conclue « terre » (v2.17)**
    - Action : lire la fin de `estSurLEau`.
    - Attendu : la fonction se termine par
      `return mapTerrain.areTilesLoaded() ? false : null;` — **`false`**, pas
      `null`, quand les tuiles sont chargées. Un `null` dans cette branche est
      la régression exacte corrigée en v2.17 : il laisse passer tout point
      terrestre sans objet au pixel. Vérifier aussi que les deux branches du
      ternaire sont bien distinctes (la v2.16 écrivait `? null : null`).
    - Vérification : lecture du code.
    - **Test de non-régression prioritaire.**

25. **Ordre des tests dans `estSurLEau` (v2.17)**
    - Action : lire le corps de `estSurLEau`.
    - Attendu, dans cet ordre : (1) objet `TERRE` → `false` ; (2) objet `EAU`
      (`/^hydro_/`) → `true` ; (3) couleur `EAU_SIMPLE` → `true` ; (4) défaut
      selon `areTilesLoaded`. L'objet terrestre doit rester **prioritaire** sur
      l'objet d'eau : l'estran porte les deux, et doit partir à l'arbitrage du
      Shom plutôt qu'être conclu localement (v2.14).
    - Vérification : lecture du code.

26. **Points de contrôle de la détection locale (v2.17)**
    - Action : dans un navigateur, caler la carte sur chaque point puis appeler
      `estSurLEau({lng, lat})` une fois `mapTerrain.areTilesLoaded()` vrai.
    - Attendu (relevés le 13/10/2026) :

      | Point | Objets au point | Couleur | `estSurLEau` |
      |---|---|---|---|
      | Mer, Manche (-0,40 / 49,50), zooms 6 à 14 | `hydro_surf` | `rgb(151,205,213)` | `true` |
      | Estran, baie de Somme (1,61 / 50,22) | `hydro_surf` + `ocs_` | `rgb(192,229,219)` | `false` → Shom |
      | Champ au sud de Caen (-0,022765 / 49,095841) | aucun | `rgb(240,240,237)` | `false` |
      | Cap Blanc-Nez (1,762662 / 50,930565) | aucun | `rgb(240,240,237)` | `false` |
      | Bourg de Camaret (-4,5920 / 48,2795) | aucun | `rgb(240,240,237)` | `false` |

    - Vérification : exécution en navigateur (console).
    - **Test de non-régression prioritaire** : les deux points signalés par
      Nicolas le 13/10/2026 (champ au sud de Caen, cap Blanc-Nez) renvoyaient
      `null` à tous les zooms de 6 à 16 avant la v2.17.

27. **Garde-fou de couverture du trait terre-mer (v2.17)**
    - Action : lire `interrogerTraitTerreMer`.
    - Attendu : **deux** requêtes lancées par `Promise.all`, partageant le même
      `AbortController` et le même délai — `INTERSECTS(geom, point)` et
      `DWITHIN(geom, point, CONFIG.rayonCouvertureShom, kilometers)`. Un objet
      au point → `surDPM` faux. Zéro au point mais des objets autour → `surDPM`
      vrai. Zéro au point **et** zéro autour → `null` (hors couverture, repli
      prudent), jamais `surDPM` vrai.
    - Vérification : lecture du code.

28. **Couverture départementale de la couche et calibrage du rayon (v2.17, recalibré le 14/10/2026)**
    - Action : interroger le service en réel, au point puis à 5, 10, 20, 30 et
      50 km, sur des villes de l'intérieur **et sur des points de mer éloignés
      du rivage** (c'est ce second jeu qui manquait au calibrage du 13/10/2026).
    - Attendu (relevés le 14/10/2026, nombre d'objets) :

      | Point | 5 km | 10 km | 20 km | 30 km | 50 km |
      |---|---|---|---|---|---|
      | Large de Dunkerque | 0 | 0 | 1 | 1 | 1 |
      | Baie de Somme, nord de la baie du Mont-Saint-Michel | 0 | 1 | 1 | 1 | 1 |
      | Centre baie du MSM, rade de Brest, golfe du Morbihan, Arcachon | 1 | 1 | 1 | 1 | 1 |
      | Niort (79) | 0 | 1 | 1 | 1 | 1 |
      | Argentan (61), Laval (53) | 0 | 0 | 1 | 1 | 1 |
      | Alençon (61), Angers (49), Chartres (28) | 0 | 0 | 0 | 0 | 1 |
      | Paris, Lyon, Le Mans (72), Poitiers (86) | 0 | 0 | 0 | 0 | 0 |

    - Attendu aussi : la couche couvre **entièrement** les départements
      littoraux, jusqu'à leur limite intérieure — Vire, Falaise et Lisieux (14),
      Évreux (27) et Rennes (35) renvoient 1 objet.
    - Conclusion à retrouver : **aucun rayon ne sépare les deux cas.** La mer en
      exige au moins 20 km, les villes de l'intérieur moins de 10. 20 km est
      retenu sur la conséquence (ne jamais bloquer une étendue d'eau légitime),
      et non sur une séparation nette qui n'existe pas. **Si
      `CONFIG.rayonCouvertureShom` est modifié, ce tableau doit être rejoué, et
      le test 30 avec.**
    - Vérification : exécution réelle contre `services.data.shom.fr`, depuis un
      navigateur (le conteneur d'exécution de Claude n'a pas accès à ce domaine).

29. **Scénarios de bout en bout terre/mer (v2.17)**
    - Action : pour chaque point, caler la carte, appeler `estSurLEau` puis,
      si le verdict est `false`, `interrogerTraitTerreMer`, et conclure comme
      le fait le gestionnaire de clic.
    - Attendu (20/20 le 13/10/2026, latence Shom 28 à 124 ms) :
      - **Avertissement « à terre »** : champ au sud de Caen (zoom 13), cap
        Blanc-Nez (zooms 8 et 15), bourg de Camaret, plage de Ouistreham, dune
        de Lacanau, Argentan (61), Laval (53), Niort (79), Paris, Lyon.
      - **Clic autorisé** : anse de Pen Hat, Manche (zooms 6 et 10), mer à 1 km
        de Ouistreham, estran du Mont-Saint-Michel, estran de la baie de Somme,
        rade de Brest, golfe du Morbihan, Méditerranée au large d'Hyères.
    - Attendu aussi : les clics autorisés en pleine eau (Manche, rade de Brest,
      Méditerranée) sont conclus **localement**, sans aucun appel au Shom.
    - Vérification : exécution en navigateur (console + onglet réseau).
    - **Test de non-régression prioritaire.**

30. **Larges estrans : aucun faux « à terre » (correctif du 14/10/2026)**
    - Action : tirer 30 points au hasard dans la baie du Mont-Saint-Michel
      (latitude 48,62 à 48,70 ; longitude -1,82 à -1,50) et appeler
      `interrogerTraitTerreMer` sur chacun.
    - Attendu : **aucun `null`**. Les points réellement terrestres (rive, polders,
      abords du Mont) renvoient `surDPM` faux avec leur `numdep` ; tous les
      autres renvoient `surDPM` vrai. Relevé du 14/10/2026 : 29 « mer », 1
      « terre » légitime (48,6220 / -1,5274, `numdep` = 50), 0 `null`.
    - **Test de non-régression prioritaire** : avec le rayon de 5 km du
      13/10/2026, le même tirage donnait **8 `null` sur 24** — soit autant de
      faux « vous êtes à terre » en plein estran, signalés par Nicolas le
      14/10/2026. Un `null` qui réapparaît ici signale un rayon de nouveau trop
      court, pas une panne du service : le vérifier en rejouant le test 28.
    - Vérification : exécution en navigateur (console).

31. **Baies et estuaires larges : clic autorisé (correctif du 14/10/2026)**
    - Action : rejouer les scénarios de bout en bout (test 29) sur des étendues
      d'eau éloignées du rivage.
    - Attendu, tous « clic autorisé » : large de Dunkerque, baie de Somme,
      nord et centre de la baie du Mont-Saint-Michel, bassin d'Arcachon, rade de
      Brest, golfe du Morbihan, Méditerranée au large d'Hyères, anse de Pen Hat,
      mer à 1 km de Ouistreham.
    - Attendu aussi, tous « avertissement à terre » : champ au sud de Caen, cap
      Blanc-Nez, bourg de Camaret, plage de Ouistreham, dune de Lacanau, Paris,
      Lyon, Le Mans, Chartres, Angers, Alençon.
    - Relevé du 14/10/2026 : 23/23.
    - Vérification : exécution en navigateur (console).

---

## 2. Fond de carte *(colonne de droite depuis la v2.36 — l'ancien `MapSelectorControl` est retiré)*

1. **Fonds limités à Simple et Aérienne**
   - Action : lire `const FONDS = [...]` dans `index.html`.
   - Attendu : `['simple', 'aerial']`.
   - Vérification : lecture du code.

2. **Plus de sélecteur flottant**
   - Action : chercher `MapSelectorControl` dans les appels `map.addControl`.
   - Attendu : aucun appel ; dans le DOM, ni `.cartefacile-btn-icon--stack` ni `.cartefacile-ctrl-map-selector-panel`.
   - Vérification : lecture du code, puis §18.2.

3. **Contenu et comportement** : voir §18.2 et §18.3.

---

## 3. Couche « à venir » (zone de baignade / zone réglementaire) et couche APB

1. **Marquage en configuration**
   - Action : lire l'entrée `restrictions_diverses` dans `COUCHES`.
   - Attendu : `aVenir: true`, `label` = « Zone de baignade / zone
     réglementaire » (sans « APB » depuis la v1.8), avec une note commençant
     par « À venir : ».
   - Vérification : lecture du code.

2. **Aucun chargement pour cette couche**
   - Action : lire le début de la boucle `for (const c of COUCHES)`.
   - Attendu : `if (c.aVenir) continue;` avant toute autre logique — ni
     `fetch`, ni `map.addSource`, ni `map.addLayer`, ni écouteur de
     changement sur la case à cocher pour cette entrée.
   - Vérification : lecture du code.

3. **Rendu grisé dans le panneau**
   - Action : lire le template du panneau « Couches » (« Couches affichées » avant la v2.52).
   - Attendu : pour une entrée `aVenir`, la case est `disabled` et non
     précochée, la classe `layer-item--a-venir` est appliquée, et un
     `<p class="layer-note--a-venir">À venir</p>` suit l'item — pas de
     `<span class="layer-status">` pour cette entrée.
   - Vérification : lecture du code.

4. **Test visuel : légende**
   - Action : ouvrir le panneau « Couches » (bouton pile, v2.52).
   - Attendu : une seule ligne « Zone de baignade / zone
     réglementaire » apparaît grisée, case décochée et désactivée, avec la
     mention « À VENIR » en dessous ; aucun ✓/✗/○/≈ n'apparaît pour cette
     ligne.
   - Vérification : visuelle.

4bis. **Couche APB (v1.8)**
   - Action : lire l'entrée `apb` dans `COUCHES` et le panneau « Couches
     affichées ».
   - Attendu : `groupe:'Protection de la nature'`, `tiles: WMTS('Patrinat_APB',
     'image/png')`, `visible:true`, `statut:'verifie'`, **pas** de `aVenir`.
     Dans la légende, la ligne « Arrêtés de protection de biotope (APB) »
     figure sous « Protection de la nature », case **cochée** par défaut et
     activable ; la décocher masque la couche (`apb-layer`), la recocher la
     réaffiche. Son statut ✓/✗ vient de `testerSource`.
   - Vérification : lecture du code, puis visuelle. Contrôle du service
     fait le 21/09/2026 dans un navigateur (`Patrinat_APB` dans le
     GetCapabilities WMTS, tuiles avec contenu au Morbihan, à Brest,
     Ajaccio, en Camargue). Reste à vérifier à l'œil dans la carte publiée :
     un statut ✗ ou une carte vide sur ces sites signale un problème de
     service.

5. **Parcs naturels marins, Aires marines protégées, Habitats sensibles :
   affichage normal rétabli (non-régression v1.2)**
   - Action : lire les entrées `pnm`, `amp`, `zosteres`, `posidonie`,
     `maerl`, `coralligene` dans `COUCHES` *(les quatre dernières depuis v2.39)*.
   - Attendu : **aucune** n'a `aVenir: true` ; elles sont
     chargées, cochables/décochables comme n'importe quelle autre couche.
   - Vérification : lecture du code — test de non-régression prioritaire,
     ce comportement a été introduit puis délibérément annulé le
     16 septembre 2026.

6. **Test visuel : PNM/AMP/posidonie cochables**
   - Action : ouvrir le panneau « Couches » (bouton pile, v2.52), cocher/décocher
     Parcs naturels marins, Aires marines protégées et les quatre couches
     « Habitats sensibles » *(v2.39)*.
   - Attendu : chaque couche apparaît/disparaît normalement sur la carte,
     aucune case n'est grisée ni désactivée pour ces lignes.
   - Vérification : visuelle.

---

## 4. Contenus textuels (libellés)

1. **Modale d'accueil en 4 étapes (v2.12)**
   - Action : lire `#guide-titre` et le gabarit injecté dans `#guide-corps`
     dans `index.html` ; puis l'ouvrir dans Chromium headless.
   - Attendu : titre « Choisir un emplacement de mouillage en 4 étapes » ;
     quatre `li.etape` numérotés 1 à 4, textes conformes au §3 « Étape 0 » de
     DOCUMENTATION_FONCTIONNELLE.md ; l'étape 2 porte la classe `verte` ;
     intertitre « Si aucun port ni ZMEL ne convient : » ; aucune mention de
     la longueur du navire ; plus aucun élément `.bifurcation` dans la modale.
   - Attendu (exécution) : le bouton `#guide-commencer` ferme la modale ;
     après un clic en mer, `#et-0` passe à `faite` (puce ✓) et `#et-1` à
     `encours` (puce 4) ; après copie des coordonnées, `#et-1` passe à `faite`.
   - Attendu (v2.13, non-régression) : après copie, un nouveau clic accepté
     ailleurs laisse `#et-0` `faite` mais remet `#et-1` à `encours` (puce 4) ;
     un clic refusé (cultures marines, ou APB simulé) remet `#et-0` à
     `encours` (puce 3) et `#et-1` à l'état neutre (puce 4).
   - Vérification : lecture du code + Chromium headless.

2. **Légende des habitats sensibles** *(revu en v2.39)*
   - Action : lire les `label` du groupe « Habitats sensibles » dans `COUCHES`.
   - Attendu : « Herbiers de zostères (2024) », « Herbiers de posidonie (2022) »,
     « Bancs de maërl (2024) », « Coralligène », dans cet ordre ; plus aucune
     mention de « Herbiers de posidonie et de zostère » ni de `sextant.ifremer.fr`.
   - Vérification : `test_habitats_chromium.js` (§20.1).

3. **Libellés du formulaire navire (bloc de proximité de la modale centrale depuis v2.5 ; colonne de droite en v2.3–v2.4 ; popup de coordonnées de v1.5 à v2.2)**
   - Action : rechercher les `<label>` du formulaire navire.
   - Attendu : **deux champs seulement** — « Longueur de mon navire (m) »
     (`in-loa`) et « Colonne d'eau à marée haute (m) » (`in-depth`). Le champ
     `in-scope` (« Longueur de la ligne de mouillage », menu 3× / 5× / 7×) a
     été retiré en v1.5 : aucune occurrence de `in-scope` ne doit subsister,
     ni dans le HTML, ni dans les écouteurs, ni dans `recalculer()`.
   - Vérification : lecture du code.

3bis. **Libellés v2.4 (25 sept. 2026)**
   - Action : rechercher dans `index.html` le texte de l'étape 2 de la modale
     d'accueil (`li.etape.verte`, depuis v2.12 ; `.bif-txt` auparavant), le `label`
     de l'entrée `aot` de `COUCHES` et les propriétés des entrées
     `natura_sic` / `natura_zps`.
   - Attendu : l'étape 2 contient « la moins dommageable pour les fonds
     marins » (v2.12 ; « écosystèmes marins » en v2.4) ; plus aucun élément ni
     règle CSS `.bifurcation` / `.bif-*` (plus aucune occurrence de « dommageable pour les
     herbiers ») ; label `aot` = « AOT de mouillage existantes et leur
     évitage » ; `natura_sic` et `natura_zps` restent deux entrées distinctes
     (labels inchangés), toutes deux `visible:true`.
   - Vérification : lecture du code (`grep`).

4. **Réserves naturelles nationales absentes**
   - Action : rechercher `rnn` et « Réserves naturelles nationales » dans
     `index.html`.
   - Attendu : aucune occurrence.
   - Vérification : lecture du code (`grep`).

---

## 5. Traitement unifié du clic sur la carte (v1.2)

1. **Panneau « Mon mouillage » supprimé**
   - Action : rechercher toute trace d'un panneau latéral dédié « Mon
     mouillage » distinct du popup de coordonnées.
   - Attendu : aucune occurrence. Depuis v2.5, `boatBlock` (injecté dans
     `#coords-popup`) porte le message de proximité, le formulaire et le
     résultat (voir §5.9ter) ; la colonne de droite ne contenait plus que
     « Couches affichées » (remplacée en v2.52 par les boutons « Fond de carte » et « Couches »).
   - Vérification : lecture du code (`grep`).

2. **Ordre de priorité de la cascade de clic**
   - Action : lire le corps du gestionnaire `map.on('click', async e =>
     {...})`.
   - Attendu : ports/ZMEL gérés par leurs écouteurs dédiés et retournent
     avant toute autre logique ; puis test `estSurLEau` (terre) ; puis test
     cultures marines (interdiction) ; puis, seulement sinon, pose du
     marqueur + appel à `interrogerZonesProtegees` + `afficherEnvironnement`.
   - Vérification : lecture du code.

3. **Cultures marines : popup d'interdiction**
   - Action : lire la branche « cultures marines » du gestionnaire de clic.
   - Attendu : popup teinte rouge, pas de marqueur posé, pas de coordonnées
     affichées, pas d'appel à `interrogerZonesProtegees`.
   - Vérification : lecture du code.

4. **Test visuel : clic en zone de cultures marines**
   - Action : cliquer dans une zone de `data/cultures-marines.geojson`.
   - Attendu : popup rouge d'interdiction, aucune coordonnée GPS affichée.
   - Vérification : visuelle.

4bis. **APB : vérification bloquante avant tout affichage (v2.0)**
   - Action : lire le gestionnaire de clic entre le test cultures marines et
     la pose du marqueur, et `interrogerAPB`.
   - Attendu : dès la sortie du test cultures marines (négatif), le marqueur
     précédent est retiré, `position` remis à `null`, les coordonnées
     masquées, et un message « Vérification de la zone… » s'affiche AVANT
     tout appel à `interrogerZonesProtegees`. `interrogerAPB` interroge
     `patrinat_apb:apb` (WFS Géoplateforme) avec le même filtre
     `INTERSECTS(geom,SRID=4326;POINT(lng lat))` que les autres couches
     (longitude d'abord), nom lu dans `nom_site`, délai 4000 ms ; en cas
     d'erreur ou de timeout, la fonction renvoie `[]` (pas d'exception
     propagée), donc le clic n'est jamais bloqué.
   - Vérification : lecture du code, puis test d'exécution avec `fetch`
     simulé (5 scénarios, en isolant `interrogerAPB` de `interrogerWFS`) :
     zone trouvée, aucune zone, panne HTTP, panne réseau, timeout à 4 s
     (vérifier que la durée mesurée est proche de 4000 ms et que le
     résultat est `[]`, pas une exception). Résultats du 22/09/2026 :
     5 scénarios sur 5 conformes.

4ter. **APB trouvé : popup d'interdiction, pas de marqueur (v2.0)**
   - Action : lire la branche `if (apb.length)` du gestionnaire de clic.
   - Attendu : popup rouge nommant l'arrêté (« Vous êtes dans un arrêté de
     protection de biotope — *nom*. »), la fonction retourne avant
     `coordsRow.style.display = ''` : ni marqueur, ni coordonnées, ni appel
     à `interrogerZonesProtegees`.
   - Vérification : lecture du code.

4quater. **Test réel : requête WFS sur un APB connu (22/09/2026, hors clic sur la carte)**
   - Action : interroger directement `patrinat_apb:apb` (même filtre que
     `interrogerAPB`) sur le point -2,6214 / 47,4112 (centre approximatif
     de l'APB « Ile Dumet et ses abords », Loire-Atlantique), depuis un
     navigateur, à l'origine du site publié (test CORS inclus).
   - Attendu : le nom « Ile Dumet et ses abords » est renvoyé.
   - À noter : un point pris exactement sur un sommet du contour de ce même
     APB n'a rien renvoyé lors du test — comportement déjà rencontré sur
     `znieff2_mer` en v1.9 ; ne pas utiliser un sommet comme point de test.
   - Résultat du 22/09/2026 : conforme (nom renvoyé, ~480 ms).
   - **Reste à faire :** reproduire ce test en cliquant réellement sur la
     carte publiée, une fois cette version déployée (ce test-ci interroge
     directement le service, pas le gestionnaire de clic complet).
   - Vérification : exécution réelle (partielle : service confirmé, clic
     réel sur la carte non encore testé).

5. **API Carto IGN : requête et timeout — codes de couche rétablis (21 sept. 2026)**
   - Action : lire `interrogerZonesProtegees(lngLat)`.
   - Attendu : appels parallèles vers `apicarto.ign.fr/api/nature/
     {natura-habitat,natura-oiseaux,znieff1,znieff2}` (codes testés en réel
     le 21 sept. 2026 ; `sic` et `zps` renvoient une 404 et ne doivent pas
     être utilisés) avec géométrie du
     point en paramètre `geom` ; chaque appel utilise `AbortController` avec
     un délai de 8000ms ; un échec ou timeout sur un endpoint n'empêche pas
     l'affichage du résultat des autres, ni l'affichage des coordonnées.
   - Vérification : lecture du code.

5bis. **Champ du nom de site — corrigé (21 sept. 2026)**
   - Action : lire la lecture de `f.properties` dans `interrogerZonesProtegees`.
   - Attendu : le champ lu est propre à chaque requête (`r.champ`) :
     `properties.sitename` pour `natura-habitat` et `natura-oiseaux`,
     `properties.nom` pour `znieff1` et `znieff2`.
   - Vérification : lecture du code, puis test d'exécution (voir 5quater).

5quater. **Test d'exécution de `interrogerZonesProtegees` sur le réseau réel (21 sept. 2026)**
   - Action : exécuter la fonction, avec le vrai service, depuis un navigateur
     (console ou navigateur Claude) aux points 6,40 / 43,00 ; 9,25 / 41,33 ;
     4,60 / 43,45 ; -3,10 / 47,50.
   - Attendu : Port-Cros → Natura 2000 « Rade d'Hyères » + « Iles d'Hyères »
     et ZNIEFF « ÎLE DE PORT-CROS ET DE BAGAUD » ; Lavezzi → « Iles Lavezzi,
     Bouches de Bonifacio » ; Beauduc → « Camargue » + deux ZNIEFF ;
     large de Quiberon → aucun résultat, `echec` à `false`.
   - À noter : `echec` peut passer à `true` sur les sites très étendus
     (Golfe du Morbihan, Lavezzi) si une réponse dépasse 8 secondes (le délai était de 4 secondes avant la v1.7 et coupait ces réponses).
   - Vérification : exécution réelle.

5sexies. **Repli WFS de la Géoplateforme (v1.9)**
   - Action : lire `interrogerWFS` et `interrogerZonesProtegees`.
   - Attendu : chaque requête porte `repli` (toutes les couches WFS) et
     `repliMer` (couches marines seulement : vide pour Natura 2000,
     `patrinat_znieff1_mer:znieff1_mer` / `patrinat_znieff2_mer:znieff2_mer`
     pour les ZNIEFF). Le WFS n'est appelé qu'après l'API Carto : avec
     `repli` et un délai de 6 s si l'API Carto a échoué, avec `repliMer` et
     4 s si elle a répondu sans rien. Filtre `INTERSECTS(geom,SRID=4326;
     POINT(lng lat))` (longitude d'abord), nom lu dans `nom_site`.
     `echec` n'est vrai que si l'API Carto ET tout le repli ont échoué ; un
     repli partiel est conservé (`Promise.allSettled`).
   - Vérification : lecture du code, puis **test d'exécution avec `fetch`
     simulé**, 6 scénarios (extraire le texte de `interrogerWFS` et
     `interrogerZonesProtegees`) :
     A. API Carto répond partout → 0 appel WFS ;
     B. API Carto en 404 partout, WFS répond → 6 appels WFS, noms Natura 2000
        + ZNIEFF, `echec:false` ;
     C. API Carto vide (Natura répond, ZNIEFF vide), WFS marin trouve →
        2 appels WFS, ZNIEFF renvoyée ;
     D. tout en panne → `echec:true` ;
     E. API Carto vide + WFS en panne → `echec:false`, 2 appels WFS ;
     F. API Carto en panne, WFS partiel (terre KO, mer OK) → résultat marin
        conservé, `echec:false`.
     Résultats du 21/09/2026 : 6 scénarios sur 6 conformes.
   - Test réseau réel (depuis le site publié, navigateur) : Port-Cros,
     Île Riou (43,1709 N / 5,3799 E), rade de Brest, large de Quiberon.
     Attendu : mêmes noms qu'en test 5quater ; Île Riou → ZNIEFF
     « ILE RIOU, ILOTS CONGLUÉ ET IMPÉRIAUX » ; Quiberon → rien, `echec`
     à `false`. Le 21/09/2026 : conforme sur les 4 points, en 2 à 8 s.

5ter. **Messages distincts Natura 2000 / ZNIEFF (17 sept. 2026)**
   - Action : lire le bloc `blocsZones` dans le gestionnaire de clic.
   - Attendu : un message Natura 2000 (depuis v2.4, texte exact : « Cet
     emplacement se situe dans un site Natura 2000. Une étude d'incidence va
     être réalisée suite à votre demande. Nom de la zone à reporter dans le
     formulaire de demande : {noms} » ; plus aucune mention d'« évaluation
     environnementale ») apparaît uniquement si `natura.length`, listant les noms de
     sites ; un message ZNIEFF distinct, générique (aucun nom ni type
     affiché, recommandation de pratiques de mouillage durables) apparaît
     uniquement si `znieff.length` ; les deux peuvent s'afficher ensemble
     si le point relève des deux à la fois.
   - Vérification : lecture du code.

5septies. **Repli — mention retirée pour l'APB (v2.0)**
   - Action : lire `MENTION_NON_DETECTABLES`.
   - Attendu : la liste ne cite plus l'APB (seulement parcs naturels
     marins, aires marines protégées, herbiers, zones de baignade, zones
     réglementaires) : l'APB a désormais sa propre vérification (voir
     4bis-4quater), ce n'est plus une couche « non détectable ».
   - Vérification : lecture du code.

6. **Test visuel : zone Natura 2000/ZNIEFF détectée**
   - Action : cliquer sur l'eau à un endroit couvert par une zone Natura
     2000 ou ZNIEFF connue.
   - Attendu : popup affichant le(s) nom(s) de zone Natura 2000
     après un court délai (`sitename` pour Natura 2000), teinte neutre/orange ; message ZNIEFF sans nom
     ni type si la zone est une ZNIEFF plutôt qu'un site Natura 2000.
   - Vérification : visuelle (nécessite un accès réseau à apicarto.ign.fr,
     via le navigateur Claude ou le navigateur de l'utilisateur — bloqué
     depuis le bac à sable serveur, voir note technique cartographie). Non
     exécuté dans cet environnement lors de la correction du 17 septembre
     2026 — à faire en conditions réelles avant déploiement.

7. **Test visuel : aucune zone détectée**
   - Action : cliquer sur l'eau hors de toute zone Natura 2000/ZNIEFF
     connue, à plus de 100 m de toute AOT.
   - Attendu : popup vert « pas de contre-indication identifiée », mention
     rappelant les couches non détectables (PNM, AMP, herbiers, APB,
     baignade, zone réglementaire), coordonnées GPS affichées, aucun
     formulaire navire.
   - Vérification : visuelle.

8. **Test visuel : repli en cas d'échec réseau**
   - Action : couper ou simuler l'indisponibilité de `apicarto.ign.fr`
     (ex. via le mode hors-ligne des outils de développement), puis
     cliquer sur l'eau.
   - Attendu : le repli WFS prend le relais (v1.9), les zones s'affichent ;
     l'état de secours (interrogation indisponible) n'apparaît que si
     `data.geopf.fr` est aussi coupé, sans bloquer l'affichage des
     coordonnées GPS.
   - Vérification : visuelle.

9. **Formulaire navire conditionnel (gate 100 m) — désormais silencieux (v1.5)**
   - Action : lire la variable/logique `formNavireRequis` et son usage dans
     `recalculer()` (depuis v2.12, `majEtapes()` ne l'utilise plus).
   - Attendu : `formNavireRequis` vrai seulement si `distanceM` entre le point
     cliqué et l'AOT existante la plus proche est `< 100`; si faux,
     `boatBlock` reste masqué et `recalculer()` retourne un état vide sans
     erreur. **La condition ne fait plus intervenir `aotVisibles`** : la
     vérification est silencieuse, indépendante de la case « AOT de mouillage existantes »
     (DOCUMENTATION_FONCTIONNELLE.md §4.0, C6).
   - Vérification : lecture du code.

9bis. **Recherche de chevauchement toujours effectuée (v1.5)**
   - Action : lire le calcul de `conflits` dans `recalculer()`.
   - Attendu : le filtre sur `aotPositions` est appliqué inconditionnellement.
     La branche « Les AOT existantes sont masquées : aucune recherche de
     recoupement n'est effectuée » a été supprimée et ne doit plus apparaître
     nulle part dans le fichier.
   - Vérification : lecture du code.

9ter. **Formulaire replié dans le bloc de proximité (v2.7, remplace le sous-bloc fixe v2.5)**
   - Action : lire `boatBlock.innerHTML` et `recalculer()` ; rechercher
     `evitagePanel`, `evitage-panel`, `out-rayon`, `out-conflict`,
     `proximite-intro`.
   - Attendu : `boatBlock` contient un seul bloc `#proximite-block`
     (`.jaune-box` au départ), avec dans l'ordre : `.proximite-header`
     (`#proximite-msg` + bouton `#proximite-toggle`, `hidden` au départ) puis
     `#proximite-detail` (deux `.champ-ligne` — `in-loa` puis `in-depth`,
     **sans** attribut `value`, placeholder « à saisir » — et `#note-colonne`).
     Aucune occurrence de `evitagePanel`, `evitage-panel`, `out-rayon`,
     `out-conflict`, `proximite-intro` hors commentaires d'historique. Dans
     `recalculer()`, sans saisie complète, `#proximite-msg` porte le texte
     « D'autres mouillages… », `#proximite-toggle` reste `hidden`,
     `#proximite-detail` reste visible. Aucune occurrence de
     `rappel-filtre-aot`, `chapeau-evitage`, « Renseignez la longueur ».
   - Vérification : lecture du code (`grep`).

9ter-bis. **Repli automatique différé par minuteur, réarmé à chaque frappe (v2.8, remplace le mécanisme au blur v2.7)**
   - Action : lire `proximiteComplete`, `repliTimer`, `replierAuto`, la fin de
     `recalculer()` (branche « calcul fait »), et l'écouteur `click` de
     `#proximite-toggle`. Vérifier qu'aucune occurrence de `replierAuBlur` ni
     d'écouteur `focusout` sur `#proximite-detail` ne subsiste.
   - Attendu : dès que le calcul se complète, `toggle.hidden` passe à `false`
     et, si `replierAuto` est vrai, un `setTimeout` de 700 ms
     (`repliTimer`) est armé pour replier `#proximite-detail` — annulé et
     réarmé (`clearTimeout` puis nouveau `setTimeout`) à **chaque** appel de
     `recalculer()` suivant (donc à chaque frappe dans `in-loa`/`in-depth`),
     si bien qu'il ne se déclenche jamais en pleine saisie, seulement après
     une pause. Le clic sur `#proximite-toggle` annule le minuteur en cours
     (`clearTimeout`) et, s'il **ouvre** le détail, passe `replierAuto` à
     `false` (plus de repli automatique tant que le point n'a pas changé).
     Un nouveau clic sur la carte (nouvelle position) ou la fermeture du
     popup réinitialisent `replierAuto` à `true` et annulent tout minuteur en
     cours.
   - Vérification : lecture du code + navigateur headless (§20).

9ter-bis. **Bloc environnement réduit à une ligne si mouillage proche (v2.5)**
   - Action : lire `afficherEnvironnement(html, teinte, titreCompact)` et ses
     appels en fin de gestionnaire de clic.
   - Attendu : sans `titreCompact`, `envBlock.innerHTML = html` (comportement
     inchangé). Avec `titreCompact` : `.env-ligne` (titre `.env-ligne-titre` +
     bouton `.env-toggle` « Détails ▾ », `aria-expanded="false"`) puis
     `.env-detail` **`hidden`** contenant `html` ; le clic sur le bouton bascule
     `hidden`, `aria-expanded` et le libellé (« Masquer ▴ »). `titreCompact`
     n'est passé que si `formNavireRequis` : vert « Aucune zone bloquante
     détectée sur cet emplacement. » (détail = `MENTION_NON_DETECTABLES`) ;
     neutre « Emplacement situé en site Natura 2000. » / « … en ZNIEFF. » /
     « … en site Natura 2000 et en ZNIEFF. » (détail = messages complets C5).
     Le cas « service injoignable » n'est jamais réduit. Hors proximité, texte
     vert d'origine « Pas de contre-indication détectée automatiquement sur
     cette zone. ».
   - Vérification : lecture du code + navigateur headless (§17).

9quater. **Calcul « fait » = deux champs renseignés (v2.3)**
   - Action : lire `lireSaisieEvitage()`.
   - Attendu : renvoie `null` si l'un des deux champs est vide, non numérique
     ou ≤ 0 ; sinon `{loa, prof, r}` avec `r = rayonEvitage(loa, prof)`. Aucun
     repli sur `CONFIG.profondeurDefaut` pour la saisie usager.
   - Vérification : lecture du code + exécution en navigateur (§16).

9quinquies. **Estimation de la colonne d'eau (v2.6) — lecture du code**
   - Action : lire `chargerPortsRAM`, `profondeurEMODnet`, `estimerColonneEau`,
     `lancerEstimationColonne`, l'écouteur `input` de `in-depth`, et
     `fermerPopupCoordonnees` ; lire `data/ram-ports.json`.
   - Attendu : `colonne = port.h − avg` (avg EMODnet, négatif sous l'eau),
     arrondi à 0,1 ; port = plus proche par `distanceM` ; `null` si `avg`
     absent, table vide ou colonne < `CONFIG.colonneMin` ; délai
     `CONFIG.delaiProfondeur` via `AbortController` ; lancée seulement si
     `formNavireRequis` ; `jetonEstimation` incrémenté à chaque clic et à la
     fermeture (réponse périmée ignorée) ; `colonneAuto` repasse à `false` à
     la première saisie manuelle. `data/ram-ports.json` : JSON valide, 214
     ports, colonnes `site, lat, lon, h, ref`, `ref` ∈ {PMVE-PBMA, PHMA-NM} ;
     sommes de contrôle à l'extraction : Σh = 1242,23, Σlat = 10083,1747,
     Σlon = −151,7266.
   - Vérification : lecture du code + parse JSON (Python/Node).

10. **Test visuel : clic à moins de 100 m d'une AOT (v2.3)**
    - Action : cliquer sur l'eau à proximité immédiate (< 100 m) d'une AOT
      existante (`data/aot-existantes.geojson`), champs vides.
    - Attendu *(v2.5)* : bloc environnement sur une ligne avec « Détails ▾ » ;
      bloc orange (message en gras, consigne, deux champs) ; rien dessous ;
      colonne de droite inchangée. À la saisie des deux champs : message
      vert/rouge sous le bloc orange, cercle tracé. Même comportement
      **couche AOT décochée** (vérification silencieuse).
    - Vérification : visuelle ou navigateur headless (§16).

11. **Test visuel : clic à plus de 100 m de toute AOT**
    - Action : cliquer sur l'eau loin (> 100 m) de toute AOT existante.
    - Attendu : aucun message d'évitage (`boatBlock` masqué), colonne de
      droite inchangée ; seules les coordonnées et le bloc environnement
      **complet** (non réduit, sans bouton « Détails ») sont affichées.
    - Vérification : visuelle.

12. **Modales Port et ZMEL conservées (pas de popup)**
    - *v2.58 : `modalePort` est retiré avec les ports fictifs ; la fenêtre
      d'un port est désormais `modaleZonePort(z)` (« Zone portuaire : {nom} »,
      §29). Le reste du test vaut pour `modaleZmel` et `modaleZonePort`.*
    - Action : lire `modalePort(p)` et `modaleZmel(z)`.
    - Attendu : ces deux cas utilisent toujours la modale existante (pas le
      nouveau système de popup non bloquant). **La phrase « Pas d'AOT
      individuel sur cette zone » a été supprimée des deux modales en v1.5**
      et ne doit plus apparaître nulle part dans le fichier (elle a également
      été retirée du cas cultures marines). Titres attendus :
      « Port de plaisance : {nom} — Commune :{commune} » (inchangé) et,
      *(v2.9)* « Zone de mouillages et d'équipements légers :
      {nom_zmel} - {lieu_dit_s} - {commune} » (parties vides ou identiques à
      `nom_zmel` omises) ; ouvertures « Vous êtes dans un bassin portuaire
      qui… » et « Vous êtes sur une ZMEL qui… ».
    - Vérification : lecture du code, plus test d'exécution des deux fonctions
      (voir §6.1ter).

13. **Données ZMEL — vraies données branchées (v2.9 conversion, v2.10 branchement)**
    - Action : lire `data/zmel.geojson` (source active de la couche `zmel`
      dans `COUCHES`), `data/zmel-reel.geojson` (copie de référence,
      identique depuis v2.10), `SECOURS['data/zmel.geojson']`, et le rendu
      dans `modaleZmel`.
    - Attendu : `data/zmel.geojson` est un GeoJSON valide de 701 features (v2.56 ; 647 auparavant) en
      WGS84 (coordonnées en degrés, pas en mètres Lambert-93), champs
      `nom_zmel`, `lieu_dit_s`, `commune`, `nb_postes_` (capacité totale, en
      texte), identique à `data/zmel-reel.geojson`. `SECOURS` contient 3
      vraies ZMEL (Étel, Anse du Croûton, Baie de L'Île-Rousse), plus aucune
      trace d'« EXEMPLE FICTIF ». `modaleZmel` continue d'accepter en repli
      l'ancien schéma (`nom`/`nom_commune`/`nb_postes`) — non testable en
      direct (plus aucun fichier ne l'utilise) mais le code doit le
      conserver, au cas où un fichier territorial pas encore migré
      l'utiliserait.
    - Vérification : lecture du code + parse JSON de `data/zmel.geojson` +
      navigateur headless servi en HTTP réel (voir §22, le `fetch` d'un
      fichier local échoue silencieusement en `file://` dans Chromium).

14. **Fermeture explicite du popup de coordonnées (v2.1)**
    - Action : lire le bouton `#coords-fermer` (HTML), son style CSS, et la
      fonction `fermerPopupCoordonnees()` ainsi que ses deux appelants
      (écouteur `click` sur `#coords-fermer`, écouteur `keydown` document
      filtré sur `Escape` et `popup.classList.contains('visible')`).
    - Attendu : `fermerPopupCoordonnees()` retire le marqueur
      (`marker.remove(); marker = null;`), vide `position`, vide
      ~~`in-loa`~~ (**v2.3 : ne vide plus les champs du calcul
      d'évitage**, qui sont conservés), remet `copieFaite` à
      `false` et le bouton « Copier » à son état initial, masque
      `coordsRow`/`coordsLabel`/`boatBlock`, vide le bloc environnement
      (`afficherEnvironnement('', '')`), retire la classe `visible` (et
      `info`/`alerte`/`terre`) de `#coords-popup`, puis appelle
      `recalculer()` — qui, avec `position` à `null`, vide à son tour le
      cercle d'évitage (`mon-cercle`). L'écouteur Échap ne doit agir que si
      le popup est visible (pas d'effet, pas d'erreur, si on appuie sur
      Échap hors contexte). Aucun écouteur de clic en dehors du popup n'est
      attendu ici (décision assumée — voir §4.2 de
      `DOCUMENTATION_FONCTIONNELLE.md` : un clic ailleurs sur l'eau
      sélectionne un nouveau point via le gestionnaire `map.on('click', ...)`
      existant, il ne doit pas être réinterprété comme une fermeture).
    - Vérification : lecture du code, puis test d'exécution réelle du script
      en Node.js (voir §6.2) pour confirmer l'absence d'erreur d'ordre
      d'initialisation introduite par ce bloc.
    - **Non vérifié en conditions réelles** (clic sur le bouton, Échap, sur
      la carte publiée dans un vrai navigateur) : aucun navigateur
      disponible dans cette session.

15. **Allègement du contenu du formulaire d'évitage (v2.2) — textes remplacés en v2.3 (voir §16)**
    - *v2.3 : le chapeau, le disclaimer et les libellés « chevauche… » /
      « ne semble pas chevaucher… » ont disparu ; les sous-points ci-dessous
      ne valent plus que pour `#out-radius`/`.result-box` (toujours absents) et
      pour `messagePopup('', null)` (toujours appelé).*
    - Action : lire le gabarit `boatBlock.innerHTML` (chapeau, champs, disclaimer)
      et la fin de `recalculer()` (construction de `zone.innerHTML` et l'appel
      `messagePopup('', null)` qui suit).
    - Attendu :
      - le chapeau « D'autres mouillages sont enregistrés à proximité… » est un
        `<p class="chapeau-evitage">`, sans classe `jaune-box` ni style encadré ;
      - `#out-radius` et la classe `.result-box` n'existent plus nulle part dans
        le fichier (recherche `grep` de ces deux chaînes : aucune occurrence hors
        commentaires d'historique) ;
      - avec un rayon calculé de 38 m et au moins un conflit détecté, `zone.innerHTML`
        vaut exactement (aux espaces/retours à la ligne près) : « Le rayon d'évitage
        de votre navire, estimé à **38 m**, chevauche le rayon d'évitage estimé
        d'autres navires. Veuillez vérifier sur site ou modifier l'emplacement par
        précaution. », dans une `<div class="evitage-resultat chevauche">` ;
      - sans conflit, même gabarit avec « … ne semble pas chevaucher d'autres rayons
        d'évitage. » et la classe `.libre` ;
      - le paragraphe `.disclaimer` du formulaire vaut « Estimation indicative : le
        rayon d'évitage ne remplace pas une vérification sur place. » ;
      - `messagePopup('', null)` est appelé juste après la construction du bloc
        fusionné, dans les deux branches (`saisi` faux et vrai) — le hint
        (`#coords-hint`) ne doit plus contenir de texte lié à l'évitage.
    - Vérification : lecture du code ; test d'exécution isolé du gabarit du bloc
      fusionné avec `rArrondi = 38` (Node.js, comparaison de chaîne normalisée) ;
      test de non-régression : recherche `grep -n "out-radius\|result-box"` dans
      `index.html`, ne doit renvoyer que des commentaires (pas de code actif).
    - **Non vérifié en conditions réelles** : aucun navigateur disponible dans
      cette session pour confirmer visuellement le rendu (couleurs, alignement).

16. **Dissociation message / calcul du rayon d'évitage — scénario complet (v2.3) — REMPLACÉ par §17 en v2.5 (ne plus exécuter tel quel : `#evitage-panel` et `#out-rayon` n'existent plus)**
    - Action : servir le dossier en local (`python3 -m http.server`), ouvrir
      `index.html` dans Chromium headless (Playwright), fermer le guide, puis
      simuler les clics avec `map.fire('click', {lngLat, point:
      map.project(...)})` (les variables globales du script — `map`,
      `aotPositions`, `distanceM`, `fermerPopupCoordonnees`, `replier` — sont
      accessibles via `page.evaluate`). Le bloc « Calcul rayon d'évitage »
      doit être déplié avant de remplir ses champs.
    - Attendu, dans l'ordre :
      1. au chargement : `#layer-panel` ouvert, `#evitage-panel` replié,
         `in-depth` vide, `#out-rayon` vide ;
      2. clic à ~30 m d'une AOT, champs vides : `.jaune-box` « D'autres
         mouillages sont enregistrés à proximité, vérifier en remplissant les
         champs du formulaire « Calcul rayon d'évitage » si les rayons d'évitage
         des navires ne se chevauchent pas. » (plus de « ci-dessous ») ;
         `#layer-panel` replié, `#evitage-panel` ouvert ;
      3. longueur seule (10) : toujours jaune, `#out-rayon` vide ;
      4. colonne d'eau 4 : `#out-rayon` = « Rayon d'évitage = 16 m », message
         `.evitage-resultat.chevauche` « … estimé à 16 m, risque une collision
         avec le rayon d'évitage des navires à proximité. Veuillez vérifier sur
         site ou modifier l'emplacement par précaution. » + `.evitage-sous-titre`
         « Estimation indicative qui ne remplace pas une vérification sur
         place. » (depuis v2.12, la saisie du navire n'est plus une étape de la
         marche à suivre) ;
      5. longueur 40 : mise à jour immédiate à 46 m ;
      6. `fermerPopupCoordonnees()` : valeurs conservées (4 / 40) ;
      7. replier le calcul, déplier les couches, re-cliquer au même endroit :
         message rouge direct, **colonne de droite inchangée** ;
      8. point à 60–100 m d'une AOT, longueur 3 / colonne 2 (r = 6 m) :
         `.evitage-resultat.libre` « … ne semble pas être en collision avec les
         rayons d'évitage des navires à proximité. » + sous-titre ;
      9. clic à > 300 m de toute AOT : `boatBlock` masqué, message vide ;
      10. aucune `pageerror` pendant tout le scénario.
    - Vérification : exécution (Playwright). Les erreurs réseau vers les
      services cartographiques distants (proxy de l'environnement de test)
      ne sont pas bloquantes.
    - *Dernière exécution : 23 sept. 2026 (v2.3) — OK sur les 10 points.*

17. **Rayon d'évitage dans la modale et bloc environnement réduit — scénario complet (v2.5)**
    - Action : servir le dossier en local (`python3 -m http.server`), ouvrir
      `index.html` dans Chromium headless (Playwright), fermer le guide. Pour
      chaque clic : `map.jumpTo({center, zoom:16})` puis
      `map.fire('click', {lngLat, point: map.project(...), originalEvent: new
      MouseEvent('click')})` — **`originalEvent` est indispensable** dès qu'un
      marqueur existe (sinon `Marker._onMapClick` lève une TypeError propre au
      test). Simuler l'API Carto et le WFS Géoplateforme avec `page.route`
      (réponse `{features:[]}`, ou un `sitename` pour `natura-habitat`).
    - Attendu, dans l'ordre :
      1. au chargement : ni `#evitage-panel` ni `#out-rayon` ; `#layer-panel`
         ouvert ;
      2. clic à ~30 m d'une AOT (réponses vides) : `boatBlock` affiché,
         `.proximite-intro strong` = « D'autres mouillages sont enregistrés à
         proximité. », `#out-conflict` vide, `#layer-panel` toujours ouvert ;
         `.env-ligne-titre` = « Aucune zone bloquante détectée sur cet
         emplacement. », `.env-detail` caché ; clic sur `.env-toggle` → détail
         visible ;
      3. longueur seule (10) : `#out-conflict` vide ;
      4. colonne d'eau 4 : `.evitage-resultat` « … estimé à 16 m … » ;
      5. longueur 40 : 46 m immédiatement ;
      6. `fermerPopupCoordonnees()` : valeurs conservées (40 / 4) ; re-clic au
         même endroit : résultat 46 m direct ;
      7. même clic avec `natura-habitat` renvoyant un site : titre « Emplacement
         situé en site Natura 2000. », détail replié contenant le nom du site ;
      8. clic loin de toute AOT (ex. -4,9 / 47,3) : `boatBlock` masqué, aucun
         `.env-toggle`, texte vert complet (ou message Natura 2000 complet) ;
      9. aucune `pageerror`.
    - Vérification : exécution (Playwright). Les erreurs réseau vers le fond
      de plan (injoignable depuis l'environnement de test) ne sont pas
      bloquantes.
    - *Dernière exécution : 25 sept. 2026 (v2.5) — OK sur les 9 points.*

18. **Pré-remplissage de la colonne d'eau — scénario (v2.6)**
    - Action : même montage que §17 ; simuler aussi
      `rest.emodnet-bathymetry.eu` avec `page.route` (trois variantes :
      `{"avg":-12.35}`, requête avortée, `{"avg":1.2}`). Cliquer à ~30 m
      au nord de `aotPositions[5]` (-3,0893 / 47,4484, port le plus proche :
      Port-Haliguen, h = 5,37).
    - Attendu :
      1. `avg` −12,35 → `in-depth` = 17.7, note « Estimation : profondeur ≈
         12,4 m (EMODnet) + marée haute de vives-eaux ≈ 5,4 m (port de
         référence : Port-Haliguen, Shom). Modifiable. » ; longueur 10 →
         résultat 37 m ;
      2. requête avortée → champ vide, « Estimation indisponible à cet
         endroit : saisissez la valeur. » ; saisie manuelle 3 → résultat ;
      3. `avg` +1,2 → 4.2, note « …, moins un fond découvrant à marée basse
         ≈ 1,2 m (EMODnet). Modifiable. » ;
      4. saisie manuelle 3 après une estimation → « Valeur modifiée à la
         main. », résultat 15 m (longueur 10) ;
      5. aucune `pageerror`.
    - Vérification : exécution (Playwright).
    - *Dernière exécution : 25 sept. 2026 (v2.6) — OK sur les 5 points.*

20. **Repli du bloc de proximité — scénario complet (v2.7, mécanisme de repli revu v2.8)**
    - Action : même montage que §18. Cliquer près de `aotPositions[5]`
      (`avg` −12,35, colonne pré-remplie 17,7). Taper `20` caractère par
      caractère dans `#in-loa` (`page.type`, avec un léger délai entre
      touches) sans cliquer ailleurs, puis lire l'état à différents instants.
    - Attendu, dans l'ordre :
      1. avant saisie : `.jaune-box`, `#proximite-toggle` caché, champs
         visibles, aucun résultat ;
      2. juste après la frappe complète (focus toujours dans `#in-loa`) : le
         bloc est déjà passé en `.evitage-resultat` (vert ou rouge) et
         `#proximite-toggle` affiche « Masquer ▴ », le message de résultat
         est affiché (nouveau texte de collision v2.8 : « Le rayon d'évitage
         de votre navire est estimé à … m avec un risque de collision.
         Modifier l'emplacement ou vérifier sur place. »), **mais
         `#proximite-detail` reste visible et `#in-loa` garde la totalité
         de la valeur tapée** (`"20"`, pas `"2"`) — c'est le point qui
         régresserait si le repli se faisait immédiatement sur l'événement
         `input` sans minuteur ;
      3. ~1,1 s après la dernière frappe, **sans aucun clic ni tabulation** :
         `#proximite-detail.hidden` est vrai et `#proximite-toggle` affiche
         « Détails ▾ » (repli automatique déclenché par le minuteur de
         700 ms, pas par un `focusout`) ;
      4. clic sur `#proximite-toggle` : les champs réapparaissent avec leurs
         valeurs, « Masquer ▴ » ;
      5. modifier `#in-loa` puis attendre ~1,1 s sans cliquer : le détail
         **reste visible** (pas de repli automatique après une réouverture
         manuelle, même après une nouvelle frappe) ;
      6. aucune `pageerror` sur l'ensemble du scénario.
    - Vérification : exécution (Playwright).
    - *Dernière exécution : 25 sept. 2026 (v2.8) — OK sur les 6 points
      (script Playwright reconstruit ce jour, l'environnement d'exécution
      ayant été réinitialisé entre les deux sessions ; scénario vert/rouge et
      texte de collision revérifiés également).

19. **API EMODnet réelle (v2.6)**
    - Action : depuis le site publié (ou une page https), exécuter
      `fetch('https://rest.emodnet-bathymetry.eu/depth_sample?geom=POINT(-2.970485 47.510572)')`.
    - Attendu : HTTP 200 sans erreur CORS, JSON avec `avg` négatif
      (≈ −12,35 le 25/09/2026).
    - Vérification : navigateur (console ou outil JavaScript).
    - *Dernière exécution : 25 sept. 2026 — OK (Quiberon −12,35 ; Brest
      −23,6 ; Saint-Malo −1,86 ; 60 à 370 ms).*

21. **Popup ZMEL reformulé — rendu exact (v2.9)**
    - Action : Chromium headless, appeler `modaleZmel(z)` directement avec 4
      jeux de données (voir §1ter) et lire `#modale-titre`/`#modale-texte`.
    - Attendu : titre et texte correspondent caractère près au format décrit
      en §4.0 (C2) de DOCUMENTATION_FONCTIONNELLE.md pour chaque cas ; aucune
      `pageerror`.
    - Vérification : exécution (Playwright).
    - *Dernière exécution : 25 sept. 2026 (v2.9) — OK sur les 4 jeux de
      données (vraie ZMEL sans mailto, lieu-dit proche du nom, fictif avec
      mailto, sans capacité ni contact).*

22. **Chargement réel de la couche ZMEL branchée (v2.10)**
    - Action : servir `projet/` en HTTP réel (`python -m http.server`, pas
      `file://` — le `fetch()` d'un fichier local échoue silencieusement par
      restriction CORS dans Chromium et retomberait sur `SECOURS` sans le
      signaler). Charger la page, lire `fetch('data/zmel.geojson')`
      directement, `map.getSource('zmel')`, `map.getLayer('zmel-fill')`, puis
      appeler `modaleZmel()` avec la première feature réellement chargée.
    - Attendu : 701 features (v2.56) dans le fichier chargé (pas 1, pas 3 — confirme
      que ce n'est ni l'ancien fichier fictif ni le fallback `SECOURS` qui a
      été servi) ; source et layer MapLibre `zmel`/`zmel-fill` existent ;
      titre, texte et note de la modale conformes au §4.0 (C2), sans mention
      de données fictives.
    - Vérification : exécution (Playwright, serveur HTTP local).
    - *Dernière exécution : 25 sept. 2026 (v2.10) — OK sur les 4 points
      (647 features, source et layer présents, modale conforme), aucune
      `pageerror`.*

23. **Démarrage résilient à un style lent (v2.11) — non-régression de la
    régression bloquante trouvée sur la version publiée**
    - Contexte : vérification demandée par Nicolas sur la version publiée
      de la v2.10 (« c'est publié, tu peux tester ») — sur plusieurs
      chargements réels dans un navigateur de test, la carte restait
      bloquée sur le seul fond IGN, sans aucune couche applicative (ni AOT,
      ni ZMEL), rendant tout test de clic impossible. Cause : le filet de
      sécurité `setTimeout(demarrer, 8000)` appelait `demarrer()` sans
      revérifier `map.isStyleLoaded()` ; sur un réseau plus lent que 8 s,
      `initialiser()` se lançait quand même et plantait dès son premier
      `map.addSource()` (`"Style is not done loading."`), bloquant
      l'application pour le reste du chargement de page (garde `demarre`
      déjà passée à `true`). Voir §11 (v2.11) de
      `DOCUMENTATION_FONCTIONNELLE.md` pour le détail.
    - Action (test unitaire isolé, sans navigateur) : rejouer la logique de
      `demarrer()`/`initialiser()` copiée telle quelle depuis `index.html`,
      avec un objet `map` simulé dont `isStyleLoaded()` ne répond `true`
      qu'après un délai contrôlé. Deux scénarios : (a) le style devient prêt
      après 3 s (bien au-delà d'un seul essai) ; (b) le style ne devient
      jamais prêt.
    - Attendu :
      (a) `demarrer()` retente toutes les 500 ms tant que le style n'est
      pas prêt, puis appelle `initialiser()` **exactement une fois**, avec
      succès, une fois `isStyleLoaded()` devenu vrai — pas de plantage, pas
      d'appel prématuré ;
      (b) après 40 tentatives (~20 s), `demarrer()` abandonne proprement
      (`demarre` reste `false`, `initialiser()` n'est jamais appelé) — pas
      de boucle infinie, pas de plantage.
    - Action complémentaire : rejouer l'intégralité des tests §9ter-bis,
      §21 et §22 (Chromium headless, serveur HTTP local) pour confirmer
      l'absence de régression sur le reste de l'application.
    - Vérification : exécution (Node.js pour le test unitaire ; Playwright
      pour la non-régression).
    - *Dernière exécution : 25 sept. 2026 (v2.11) — scénario (a) : OK
      (retry confirmé, `initialiser()` appelé une seule fois, avec succès) ;
      scénario (b) : OK (abandon propre après 40 tentatives, aucune
      exception) ; suite §9ter-bis/§21/§22 rejouée sans régression, aucune
      `pageerror` nouvelle. **Vérifié en plus sur la version publiée**
      (commit `671d2a5`) : chargement à froid réel dans un navigateur —
      `tentativesDemarrage`/`demarre` observés en conditions réelles (retry
      effectif sur un essai lent, démarrage direct sur un autre) ; clic
      réel sur le polygone ZMEL « Baie de L'Île-Rousse » ouvrant la modale
      attendue (titre, texte, capacité 18 navires, note), sans erreur JS.*

---

## 6. Intégrité générale

1. **Syntaxe JavaScript valide**
   - Action : extraire le contenu du dernier bloc `<script>` de
     `index.html` et le passer à `new Function(...)`.
   - Attendu : aucune erreur de syntaxe.
   - Vérification : exécution (Node.js), à refaire après **toute**
     modification du fichier avant de le considérer livrable.

1ter. **Test d'exécution des modales Port et ZMEL (v1.5, ZMEL revue v2.9)**
   - *v2.58 : la partie « port » est remplacée par `modaleZonePort`, exécutée
     par `test_zones_portuaires_chromium.js` (§29.2 : avec nom, sans nom,
     `ninfom` échappé). Plus d'accord sur un nombre de places.*
   - Action : extraire `modalePort` et `modaleZmel` du script, les exécuter
     (Node.js ou navigateur headless) avec un `ouvrirModale` simulé/réel qui
     capture ses arguments, sur plusieurs jeux : vraie ZMEL sans `mailto`,
     `lieu_dit_s` proche de `nom_zmel` (pas de doublon dans le titre), ancien
     schéma fictif avec `mailto`, aucune capacité ni contact.
   - Attendu, pour chacune : titre au format du §4.0 de
     DOCUMENTATION_FONCTIONNELLE.md (C1/C2) ; absence de « Pas d'AOT
     individuel » ; nouvelle phrase d'ouverture ; pour le port, accord
     singulier/pluriel correct sur le nombre de places ; **repli sur les
     anciens noms de champs** (`nom`, `commune`, `nb_postes`) quand les
     nouveaux (`nom_port_de_plaisance`, `nom_zmel`, `lieu_dit_s`, `commune`,
     `nb_postes_`) sont absents ; pour la ZMEL, `modaleZmel(null)` (clic
     depuis la légende) ne doit pas planter, la capacité affichée est
     « Capacité d'accueil : {n} navires. » (sans accord pluriel, `n` peut
     être une chaîne), et sans `mailto` le message générique s'affiche («
     Renseignez-vous… »), jamais « undefined ».
   - Vérification : exécution (Node.js pour la syntaxe/l'ordre
     d'initialisation ; Chromium headless pour le rendu exact des chaînes —
     voir aussi §20bis).

1quater. **Noms de champs des fichiers de données (v1.5)**
   - *v2.58 : `data/ports-plaisance.geojson` et `SECOURS.ports` n'existent
     plus ; `test_donnees_aot.py` vérifie désormais leur absence. Le test
     vaut pour les ZMEL.*
   - Action : lire `data/ports-plaisance.geojson`, `data/zmel.geojson` et les
     jeux `SECOURS` correspondants dans `index.html`.
   - Attendu : `nom_port_de_plaisance` et `nom_commune` pour les ports,
     `nom_zmel` et `nom_commune` pour les ZMEL, dans les fichiers **comme**
     dans les jeux de secours inline. Le JSON doit rester valide (parse sans
     erreur). Le code, lui, doit continuer d'accepter les anciens noms en
     repli : ce repli est intentionnel et ne doit pas être supprimé tant que
     les fichiers territoriaux ne sont pas tous renommés.
   - Vérification : exécution (parse JSON) + lecture du code.

1quinquies. **Aucun vol de focus à l'initialisation (embed en iframe, v2.25.1)**
   - *Dernière exécution : 30 oct. 2026 (v2.32) — harnais Node.js : 0 focus posé
     pendant la phase synchrone. Point d'attention nouveau depuis le repli par
     défaut du panneau de couches (§16) : `replier(layerPanel, false)` ne doit
     poser aucun focus — vérifié, il ne touche qu'à `style.display`, au texte du
     chevron et à `aria-expanded`.*
   - *Exécution précédente : 14 oct. 2026 (v2.25.1) — harnais Node.js : 0 focus
     posé pendant la phase synchrone ; `ouvrirGuide()` rappelée à la main pose
     bien 1 focus, avec `{ preventScroll: true }`.*
   - Contexte : la carte est embarquée en iframe dans les pages de
     amidomar.beta.gouv.fr. Un `focus()` posé dans une iframe fait défiler la
     page porteuse jusqu'à cette iframe ; la page s'ouvrait donc au milieu.
     Voir DOCUMENTATION_FONCTIONNELLE.md §11, v2.25.1.
   - Action : dans le harnais Node (§6.1bis), instrumenter la méthode `focus`
     du stub d'élément DOM pour enregistrer chaque appel **et son argument**,
     puis exécuter le script et relever les appels survenus pendant la phase
     synchrone. Rappeler ensuite `ouvrirGuide()` sans argument (chemin de la
     réouverture au clic ❓) et relever le nouvel appel.
   - Attendu :
     - **zéro** appel à `focus()` pendant l'initialisation — l'appel
       `ouvrirGuide({ sansFocus: true })` ne doit poser aucun focus ;
     - l'appel issu de `ouvrirGuide()` sans argument doit exister (le focus
       reste nécessaire à la navigation au clavier) et porter
       `{ preventScroll: true }` ;
     - `ouvrirModale` doit elle aussi poser son focus avec `preventScroll`
       (lecture du code suffit).
   - Piège à ne pas réintroduire : `rouvrir.addEventListener('click',
     ouvrirGuide)` passerait l'objet `Event` du clic comme `options` — inoffensif
     aujourd'hui, mais fragile si un drapeau est ajouté. L'écouteur doit rester
     `() => ouvrirGuide()`.
   - Vérification : exécution (Node.js). Vérification en conditions réelles
     après déploiement : ouvrir une page du site qui embarque la carte et
     contrôler que `window.scrollY` vaut 0 au chargement (une valeur proche de
     `iframe.getBoundingClientRect().top + window.scrollY` signe la régression).

1bis. **Exécution réelle du script (insuffisance du test de syntaxe seul)**
   - *Dernière exécution : 30 oct. 2026 (v2.32) — harnais Node.js (`vm`, globaux
     simulés) reconstruit : phase synchrone exécutée en entier, sans exception ;
     écouteurs `move`, `error` et `click` enregistrés ; 0 appel à `focus()` à
     l'initialisation ; `rayonEvitage(10,4)=16` et `rayonEvitage(6,10)=21`. Une
     première passe avait levé un `TypeError` sur `map.getSource('ports-pts').setData`
     — **lacune du stub**, pas du code : `getSource` renvoyait `undefined`. Corrigé
     dans le harnais, l'erreur disparaît. Elle survenait après un `await`, donc
     non bloquante au sens de ce test, mais la corriger donne une exécution plus
     profonde. Puis chargement complet dans Chromium headless (Playwright) sans
     `pageerror`.*
   - *Exécution précédente : 14 oct. 2026 (v2.25) — harnais Node.js (`vm`, globaux
     simulés, stub `CarteFacile.SearchControl` et `maplibregl.LngLat`) : phase
     synchrone exécutée en entier, sans exception ; écouteurs `move`, `error` et
     `click` bien enregistrés. Les fonctions de la recherche GPS étant en liaison
     lexicale (`const`), elles ne sont pas visibles depuis le sandbox : le harnais
     ajoute en fin de script une ligne de pont (`globalThis.__t = {…}`) pour les
     tester. Puis chargement complet dans Chromium headless sans `pageerror`.*
   - *Exécution précédente : 25 sept. 2026 (v2.5) — harnais Node.js (`vm`,
     globaux simulés) : phase synchrone exécutée en entier, sans erreur ; puis
     chargement complet dans Chromium headless sans `pageerror` (§5/17).*
   - *Exécution précédente : 23 sept. 2026 (v2.3) — chargement complet dans
     Chromium headless (au-delà du harnais Node.js), sans `pageerror`, et
     `recalculer()` déclenché par des clics simulés (voir §5/16).*
   - *Exécution précédente : 22 sept. 2026 (v2.2) — phase synchrone OK, événement
     `load` déclenché sans erreur (harnais complété : `parentElement`,
     `createElementNS`, `Image` génériques ajoutés au stub), avec `fetch`
     local lisant `data/`. Confirme notamment que `fermerPopupCoordonnees()`
     et ses deux écouteurs (`click` sur `#coords-fermer`, `keydown` document)
     s'initialisent sans erreur de zone morte temporelle. Ce harnais ne simule
     pas de clic sur la carte : il ne déclenche donc pas `recalculer()` — voir
     §5/15 pour la vérification (isolée) du gabarit du bloc fusionné v2.2, et
     la note dans `DOCUMENTATION_FONCTIONNELLE.md` v2.2 sur la référence
     orpheline `#out-radius` trouvée et corrigée par relecture du diff avant
     ce commit, pas par ce test d'exécution générique.*
   - Action : exécuter le script extrait dans Node.js avec des objets
     globaux simulés (`document`, `window`, `navigator`, `fetch`,
     `maplibregl.Map`/`Marker`/`NavigationControl`/`GeolocateControl`/
     `ScaleControl`, `CarteFacile.SearchControl`/`MapSelectorControl`), un
     stub générique inerte suffisant pour tout élément DOM non explicitement
     simulé.
   - Attendu : aucune exception pendant la phase d'exécution synchrone
     (avant le premier `await`) — en particulier aucune `ReferenceError` de
     zone morte temporelle (variable `const`/`let` utilisée avant sa
     déclaration au niveau racine), qu'un simple test de syntaxe ne détecte
     pas.
   - Vérification : exécution (Node.js). Une erreur survenant après un
     `await`/dans un callback différé et imputable à une lacune du stub
     (méthode d'une librairie tierce non simulée) n'est pas bloquante ; une
     erreur synchrone l'est jusqu'à preuve du contraire.

2. **Ports/ZMEL toujours interactifs**
   - Action : relire §4.1 de `DOCUMENTATION_FONCTIONNELLE.md` et les
     gestionnaires de clic/survol correspondants dans `index.html`.
   - Attendu : aucune régression introduite par les changements récents
     (carte fantôme, cascade de clic unifiée, API Carto) sur les couches
     `ports` et `zmel`.
   - Vérification : lecture du code.

3. **Rayon d'évitage — nouvelle formule (v1.5)**
   - Action : relire `rayonEvitage` et son usage dans `recalculer()`.
   - Attendu : `rayonEvitage(loa, profondeur)` renvoie
     `profondeur * 1.5 + loa`. La signature ne comporte plus de paramètre
     `ratio`, `CONFIG.ratioMouillage` a été supprimé, et aucune occurrence de
     `ratioMouillage` ou `in-scope` ne subsiste. Contrôles chiffrés :
     `rayonEvitage(10, 4) === 16` et `rayonEvitage(6, 10) === 21`. La formule
     donne des rayons plus courts que l'ancienne (`√(ligne² − colonne d'eau²)
     + loa` donnait 29,6 m dans le premier cas) : **c'est voulu**, moins de
     chevauchements sont signalés.
   - Vérification : exécution (Node.js) — extraire la fonction du script et
     vérifier les valeurs attendues, plutôt qu'une simple lecture.

---

## 7. Popup réorganisée en deux parties (v2.16)

*Tous ces tests s'exécutent en Chromium headless, sur le serveur local, avec les
réponses du Shom et de l'API Carto rejouées. Harnais : `test_popup.mjs` (hors
dépôt, dans le dossier de travail de Claude).*

1. **Cartes toutes repliées au départ**
   - Action : cliquer sur l'eau, Natura 2000 présent, fond de sable.
   - Attendu : `env-carte--protection` puis `env-carte--fond`, et **aucun**
     `.env-detail-bloc` visible.
   - *Depuis la v2.18*, une troisième carte `env-carte--usage` s'ajoute quand le
     point est hors de toute emprise du cadastre conchylicole — c'est le cas en
     rade d'Hyères, le point de test habituel (voir §8).
   - **Test de non-régression prioritaire** : le repli par défaut est une
     décision de Nicolas (13/10/2026) ; il ne tient que si le test 2 passe aussi.

2. **Chaque ligne repliée porte déjà la conséquence**
   - Attendu : la carte Natura 2000 affiche « étude d'incidence à prévoir », la
     carte fond affiche le résumé de sa famille (« ne laissez pas votre chaîne
     racler le fond » pour le sable).
   - Raison d'être : sans cette ligne, l'usager devrait déplier pour savoir s'il
     doit déplier. Si un libellé de `CONSEIL_FOND.resume` disparaît, le repli par
     défaut n'est plus défendable.

3. **Libellés de bouton orientés action**
   - Attendu : « Ce que ça implique » sur les zonages, « Comment mouiller ici »
     sur un fond connu, « Que faire ici » sur un fond non cartographié — jamais
     « Détails ».

4. **Le dépliage fonctionne dans les deux sens**
   - Action : cliquer le bouton d'une carte, puis le recliquer.
   - Attendu : la carte se déplie et le bouton devient « Masquer » ; au second
     clic elle se replie et le bouton reprend son libellé d'origine
     (`data-libelle`). `aria-expanded` suit.

5. **Bloc « à reporter » : nom de la zone et coordonnées**
   - Attendu : libellé « Nom de la zone Natura 2000 », valeur = les noms de
     sites ; libellé « Coordonnées GPS en degrés décimaux (DD) », valeur
     `{lat}, {lng}` à 6 décimales. Un bouton « Copier » par ligne.

6. **Seule la copie des coordonnées valide l'étape 4**
   - Action : cliquer « Copier » sur le nom de la zone, puis sur les coordonnées.
   - Attendu : `copieFaite` reste `false` après le premier, passe à `true` après
     le second. Les deux boutons affichent « Copié ! » 2 s.

7. **Natura 2000 + ZNIEFF**
   - Attendu : deux `env-carte--protection` (**même bleu**, ce sont deux zonages
     de même nature) puis `env-carte--fond`. La carte ZNIEFF porte « rien à
     reporter dans le formulaire ». Depuis la v2.18, `env-carte--usage` suit en
     quatrième position sur un point hors cadastre conchylicole.

8. **Aucun zonage : rien n'est affiché, et ligne « nom de la zone » masquée**
   - Attendu *(révisé en v2.19)* : **aucune** carte de zonage — ni verte, ni
     bleue —, et `#zone-row` masquée ; les ZNIEFF n'ayant pas de nom dans la
     source, une ligne vide serait pire que son absence.
   - Et si aucune autre carte n'a lieu d'être (ni fond, ni cultures marines),
     `#env-block` est entièrement vide : pas même le titre « Contexte
     environnemental ».
   - **Ne pas confondre avec la panne** : « Zonages de protection : vérification
     impossible » doit, elle, continuer de s'afficher. La taire ferait passer un
     service injoignable pour une absence de zonage.

9. **Clic à terre : le bloc « à reporter » disparaît**
   - Action : détection locale « terre » confirmée par le trait terre-mer.
   - Attendu : `#report-block` en `display:none` (et non seulement ses lignes).

---

## 8. Cultures marines — cadastre conchylicole des DDTM (v2.18)

*Harnais : `test_cm.mjs` (hors dépôt, dans le dossier de travail de Claude),
Chromium headless sur le serveur local. Les réponses du cadastre rejouées sont
les **réponses réelles** relevées le 13/10/2026 sur
`ogc.geo-ide.developpement-durable.gouv.fr` : parcelle `MX01000956`
(Locquénolé, commune de Taulé, DDTM 29), réponse vide sur un point en pleine
mer, et `ExceptionReport` tel que le renvoie la DDTM 50.*

Contrat testé (voir `DOCUMENTATION_FONCTIONNELLE.md` §4.3ter) : quatre issues
distinctes — parcelle trouvée (interdiction), absence confirmée (silence),
secteur sans cadastre publié, flux injoignable.

1. **Parcelle trouvée en Finistère — interdiction complète**
   - Action : clic sur −3,86382 / 48,63412, le cadastre renvoyant `MX01000956`.
   - *(v2.48 : `#env-block` en classe `env-cartes`, bandeau commun puis carte
     `.env-carte--interdit`, le texte ci-dessous étant dans son détail.)*
   - Attendu (jusqu'en v2.47) : `#env-block` en classe `env-rouge`, contenant « parcelle
     MX01000956 », « TAULE », « Divers Huître/Coquillage », « déjà concédée », et
     « Source : cadastre conchylicole de la DDTM Finistère ».

2. **Clic refusé — aucune coordonnée délivrée**
   - Attendu : aucun marqueur, `#report-block` masqué, étapes 3 et 4 du guide
     remises à zéro.
   - **Piège du harnais** : la teinte rouge est portée par `#env-block`
     (`afficherEnvironnement`), **pas** par `#coords-popup`. Une assertion posée
     sur le popup échoue à tort.

3. **Ordre des axes et tolérance de la BBOX**
   - Attendu : `BBOX=<lat_min>,<lon_min>,<lat_max>,<lon_max>,EPSG:4326`
     — **latitude d'abord** — et une demi-hauteur de
     `CONFIG.proximiteCulturesMarines` (40 m) ± 5 m, **sur toutes les couches,
     surfaciques comme linéaires** (v2.21).
   - Ne jamais « corriger » cet ordre en lon,lat : en WFS 1.1.0 + EPSG:4326 ces
     flux attendent bien lat,lon, et l'inversion renvoie silencieusement zéro
     parcelle — donc un secteur déclaré libre à tort.
   - **Ne pas confondre avec le seuil de blocage**, resté à
     `CONFIG.blocageCulturesMarines` (5 m) : la BBOX dit ce qu'on va chercher,
     les 5 m disent ce qui interdit. Un test qui vérifie 5 m sur la BBOX teste
     l'architecture d'avant la v2.21 — et laisse passer la régression qui
     consisterait à ne plus rien chercher au-delà de 5 m, donc à se taire sur
     une parcelle voisine.

4. **Emprises respectées — pas de requête inutile**
   - Attendu : un clic en Finistère n'interroge **qu'un** flux ; les trois autres
     ne sont pas appelés.

5. **APB et cultures marines en parallèle**
   - Attendu : sur un même clic, le WFS `patrinat_apb:apb` **et** le cadastre
     sont tous deux interrogés.
   - **Piège du harnais** : l'APB passe par `data.geopf.fr` avec la couche
     `patrinat_apb:apb`, pas par `apicarto.ign.fr` — compter les appels sur
     « biotope » dans l'URL d'API Carto ne voit jamais rien.

6. **Absence confirmée — la carte se tait**
   - Action : clic dans l'emprise du Finistère, le cadastre renvoyant une
     collection vide.
   - Attendu : le parcours continue (marqueur, coordonnées, bloc à reporter), et
     **aucune** mention des cultures marines dans le popup.

7. **Hors emprise — « non vérifiées ici »**
   - Action : clic en rade d'Hyères (6,13 / 43,03).
   - Attendu : **aucune** requête au cadastre, et une carte `env-carte--usage`
     « Cultures marines : non vérifiées ici », mention « aucun cadastre
     conchylicole publié pour ce secteur ».

8. **Flux injoignable — « vérification impossible »**
   - Action : clic dans l'emprise du Finistère, le flux répondant HTTP 500.
   - Attendu : le mouillage **n'est pas** bloqué (marqueur et coordonnées
     délivrés), et une carte « Cultures marines : vérification impossible ».

9. **`ExceptionReport` traité comme une panne, pas comme un vide**
   - Action : même clic, le flux répondant HTTP 200 avec l'`ExceptionReport`
     d'encodage de la DDTM 50.
   - Attendu : « Cultures marines : vérification impossible ».
   - **Test le plus important de la section** : MapServer répond en 200, et lire
     ce document comme une absence de parcelle déclarerait libre un secteur dont
     on ne sait rien.

10. **Charente-Maritime — deux couches sur le même point**
    - Action : clic sur −1,20 / 46,00, la couche linéaire renvoyant la parcelle
      `MO07200031` (Moule), la surfacique rien.
    - Attendu : les **deux** flux (`L_CADASTRE_CONCH_S_017` et
      `L_CADASTRE_CONCH_L_017`) interrogés, et la parcelle linéaire remontée.
    - **L'issue dépend de la distance, pas de la couche** (v2.21) : à 5 m ou
      moins du trait, `etat:'parcelle'` et le clic est bloqué ; entre 5 et 40 m,
      `etat:'proximite'` — la parcelle est signalée, le clic **n'est pas**
      bloqué, et le marqueur comme les coordonnées sont délivrés. Vérifier les
      deux cas en faisant varier la distance du point au trait, et non en
      supposant qu'une couche linéaire bloque par nature.

11. **Couche linéaire — jamais bloquante au-delà de 5 m, par choix**
    - Attendu : sur un flux `lineaire:true`, `pointDansAnneau` **n'est pas**
      appelé (une ligne n'a pas d'intérieur) : seule la distance au trait
      décide. Donc aucun blocage au-delà de `CONFIG.blocageCulturesMarines`
      (5 m), quelle que soit la proximité.
    - **C'est une décision de produit, pas un effet de bord** (15/10/2026).
      L'emprise latérale réelle d'une concession sur filière ou estacade n'est
      pas dans la donnée : bloquer plus large affirmerait une interdiction que
      le cadastre ne porte pas, sur une donnée d'inventaire non opposable.
      Signaler dit la vérité disponible sans la dépasser.
    - Conséquence à accepter : un dossier peut être déposé à 8 m d'un bouchot.
      Il arrivera chez l'instructeur avec la trace de l'avertissement.
    - **Ne pas rétablir un seuil large sans base.** La largeur d'emprise n'est
      dans aucun flux : trois pistes vérifiées et fermées le 15/10/2026 (voir
      `data/SOURCES.md` §7). La question est posée au service Cultures marines
      qui instruit les concessions ; si une emprise normée est obtenue, le
      blocage se recalibre dessus et ce test change.
    - Pour mémoire, l'ancien comportement — BBOX à 25 m sur le linéaire, qui
      bloquait ou se taisait, sans état intermédiaire — ne signalait **rien**
      au-delà de 25 m. La v2.21 informe jusqu'à 40 m : la couverture
      d'information est plus large, pas plus étroite.

12. **Affichage — quatre flux sous une seule case**
    - Attendu : les sources `cultures`, `cultures-1`, `cultures-2`, `cultures-3`
      et les couches `cultures-layer`, `cultures-1-layer`, `cultures-2-layer`,
      `cultures-3-layer` existent et sont visibles ; `cultures-fill` (l'ancienne
      couche GeoJSON) n'existe plus.

13. **Bascule groupée de la légende**
    - Action : décocher puis recocher « Cultures marines ».
    - Attendu : les quatre couches passent à `none` ensemble, puis reviennent à
      `visible` ensemble.

14. **Plus aucune référence fonctionnelle au polygone fictif**
    - Attendu : le code source ne contient ni `geojson: 'data/cultures-marines…`,
      ni la clé `'data/cultures-marines.geojson':` dans `SECOURS`, ni
      `EXEMPLE FICTIF`.
    - Le commentaire de code qui **raconte** la suppression a le droit de nommer
      le fichier : l'assertion doit viser les références fonctionnelles, pas la
      chaîne de caractères.

15. **Intégrité — aucune erreur JavaScript sur tout le parcours**
    - Attendu : aucun `pageerror` ni `console.error`, hors bruit habituel
      (favicon, WebGL/swiftshader, ressources interceptées).

### Parcelle voisine — ajouts de la v2.21

Le harnais `test_cm.mjs` rejoue désormais une parcelle décalée d'environ 33 m du
point cliqué, avec une **géométrie exploitable** : depuis la v2.21 la carte lit
les `<gml:posList>` et mesure la distance, une réponse sans géométrie ne
suffirait plus à tester quoi que ce soit.

**45. Parcelle à moins de 40 m : signalée, non bloquée**
- Action : clic dans l'emprise du Finistère, le cadastre renvoyant une parcelle
  à ~33 m.
- Attendu : **pas** de `env-rouge`, marqueur et coordonnées délivrés, bloc « à
  reporter » visible, et une carte `env-carte--usage` « Parcelle de cultures
  marines à 33 m » / « votre rayon d'évitage peut l'atteindre ».

**46. La distance affichée vient de la géométrie, pas d'une approximation**
- Attendu : la distance affichée tombe entre 28 et 38 m pour la géométrie
  rejouée. Un écart franc signale une erreur de projection (confusion lat/lon,
  oubli du cosinus de la latitude) ou une lecture de `posList` à l'envers.

**47. Le détail reprend le texte de Nicolas**
- Action : déplier la carte.
- Attendu : « Il serait préférable d'envisager un autre emplacement. », puis le
  numéro de parcelle, la commune, l'espèce et la DDTM source. Texte écrit par
  Nicolas le 14/10/2026 — ne pas le reformuler.

**48. Au-delà de 40 m, rien n'est dit**
- Action : clic dans l'emprise, cadastre répondant vide.
- Attendu : aucune mention des cultures marines.

**49. Entités multi-polygones : tous les anneaux comptent (vérification en réel)**
- Action : sur la version publiée, cliquer en baie du Mont-Saint-Michel à
  48,649899 / −1,684100.
- Attendu : « Parcelle de cultures marines à **10 m** », sans blocage.
- **Piège de vérification** : ces parcelles sont des `MultiSurface` de 3 à 5
  polygones (un parc à moules compte plusieurs rangées de pieux). Une mesure à
  la main qui ne lit que le premier `<gml:posList>` d'une entité annonce 36 m au
  lieu de 10 m — c'est l'erreur commise le 14/10/2026 avant de regarder le
  détail. Toute vérification manuelle doit parcourir **tous** les `posList`.

**Deux pièges du harnais, rencontrés le 14/10/2026 :**
- Les géométries rejouées doivent être **cohérentes avec le point cliqué**. La
  parcelle linéaire de Charente-Maritime avait gardé des coordonnées du
  Finistère : à 200 km, elle ne bloquait plus rien et le test échouait sans que
  le code soit en cause.
- Sur une couche **linéaire**, aucun point n'est jamais « dedans » : seule la
  distance au tracé décide. Pour tester le blocage, le tracé rejoué doit passer
  à moins de `CONFIG.blocageCulturesMarines` (5 m) du point.

## 9. Règles locales — rattachement DDTM et dégagement du popup (v2.22)

*Harnais : `harnais.mjs` (hors dépôt, dossier de travail de Claude). Il extrait le
dernier bloc `<script>` d'`index.html`, l'exécute dans un contexte `vm` avec des
globaux simulés, puis appelle directement `blocReglesLocales` avec le contenu réel
de `data/ddtm-messages.json`.*

*Dernière exécution : 14 oct. 2026 (v2.24) — 43/43, plus l'exécution synchrone
complète du script sans exception et la non-régression `rayonEvitage` (16 / 21).*

*Vérification en conditions réelles de la v2.22, 14 oct. 2026, sur la version
déployée (GitHub Pages), navigateur intégré, viewport 1280 × 820 : build confirmé
dans le source servi, `data/ddtm-messages.json` en 200, aucune exception au
chargement. Clic au large d'Erquy (48,6443 / −2,5006) → sections « Règles
locales » puis « Contexte environnemental », rattachement « Côtes-d'Armor (22) »,
carte orange, bouton et lien corrects. Clic à 49,5578 / −3,2851 (plus de 10 km de
toute côte) → aucun bloc, aucune erreur.*

1. **Rattachement à un seul département**
   - Action : `blocReglesLocales({departements:['22'],rayonKm:5}, fiches)`.
   - Attendu : contient `popup-section">Règles locales`, un conteneur
     `popup-entete-section` et un `popup-rattachement` portant « Côtes-d'Armor (22) ».
     Le rattachement est **à droite du titre**, pas sur une ligne à part.
   - Vérification : exécution (Node.js).

2. **Message du 22 complet**
   - Attendu : carte `env-carte--ddtm`, lien vers
     `inscription-sur-liste-d-attente-mouillage`, **pas** de mention
     « Information provisoire » (`brouillon: false`).

3. **Message du 83, et son état de brouillon**
   - Attendu : titre « …ne délivre plus de nouvelles AOT en dehors de certaines
     zones dédiées », conséquence « identifier ces zones pour faire une demande »,
     exactement **5** `<li>` (v2.23), mention « Information provisoire » présente,
     et **aucun** `<a href` (champ `lien` vide). Depuis la v2.23 ces 5 `<li>`
     sont produits à partir de `data/zones-aot.geojson`, pas du champ `liste`
     (resté vide pour le 83) : chacun doit être un `<button class="env-zone-lien">`,
     et l'invite « Cliquez le nom d'une zone » doit suivre la liste.
   - **Deux contrôles ajoutés en v2.23, qui protègent une affirmation fausse** : la
     sortie doit contenir « liste est partielle », et **chacun** des 5 `<li>` doit
     nommer sa commune. Les cinq zones transmises sont toutes à Saint-Tropez, alors
     que la DDTM 83 couvre toute la façade varoise : sans ces deux garde-fous, un
     plaisancier de Bandol lirait une liste tropézienne comme exhaustive.
   - *Le compte de `<li>` est à mettre à jour à chaque arrivée de nouvelles zones.
     Le jour où la couverture devient complète, retirer `brouillon` et la phrase
     « liste est partielle » — et alors seulement assouplir ces deux contrôles.*

4. **Département connu sans message particulier (29, 56)**
   - Attendu : la ligne de rattachement seule, **aucun** `env-carte`.

5. **Deux départements au plus petit rayon**
   - Action : `blocReglesLocales({departements:['22','29'],rayonKm:2}, fiches)`.
   - Attendu : phrase « proche de la limite entre … » **sous** le titre (pas de
     `popup-rattachement` à droite), et le message du 22 affiché malgré tout.

6. **Absence de rattachement**
   - Attendu : `blocReglesLocales(null, …)` et `{departements:[]}` renvoient la
     chaîne vide — aucun bloc, aucun titre orphelin.

7. **Échappement (4 contrôles) — ce fichier viendra de Grist**
   - Action : passer une fiche piégée (`<script>`, `<img onerror>`, `<b>`,
     `lien: "javascript:alert(1)"`).
   - Attendu : aucune de ces balises dans la sortie, et le lien `javascript:`
     **non rendu** (filtre `^https://`).
   - **Ne jamais assouplir ce point** : les messages seront demain rédigés par des
     agents DDTM dans Grist, pas par l'équipe.

8. **`data/ddtm-messages.json` valide et sans balises**
   - Attendu : parse JSON sans erreur, champs `ddtm`, `nom_departement`,
     `message_titre`, `message_detail`, `lien` présents sur chaque fiche, et
     **aucune balise HTML** dans tout le fichier.

9. **Dégagement du point sous le popup — hors harnais Node, vérifié en navigateur**
   - `degagerPointSousPopup` est exposée et s'initialise sans erreur, mais son
     comportement dépend de la géométrie réelle du rendu (rectangle du popup,
     projection du point), que le stub ne reproduit pas fidèlement. Ce test se fait
     donc en navigateur.
   - *Relevé du 14/10/2026, version déployée, viewport 1280 × 820, popup occupant
     x 16 → 436 : clic volontaire en (250, 500), sous le panneau. Trajectoire du
     marqueur : x 250 → 256 → 455 → 460, y constant à 507. Arrivée à 460, soit le
     bord droit du popup (436) plus la marge de 24 px — valeur attendue exactement.
     Latitude préservée, glissement animé. **OK.***
   - Restent à vérifier à la main, checklist §9.20 : fenêtre sous 700 px →
     glissement **vertical** (branche non empruntée) ; clic hors du popup →
     **aucun** glissement ; `prefers-reduced-motion` → glissement instantané.

10. **Zones de mouillage autorisées — point dans / hors zone (v2.23, revu v2.24)**
   - *Depuis la v2.24, être dans une zone ne produit plus de bloc séparé : la carte
     de la DDTM concernée passe au vert. Les attendus ci-dessous le reflètent.*
   - **Dans une zone** : `env-carte--ddtm-ok` présent, **aucun** `env-zone-dedans`,
     une **seule** carte DDTM, titre « autorise les nouvelles AOT de mouillage
     individuel », complément « sous réserve de places disponibles », nom de la zone
     affiché **entre parenthèses sur la première ligne**, conséquence
     « identifier les autres zones autorisées » sur la **seconde** ligne (classe
     `env-carte-consequence`, pas sur le bouton), bouton resté « Voir les zones »,
     et **4** boutons de zone — celle où l'on se trouve est exclue de la liste.
   - **Hors zone** : carte `env-carte--ddtm` (orange), **5** boutons de zone.
   - Action : `blocReglesLocales({departements:['83'],rayonKm:1}, fiches, zones, {lng:6.62295, lat:43.26785})`
     — point placé à l'intérieur de la zone 1 (La Bouillabaisse).
   - Attendu : la sortie contient `env-zone-dedans` et le nom du lieu.
   - Action : même appel avec `{lng:6.70, lat:43.20}`, au large et hors de toute zone.
   - Attendu : **aucun** `env-zone-dedans`. Ne jamais relâcher ce second contrôle :
     annoncer à tort qu'un emplacement est autorisé est la pire erreur que cette
     fonctionnalité puisse commettre.
   - Attendu aussi : le 22, qui n'a aucune zone cartographiée, ne produit **aucun**
     `env-zone-lien` — une DDTM sans zones ne doit pas afficher de liste vide.
   - Attendu aussi : **un seul libellé de zone** dans tout le bloc. La liste et la
     ligne verte passent toutes deux par `libelleZone`, donc « Saint-Tropez — La
     Bouillabaisse, zone 1 » doit apparaître **exactement deux fois** et la forme
     « — Zone 1 — » nulle part. Les deux libellés ont divergé en v2.23 et se sont
     retrouvés côte à côte dans le même popup.
   - Vérification : exécution (Node.js).
   - **Piège du harnais, à ne pas reproduire** : ces quatre assertions ont d'abord
     été écrites *après* la boucle qui compte et affiche les résultats. Elles
     n'étaient jamais évaluées et le harnais annonçait « 25/25 » sans les inclure.
     Le bilan doit rester le **dernier** bloc du fichier. Un compte qui passe ne
     dit rien des tests qui ne tournent pas.

11. **Alerte « Fond de carte indisponible » — ne doit pas accuser l'IGN à tort (v2.24)**
   - Action : récupérer le gestionnaire `map.on('error')` du script exécuté sous
     Node, puis lui envoyer des erreurs `AJAX: Failed to fetch` avec différents
     `sourceId`, en comptant les éléments ajoutés à `document.body`.
   - Attendu : **aucune** alerte après 12 échecs sur une couche de superposition
     (`patrinat_apb`) ; **aucune** après 12 échecs sans `sourceId` ; **aucune** après
     5 échecs du fond ; alerte au **6e** échec du fond (`plan-ign`), portant bien le
     texte « Fond de carte indisponible ».
   - *Pourquoi ce test existe* : les couches de superposition renvoient des 404 en
     routine hors de leur emprise (plus de vingt sur un simple chargement). Le
     compteur ne les distinguait pas et affichait une panne IGN inexistante. Un
     message d'erreur faux sur un service de l'État coûte plus cher qu'une absence
     de message : il envoie l'usager chercher un problème qui n'existe pas.
   - Vérification : exécution (Node.js).

12. **`pointDansAnneau` n'existe qu'en un seul exemplaire**
   - Action : compter les occurrences de `function pointDansAnneau` dans `index.html`.
   - Attendu : **exactement 1**.
   - *Pourquoi ce test existe* : le 14/10/2026, une seconde implémentation a été
     ajoutée pour les zones AOT. Les déclarations de fonction étant hissées, elle
     écrasait celle du cadastre conchylicole et cassait la détection des parcelles
     — une fonctionnalité sans rapport, qui n'aurait pas été retestée. Le test de
     syntaxe passait sans rien voir ; seule l'exécution réelle a levé l'erreur.
   - Vérification : lecture du code (`grep -c`), à rejouer après tout ajout de
     fonction géométrique.

13. **Bordure complète de la carte de règle locale (v2.23)**
   - Action : lire la règle `#env-block .env-carte--ddtm` dans `index.html`.
   - Attendu : `border` sur les quatre côtés (2 px), **pas** `border-left` seul, et
     `border-radius:4px` sur les quatre coins.
   - Vérification : lecture du code, puis contrôle visuel — la carte orange doit se
     distinguer au premier coup d'œil des cartes bleue et sable, qui gardent leur
     filet gauche.

---

## 10. Recherche par coordonnées GPS dans le champ de recherche (v2.25)

*Le champ est le `SearchControl` de carte-facile, alimenté par un provider
`GpsGeocoder` placé avant `GeopfGeocoder`. Les tests 1 à 4bis s'exécutent dans le
harnais Node.js ; les tests 5 à 9bis en Chromium headless sur le serveur local.*

> **Harnais : `tests/` du dépôt** *(rangés le 02/11/2026, entrés dans le dépôt
> le 14/11/2026)* — `test_recherche_gps.js` (tests 1 à 4bis, Node),
> `test_interface_chromium.js` (tests 5 à 9bis, Playwright) et le stub partagé
> `stub.js`. Ils résolvent `index.html` par un chemin relatif et tournent
> sans configuration. Ils étaient auparavant dans le dossier de travail de
> Claude, donc **perdus et réécrits à chaque session** — et les trois pièges
> ci-dessous redécouverts à chaque réécriture. Voir le `README.md` du dossier.

**Dernière exécution : 30 oct. 2026 (v2.32) — 59/59 en Node, 22/22 en Chromium
headless, 0 `pageerror`.** Rejeu complet après la modification du jeu d'AOT et le
repli du panneau de couches, pour vérifier qu'aucune des deux n'avait touché la
recherche. Relevés notables : `placeholder` à **exactement 32 caractères** (la
borne du test 4, pas une marge), `description` de la virgule ambiguë à
**exactement 40 caractères** (idem, test 4 et 9bis), et `43 16` bien accepté
comme couple alors que `43.16` reste une saisie incomplète — les deux lectures
proposées par `lecturesAmbigues` ne sont donc pas symétriques, et c'est voulu :
l'une est un point, l'autre renvoie à l'aide au format.

**Note sur le harnais Node.js :** `parserCoordonnees`, `GpsGeocoder` et leurs
voisines sont déclarées en `const` au niveau racine du script, donc en liaison
lexicale et **non** sur l'objet global. Elles sont inaccessibles depuis le
sandbox `vm` sans ajouter en fin de script une ligne de pont du type
`globalThis.__t = { parserCoordonnees, GpsGeocoder, … }`. Sans ce pont, les
tests échouent sur `Cannot read properties of undefined` et non sur le code.

**Trois lacunes de stub arrêtent la phase synchrone** si on les oublie, et
chacune ressemble à un bug du code alors qu'elle n'en est pas une (relevé le
26/10/2026, à reproduire tel quel au prochain harnais) :
`element.querySelector()` doit rendre un élément inerte et non `null` (sinon
`replier()` échoue sur `body.style`) ; `window` doit porter
`addEventListener` / `removeEventListener` (un `window` qui ne fait que
pointer sur le sandbox ne les a pas) ; et `parentElement` / `parentNode`
doivent rendre un parent inerte créé paresseusement. Une exception **après**
la phase synchrone imputable au stub (`parentElement` d'un nœud non monté,
par exemple) n'est pas bloquante : la relever sans arrêter le harnais.

**Trois pièges du harnais Chromium**, tous rencontrés le 30/10/2026, et tous
capables de faire échouer — ou pire, **réussir** — un test pour une raison qui
n'est pas le code :

1. **Lire le déroulant dès qu'il est non vide renvoie la réponse PRÉCÉDENTE.**
   Vider le champ ne vide pas la liste : les entrées de la requête d'avant restent
   affichées pendant le debounce. Un harnais qui attend « au moins une entrée »
   lit donc systématiquement un cran en retard — ce qui a fait passer au vert
   l'entrée d'inversion pour une saisie DM, et échouer 9bis sur l'entrée de 9.
   **Attendre que le contenu du déroulant CHANGE**, pas qu'il existe.
2. **« Le même point » n'est pas « la même chaîne ».** `43°16.063'N 6°37.357'E`
   affiche `Point GPS — 43.267717, 6.622617` : la conversion DM donne 0,8 m
   d'écart avec la saisie décimale équivalente. Le test 7 compare des
   **positions**, à ~2 m près, jamais des libellés.
3. **La marche à suivre intercepte les clics.** `#guide-fermer` doit être
   déclenché avant toute interaction, sinon chaque `click` part dans la modale.

1. **Parseur — les formats attendus**
   - Action : appeler `parserCoordonnees` sur chaque saisie et comparer à la
     valeur attendue (tolérance 2·10⁻⁴ degré, soit ~20 m).
   - Attendu :

     | Saisie | lat | lon | `format` |
     |--------|-----|-----|----------|
     | `43.267710, 6.622611` | 43.267710 | 6.622611 | `DD` |
     | `43,267710, 6,622611` | 43.267710 | 6.622611 | `DD` |
     | `43.267710 6.622611` | 43.267710 | 6.622611 | `DD` |
     | `43.267710; 6.622611` | 43.267710 | 6.622611 | `DD` |
     | `43°16.063'N 6°37.357'E` | 43.267717 | 6.622617 | `DM` |
     | `43°16,063'N 6°37,357'E` | 43.267717 | 6.622617 | `DM` |
     | `43°16'03.8"N 6°37'21.4"E` | 43.267722 | 6.622611 | `DMS` |
     | `47.4869, -3.0997` | 47.4869 | −3.0997 | `DD` |
     | `47°29.214'N 3°05.982'W` | 47.4869 | −3.0997 | `DM` |
     | `43,267710 6,622611` | 43.267710 | 6.622611 | `DD` | *(v2.31)*
     | `43,267710; 6,622611` | 43.267710 | 6.622611 | `DD` | *(v2.31)*
     | `43,2677N 6,6226E` | 43.2677 | 6.6226 | `DD` | *(v2.31)*
     | `43,26, 6,62` | 43.26 | 6.62 | `DD` |
     | `43°16'03,8"N 6°37'21,4"E` | 43.267722 | 6.622611 | `DMS` |

   - *Les deux derniers cas comptent autant que les autres* : la Bretagne est en
     longitude **négative**, et l'hémisphère `W` doit produire ce signe aussi
     bien que le `-` explicite. Un parseur testé seulement sur le Var passerait
     en envoyant les points bretons en Asie centrale.
   - Vérification : exécution (Node.js).

1bis. **Parseur — lecture de la virgule, les cas certains (v2.31)**
   - Action : appeler `parserCoordonnees` sur chaque saisie à virgule dont la
     lecture ne fait aucun doute.
   - Attendu : le point du golfe de Saint-Tropez (43.267710 / 6.622611,
     tolérance 2·10⁻⁴ degré) pour `43,267710, 6,622611`, `43,267710 6,622611`,
     `43,267710;6,622611` et `43,267710; 6,622611` ; le même point à ~20 m près
     pour `43,2677N 6,6226E` et `43,26 N, 6,62 E` ; 43.26 / 6.62 pour
     `43,26, 6,62` ; le point nautique habituel pour `43°16,063'N 6°37,357'E`.
   - Attendu aussi : `44,6683 -1,1703` → 44.6683 / −1.1703. Virgule décimale,
     séparateur espace **et** longitude négative : la combinaison atlantique qui
     casse le plus facilement, et que le `44,6683` seul ne couvre pas.
   - *Pourquoi* : trois signaux seulement rendent la virgule certainement
     décimale — un `°` dans la saisie, un autre séparateur déjà présent (espace,
     `;`, lettre d'hémisphère), ou quatre groupes d'entiers. Chacun des trois
     doit être couvert ici ; l'espace et le `;` étaient refusés avant la v2.31,
     alors que ce sont eux qui arrivent dans un copier-coller de deux cellules.
   - Vérification : exécution (Node.js).

2. **Parseur — ce qui doit être refusé**
   - Action : appeler `parserCoordonnees` sur `Saint-Tropez`, `Le Pradic`,
     `Quiberon`, `abc`, `''`, `'  '`, `91.5, 6.6`, `43.2, 200.1`, `43.26`.
   - Attendu : `null` dans **tous** les cas. Les trois premiers sont des libellés
     de lieu réels de la carte (ports, ZMEL) : un faux positif les empêcherait
     d'être cherchés. Les deux suivants sortent des bornes ±90 / ±180. Le dernier
     est une saisie incomplète, qui doit relever de l'aide au format (test 4) et
     non d'un point.
   - Vérification : exécution (Node.js).

2bis. **Parseur — la virgule indécidable est refusée, pas devinée (v2.31)**
   - Action : appeler `parserCoordonnees` sur `43,16`, `44,1`, `1,5`, `-1,16`,
     `43, 6` et `43,267710,6`.
   - Attendu : `{ ambigu:true }` dans **tous** les cas — jamais un point, et
     jamais `null` (ce qui rendrait la main à la Géoplateforme au lieu
     d'afficher les deux lectures à l'usager).
   - Attendu aussi : `lecturesAmbigues('43,16')` → `{ decimale:'43.16',
     couple:'43 16' }` — les deux lectures sont rendues sous la forme **déjà
     corrigée**, et chacune doit être elle-même acceptée par `parserCoordonnees`
     (c'est ce qui rend le message actionnable : l'usager recopie) ;
     `lecturesAmbigues('43,267710,6')` → `null` (au-delà
     de deux nombres il n'y a plus deux lectures à opposer, seulement une saisie
     à reprendre).
   - Attendu enfin : les **noms de lieux à virgule** ne tombent pas dedans —
     `Gruissan, Aude`, `Port-Camargue, Gard` → `null`. La détection exige des
     groupes d'entiers ; si elle se relâchait, le champ répondrait « Virgule
     ambiguë » à une recherche de commune.
   - *Pourquoi ce test existe* : avant la v2.31, `43,16` était accepté **en
     silence** comme le couple 43 / 16, et le sous-titre de l'entrée en affichait
     l'équivalent `43°16.000'N` — soit exactement la lecture degrés-minutes que
     la saisie n'avait pas voulu dire. Le point pouvait se poser à des centaines
     de kilomètres du mouillage sans que rien ne le signale. Un test qui
     vérifierait seulement que `43,16` « donne un résultat » ferait repasser ce
     bug : c'est le refus qui est l'assertion.
   - Vérification : exécution (Node.js).

3. **Parseur — garde-fou d'inversion latitude / longitude**
   - Action : appeler `parserCoordonnees('6.622611, 43.267710')`.
   - Attendu : `{ lat: 43.26771, lon: 6.622611, inverse: true }` — le couple est
     remis dans l'ordre et le drapeau `inverse` est posé pour que le résultat
     puisse le dire.
   - Attendu également : un point dont le couple saisi **et** le couple inversé
     tombent tous deux dans `EMPRISE_FR` n'est **pas** corrigé (le garde-fou ne
     peut pas trancher) ; un point hors emprise dont l'inverse est aussi hors
     emprise est accepté tel quel, sans correction.
   - Vérification : exécution (Node.js).

4. **Contrat du provider `GpsGeocoder`**
   - Action : lire `GpsGeocoder` et appeler `search()` sur quatre saisies.
   - Attendu : `name === 'gps'` ; `placeholder` de **32 caractères au plus**
     (limite d'origine, contrôle de 280 px ; gardée depuis la v2.36 où le
     champ fait 545 px mais se réduit sur petit écran — valeur actuelle
     « Lieu ou Coordonnées GPS », 23 caractères) ;
     - coordonnées valides → **un** résultat, `icon === 'pin'`, libellé
       `Point GPS — <DD>`, `center` au format **`[lon, lat]`** (et non l'inverse —
       MapLibre attend cet ordre), `data.gps` renseigné ;
     - couple inversé → `description` contenant « invers » ;
     - saisie numérique incomplète (`43.26`) → un résultat `data.aide === true`
       dont le **libellé est la saisie elle-même** (le contrôle recopie le libellé
       dans le champ à la sélection : un autre libellé effacerait ce que l'usager
       a tapé) ;
     - virgule indécidable (`43,16`) *(v2.31)* → **un** résultat avec
       `data.aide === true`, libellé **égal à la saisie**, `description` égale à
       « Écrivez 43.16 ou 43 16 — virgule ambiguë » et **d'au plus 40
       caractères** (voir le test 9bis : au-delà, le déroulant tronque et la
       consigne se perd), et **aucun** `data.gps` — une sélection ne doit poser
       aucun point ;
     - libellé de lieu → **tableau vide**, pour ne pas polluer les résultats de la
       Géoplateforme.
   - Attendu aussi : `onSelect` sur une entrée d'aide ne fait rien et ne jette pas.
   - Vérification : exécution (Node.js).

4bis. **Niveau de zoom à l'arrivée (v2.25.3, plancher « 1 km » en v2.60)**
   - *Dernière exécution : 9 déc. 2026 (v2.60), en local servi en HTTP, navigateur intégré de l'app Claude, 800 px de large — depuis la vue France : `48.82196, -3.02859` → zoom 12,18, échelle « 1 km » (90 px) ; `43.267710, 6.622611` → zoom 12,32, « 1 km » ; depuis le zoom 15, `43.2600, 6.6300` → reste à 15 (« 100 m »). Aucune erreur JavaScript. Harnais : `test_recherche_gps.js` 60/60, `harness_integrite.js` OK, `test_interface_chromium.js` 22/22. **OK.** Version publiée vérifiée le 9 déc. 2026 (`ea12834`) : `48.82196, -3.02859` depuis la vue France → zoom 12,18, échelle « 1 km », panneau du point ouvert ; aucune erreur JavaScript (seuls les 404 de tuiles déjà connus). **OK.***
   - *Dernière exécution : 14 oct. 2026, sur la version publiée (2ce7fb3), en
     fenêtre 1440×900 — arrivée depuis la vue France sur
     `43.267710, 6.622611` : la baie de la Bouillabaisse, le littoral, la zone
     AOT, le port de Saint-Tropez et les mouillages voisins sont tous lisibles,
     et le popup ne masque plus la carte. **OK.** §10.12 rejoué dans la foulée à
     ce zoom : la modale de Port-Haliguen s'ouvre toujours — dézoomer n'a pas
     réduit la détection des entités au clic rejoué.*
   - Action : lire `allerAuPointGps` dans `index.html`.
   - Attendu : `Math.max(map.getZoom(), zoomEchelleUnKm(coords.lat))` — un
     **plancher** (pas un zoom fixe) au zoom où l'échelle affiche « 1 km »,
     calculé selon la latitude (v2.60, demande de Nicolas du 09/12/2026 ; avant :
     14, échelle « 300 m », jugé trop zoomé).
   - Attendu à l'écran : depuis la vue France, saisir `43.267710, 6.622611`
     (Var) puis `48.82196, -3.02859` (Côtes-d'Armor) → l'échelle en bas à droite
     affiche **« 1 km »** dans les deux cas. Depuis un zoom plus proche (ex. 15),
     une nouvelle saisie garde ce zoom.
   - *Pourquoi ce test existe* : le 14/10/2026, le plancher était à 16, repris par
     erreur du `maxZoom: 16` du `fitBounds` qui recadre sur une zone AOT — un
     **plafond de recadrage** pris pour un **plancher d'arrivée**. En venant de la
     vue France (zoom 5), on atterrissait trop près pour se repérer. Si ces deux
     valeurs doivent rebouger un jour, vérifier laquelle est laquelle avant de les
     aligner : elles n'ont pas le même rôle.
   - Attendu aussi : aucune couche de `COUCHES` ne déclare de `minzoom`, sans quoi
     dézoomer masquerait des entités et le clic rejoué ne trouverait plus les
     ports ou les ZMEL.
   - Vérification : lecture du code, puis contrôle visuel sur une fenêtre large
     (le volet étroit d'un navigateur de test fausse le jugement : le popup et le
     panneau de légende y écrasent la carte à tous les zooms).

5. **Déroulant — entrée GPS en tête, avec son sous-titre**
   - Action : taper `43.267710, 6.622611` dans `.cartefacile-ctrl-search__input`,
     attendre le debounce (300 ms, prévoir 700 ms).
   - Attendu : un `.cartefacile-ctrl-search__result` en **première** position,
     texte `Point GPS — 43.267710, 6.622611` avec `43°16.063'N 6°37.357'E` en
     sous-titre, et la classe `cartefacile-ctrl-search__result--has-pin`.
   - Attendu également : **rien n'a bougé sur la carte** à ce stade.
   - Vérification : Chromium headless.

6. **Sélection — la carte se centre et le popup s'ouvre**
   - Action : cliquer l'entrée, attendre ~6 s (`attendreCarteStable` plafonne à
     4 s, puis le pipeline s'exécute).
   - Attendu : `#coords-popup` porte la classe `visible` ; le champ de recherche
     affiche `Point GPS — 43.267710, 6.622611` ; aucune `pageerror`.
   - Vérification : Chromium headless.

7. **Variantes de saisie dans l'interface**
   - Action : taper successivement `43,267710, 6,622611`,
     `43°16.063'N 6°37.357'E`, `6.622611, 43.267710`.
   - Attendu : les deux premières donnent le même point que le test 5 ; la
     troisième affiche `Point GPS — 43.267710, 6.622611` **et** le message
     d'inversion dans le sous-titre.
   - Vérification : Chromium headless.

8. **Équivalence entre le clic synthétique et un vrai clic — test central**
   - Action : relever l'état de `#coords-popup` (classes `visible` et `terre`,
     contenu de `#coords-text` et de `#coords-hint`) après une sélection GPS ;
     fermer le popup ; faire un **vrai** clic souris au centre de `#map` ;
     relever le même état.
   - Attendu : **état identique** pour les deux gestes — même branche de la
     cascade, même message. C'est la seule assertion qui vérifie la promesse de
     conception (un seul chemin de code) ; tout le reste pourrait passer avec
     deux implémentations divergentes.
   - **Coordonnées comparées à un pixel près (1e-4°)** depuis la v2.60 : à
     l'échelle « 1 km » d'arrivée, un pixel vaut ~11 m au sol ; le vrai clic
     tombe sur un pixel entier (`43.267708`), le clic rejoué sur la coordonnée
     exacte (`43.267710`). Le reste de l'état est comparé strictement.
   - *Pourquoi ce test est formulé en comparaison et non en valeur absolue* :
     réseau coupé, il n'y a pas de fond de carte, donc `estSurLEau` n'a rien à
     lire et les deux gestes partent en branche « à terre » avec
     `#coords-text` vide. Attendre une valeur absolue ferait échouer le test sur
     l'environnement et non sur le code. Comparer les deux gestes reste valide
     dans toutes les conditions.
   - Vérification : Chromium headless.

9. **Aide au format et absence de parasitage**
   - Action : taper `43.26`, puis cliquer l'entrée proposée. Puis taper
     `Saint-Tropez`.
   - Attendu : `43.26` affiche une entrée contenant « Format attendu » ; cliquer
     dessus laisse **`43.26`** dans le champ (et non le libellé de l'aide).
     `Saint-Tropez` n'affiche **aucune** entrée « Point GPS » ni « Format
     attendu ».
   - Vérification : Chromium headless.

9bis. **Virgule indécidable dans l'interface (v2.31)**
   - Action : fermer la marche à suivre (`#guide-fermer`) — ouverte au
     chargement, elle est `aria-modal` et **intercepte tous les clics** du
     harnais —, taper `43,16`, attendre le debounce (prévoir 700 ms), lire le
     déroulant, cliquer l'entrée proposée. Puis taper `43,267710 6,622611`.
   - Attendu : `43,16` affiche une entrée « Écrivez 43.16 ou 43 16 — virgule
     ambiguë », **sans points de suspension** (le sous-titre du déroulant est
     tronqué au-delà d'environ 40 caractères), et **aucune** entrée
     « Point GPS » ; cliquer dessus laisse **`43,16`** dans le champ et ne bouge
     pas la carte ; `43,267710 6,622611` affiche au contraire l'entrée
     `Point GPS — 43.267710, 6.622611`.
   - *Ce test a trouvé un vrai défaut le 26/10/2026* : le message d'origine
     (« 43.16 ou 43 / 16 ? Virgule ambiguë — écrivez la décimale avec un
     point : 43.267710, 6.622611 ») s'affichait « …Virgule ambiguë — écri… ».
     Les assertions du harnais Node, qui lisent la chaîne et non le rendu,
     passaient toutes au vert. **La longueur d'un libellé ne se vérifie qu'au
     rendu.**
   - *Les deux saisies vont ensemble* : l'une vérifie le refus, l'autre qu'il ne
     s'est pas étendu aux virgules dont la lecture est certaine. Tester le refus
     seul laisserait passer un parseur devenu trop strict.
   - Vérification : Chromium headless.

10. **Chaîne complète au-dessus de l'eau — en conditions réelles**
   - *Dernière exécution : 14 oct. 2026, sur la version publiée (v2.25) —
     `43.267710, 6.622611` : marqueur posé, point reconnu sur l'eau (pas de
     branche « à terre »), `#coords-text` = `43.267710, 6.622611`, rattachement
     « Var (83) », règle locale au vert avec la zone « Saint-Tropez — La
     Bouillabaisse, zone 1 », nature du fond et cultures marines renseignées.
     **OK.***
   - Les harnais tournent réseau coupé : le fond de carte, le trait terre-mer du
     Shom, l'API Carto et les flux de cultures marines ne répondent pas. La
     chaîne complète déclenchée par une sélection GPS **au-dessus de l'eau**
     n'est donc pas vérifiée de bout en bout.
   - Action, dans un navigateur réel sur la version publiée : saisir
     `43.267710, 6.622611` (golfe de Saint-Tropez, en mer) et sélectionner
     l'entrée.
   - Attendu : marqueur rouge posé, `#coords-text` renseigné avec
     `43.267710, 6.622611`, bloc environnemental complété (Natura 2000 / ZNIEFF,
     nature du fond), bloc de règles locales de la DDTM 83, et — le point étant
     à quelques dizaines de mètres de mouillages du jeu de données — le bloc de
     proximité avec le formulaire de rayon d'évitage.
   - Vérification : navigateur réel. **Tant que ce test n'est pas passé, la
     fonctionnalité est vérifiée dans sa logique mais pas dans son intégration
     cartographique.**

12. **Arrivée de loin : les écouteurs de couche doivent répondre au clic rejoué (v2.25.2)**
   - *v2.58 : les pastilles de ports sont retirées et les zones ne passent
     plus par `queryRenderedFeatures` (test sur les contours chargés,
     `zoneAuPoint`). À rejouer avec `48.0990, -4.3250` (zone portuaire
     « Port de Douarnenez ») à la place de Port-Haliguen : attendu, la
     fenêtre « Zone portuaire : Port de Douarnenez », sans marqueur.*
   - *Dernière exécution : 14 oct. 2026, sur la version publiée (078757e) —
     après un passage par `43.267710, 6.622611`, la saisie `47.4869, -3.0997`
     ouvre la modale « Port de plaisance : Port-Haliguen — Commune : Quiberon »,
     sans marqueur ni popup de coordonnées. **OK.** Avant correctif, le même
     enchaînement posait un marqueur et ouvrait le popup de coordonnées.*
   - *Ce test a trouvé un vrai bug le 14/10/2026 — voir
     DOCUMENTATION_FONCTIONNELLE.md §11, v2.25.2. Il n'est PAS reproductible en
     harnais headless : sans fond de carte, les deux gestes partent en branche
     « à terre » avant d'atteindre `queryRenderedFeatures`, et le test
     d'équivalence du §10.8 passe au vert pour une mauvaise raison.*
   - Action, dans un navigateur réel, **en deux temps et dans cet ordre** :
     1. saisir d'abord `43.267710, 6.622611` (Var), pour que la carte soit loin
        de la Bretagne ; fermer le popup ;
     2. saisir ensuite `47.4869, -3.0997` (Port-Haliguen, Morbihan).
   - Attendu : la **modale « Port de plaisance : Port-Haliguen — Commune :
     Quiberon »** s'ouvre, et **pas** le popup de coordonnées. Les écouteurs de
     couche (`ports-pts-c`, `zmel-fill`) doivent répondre au clic rejoué comme à
     un clic souris.
   - **L'ordre est le test** : enchaîner les deux saisies force un `jumpTo` de
     longue distance, donc un repeinte complet du cadrage. Saisir la coordonnée
     bretonne alors que la carte y est déjà ne prouve rien — c'était d'ailleurs
     le cas qui fonctionnait pendant que l'autre échouait.
   - Contre-épreuve si le test échoue : faire un **vrai clic** sur le point du
     port au même endroit. Si le vrai clic ouvre la modale et pas la recherche,
     le défaut est bien dans l'attente avant le clic rejoué
     (`attendreCartePeinte`), pas dans le parseur ni dans le provider.
   - Vérification : navigateur réel, sur la version publiée.

11. **Après une mise à jour de carte-facile**
   - Action : à chaque `npm install carte-facile` suivi d'une recopie dans
     `vendor/`, vérifier que `SearchControl` expose toujours l'option
     `providers`, et qu'un résultat de provider est toujours consommé via
     `label`, `locationSuffix`, `description`, `icon`, `center` et `data`.
   - Attendu : contrat inchangé. Une refonte de cette API casserait la recherche
     GPS **sans erreur de syntaxe ni erreur de console** — le déroulant
     n'afficherait simplement plus l'entrée GPS.
   - Vérification : lecture de `vendor/carte-facile.js` (`class SearchControl`,
     `_createResultItem`, `_selectEntry`) + rejeu des tests 5 à 9.

---

## 11. Vue « mouillage existant » — paramètre d'URL `?vue=existant` *(v2.26)*

*Dernière exécution : 15 oct. 2026 (v2.26) — harnais Node/jsdom, 9/9 sur cinq
formes d'URL. Voir le bandeau en tête de document.*

Contexte : depuis la v2.26, la carte a **deux portes d'entrée** (§3 Étape 0 et
0bis de DOCUMENTATION_FONCTIONNELLE.md). Seule la modale d'accueil change ; tout
le reste du code est commun. Les tests ci-dessous vérifient donc surtout **que
la vue par défaut n'a pas bougé** et que la bascule ne tient qu'au paramètre.

Méthode commune : charger `index.html` dans jsdom avec une URL portant le
paramètre à tester, exécuter le dernier bloc `<script>` avec `maplibregl`,
`CarteFacile` et `fetch` simulés (même principe que §6.1bis), puis relever dans
le DOM `#guide-titre`, `#guide-commencer`, les `.etape` et les `.puce` de
`#guide-corps`.

1. **Vue par défaut inchangée (non-régression)**
   - Action : charger sans paramètre.
   - Attendu : titre « Choisir un emplacement de mouillage en 4 étapes », bouton
     « Commencer », 4 étapes, puces `1/2/3/4`, `et-0` **et** `et-1` présents,
     l'étape verte « port ou une ZMEL » toujours là.
   - Vérification : exécution (Node.js + jsdom).

2. **Vue « mouillage existant »**
   - Action : charger avec `?vue=existant`.
   - Attendu : titre « Visualiser votre mouillage actuel », bouton « Visualiser
     mon mouillage », **3** étapes, puces `1/2/3`, `et-0` présent et `et-1`
     **absent**, aucune mention de « port ou une ZMEL ».
   - Vérification : exécution (Node.js + jsdom).

3. **Texte des trois étapes**
   - Action : lire le texte de `#guide-corps` dans la vue existant.
   - Attendu : y figurent « formulaire de demande de poursuite », « arrêté
     d'AOT », « format décimal », « champ de recherche » et « données
     contextuelles ». Ce libellé a été arrêté avec Nicolas le 15/10/2026 : ne
     pas le reformuler sans lui.
   - Vérification : exécution (Node.js + jsdom).

4. **Valeur de paramètre inconnue → vue par défaut**
   - Action : charger avec `?vue=nimportequoi`.
   - Attendu : exactement le résultat du test 1. La comparaison doit rester
     stricte (`=== 'existant'`) : toute autre valeur retombe sur l'historique.
   - Vérification : exécution (Node.js + jsdom).

5. **Cumul avec `?embed`**
   - Action : charger avec `?embed` seul, puis `?embed&vue=existant`.
   - Attendu : `?embed` seul → vue par défaut ; `?embed&vue=existant` → vue
     existant. Les deux paramètres sont lus indépendamment, dans deux blocs
     `<script>` différents.
   - Piège du harnais : une assertion écrite `search === '?vue=existant'` ne
     reconnaît pas `?embed&vue=existant` et produit six faux échecs. Comparer
     par inclusion.
   - Vérification : exécution (Node.js + jsdom).

6. **`majEtapes()` tolérante à l'étape absente**
   - Contexte : `majEtapes()` écrivait en dur `i + 3` sur la puce et supposait
     `et-0` **et** `et-1` présents. Dans la vue existant, `et-1` n'existe pas :
     sans garde, la fonction lèverait un `TypeError` au premier clic sur la
     carte, c'est-à-dire **après** la phase synchrone — invisible au test
     d'exécution du §6.1bis.
   - Action : dans les deux vues, appeler `majEtapes()` et relever les puces et
     les classes des `.etape`.
   - Attendu : aucune exception ; vue par défaut → puces `1/2/3/4`, classes
     `fixe / fixe verte / encours / etape` ; vue existant → puces `1/2/3`,
     classes `fixe / encours / fixe`. En particulier la puce de `et-0` garde son
     numéro **2** dans la vue existant (`guideDecalage`), pas 3.
   - Vérification : exécution (Node.js + jsdom).

7. **Aucun focus volé à l'initialisation, dans les deux vues**
   - Action : rejouer §6.1quinquies sur `?vue=existant`.
   - Attendu : 0 appel à `focus()` pendant la phase synchrone. La vue existant
     passe par le même `ouvrirGuide({ sansFocus: true })` — la régression
     v2.25.1 ne doit pas revenir par cette porte.
   - Vérification : exécution (Node.js + jsdom).

8. **Réouverture par le bouton ❓** — *vérifié en navigateur le 15/10/2026*
   - Action : dans la vue existant, cliquer le bouton ❓.
   - Attendu : rouvre « Visualiser votre mouillage actuel », pas la modale par
     défaut (le corps n'est construit qu'une fois, à l'initialisation).
   - Vérification : lecture du code (suffisante : `ouvrirGuide()` ne reconstruit
     rien) + contrôle visuel en conditions réelles.

9. **Chaîne complète de la vue existant** — *vérifié en navigateur le 15/10/2026*
   - Action : ouvrir `?vue=existant` sur la version publiée, coller
     `43.267710, 6.622611` dans le champ de recherche, valider.
   - Attendu : la carte se centre, le popup s'ouvre (même traitement que §10),
     et l'étape 2 de la modale passe au ✓ en gardant son numéro 2.
   - Vérification : **navigateur réel uniquement**. Comme noté en v2.25.2, un
     harnais sans réseau part en branche « à terre » avant d'atteindre
     `queryRenderedFeatures` : il validerait ce test pour une mauvaise raison.

---

### Résultat de la dernière exécution

26 octobre 2026, version 2.31 : **77/77** sur les suites rejouées pour la
lecture de la virgule dans le champ de recherche — §6 intégrité (syntaxe des
deux blocs `<script>` + exécution réelle avec globaux simulés, aucune exception
en phase synchrone) et §10.1, 1bis, 2, 2bis, 3, 4 au harnais Node (51/51), puis
§10.5 à 10.9bis en Chromium headless, réseau externe coupé, sur la version du
dossier (26/26). Aucune `pageerror` sur toute la session.

Deux pièges de harnais relevés ce jour-là, tous deux à reproduire :
la **marche à suivre ouverte au chargement intercepte les clics** (la fermer par
`#guide-fermer` avant toute interaction), et le format nautique ne redonne pas
la chaîne DD au chiffre près (43°16.063' = 43.267717, ~80 cm) — comparer le
point, pas la chaîne.

Les suites des autres sections (estran, nature du fond, popup, cultures
marines) **n'ont pas été rejouées** le 26/10 : leurs harnais vivaient dans le
dossier de travail d'une session précédente et sont perdus. Le changement du
jour ne touche que le parseur de coordonnées et le provider de recherche.

14 octobre 2026, version 2.21 : **45/45** sur l'ensemble des suites
(estran 7/7, nature du fond 8/8, popup 11/11, cultures marines 19/19), rejouées
sur la version incluant le correctif du rayon de couverture terre/mer (commit
`c3478b3`, mené en parallèle dans une autre session — les premières exécutions
portaient sur une copie prise avant ce correctif, et ont dû être refaites). Vérification de syntaxe des deux
blocs `<script>` : OK.

Le harnais « nature du fond » s'est révélé **intermittent** le 14/10 : il lisait
le popup 2 800 ms après le clic, délai devenu trop court depuis que le cadastre
conchylicole part en parallèle. Deux exécutions sur trois échouaient sur un test
différent à chaque fois, avec un popup resté sur « Vérification des zonages
environnementaux… ». Attente portée à 3 600 ms, puis trois exécutions
consécutives à 8/8. **Un test qui échoue sur un message d'attente est un
problème de délai du harnais, pas du code** — le vérifier avant de chercher une
régression.

Les quatre premiers échecs rencontrés venaient des **assertions du harnais**, pas
du code : classe rouge cherchée sur le mauvais élément, mauvaise couche pour
l'APB, et chaîne du fichier supprimé présente dans un commentaire.

### Dette relevée en rejouant les sections antérieures

Les harnais des sections 1 (estran), nature du fond et popup simulaient l'eau par
« `queryRenderedFeatures` ne renvoie aucun objet ». Depuis la **v2.17**, cela
signifie « aucune preuve d'eau » et le point est tenu pour terrestre : les trois
suites déclaraient donc tous les clics « à terre » et ne vérifiaient plus rien.
Remises à jour le 13/10/2026 :

- preuve d'eau explicite (`[{ sourceLayer:'hydro_surf' }]`) ;
- deux réponses LIMTM par clic contesté (`INTERSECTS` au point, puis `DWITHIN`
  pour le test de couverture), et comptage d'appels porté de 1 à 2 ;
- attente portée de 1 200 à 2 200 ms sur le harnais estran, le verdict arrivant
  après deux requêtes.

---

## 12. Réduction du popup de coordonnées — « Réduire » / « Effacer le point » *(v2.27)*

*Dernière exécution : 15 oct. 2026 (v2.27) — harnais Node/jsdom, 22/22, après
reprise de l'écriture initiale suite à une relecture UX/DSFR. §6.1 (syntaxe),
§6.1bis (exécution réelle) et §6.1quinquies (vol de focus) rejoués : OK.*

Contexte : le popup a désormais **deux issues qui ne font pas la même chose**
(DOCUMENTATION_FONCTIONNELLE.md §4.2). Toute la valeur de l'évolution tient à ce
que « Réduire » ne touche **rien** de l'état applicatif là où « Effacer le
point » remet tout à zéro. **Les tests 12.2, 12.6 et 12.10 ci-dessous gardent
chacun une régression d'accessibilité réellement commise le 15/10/2026 :** ne
les retirer sous aucun prétexte, ce sont des pièges à ne pas réintroduire.

Méthode commune : charger `index.html` dans jsdom (même harnais que §6.1bis,
`maplibregl` / `CarteFacile` / `fetch` simulés), exécuter le script, garnir
`#env-block` du nombre voulu de `.env-carte`, puis `dispatchEvent` d'un `click`
sur `#coords-reduire`, `#coords-resume` et `#coords-fermer` et relever la classe
`.reduit` de `#coords-popup`, `aria-expanded`, et le texte de
`#coords-resume-compte` / `#coords-resume-coords`.

### Structure et contrat d'accessibilité

1. **Les trois commandes existent** — `#coords-reduire`, `#coords-fermer`,
   `#coords-resume`, plus le conteneur `#coords-contenu`.

2. **Ordre du DOM : la barre AVANT les actions.** `#coords-resume` doit précéder
   `#coords-actions` (vérification par `compareDocumentPosition`).
   *Piège réellement commis :* l'ordre inverse, rétabli visuellement par `order`
   en CSS. La tabulation suit le DOM et **pas** `order` : la première touche Tab
   tombait, dans l'état réduit, sur l'action destructrice (WCAG 2.4.3 / 1.3.2).

3. **Aucune règle `order`** dans les sélecteurs `#coords-popup.reduit` —
   corollaire du test 2, vérifié par expression régulière sur la feuille de
   style : l'ordre visuel doit venir du DOM.

4. **Tout ce qui se replie est dans `#coords-contenu`** — `#env-block`,
   `#boat-block` (tous deux injectés par le script), `#coords-hint`,
   `#report-block`. Sinon `aria-expanded` annoncerait le repli d'une zone qui
   n'est pas celle qui disparaît.

5. **`aria-controls` des deux boutons** pointe vers `#coords-contenu`, et non
   vers un ancêtre.

6. **La barre n'a pas d'`aria-label`**, et contient un `<span class="sr-only">`.
   *Piège réellement commis :* un `aria-label` sur `#coords-resume`. Il
   **remplace** le contenu dans le calcul du nom accessible — le lecteur d'écran
   n'entendait ni le compte, ni les coordonnées, c'est-à-dire tout ce pour quoi
   la barre existe (WCAG 2.5.3, pilotage vocal cassé).

7. **Libellé destructeur explicite** — « Effacer le point » dans le texte visible
   **et** dans l'`aria-label` (pour que 2.5.3 reste satisfait). Ne pas revenir à
   « Fermer » : le bouton détruit la sélection et il est le jumeau visuel de
   « Réduire ».

8. **`type="button"`** sur les deux commandes (le panneau contient un champ de
   saisie : sans l'attribut, un `<form>` futur les ferait soumettre).

### Comportement

9. **« Réduire » replie** — la classe `.reduit` apparaît sur `#coords-popup`.

10. **`aria-expanded` sur LES DEUX boutons** — `"false"` une fois réduit sur
    `#coords-reduire` **et** `#coords-resume`.
    *Piège réellement commis :* l'attribut n'était porté que par
    `#coords-reduire`, mis en `display:none` au moment même du repli — la valeur
    était écrite sur un élément sorti de l'arbre d'accessibilité.

11. **Compte au pluriel** — trois `.env-carte` → « 3 points à vérifier ».
    Ne pas revenir à « recommandations » : le compte inclut la carte des règles
    locales, qui énonce une **obligation**, et des cartes qui constatent une
    **absence de donnée**.

12. **Le texte visible est dans le nom accessible** — corollaire du test 6.

13. **Pas de coordonnées sans point sélectionné** — `position` nulle →
    `#coords-resume-coords` vide (la ligne est masquée par `:empty`).

14. **Clic sur la barre → redéploiement**, `aria-expanded="true"`.

15. **Accord singulier** — une seule `.env-carte` → « 1 point à vérifier ».
    Piège à ne pas réintroduire : un `+ 's'` systématique.

16. **Le compte suit le contenu réel** — `afficherEnvironnement()` rafraîchit la
    barre quand le panneau est déjà réduit (cartes arrivant du réseau).

17. **L'alerte de recoupement prime sur le compte** — classe `.alerte` sur le
    popup → « Recoupement possible ».
    *Piège réellement commis :* l'avertissement d'évitage vit dans
    `#coords-hint`, qui n'est pas une carte. Replier le faisait disparaître
    pendant que la barre annonçait sereinement « 2 points à vérifier ».

18. **Aucune carte → libellé neutre** — « Emplacement sélectionné », classe
    `.rien`. **Jamais « 0 point à vérifier ».**

19. **Bloc rouge → « Mouillage interdit ici »** (classe `.interdit`). *(v2.48 : l'APB et la
    parcelle passent par le bandeau rouge, la barre dit « Nouvelle demande impossible ici » —
    §21.4.c.)* Un APB ou
    une parcelle conchylicole n'affiche aucune `.env-carte` : sans ce cas
    particulier, l'interdiction se résumerait à « rien à signaler » — c'est la
    régression la plus coûteuse de cette fonctionnalité.

20. **État « à terre »** — classe `.terre` → « Vous êtes à terre », et **aucune
    coordonnée** (cohérent avec le panneau déplié, qui masque `#report-block`).

21. **« Effacer le point » depuis l'état réduit** — ferme ET redéplie :
    `.visible` et `.reduit` retirées, `aria-expanded` remis à `true` sur les deux
    boutons. L'état réduit vaut pour l'emplacement abandonné, pas pour le suivant.

22. **Échap depuis l'état réduit** — même issue que « Effacer le point ».
    *Signalé à arbitrer par la relecture UX* : détruire la sélection depuis une
    barre d'une ligne, sans confirmation ni annulation, est surprenant. Si le
    comportement change, c'est ce test qu'il faut réécrire, pas supprimer.

### Ce que le harnais ne peut pas vérifier — à reprendre sur la version publiée

- **Maintien de l'état réduit au clic, et redéploiement sur verdict bloquant** :
  `deplierSiReduit()` n'est appelée que sur les branches « à terre » et
  « interdit ». Le harnais ne peint pas de carte, donc `queryRenderedFeatures`
  ne renvoie rien et les branches eau / port / terre ne se distinguent pas
  (même piège qu'en v2.25.2, §10). À vérifier dans un navigateur : un clic sur
  l'eau **laisse** la barre réduite en la mettant à jour, un clic sur un port
  ouvre la modale du port sans y toucher, un clic à terre ou sur une parcelle
  conchylicole redéploie.
- **Absence de vol de focus au redéploiement automatique** : `opts.focus` vaut
  `false` sur ce chemin. Contrôler en réel que le focus ne saute pas (cf.
  §6.1quinquies, enjeu iframe : `window.scrollY` doit rester à 0).
- **Absence de double recadrage** : `opts.degager` vaut `false` sur ce chemin,
  parce que `position` y contient encore l'ancien point. Vérifier que la carte
  ne glisse qu'une fois.
- **Signal visuel de mise à jour** (classe `.maj`, 700 ms) : perceptible
  seulement à l'œil.
- **Mise en page** : vérifiée en Chromium headless à 900 px, 420 px et à 200 %
  d'agrandissement de texte, mais sur une page de test reconstruite à partir du
  vrai CSS, pas sur la carte complète.
- **Lecteur d'écran réel** : jsdom vérifie la présence des attributs, pas ce
  qu'un lecteur d'écran énonce. À écouter une fois avec VoiceOver ou NVDA.

---

**À retenir pour la prochaine évolution :** tout changement du contrat terre/eau
ou du trait terre-mer casse silencieusement ces trois harnais — ils passent alors
au vert pour de mauvaises raisons, ou au rouge en bloc. Rejouer les quatre
suites, pas seulement celle de la fonctionnalité touchée.

---

## 13. Deux groupes de cartes — faits et incertitudes *(v2.28)*

**Exécution : 26 oct. 2026 — harnais Node (`vm`, globaux simulés, stub universel
inerte) : 12/12.** Syntaxe, exécution réelle de la phase synchrone sans exception,
écouteurs enregistrés, puis les contrôles de la v2.28 ci-dessous.

1. **La classe n'est posée que sur demande**
   - Action : `carteEnv({type:'fond', titre:…})` puis
     `carteEnv({type:'fond', incertain:true, titre:…})`.
   - Attendu : la première ne contient **pas** `env-carte--incertain`, la seconde
     oui. **Vérifié.**

2. **Le type d'origine est conservé**
   - Action : inspecter la sortie de la carte incertaine.
   - Attendu : `env-carte--fond` **et** `env-carte--incertain` — la teinte de type
     reste, le gris la recouvre en CSS. Ne pas remplacer l'une par l'autre, sinon
     le jour où le gris est retiré la carte perd son thème. **Vérifié.**

3. **Le tri porte sur la classe, jamais sur le libellé**
   - Action : trois cartes (une normale, une incertaine, une de protection),
     filtrées par `c.includes('env-carte--incertain')`.
   - Attendu : 2 établies / 1 incertaine. **Vérifié.** Un test qui chercherait
     « à vérifier » dans le titre casserait à la première reformulation.

4. **Les points d'appel marqués**
   - `carteNatureFond(null)` → chaîne vide (service muet : on ne dit rien).
     **Vérifié.**
   - `carteNatureFond({absent:true})` → carte incertaine. **Vérifié.**
   - `carteCulturesMarines({etat:'indisponible'})` → carte incertaine.
     **Vérifié.**

5. **Vérifié en navigateur réel sur la version publiée** — 26 oct. 2026, après
   push (`Last-Modified` du jour, `5d7e1cd` servi), point 43.050000 / 6.120000
   en rade d'Hyères :
   - ordre réel des enfants de `#env-block` : bloc « Règles locales » et sa carte
     DDTM, puis **TITRE « Contexte environnemental »** → Natura 2000, ZNIEFF,
     « Nature du fond : Sables » (trois établies), puis **TITRE « Ce que la carte
     n'a pas pu vérifier »** → « Cultures marines : non vérifiées ici » ;
   - la carte incertaine porte bien **`env-carte--usage` ET
     `env-carte--incertain`** : le type d'origine survit sous le gris ;
   - le second intitulé porte `popup-section--incertain` (retrait confirmé) ;
   - **barre réduite : « 5 points à vérifier »** sur 5 `.env-carte` dont 1
     incertaine — le compte les inclut, comme promis. `aria-expanded="false"` sur
     la barre à l'état réduit, redéploiement sans perte d'état.
   - console : aucune erreur JavaScript. Les 26 réponses 404 observées sont des
     tuiles WMTS `data.geopf.fr` (`Patrinat_SIC`, `Patrinat_ZPS`) hors emprise de
     couche — comportement normal et antérieur à cette version.

> **Piège pour la prochaine évolution** : le tri se fait sur une chaîne HTML
> (`c.includes(…)`). Tout changement du nom de la classe dans `carteEnv` casse le
> tri **silencieusement** — les cartes incertaines repasseraient dans le premier
> groupe sans qu'aucune erreur ne soit levée. Le test 3 est là pour ça.

---

## 14. Profondeur au point *(v2.29)*

**Exécution : 26 oct. 2026 — harnais Node, 33/33** (les 12 de la v2.28, plus les
21 ci-dessous). Syntaxe et exécution réelle de la phase synchrone comprises.

1. **`leveRetenu` — la jointure prime sur la date**
   - Deux levés couvrent le point (1898 et 1906) ; EMODnet désigne `S189800200`.
   - Attendu : on retient **1898** (`joint: true`), pas le plus récent — c'est le
     levé qui a produit la valeur affichée. **Vérifié.**
   - Sans identifiant : on retient **1906**, le plus récent (`joint: false`).
     **Vérifié.** `leveRetenu(null)` et `leveRetenu([])` renvoient `null`.

2. **L'année ne vient JAMAIS de l'identifiant**
   - Entrée : `id_md` contenant `S199206700`, `sursta 19900512`, `surend 19910531`.
   - Attendu : année **1991**, lue dans `surend`. **Vérifié.** Ce test est le
     garde-fou du piège qui a failli faire afficher « levé de 1992 ».
   - La technique vient de `tecsou`, vocabulaire contrôlé, dont on ne garde que
     la **première** valeur : « single-beam echosounders | sidescan sonars » →
     « au sondeur ». **Vérifié.** Un `tecsou` inconnu ou absent ne produit
     **rien** — jamais de jargon affiché. **Vérifié.** « bathymetric LiDARs » →
     « au lidar », « multi-beam echosounders | unknown » → « au sondeur
     multifaisceaux ». **Vérifié.**

3. **`carteProfondeur` — les trois issues ne se confondent pas**
   - `null` → carte **incertaine** « vérification impossible ». **Vérifié.**
   - `{etat:'absente'}` → carte **incertaine** « non renseignée ici ». **Vérifié.**
   - Les deux textes sont **mutuellement exclusifs** : aucun des deux ne contient
     la formule de l'autre. **Vérifié.** C'est ce qui empêche de retomber sur « une
     absence de réponse vaut une absence de contrainte ».

4. **Côte à marée : les deux bornes**
   - Attendu : titre « Profondeur : 13,7 à 19,1 m selon la marée », carte **non**
     incertaine, millésime et technique courte présents (« sondé en 1991 au
     sondeur »), et **aucun modèle d'appareil** — ni simrad, ni deso, ni hawkeye.
     **Vérifié.**
   - Un levé de 1898 s'affiche comme un levé de 1991 : **aucun seuil**. **Vérifié.**

5. **Méditerranée**
   - `aMaree: false` avec un port en `PHMA-NM`.
   - Attendu : **pas** de « selon la marée », **pas** de « au plus bas de la marée »,
     et la phrase « la marée ne change pratiquement rien ici ». **Vérifié.**

6. **Aucun port de référence** — cas distinct du précédent
   - `port: null`, `haute: null`.
   - Attendu : un seul nombre, **ni** fourchette **ni** la phrase méditerranéenne —
     on ne promet pas une borne haute qu'on ne sait pas calculer. **Vérifié.**

7. **Fond découvrant**
   - Attendu : « Fond découvrant : 0 à 4,2 m selon la marée » et l'avertissement
     « se posera sur le fond ». **Vérifié.**

8. **Vérifié en navigateur réel sur la version publiée** — 26 oct. 2026, après
   push (`02427ae` servi) :
   - **47.447524 / −3.049958, baie de Quiberon** (côte à marée, à moins de 100 m
     d'une AOT). Ordre des cartes : « Profondeur : 23,7 à 29,1 m selon la marée »
     **puis** « Nature du fond : Roche », puis le second intitulé avec les
     cultures marines. Le détail nomme le port (Port-Haliguen) et la valeur haute
     comme celle du rayon d'évitage. Provenance : « Fond sondé en 1898 (plomb de
     sonde), d'après le Shom » — jointure par `id_md` effective, et non le levé de
     1906 qui couvre aussi le point.
   - **La cohérence recherchée est établie** : le champ « Colonne d'eau à marée
     haute » vaut **29,1**, exactement la borne haute annoncée par la carte. La
     note sous le champ porte la même provenance.
   - **43.050000 / 6.120000, rade d'Hyères** (Méditerranée) : « Profondeur :
     environ 5,2 m », « la marée ne change pratiquement rien ici », **aucune
     fourchette**, et la phrase du détail explique pourquoi. Provenance : levé de
     2013 au lidar.
   - **Une seule interrogation par clic** (tampon de mesures vidé au préalable) :
     1 appel EMODnet (95 ms) et 4 appels Levés bathymétriques (102 à 116 ms, en
     parallèle) pour un clic qui alimente **à la fois** la carte et le bloc
     d'évitage. `ram-ports.json` n'est pas rechargé.
   - Console : aucune erreur JavaScript. Les 404 restent les tuiles WMTS
     `data.geopf.fr` hors emprise, antérieures.

9. **Défaut relevé par ce test, corrigé le jour même.** L'attribut `instrument`
   du Shom est livré sans accents et avec le modèle de l'appareil : affiché tel
   quel, il donnait « sondé en 2013 (lidar bathymetrique hawkeye iia) ».
   Remplacé par `tecsou`, vocabulaire contrôlé relevé sur 1 600 levés (dix
   techniques distinctes), normalisé par `TECHNIQUES_SONDAGE` vers un libellé
   court préposition comprise. Arbitrage de Nicolas : vocabulaire court, pas de
   détail complet. **Reste à revérifier en navigateur réel après le prochain
   push** : que la carte affiche « sondé en 2013 au lidar » et plus aucun modèle
   d'appareil.

> **Piège pour la prochaine évolution** : `carteProfondeur` lit `prof.port.h` pour
> la phrase du détail. Si `aMaree` est vrai, `port` ne peut pas être nul par
> construction — mais toute modification de `interrogerProfondeur` qui casserait
> cette invariance ferait planter la carte. Le test 6 couvre le cas `port: null`.

---

## 15. Bloc « Mouillages voisins » — titre et place *(v2.30 ; toujours affiché, v2.61)*

> **v2.61 — ce qui remplace les points ci-dessous sur la place du bloc.** Harnais :
> `test_mouillages_voisins_chromium.js`. *Dernière exécution : 14 déc. 2026, en local
> servi en HTTP (Chromium) — 30 OK, 0 échec.*
>
> 15.a **Ordre fixe** — avec ou sans contexte établi, les intitulés visibles sont, dans
>    l'ordre : « Zone autorisée », « Environnement », « Mouillages voisins »,
>    « Profondeur et fond », puis « À reporter dans le formulaire de demande ».
> 15.b **« Non vérifié ici » juste sous le bandeau**, replié, sa ligne nomme les sources.
> 15.c **Ligne d'état** — « {n} à moins de 100 m, le plus proche à {d} m. » ;
>    mention « positions simulées » visible.
> 15.d **Cartouche avant la saisie** — « Mouillages voisins : rayon d'évitage à
>    vérifier », non rouge ; badge « À compléter » et bloc `jaune-box` comme avant.
> 15.e **Cartouche après la saisie** (12 m, colonne 5 m) — « Risque de collision : à
>    lire ci-dessous », rouge ; titre du bandeau inchangé ; longueur effacée → le
>    cartouche redevient « à vérifier ».
> 15.f **Sans voisin à moins de 100 m** (43.20, 6.70) — section affichée, « Aucun à
>    moins de 100 m. », ni formulaire, ni badge, ni cartouche ; « Environnement »
>    dit son état ; les quatre sections sont là ; aucune erreur de page.
>
> 15.g **Positions chargées après le clic** (fichier retenu par le harnais) —
>    « Vérification en cours… », jamais « Aucun » ; à l'arrivée du fichier, état
>    chiffré, formulaire et cartouche apparaissent seuls. *Ajouté le 14 déc. 2026
>    après un défaut vu à la vérification en ligne — harnais à 33 OK.*
>
> L'ancrage de `placerBlocEvitage` est désormais `h2.popup-section--precision`
> (toujours présent) : les points 2 et suivants ci-dessous décrivent les versions
> antérieures.

**Exécution : 26 oct. 2026 — harnais Node, 41/41.** Le placement se joue sur de
vrais nœuds DOM : le harnais ne peut en vérifier que la présence des accroches,
le reste est à voir en navigateur.

1. **Le gabarit porte le titre** — « Mouillages voisins » présent dans le script.
   **Vérifié.**
2. **`placerBlocEvitage` existe et s'ancre sur le bon sélecteur** —
   `h2.popup-section--incertain`. **Vérifié.** Si ce nom de classe change,
   l'ancrage casse **silencieusement** : le bloc repasserait à la fin, sans
   erreur. Le test 2 est là pour ça, comme le test 3 du §13 l'est pour le tri.
3. **Vérifié en navigateur réel sur la version publiée** — 26 oct. 2026,
   `e2d6f9e` servi :
   - **Intercalation**, au point 47.447524 / −3.049958 (carte incertaine
     présente). Ordre réel des enfants de `#env-block` : titre « Contexte
     environnemental », « Profondeur : 23,7 à 29,1 m selon la marée », « Nature du
     fond : Roche », **le bloc « Mouillages voisins »**, titre « Ce que la carte
     n'a pas pu vérifier », « Cultures marines : non vérifiées ici ». **Vérifié.**
   - **Le titre est bien rendu** : « Mouillages voisins ». **Vérifié.**
   - **La saisie survit au changement de point.** Longueur saisie à 9 m, bloc
     passé en `evitage-resultat chevauche` avec un rayon de **53 m**
     (29,1 × 1,5 + 9 = 52,65, arrondi) ; après un clic sur 47.448100 / −3.050200,
     la longueur vaut toujours **9**, le bloc est toujours dans `#env-block` en
     position 5/7, titre compris, et la colonne est ré-estimée à 25,9 m.
     **Vérifié** — c'est la preuve que le nœud est déplacé et non recréé.
   - **Point à terre** (47.487000 / −3.127000) : `#env-block` est vide et sans
     classe, le bloc est **ressorti** dans `#coords-contenu` et reste masqué, le
     popup porte bien la classe `terre`. **Vérifié.**
   - **La technique courte est en ligne** : « sondé en 1898 au plomb de sonde »,
     et aucun modèle d'appareil ne subsiste dans le popup (test sur simrad, deso,
     hawkeye, kelvin, lennermor). **Vérifié** — le défaut du §14/9 est clos.
   - **Limite connue et assumée** : quand des cartes incertaines existent, le bloc
     remonte d'une hauteur de carte au moment où les zonages arrivent. Dans le cas
     courant — aucune carte incertaine — il ne bouge pas.

### 15 bis. Place revue en v2.34 — avant « Contexte environnemental »

**Exécution : 2 nov. 2026 — `tests/test_mouillages_voisins_chromium.js`, 11/11.**
Remplace l'attendu « entre les deux groupes » du point 3 ci-dessus, qui
décrit la v2.30 (les constats de ce point restent valables pour la survie de la
saisie et le point à terre).

1. **Ancrage** — `placerBlocEvitage` cherche `h2.popup-section--contexte`, puis
   `h2.popup-section--incertain`, puis ajoute en fin. L'intitulé « Contexte
   environnemental » porte bien la classe `popup-section--contexte`. Méthode :
   lecture du code. Si la classe disparaît, le bloc retombe silencieusement
   après le contexte : ce test est là pour ça.
2. **Ordre avec contexte** — point 43.2678, 6.6228, nature du fond simulée
   (Sables), département 83 simulé : Règles locales → Mouillages voisins →
   Contexte environnemental → Ce que la carte n'a pas pu vérifier → À reporter.
   Méthode : Chromium, harnais ci-dessus. **Vérifié.**
3. **Ordre sans contexte établi** — même point, réseau coupé : Règles locales →
   Mouillages voisins → Ce que la carte n'a pas pu vérifier → À reporter.
   **Vérifié.**
4. **Orange tant que la longueur est vide** — `#proximite-block` a la classe
   `jaune-box` (fond `#fff4ed`, filet `#b34000`) tant que la longueur du navire
   n'est pas saisie ; rouge (`chevauche`) ou vert (`libre`) seulement une fois
   longueur ET colonne d'eau renseignées. **Vérifié.**
5. **À refaire sur la version publiée**, avec les vrais services : ordre réel
   sur un point qui a Natura 2000 ou ZNIEFF en plus de la nature du fond.

---

## 16. Repli du panneau de couches, chevrons, et rejeu des AOT simulées *(v2.32)*

**Exécution : 30 oct. 2026 — 18/18 sur les données, 7/7 sur l'interface.**
Le §10 (recherche par coordonnées GPS) a été rejoué dans la foulée, 59/59 en Node
et 22/22 en Chromium : ni le nouveau jeu d'AOT ni le repli du panneau ne
l'affectent. **Rappel de méthode** : un changement de données ou de disposition
n'exempte pas du rejeu des sections antérieures — l'omettre, c'est proposer un
déploiement sur la foi des seuls tests du jour.

### Interface — panneau « Couches affichées » et chevrons

*Section historique : le bandeau repliable a été remplacé en v2.52 par le bouton « Couches » et son panneau — voir §24.2. Le repli des AOT simulées (ci-dessous) reste valable.*

Méthode : rendu réel en **Chromium headless** (Playwright, 1400 × 900) sur un
serveur statique local servant le dossier `projet/`, puis lecture du DOM et des
styles calculés. Une vérification de code seule ne suffit pas ici : c'est la
valeur **calculée** de `display`, et la taille **rendue** du chevron, qui portent
la demande.

1. **Le panneau s'ouvre replié.** Action : charger la page, lire
   `getComputedStyle(document.querySelector('#layer-panel .panel-body')).display`.
   Attendu : `none`. **Vérifié** (`none`).
2. **Le bandeau annonce son état.** Attendu : `role="button"`, `tabindex="0"`,
   `aria-expanded="false"` au chargement, chevron `▸`. **Vérifié** (les quatre).
3. **La bascule au clavier fonctionne.** Action : donner le focus au bandeau,
   envoyer un `keydown` `Enter`. Attendu : `display` passe à `block`,
   `aria-expanded` à `true`, chevron à `▾`, et le bandeau porte bien le focus.
   **Vérifié** (les quatre). À reprendre en navigateur réel pour la touche Espace,
   que le harnais n'envoie pas.
4. **Le clic bascule aussi.** Attendu : recliquer referme. **Vérifié.**
5. **Le chevron du bandeau bleu est une cible dessinée.** Attendu : boîte
   d'au moins 24 px de côté, bordure visible, fond distinct du bandeau.
   **Vérifié** : 26 × 26 px rendus, bordure `1px rgba(255,255,255,0.7)`, fond
   `rgba(255,255,255,0.16)`.
6. **Le chevron de « Réduire » (popup de gauche) est une cible dessinée.**
   Attendu : boîte d'au moins 20 px, texte Bleu France, bordure grise.
   **Vérifié** : 22 × 22 px, `rgb(0,0,145)`, bordure `rgb(146,146,146)`.
7. **Le chevron de la barre réduite est une pastille Bleu France.** Attendu :
   texte `#000091` sur fond `#e8edff`. **Vérifié** (`rgb(0,0,145)` sur
   `rgb(232,237,255)`).

**Piège à ne pas réintroduire.** Replier le panneau par défaut sans rendre le
bandeau atteignable au clavier retirerait la légende entière aux usagers au
clavier : le bandeau était un `<div>` à `cursor:pointer`, sans rôle ni
`tabindex`. Tant que le panneau s'ouvre replié, les tests 2 et 3 sont
**bloquants**, pas cosmétiques.

**Non vérifiable par ce harnais** : que le repli par défaut n'ait pas privé
l'usager d'une information qu'il voyait avant. À regarder en usage réel — si les
pastilles ✓/✗ d'état des sources ne sont plus jamais vues, c'est le repli qu'il
faudra discuter, pas le chevron.

### Données — `data/aot-existantes.geojson`

Méthode : script Python sur le fichier livré et sur le bloc `SECOURS` extrait de
`index.html`. Chaque test est une mesure sur le fichier, pas une relecture de la
procédure de tirage.

1. **248 objets, tous des `Point`.** **Vérifié.**
2. **`longueur_navire` présent, entre 6 et 18 m.** **Vérifié.**
3. **Distance au trait terre-mer dans la bande 100–200 m**, lue dans
   `distance_cote_m`. **Vérifié** : min **100 m**, max **197 m**, aucune exception.
4. **62 positions par département**, sur 22, 29, 56 et 83, et rien ailleurs.
   **Vérifié.**
5. **Références uniques** (`AOT-001` … `AOT-248`). **Vérifié.**
6. **8 sites**, 31 par site breton, 12 en rade d'Hyères, 50 dans le golfe de
   Saint-Tropez. **Vérifié.**
7. **Les 50 positions du golfe sont dans une zone autorisée** de
   `data/zones-aot.geojson` — test « point dans polygone » rejoué sur les 5 zones.
   **Vérifié** : 50/50.
8. **Chacune porte le nom de *sa* zone** dans `zone_autorisee`. **Vérifié** :
   50/50. Ce test attrape un décalage d'indice au tirage, qu'une simple
   appartenance ne verrait pas.
9. **Aucune zone au-delà de sa capacité déclarée.** **Vérifié** : 9/30, 8/25,
   8/25, 12/40, 13/40.
10. **Le jeu `SECOURS` compte 32 positions, 4 par site.** **Vérifié.**
11. **Toutes les positions de secours existent dans le fichier réel.**
    **Vérifié** — c'est ce test qui empêche le secours de dériver en silence.
12. **Aucune position du jeu v2.31 ne subsiste** (sonde : `-3.12991, 47.44856`).
    **Vérifié.**
13. **Les schémas des autres fichiers sont inchangés** (`nom_port_de_plaisance`,
    `nom_commune`, `nom_zmel`) — §6.1quater rejoué. **Vérifié.**

**À refaire si le jeu est régénéré** : les tests 3, 7, 8 et 9 sont ceux qui
portent la demande de Nicolas (moins de 200 m, et le Var dans les zones). Les
retirer reviendrait à ne plus rien vérifier du tirage.

**Vérifié en navigateur réel, le 30 oct. 2026**, sur la carte publiée (v2.31)
avec les nouvelles positions injectées dans une couche temporaire : les positions
de la zone 1 (La Bouillabaisse) tombent **dans** le polygone orange et dans l'eau,
celles de Bréhat longent le rivage. Deux d'entre elles semblent flotter au large
sur le fond IGN : interrogation du WFS `LIMTM` sur une emprise de 300 m autour de
`-3.0284, 48.8377` → **7 objets Shom, le plus proche à 121 m**. Ce sont des roches
que le fond de plan ne dessine pas. **Ce n'est pas un défaut de placement** —
consigné dans `DOCUMENTATION_FONCTIONNELLE.md` §10 et `data/SOURCES.md` §5.

---

## 17. Coordonnées retenues par une règle locale, zones réservées aux professionnels *(v2.33)*

**Exécution : 2 nov. 2026 — 27/27 en Node, 11/11 en Chromium.**

Harnais : `test_regles_locales.js` (Node, réseau coupé, fiches et zones lues sur
disque et injectées dans les fonctions via le pont `globalThis.__t`), complété
d'un rendu Chromium où le WFS `LIMTM` du Shom est **simulé** (`page.route`) pour
renvoyer un `numdep` choisi, et où `ddtm-messages.json` est servi avec
`brouillon: false` sur le 83 : `test_regles_locales_chromium.js` (Playwright
requis — tourne dans le conteneur Claude, captures dans `/tmp/amidomar_shot_*.png`).

### 17.0 Données
1. `data/ddtm-messages.json` : fiche 22 avec `coordonnees_hors_zone === false` et `brouillon === false` ; fiche 83 avec `coordonnees_hors_zone === false`, `message_hors_zone` et `message_titre_zone_pro`.
2. `data/zones-aot.geojson` : toutes les entités portent `ddtm` et `public ∈ {tous, professionnels}` ; 57 zones `ddtm = 83` sur 16 communes *(v2.35)* ; anneaux fermés, ≥ 3 sommets distincts (deux triangles : Lazaret M1, Madrague de Giens D) — *(v2.38)* chaque anneau extérieur d'un `MultiPolygon` compris.
3. *(v2.38, v2.50)* Fiche 56 : `brouillon === false`, `coordonnees_hors_zone === false`, `message_hors_zone` et `message_titre_zone` présents, pas de `secteurs`. **8** zones `ddtm = 56` sur **4** communes (Hœdic, Lanester, Lorient, Riantec), toutes `public: tous`, **290** emplacements au total, aucun `gid_ddtm56` parmi les 10 zones écartées (156, 167, 181, 182, 183, 184, 186, 189, 190, 193) ni parmi les 7 retirées le 20/11/2026 (118, 233, 235, 237, 238, 239, 241).
   - Vérification : lecture des fichiers.

### 17.1 `zoneAOTauPoint` et `zoneReserveePro`
1. `{lng: 6.6228, lat: 43.2678}` → zone 1, La Bouillabaisse. `{lng: 6.70, lat: 43.20}` → `null`.
2. `zoneReserveePro` : `false` sur `public: "tous"`, `true` sur `"Professionnels "` (casse et espaces tolérés).

### 17.2 `decisionCoordonnees(dep, messages, zones, lngLat)` — matrice
Avec le 83 forcé en `brouillon: false` (`f83pub`) :
| Cas | Attendu |
|---|---|
| 22, hors zone | `masquer: true`, `raison === message_hors_zone` du 22 |
| 83 publié, hors zone | `masquer: true` |
| 83 publié, dans une zone `tous` | `masquer: false` |
| 83 publié, dans une zone `professionnels` | `masquer: true` |
| 83 **tel qu'en fichier** (`brouillon: true`), hors zone | `masquer: false` |
| 29 (fiche sans `coordonnees_hors_zone`) | `masquer: false` |
| `dep = null` (département inconnu) | `masquer: false` |
| deux départements (`['13','83']`) | `masquer: false` |
| 22 sans `message_hors_zone` | raison par défaut contenant « Côtes-d'Armor (22) » |
   - Vérification : appel direct des fonctions dans le sandbox `vm`.

### 17.3 `?vue=existant`
1. Script chargé avec `location.search = '?vue=existant'` → `vueExistant === true`, et le cas « 22 hors zone » rend `masquer: false`.

### 17.4 `blocReglesLocales` — trois états
1. 83, hors zone → classe `env-carte--ddtm` (ni `-ok` ni `-pro`), **57** `env-zone-lien`.
2. 83, dans une zone `tous` → `env-carte--ddtm-ok`, **56** liens (la zone occupée sort de la liste).
3. 83, dans une zone mutée en `professionnels` → `env-carte--ddtm-pro`, titre = `message_titre_zone_pro`, 56 liens.
4. 83, hors zone, une zone mutée en `professionnels` → la liste contient « réservée uniquement aux professionnels ».
5. Aucune balise `<script` dans le HTML rendu (échappement des fiches).

### 17.5 Rendu Chromium, réseau Shom simulé
1. Point `43.20, 6.70` avec `numdep = 83` et 83 publié → `#report-block` en `display: none`, `#report-masque` visible avec le texte du 83 (« Le Var ne délivre plus… »), carte orange, `#coords-resume-coords` vide.
2. Point `43.2678, 6.6228` → `#report-block` visible, `#report-masque` caché, carte `ddtm-ok`, `#coords-text` = « 43.267800, 6.622800 ».
3. **Hauteur rendue de `#report-masque` > 0 et bas du paragraphe dans la fenêtre** (`getBoundingClientRect`). C'est le test qui a attrapé le paragraphe inséré au mauvais endroit.
4. Point `48.80, -3.00` avec `numdep = 22` → `#report-block` masqué, texte du 22.
5. `pageerror` cumulées : 0.
6. *(v2.38)* Point `47.50, -3.05` (baie de Quiberon) avec `numdep = 56`, fiche telle qu'en fichier → `#report-block` masqué, texte « Le Morbihan ne délivre plus… », carte orange contenant « Toutes les zones du Morbihan ».
7. *(v2.38)* Point `47.70703, -3.32736` (Riantec — Stervins) → `#report-block` visible, carte `ddtm-ok` nommant « Riantec — Stervins », coordonnées « 47.707030, -3.327360 ». **Ne pas prendre un point au Palais** : c'est la ZMEL « Anse de Le Palais et La Coulisse », dont la modale s'ouvre et intercepte les clics suivants du harnais (et il n'y a plus de zone autorisée à Belle-Île depuis la v2.50).
   - Vérification : Playwright, 1440 × 900, serveur statique local, `page.route` sur `services.data.shom.fr` (DWITHIN → une entité `{numdep}`, sinon vide) et sur `data/ddtm-messages.json`.

### 17.6 Non couvert par les harnais
- Le rattachement réel par le Shom (CORS limité à l'origine publiée), donc le masquage en conditions réelles dans les Côtes-d'Armor — **à vérifier sur la version publiée** après déploiement : clic en baie de Saint-Brieuc, attendre « Emplacement rattaché à : Côtes-d'Armor (22) », constater l'absence du bloc « À reporter ».
- Le rendu gris d'une zone `professionnels` sur la carte (expression `couleurExpr`) : aucune zone de ce type dans les données. Vérifier à la première transmise, ou en mutant localement `public` sur une zone.
- La barre réduite après masquage en conditions réelles (vérifiée seulement par lecture de `#coords-resume-coords`).
- *(v2.38)* Le rattachement réel « Morbihan (56) » par le Shom, et donc le masquage dans le Morbihan — **à vérifier sur la version publiée** : clic en baie de Quiberon (≈ 47.50, -3.05), attendre « Emplacement rattaché à : Morbihan (56) », constater le paragraphe « Le Morbihan ne délivre plus… » ; puis clic dans Riantec — Stervins → carte verte, coordonnées affichées.
- *(v2.38, v2.50)* Le dessin des 8 polygones du 56 sur le fond réel (recherche « Riantec », « Lanester », « Hœdic »), et l'absence de polygone orange au Palais, à Sauzon, à Gâvres et dans la ria d'Étel.

### 17.7 Morbihan *(v2.38, revu en v2.50)* — Node, `test_regles_locales.js`
1. `{lng: -3.32736, lat: 47.70703}` → zone « Stervins », `ddtm = 56`. *(v2.50)* `{lng: -3.14476, lat: 47.33536}` (Port Guen) et `{lng: -3.18921, lat: 47.36459}` (Port Jean) → **aucune zone**. Un point dans le second morceau d'un `MultiPolygon` **fabriqué** trouve la zone (plus aucun MultiPolygon dans le fichier).
2. `decisionCoordonnees` avec la fiche 56 **telle qu'en fichier** : hors zone (`-3.05, 47.50`) → `masquer: true`, raison = `message_hors_zone` du 56 ; dans Stervins → `masquer: false` ; *(v2.50)* à Port Guen → `masquer: true` ; dans une zone du **83** avec `dep = 56` → `masquer: true` (une zone d'une autre DDTM n'autorise rien).
3. `blocReglesLocales`, 56 hors zone → carte orange, **8** liens sous « Toutes les zones », **4** `env-commune`, aucun `env-secteur-nom`, ni « Bandol » ni « Saint-Tropez » ; *(v2.50)* ni « Le Palais », « Sauzon », « Gâvres », « Étel ».
4. 56 dans Stervins → `ddtm-ok`, **7** liens, « (Riantec — Stervins) » ; *(v2.50)* le détail ne contient plus « avant-arrière » et garde « longueur maximale des navires ».
4bis. *(v2.50)* `bandeauVerdict` : 56 dans Stervins → vert ; à Port Guen → rouge.
5. 83 hors zone → toujours **57** liens, aucun « Riantec ».
   - Vérification : appel direct des fonctions dans le sandbox `vm`.

---

## 18. Champ de recherche façon cartes.gouv.fr et panneau « Fond de carte » *(v2.36 ; panneau v2.52)*

Harnais : `tests/test_fond_recherche_chromium.js` (Playwright,
1440 × 900, serveur statique local). Variable `CHROME` pour désigner un
exécutable Chrome si Playwright n'a pas le sien.

### 18.1 Champ de recherche — mesures relevées sur cartes.gouv.fr/explorer-les-cartes
1. `placeholder` = « Lieu ou Coordonnées GPS ».
2. Hauteur rendue du contrôle **et** du champ = 48 px.
3. Largeur = 545 px à 1440 px de large.
4. Fond `rgb(238, 238, 238)` ; `box-shadow` contenant `rgb(0, 0, 145) 0px -2px 0px 0px inset`.
5. Texte 16 px, `rgb(58, 58, 58)` ; placeholder en italique.
6. Bouton loupe 48 × 48, fond `rgb(0, 0, 145)` ; `::before` (loupe) `rgb(245, 245, 254)`.
7. À 1440 px puis à **900 px** de large : bord droit du contrôle < bord gauche de `#btn-fond` (jamais de chevauchement). *(v2.52 : plus de `#panels-droite`.)*
8. *(v2.52)* Le champ commence 8 px après le bord droit du « ? » (`#guide-rouvrir`).
   - Vérification : `getBoundingClientRect` et `getComputedStyle`.

### 18.2 Panneau « Fond de carte » *(v2.52)*
1. `#fond-panel` caché au chargement ; un clic sur `#btn-fond` l'ouvre.
2. Titre « Fond de carte », un `[role=radiogroup]`.
3. Deux `.fond-carte-btn` : `simple` libellé « Simple », `aerial` libellé « Aérienne », chacun avec une vignette (`img[src]`).
4. *(v2.51)* Au chargement : `aerial` `aria-checked="true"`, `simple` `"false"` ; `fondActuel === FOND_DEFAUT === 'aerial'`.
5. Aucun `.cartefacile-btn-icon--stack` ni `.cartefacile-ctrl-map-selector-panel` dans le DOM.

### 18.3 Changer de fond conserve les couches AMIDOMAR
*Pourquoi ce test : l'ancien `MapSelectorControl` effaçait toutes nos couches
(constaté sur la v2.35 publiée, 321 → 155 couches).*
1. Ouvrir le panneau « Fond de carte » (fermé au chargement), relever les couches dont la source n'est pas dans `sourcesFond` (attendu : > 5 ; 23 couches et 18 sources au 6 nov. 2026).
2. *(v2.51 : sens inversé, on part d'Aérienne)* Cliquer « Simple », attendre 2,5 s → **aucune** de ces couches ne manque ; toutes leurs sources présentes ; `layout.visibility` de chacune inchangée ; leur ordre relatif inchangé ; `sourcesFond` ne contient plus que les sources du nouveau fond (`plan_ign`) ; `simple` coché.
3. Revenir en « Aérienne » → aucune couche perdue.
4. Focus sur « Simple », flèche → : sélection **et** focus passent sur « Aérienne ».
5. Clic sur la carte après bascule → `#coords-popup` visible.
6. `pageerror` : 0.

### 18.4 Non couvert par le harnais
- Le **rendu réel** du fond Aérienne (tuiles IGN injoignables depuis le conteneur de test) : à vérifier sur la version publiée — l'orthophoto s'affiche et les couches AMIDOMAR sont dessinées par-dessus.
- La comparaison visuelle fine avec cartes.gouv.fr (police Marianne chargée ou non, rendu sur fond Aérienne).



## 19. Liste des zones autorisées rangée Secteur → Commune → Zone *(v2.37)*

*Harnais : `test_regles_locales.js` (§19.1, Node) et `test_zones_secteurs_chromium.js`
(§19.2, Playwright). Dernière exécution : 10 nov. 2026 — 20/20 Node, 9/9 Chromium.*

**Point de vigilance pour §17.4** : depuis la v2.37, les zones proches sont répétées
en tête de liste. Les comptes « 57 zones listées » / « 56 autres zones » portent
donc sur la partie qui suit le titre « Toutes les zones », pas sur tout le HTML
(60 boutons `env-zone-lien` au total hors zone, dont 3 proches).

### 19.1 Contenu (Node, `blocReglesLocales` appelé directement)
1. Fiche 83 : `secteurs` = deux plages, 1–30 et 31–99 ; `message_titre` = « La DDTM du Var délivre de nouvelles AOT de mouillage individuel uniquement… » ; plus aucun paragraphe « Zones connues à ce jour » ni « Les autres zones connues ».
2. Point hors zone à l'est de Giens (43.045, 6.155) : deux `<details class="env-secteur">`, **aucun** attribut `open`.
3. Comptes : « Bandol → Le Lavandou · 7 communes · 29 zones · 1 025 emplacements » ; « Cavalaire-sur-Mer → Saint-Raphaël · 9 communes · 28 zones · 740 emplacements » ; Hyères « 10 zones · 314 emplacements » ; aucune « Autres zones ».
4. 16 `<details class="env-commune">`, d'ouest en est : Bandol, La Seyne-sur-Mer, Toulon, Hyères, La Londe-les-Maures, Bormes-les-Mimosas, Le Lavandou, puis Cavalaire-sur-Mer … Saint-Raphaël.
5. « emplacements », jamais « unités » ; dans une commune, la zone est nommée sans la commune (« Madrague de Giens, zone A »).
6. « Les plus proches de votre emplacement » *(« … de votre point » jusqu'en v2.44)* : `CONFIG.zonesProches` (3) zones, toutes à Hyères, chacune avec une distance au format « 180 m » / « 1,6 km », croissante.
7. Sans point (`lngLat` null) : pas de section « proches », 57 zones dans la liste rangée.
8. Fiche sans `secteurs` : communes listées directement (16), aucun `env-secteur-nom`.
9. Zone dont `source` ne porte pas de numéro de carte : rangée sous « Autres zones ».
10. Nom de secteur contenant du HTML (`<b>x</b>`) : échappé.

### 19.2 Rendu (Chromium, Shom LIMTM simulé → 83)
1. Saisir « 43.045, 6.155 », valider : carte orange avec le nouveau titre.
2. « Voir les zones » : deux secteurs repliés ; 3 zones proches rendues (hauteur > 0) ; ni « unités » ni « Zones connues » dans le panneau.
3. Ouvrir « Secteur Ouest Var » puis Hyères : 10 zones visibles, hauteur rendue > 0.
4. Cliquer une zone de la commune, puis une zone « proche » : la liste reste ouverte, **0** `pageerror`.

### 19.3 Non couvert par les harnais — à vérifier sur la version publiée
- Rendu à 390 px de large (téléphone).
- Recadrage réel de la carte sur la zone cliquée avec le fond IGN (fond injoignable dans le conteneur).

## 20. Habitats sensibles de l'OFB — herbiers, maërl, coralligène *(v2.39)*

*Harnais : `test_habitats_chromium.js` (Playwright). Point 43.2678, 6.6228 (Var),
Shom LIMTM simulé (83), WFS « habitat » de l'OFB simulé selon le cas, reste du
réseau coupé. Dernière exécution : 18 nov. 2026 — 22/22.*

### 20.1 Légende
1. Le groupe « Habitats sensibles » contient exactement, dans l'ordre : « Herbiers de zostères (2024) », « Herbiers de posidonie (2022) », « Bancs de maërl (2024) », « Coralligène ».
2. Les quatre cases sont **décochées** au chargement.
3. `index.html` n'appelle plus `sextant.ifremer.fr`.
4. 0 `pageerror`.

### 20.2 Posidonie au point (couche Nav&Co simulée : deux polygones « Posidonie » identiques)
*(revu en v2.40 : les habitats sont des points de vigilance)*
1. **Un seul** point d'habitat : deux polygones identiques donnent un message.
2. Point « Herbier de posidonie », étiquette « Espèce protégée ».
3. Bloc replié : détail caché, **un seul** bouton, compte de l'intitulé = nombre de points.
4. Détail : le message de l'OFB tel quel (« Posidonie : espèce protégée. Pour mouiller j'évite les zones sombres… »), le lien vers l'arrêté du préfet maritime n°123/2019, l'avertissement « il ne fait pas foi » **une seule fois**.
5. **Pas de blocage** : bloc non rouge, bloc « À reporter » affiché.
6. Trois requêtes OFB au point (plus deux à 50 m pour le lien DN, *v2.80*, §23.8), `propertyName` limité à `herbier,subtitle,url` / `legende` / `biocenose` ; aucun champ `auteur` ni `validateur` demandé.
7. 0 `pageerror`.

### 20.3 Maërl et coralligène au point
1. Deux points, dans l'ordre : « Banc de maërl », puis « Coralligène », étiquette « Habitat fragile » ; un seul avertissement « indicatif » *(v2.40)*.
2. *(v2.47)* Textes au vouvoiement : « Pour mouiller, évitez ces fonds. Ancrez-vous dans les zones sableuses. » (maërl) et « … évitez ces fonds rocheux. Ancrez-vous dans les zones sableuses. » (coralligène), aucun « j'évite » ni « j'ancre ». Avertissement raccourci : « … il ne fait pas foi. Sur place, c'est ce que vous voyez qui compte. », sans « hors des zones cartographiées ».
3. Pas de blocage. 0 `pageerror`.

### 20.4 Rien au point
1. Aucune carte d'habitat (rien n'est dit, comme pour Natura 2000 depuis v2.19).

### 20.5 OFB en panne (HTTP 500)
1. Aucun point d'habitat ; carte grise « Herbiers et habitats fragiles : vérification impossible » dans la ligne repliée « Non vérifié ici » *(v2.40 ; avant : sous « Ce que la carte n'a pas pu vérifier »)*.
2. Pas de blocage, coordonnées affichées. 0 `pageerror`.

### 20.6 Non couvert par le harnais — à vérifier en réel
- Tuiles réellement affichées par le serveur de l'OFB et statut ✓ des quatre cases (la case zostères teste une tuile du golfe du Morbihan, `tuileTest`).
- Clic réel : rade d'Hyères (43.05, 6.2) → posidonie ; golfe du Morbihan (47.56049, -2.77289) → zostère marine ; rade de Brest (48.30, -4.42) → maërl. *(Vérifié en local le 18/11/2026 ; **vérifié sur la version publiée le 19/11/2026** (v2.43), avec en plus 43.2678, 6.6228 → posidonie et 43.03247, 6.45464 → coralligène ; quatre cases de légende ✓.)*
- Rendu téléphone (375 px) : **vérifié le 19/11/2026 sur la version publiée** (v2.45) — point « Coralligène » affiché, pas de défilement horizontal. Voir le défaut du champ de recherche au §20 bis.5.

## 20 bis. Sites sensibles pour les oiseaux et les phoques (OFB, Nav&Co) *(v2.43)*

Harnais : `cd tests && node test_faune_chromium.js` (Playwright). Point 43.2678, 6.6228 ; WFS « usage » de l'OFB simulé, WFS « habitat » vide, Shom simulé (83).

### 20 bis.1 Oiseaux au point (deux polygones identiques, message sur deux lignes avec lien au format réel de l'OFB)
1. Un seul point « Site sensible pour les oiseaux », étiquette « Période sensible », sous-titre « PETITE MER DE GAVRE, période sensible : hiver ».
2. Le détail reprend le message tel quel, un paragraphe par ligne, et cite « application Nav&Co ».
3. Le lien est reconstruit : adresse https exacte, `target="_blank"`, `rel="noopener"`, texte « ici. », aucune balise `<u>` conservée.
4. Pas de blocage (bloc non rouge, coordonnées affichées). Une seule requête « usage », `propertyName=nom_site,saison,messa_sens,gr_pho`, filtre `INTERSECTS`. 0 `pageerror`.

### 20 bis.2 Phoques au point (`gr_pho` = « 1 », cible collée à l'adresse, `<script>` dans le message)
1. « Site sensible pour les phoques », « période sensible : été ».
2. Adresse réparée : `https://parc-marin-iroise.fr/editorial/la-reglementation` (sans « _blank »).
3. Aucune balise du message injectée (ni `script` ni `u`), aucun dialogue ouvert. 0 `pageerror`.

### 20 bis.3 Rien au point
Aucun point « Site sensible », aucune carte grise « oiseaux et phoques ». 0 `pageerror`.

### 20 bis.4 OFB en panne (HTTP 500)
Aucun point ; carte grise « Sites sensibles pour les oiseaux et les phoques : vérification impossible » dans « Non vérifié ici ». Pas de blocage, coordonnées affichées. 0 `pageerror`.

### 20 bis.5 Non couvert par le harnais — à vérifier en réel
- Clic réel : Kersabu (47.70175, -3.32268) → oiseaux, hiver *(vérifié en local puis **sur la version publiée** le 19/11/2026)* ; chaussée de Sein (48.04587, -4.92099) → **deux** points « Site sensible pour les phoques » (été et hiver, messages différents) *(vérifié sur la version publiée le 19/11/2026)* ; un point du Var → rien *(vérifié en local)*.
- Rendu téléphone (375 px) : **vérifié le 19/11/2026 sur la version publiée** (v2.45) — chaussée de Sein, points et messages lisibles dans le détail, pas de défilement horizontal.
- ⚠️ **Défaut constaté sur téléphone (375 px), 19/11/2026, v2.45, sans lien avec ce point** : l'en-tête du panneau « Couches affichées » recouvre le centre et la droite du champ de recherche (`elementFromPoint` au centre du champ → `panel-header`). Toucher le champ ouvre le panneau au lieu de permettre la saisie ; seul le bord gauche du champ reste utilisable. Signalé à Nicolas, non corrigé.

## 21. Panneau du point : bandeau de verdict et sections *(v2.40)*

*Harnais : `test_regles_locales.js` (§21.1, Node), `test_habitats_chromium.js` (§20),
`test_mouillages_voisins_chromium.js` (§15), `test_interdit_chromium.js` (§21.4, v2.48).
Dernière exécution : 19 nov. 2026 — `test_regles_locales.js` 79/79, `test_interdit_chromium.js` 17/17.*

### 21.5 Quatre sections fixes et cartouches du bandeau *(v2.61)*
*Harnais : `test_mouillages_voisins_chromium.js` (§15.a à §15.f), `test_preremplissage_dn_chromium.js` (cartouche « zone sensible »), `test_regles_locales_chromium.js`. Dernière exécution : 14 déc. 2026, en local servi en HTTP (Chromium).*
1. Site Natura 2000 simulé au point → cartouche « Zone sensible : étude d'incidence » dans le bandeau, titre du bandeau inchangé. **Vérifié** (`test_preremplissage_dn_chromium.js`, 33 OK).
2. Aucun site Natura 2000 → pas de cartouche « zone sensible ». **Vérifié** (même harnais).
3. ZNIEFF seule → cartouche « Zone sensible ». **Lecture du code seulement, pas de contrôle automatisé.**
4. Var hors zone : le paragraphe de masquage des coordonnées est rendu et s'atteint en faisant défiler le panneau (il n'est plus dans la fenêtre sans défilement, le panneau portant quatre sections). **Vérifié** (`test_regles_locales_chromium.js`, 17 OK).
5. Rendu vu sur captures, ordinateur (1440 × 900) et téléphone (390 × 800) : bandeau vert, deux cartouches, « Non vérifié ici » replié, quatre sections dans l'ordre, mention « positions simulées ». **Vérifié à l'œil le 14 déc. 2026.**
6. Harnais rejoués le 14 déc. 2026 : tous au vert sauf deux, **déjà instables avant la v2.61** et sans lien avec le panneau — `test_interface_chromium.js` (§10.8 / §10.9bis, un à deux échecs variables d'une exécution à l'autre sur la liste de recherche) et `test_accessibilite_couches_chromium.js` (délai dépassé à l'attente du chargement, y compris sur la v2.60). `test_fond_recherche_chromium.js` a échoué une fois sur la v2.60 puis est passé (29 OK).
7. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude (800 px de large), point `43.2678, 6.6228` : bandeau vert « Demande d'autorisation possible dans cette zone », cartouche « Mouillages voisins : rayon d'évitage à vérifier », « Non vérifié ici (1) · cultures marines » sous le bandeau, quatre sections dans l'ordre, « 7 à moins de 100 m, le plus proche à 10 m. », mention « positions simulées » ; longueur 12 m saisie → cartouche rouge « Risque de collision : à lire ci-dessous » et résultat « estimé à 35 m avec un risque de collision ». Les 16 couches en ✓. Console : seules erreurs, des 404 de tuiles du fond de carte (`data.geopf.fr/wmts`), sans lien avec le panneau.
8. **Pas vérifié en réel** : le cartouche « Zone sensible : étude d'incidence » (le point testé n'est pas dans un site Natura 2000 ; couvert par le harnais avec un site simulé). Un Chromium sans affichage ne charge pas les couches de la version publiée (carte jamais « prête ») : ne pas s'en servir pour vérifier la version en ligne.

### 21.1 Bandeau de verdict (Node, `bandeauVerdict` appelé directement)
1. 83 dans une zone « tous » → `env-verdict--ok`, « Demande d'autorisation possible dans cette zone », « Sous réserve de places disponibles ».
2. 83 hors zone → `env-verdict--non`, « Nouvelle demande d'autorisation impossible dans cette zone », « Consultez les zones autorisées par la DDTM, ou les ZMEL et les ports sur la carte. » *(v2.48)*.
3. 83 dans une zone « professionnels » → `env-verdict--pro` (gris), même titre, « Cette zone est réservée aux professionnels. » *(v2.48)*.
4. 22 (aucune zone) → `env-verdict--non`, même titre, « Inscrivez-vous sur la liste d'attente de la DDTM ou consultez les ZMEL et les ports sur la carte. » *(v2.48)*. Plus aucun ancien titre (« Pas de nouvelle autorisation… », « Zone réservée aux professionnels »).
5. 29 (pas de fiche) → `env-verdict--neutre`, « Règles locales non renseignées ici ».
6. Deux départements → neutre. Département inconnu → chaîne vide (pas de bandeau).
7. 83 en brouillon (fichier tel quel) → verdict final (rouge hors zone) + lien « Voir les règles locales », **sans** « Information provisoire » *(v2.41)*. 83 publié, 22, 56 hors zone et en zone → lien présent ; 29 (pas de fiche) → pas de lien *(v2.42)*.
   - Rendu (vérifié en local le 19/11/2026) : un clic sur le lien déplie le détail de la carte de la DDTM, qui contient « Information provisoire », et place le focus sur son bouton.
8. 56 hors zone → rouge ; dans Port Guen → vert ; dans une zone du 83 → rouge.

### 21.2 Rendu (Chromium) — couvert par §15 et §20
1. Intitulés dans l'ordre : Règles locales → Mouillages voisins (s'il y en a) → Points de vigilance → Précision sur la zone → À reporter ; la ligne « Non vérifié ici » après le bloc des voisins.
2. Badge « À compléter » visible tant que la longueur du navire est vide.
3. Points de vigilance : un seul bouton, détail caché au départ, avertissement « indicatif » unique.

### 21.3 Non couvert par les harnais — à vérifier en réel
- Bandeau et couleurs sur la version publiée (Var, Morbihan, Côtes-d'Armor, Finistère).
- Barre réduite : « N points de vigilance », « Nouvelle demande impossible ici » *(v2.48 ; couvert pour l'APB par §21.4.c)*.
- Vrai APB et vraie parcelle de cultures marines sur la version publiée (§21.4 les simule ou ne les couvre pas).

### 21.4 Interdiction au point sous le bandeau commun *(v2.48)*
*Node : `test_regles_locales.js` (`bandeauVerdict(…, interdit)`). Chromium : `test_interdit_chromium.js`,
Shom LIMTM simulé (83), WFS APB simulé (« APB de test »), reste du réseau coupé.*

a. Node — la règle locale prime : 22 + APB → phrase de la DDTM, lien « Voir les règles locales » ; zone pro 83 + APB → gris.
   À défaut (83 en zone « tous », 29, deux départements, département inconnu) → rouge, phrase « Vous êtes dans une zone protégée par arrêté de biotope. », lien « Voir le détail de la zone » (`data-cible="interdit"`).
b. Chromium, 43.2678, 6.6228 (Var, zone 1 La Bouillabaisse) + APB : bandeau rouge, titre commun, phrase de l'APB, lien « Voir le détail de la zone » ; carte rouge « Arrêté de protection de biotope » ; pas de carte de règle locale ; ni marqueur ni coordonnées. Le lien et le bouton « Voir le détail » ouvrent la vue détail titrée « Arrêté de protection de biotope », rappel « Votre emplacement : Nouvelle demande d'autorisation impossible dans cette zone », détail nommant l'arrêté.
c. Chromium, 43.045, 6.155 (Var, hors zone) + APB : phrase de la DDTM, lien « Voir les règles locales » (ouvre la règle locale), carte de règle locale puis carte de l'APB. Barre réduite « Nouvelle demande impossible ici ». Aucune erreur JavaScript.
d. Non couvert : parcelle de cultures marines (même chemin de code, textes « Parcelle de cultures marines » / « Vous êtes sur une parcelle de cultures marines. »), à vérifier sur un vrai point (§ cultures marines, test 1).
- Rendu à 390 px.

## 22. Détail déplié sous sa ligne *(v2.62 ; remplace la vue détail des v2.44 et v2.49)*

*Harnais : `test_detail_deplie_chromium.js` (Playwright ; ex `test_vue_detail_chromium.js`). Point 43.045, 6.155 (Var, hors zone),
LIMTM simulé (83) et un herbier de posidonie simulé. Dernière exécution : 14 déc. 2026, en local servi en HTTP (Chromium) — 23 OK, 0 échec.*

### 22.1 Synthèse, tout replié
1. Verdict, « Zone autorisée », « Environnement » visibles ; aucun détail déplié.
2. Libellés « Voir les zones », « Voir ce que ça implique », « Voir les règles locales », tous `aria-expanded="false"` ; chevron ▾.

### 22.2 « Voir les zones » déplie sous la carte
1. La liste des zones apparaît dans la carte de la règle locale (classe `env-carte--ouverte`) ; le reste du panneau reste là.
2. Bouton « Masquer les zones », lien du bandeau « Masquer les règles locales », `aria-expanded="true"`, chevron ▴.
3. Filet à gauche du détail (3 px). Aucun reste de la vue détail (lien de retour, rappel). Le panneau ne bouge pas.
4. Clic sur une zone : la carte se recadre, la liste reste dépliée.

### 22.3 « Masquer les zones » replie
1. Liste repliée ; libellés et `aria-expanded` revenus à l'état initial, bandeau compris.

### 22.4 « Voir ce que ça implique »
1. Le détail de l'environnement se déplie sous sa liste ; « Zone autorisée » reste visible ; bouton « Masquer ce que ça implique ».
2. Le lien du bandeau n'est pas touché. Le détail porte l'étiquette du point (« Espèce protégée »).
3. Échap efface le point (plus de sens particulier dans un détail).

### 22.5 Lien du bandeau et nouvel emplacement
1. « Voir les règles locales » déplie la carte de la règle et l'amène à l'écran ; second clic : replié.
2. Un nouvel emplacement repart replié.

### 22.6 Téléphone (390 × 844)
1. Volet à 60 % de l'écran au plus ; le détail se déplie sans que le volet bouge ; pas de débordement horizontal.

### 22.7 Interdiction au point (`test_interdit_chromium.js`, 16 OK le 14 déc. 2026)
1. « Voir le détail de la zone » déplie le détail de l'APB sous sa carte, le bandeau reste affiché, le lien devient « Masquer le détail de la zone » ; second clic : replié.
2. « Voir le détail » de la carte déplie le même détail, le lien du bandeau suit.
3. Hors zone + APB : le lien du bandeau déplie la règle locale, pas l'APB.

### 22.8 Non couvert — à vérifier en réel
1. Lecture au lecteur d'écran des états « déplié / replié ».
2. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude (800 px de large), point `43.045, 6.155` (Var, hors zone) : « Voir les règles locales » du bandeau déplie la liste des zones et devient « Masquer les règles locales », le bouton de la carte devient « Masquer les zones » ; « Voir ce que ça implique » déplie le détail d'un vrai point de vigilance et devient « Masquer ce que ça implique » ; second clic sur le lien du bandeau : replié. Aucun reste de la vue détail, aucune erreur JavaScript en console.

## 23. Bouton « Commencer une première demande pour cet emplacement » *(v2.45)*

*Harnais : `test_preremplissage_dn_chromium.js` (Chromium, réseau coupé, services simulés ; la page est servie avec des clés DN fictives `champ_GPS`…). Dernière exécution : 19 nov. 2026 — 29/29.*

> **v2.73** : le bouton s'appelle « Débuter ma demande », il est placé avant les valeurs à recopier, et le fichier livré porte les vraies clés. Les tests à clés fictives sont joués avec `?test=1`. Dernière exécution : 15 déc. 2026 — 39/39.

### 23.1 Fichier livré, sans `?test=1` *(v2.73)*
1. Var, zone La Bouillabaisse (43.2678, 6.6228) : bouton « Débuter ma demande » **visible mais inactif** (grisé, sans lien, `aria-disabled`) ; note « Bientôt disponible… » ; un clic n'ouvre rien. Bloc « À reporter » et boutons « Copier » inchangés.

### 23.2 Toutes les valeurs (clés fictives)
1. Même point, Natura 2000 trouvé (« Site de test »), fond « Sables » : bouton visible, libellé exact, `target="_blank"` + `noopener`.
2. Lien `https://demarche.numerique.gouv.fr/commencer/<démarche>?…` avec : GPS `43.267800, 6.622800` ; département `83` ; commune `[]=83990&[]=83119` (Saint-Tropez) ; lieu-dit « La Bouillabaisse » ; Natura `true` + nom du site ; fond en tableau d'un élément `[]=Sable` *(v2.84)*.
6. *(v2.73)* Bouton placé avant le cadre des valeurs à recopier ; note « Formulaire en cours de test : un dossier déposé ici ne sera pas instruit… ».
3. Pas de rayon tant que le calcul n'est pas fait ; après saisie 8 m / 4 m → rayon `14`.
4. Aucune donnée du navire (longueur, colonne, immatriculation) dans le lien.
5. *(v2.55)* Au même point, le point de vigilance « Site Natura 2000 » porte l'étiquette « **Zone sensible** » (plus « Étude d'incidence ») ; le détail contient toujours « Une étude d'incidence sera réalisée… ».

### 23.3 Hors zone (Var en brouillon : coordonnées affichées)
1. 43.20, 6.70, Natura vérifié vide, fond « Graviers » : Natura `false` sans nom de site ; pas de nature du fond ; ni commune ni lieu-dit.

### 23.4 Services muets
1. API Carto et repli WFS en panne, Shom sans donnée : bouton visible avec le GPS ; **ni oui ni non** pour Natura ; pas de nature du fond.

### 23.5 Bouton absent
1. Côtes-d'Armor en mer (48.80, -3.00) : coordonnées retenues → bouton absent avec le bloc.
2. `?vue=existant` : pas de bouton. « Effacer le point » : bouton caché.

### 23.7 Fichier livré avec `?test=1` *(v2.73)*
1. Bouton actif ; adresse `/commencer/<identifiant de la démarche en test>` ; six champs envoyés (GPS, commune, lieu-dit, Natura 2000, nom du site *(v2.83)*, nature du fond), tous avec une vraie clé ; pas de département.

> **v2.73 vérifiée sur la version publiée**, navigateur intégré de l'app Claude, 15 déc. 2026, point `43.2678, 6.6228` : sans `?test=1`, bouton « Débuter ma demande » visible, grisé, sans lien, note « Bientôt disponible… » ; avec `?test=1`, bouton actif, adresse `/commencer/<identifiant>` et cinq champs (GPS, commune 83990 / 83119, lieu-dit « La Bouillabaisse », Natura `false`, nature du fond `[]=Sable ou vase`). Aucune erreur JavaScript. Le lien n'a **pas** été ouvert (il créerait un brouillon de dossier) : formulaire réellement prérempli non vérifié. Série complète rejouée avant publication : au vert (le harnais §18, instable, repassé à la relance).

> **Essai de Nicolas, 15 déc. 2026** (v2.73 publiée, `?test=1`) : le formulaire de la démarche en test s'ouvre prérempli, toutes les valeurs arrivent (« Oui, tout est rempli »). À refaire après toute retouche du formulaire et à la publication de la démarche.

### 23.8 Herbier ou maërl à moins de 50 m *(v2.80)*
OFB simulé, département 29 (pas de règle locale, donc bouton toujours proposé), Natura 2000 trouvé :

| Cas | Valeur dans le lien | Point de vigilance herbier / maërl |
|---|---|---|
| posidonie au point (43.2678, 6.6228) | `Oui` | oui |
| posidonie à moins de 50 m, rien au point (43.0320, 6.1700) | `Oui` | **aucun** |
| maërl au point (48.3000, -4.4500) | `Oui` | oui |
| maërl à moins de 50 m, rien au point (48.3006, -4.4500) | `Oui` | **aucun** |
| rien à moins de 50 m (48.3012, -4.4500) | absente | aucun |
| herbiers muets, maërl trouvé à moins de 50 m | `Oui` | aucun |
| herbiers muets, maërl vide | absente | aucun |
| les deux couches muettes | absente, autres valeurs toujours envoyées | aucun |

1. Deux requêtes `DWITHIN` (herbiers, maërl ; pas le coralligène), rayon `68.4` à 43,032° de latitude.
2. Fichier livré : `Oui` sur la vraie clé de la question, en valeur simple (pas de `[]`).
3. « Non » n'apparaît dans aucun des liens construits par le harnais.
4. *(v2.81)* Nature du fond, tableau `[]` : réponse du Shom, plus l'habitat connu de l'OFB **au point exact**. *(libellés v2.84)* Sables + posidonie au point → « Sable » et « Herbier (posidonie, zostère) » ; sables (ou sables et graviers) + maërl au point → « Sable » et « Maërl » ; sables vaseux + posidonie → « Sable », « Vase » et « Herbier (posidonie, zostère) » ; graviers seuls ou Shom sans donnée + maërl au point → « Maërl » seul ; roche + herbier + maërl → les trois ; habitat à moins de 50 m seulement, ou OFB muet → réponse du Shom seule (rien avec des graviers).

> **Essai de Nicolas dans DN, 17 déc. 2026** (v2.80 publiée, `?test=1`, 47.76827, -4.00691) : Natura 2000 rempli, question herbier / maërl sur « Oui » avec la mention « Donnée remplie automatiquement ». « Nature du fond » vide, d'où la v2.81.

**Exécution du 17 déc. 2026 (v2.80, sur la v2.79)** — `test_preremplissage_dn_chromium.js` 68/68 ; série complète au vert. Les cinq premiers points du tableau ont aussi été rejoués avec le **vrai service de l'OFB** (département simulé) : mêmes valeurs. Deux harnais instables : `test_accessibilite_couches_chromium.js` a dépassé son délai de chargement une fois, puis 22/22 trois fois ; `test_interface_chromium.js` échoue par moments sur 1 à 3 contrôles, **y compris sur la v2.78** : il interroge le vrai service de recherche d'adresses. Réseau coupé, la v2.78 et cette version donnent le même résultat.

**Vérifié sur la version publiée (v2.80)** — 17 déc. 2026, navigateur intégré, `?test=1`, tous services réels : La Bouillabaisse et rade de Brest 48.3000 → `Oui` avec bandeau orange et point de vigilance ; rade de Brest 48.3006 → `Oui`, sans point de vigilance ; 48.3012 → valeur absente. 43.0320, 6.1700 : bandeau rouge (Var hors zone), donc pas de bouton — valeur contrôlée au harnais seulement. Aucune erreur JavaScript. Le lien n'a **pas** été ouvert. Aux points où le bouton est proposé, Natura 2000 vaut `false` : l'essai dans DN demande un autre point, en site Natura 2000.

**Exécution du 17 déc. 2026 (v2.81)** — `test_preremplissage_dn_chromium.js` 92/92, série complète au vert.

**Vérifié sur la version publiée (v2.81)** — 17 déc. 2026, navigateur intégré, `?test=1`, services réels : 47.76827, -4.00691 → Natura `true`, herbier `Oui`, nature du fond « Maërl » ; 48.3006, -4.4500 (maërl à moins de 50 m seulement) → `Oui`, pas de nature du fond ; 43.2678, 6.6228 → `Oui`, « Sable ou vase » et « Herbier (posidonie, zostère) ». Aucune erreur JavaScript. Lien non ouvert.

### 23.9 Nom du ou des sites Natura 2000 *(v2.83)*
Fichier livré avec `?test=1` (vraie clé), département 29, zonages simulés au 43.00, 6.40 :
1. Un site → son nom. Deux sites, dont un nom avec une virgule → `Golfe du Morbihan, côte ouest de Rhuys ; Golfe du Morbihan`.
2. Hors site, ou service muet : aucun nom dans le lien, bouton toujours utilisable.

**Exécution du 17 déc. 2026 (v2.83)** — `test_preremplissage_dn_chromium.js` 100/100 ; reste de la série au vert, sauf deux harnais instables : `test_fond_recherche_chromium.js` (arrêt au §18.3 une fois, puis 29/29 deux fois) et `test_interface_chromium.js` (0 à 2 échecs selon le passage : virgule ambiguë, inversion). Mêmes échecs constatés sur la v2.82 rejouée le même jour. En local avec les **vrais services** : 47.76827, -4.00691 (Glénan) → « Archipel des Glénan ; Archipel de Glenan » ; 48.3012, -4.4500 → Natura `false`, aucun nom. Le point 43.00, 6.40 de la demande est à terre pour la carte : pas de bouton.

**Vérifié sur la version publiée (v2.83)** — 17 déc. 2026, Chromium piloté (Playwright, 1 280 × 900), `?test=1`, services réels : 47.76827, -4.00691 → « Archipel des Glénan ; Archipel de Glenan » ; 48.3012, -4.4500 → Natura `false`, aucun nom. Aucune erreur JavaScript. Lien non ouvert.

### 23.10 Nature du fond par code Shom *(v2.84)*
Fichier livré avec `?test=1` (vraie clé `champ_Q2hhbXAtNzIxOTE3MQ[]`), réponse du Shom simulée, les 24 codes un par un :

| Options dans le lien | Codes |
|---|---|
| Sable | NFS, NFSF, NFSG, NFGS, NFSFG |
| Vase | NFV, NFGV, NFVG |
| Sable **et** Vase | NFSV, NFSFV, NFVS, NFVSF, NFSGV, NFSSi, NFSFSi |
| Sable **et** Roche | NFCS, NFSC, NFSFC |
| Roche | NFRoche, NFC, NFCG, NFGC, NFCV |
| aucune | NFG |

1. Tout code connu de la carte a une correspondance ; toute option envoyée existe dans le formulaire.
2. « Sable ou vase » n'apparaît dans aucun des liens construits par le harnais.

**Exécution du 17 déc. 2026 (v2.84)** — `test_preremplissage_dn_chromium.js` 136/136 ; reste de la série au vert, sauf `test_interface_chromium.js`, instable : 0 à 3 échecs selon le passage (virgule ambiguë, inversion), les mêmes sur la v2.83 rejouée le même jour. Options du formulaire relues sur la page publique de préremplissage : les sept libellés attendus, sans « Sable ou vase ». Table identique à celle de la base. En local avec les **vrais services** : 47.76827, -4.00691 (sables et graviers) → « Sable », « Maërl » ; 43.2678, 6.6228 (vases et sables fins) → « Sable », « Vase », « Herbier (posidonie, zostère) » ; 48.3012, -4.4500 (Shom sans donnée) → rien.

**Vérifié sur la version publiée (v2.84)** — 17 déc. 2026, Chromium piloté (Playwright, 1 280 × 900), `?test=1`, services réels : mêmes valeurs qu'en local aux trois points ci-dessus. Aucune erreur JavaScript. Lien non ouvert.

### 23.6 Non couvert par le harnais — à vérifier sur DN, une fois les clés relevées
- Ouvrir un vrai lien sur 152356 (crée un brouillon = écriture DN, avec l'accord de Nicolas) et vérifier champ par champ que chaque valeur arrive : format accepté par le champ formaté « Coordonnées GPS », options « Sable » / « Vase » / « Roche » existantes, commune reconnue, `true` qui ouvre bien le bloc conditionnel Natura.
- *(v2.80)* Avec `?test=1`, sur un point en site Natura 2000 proche d'un herbier : la question « herbier ou maërl » s'ouvre sur « Oui » (**fait** par Nicolas le 17/12/2026). *(v2.81)* Au 47.76827, -4.00691, « Nature du fond » s'ouvre sur « Sable » et « Maërl » *(v2.84)* : **pas encore fait**. Crée un brouillon, à ne pas déposer.
- *(v2.83)* Avec `?test=1`, sur un point en site Natura 2000 (47.76827, -4.00691) : « Nom du ou des sites Natura 2000 » s'ouvre rempli. **Pas encore fait** (crée un brouillon, à ne pas déposer).
- **À refaire après toute retouche du formulaire DN** : une clé changée est ignorée sans message.
- Rendu à 390 px et dans l'iframe d'amidomar.beta.gouv.fr (ouverture du nouvel onglet).

## 24. Boutons de carte façon cartes.gouv.fr *(v2.49 ; refait en v2.52)*

*Harnais : `test_outils_carte_chromium.js` (Playwright). Point 43.045, 6.155 (Var, hors zone),
Shom LIMTM simulé (83), reste du réseau coupé. Un bouton est « libre » si c'est bien lui
qui est dessiné en son centre (rien par-dessus). Réécrit pour la v2.52 (37 vérifications).*

### 24.1 Ordinateur (1440 × 900) — place et aspect
1. Plus de `.maplibregl-ctrl-geolocate`, `.maplibregl-ctrl-compass`, `.maplibregl-ctrl-zoom-in`, ni `#panels-droite`.
2. `#guide-rouvrir` dans le coin haut gauche, à gauche de la recherche, même bord haut.
3. `#btn-fond` puis `#btn-couches` dans le coin haut droit, dans cet ordre.
4. `#btn-plein-ecran` au-dessus de `#btn-zoom-plus`, lui-même au-dessus de `#btn-zoom-moins`, coin bas droit ; l'échelle à leur gauche.
5. `#btn-territoires` dans le coin bas gauche.
6. Tous : 48 × 48, fond `rgb(255, 255, 255)`, couleur `rgb(0, 0, 145)`, coins 4 px (zoom : 48 × 48).
7. Pastille numérique sur `#btn-couches`.
8. Aucun bouton recouvert, avant et après l'ouverture d'un point ; le panneau du point ne chevauche aucun bouton.

### 24.2 Panneaux
1. `#btn-couches` → `#layer-panel` à gauche des boutons, bord haut aligné sur `#btn-fond`, bouton en Bleu France (ou sa teinte de survol `#1212FF`) ; les boutons de droite restent libres.
2. En-tête `rgb(227, 227, 253)`, 48 px, titre « Couches » ; plus de 5 cases à cocher.
3. `#btn-fond` → `#fond-panel` ouvert, `#layer-panel` refermé.
4. Échap → panneau refermé, focus sur `#btn-fond`.

### 24.3 Les boutons répondent
1. Zoom + puis zoom − : le zoom monte puis redescend d'au moins 0,5.
2. Plein écran : `document.fullscreenElement` posé, libellé « Quitter le plein écran », `#bandeau` masqué, `#proto` visible ; second clic → sortie.
3. « ? » rouvre le guide.

### 24.4 Sélecteur de territoires
1. 8 boutons dans l'ordre France hexagonale, Corse, Guadeloupe, Martinique, Guyane, La Réunion, Saint-Pierre-et-Miquelon, Mayotte, chacun avec une silhouette (`path[d]` non vide).
2. Le panneau s'ouvre à droite du bouton, bord bas aligné.
3. Guadeloupe → centre de la carte dans l'emprise, panneau refermé, message « 🚧 En construction : AMIDOMAR n'est pas encore disponible dans ce territoire. »
4. Martinique, Guyane, La Réunion, Saint-Pierre-et-Miquelon, Mayotte → recadrées, message affiché.
5. La croix referme le message.
6. Corse, puis France hexagonale (après un territoire d'outre-mer) → recadrées, **pas** de message.

### 24.5 Téléphone (390 × 844)
1. Colonne en haut à droite, dans l'ordre : fond, couches, territoires, plein écran, zoom + / −.
2. « ? » en haut à gauche ; la recherche s'arrête avant la colonne.
3. Point ouvert : le volet ne recouvre aucun bouton.
4. Couches puis territoires : un seul panneau ouvert.
5. Retour à l'écran large : territoires en bas à gauche, zoom en bas à droite, rien de recouvert.

### 24.6 Non couvert — à vérifier en réel
- Téléphone réel, y compris en paysage ; plein écran sur Android (absent sur iPhone, normal).
- Carte embarquée en iframe : le bouton plein écran n'apparaît que si la page hôte l'autorise (`allowfullscreen`).
- Rendu réel des tuiles sur les territoires d'outre-mer (fonds IGN, couches nationales).

## 25. Lisibilité des couches sur la photo aérienne *(v2.53)*

> **v2.67 (14 déc. 2026)** : les zones de mouillage autorisées ne sont plus en aplat orange. Attendu désormais : `zones_aot-fill` en motif (hachures Bleu France, hachures grises pour les zones réservées aux professionnels, images `hachure-zones_aot` et `hachure-zones_aot-pro` chargées et conservées au changement de fond) ; contour `#000091` de 2 px ; liseré blanc opaque de 5 px ; vignette de légende hachurée en Bleu France. Les lignes ci-dessous qui parlent de contour orange, de liseré de 3,5 px ou de « zones AOT en aplat » décrivent les versions antérieures. Harnais : 19 OK, 0 échec en local. **Vérifié en réel sur la version publiée** le 14 déc. 2026 (navigateur intégré de l'app Claude, Saint-Tropez, zone « La Bouillabaisse ») : hachures Bleu France et liseré blanc lisibles sur le plan et sur la photo aérienne (eau sombre), images conservées après changement de fond, aucune erreur JavaScript ; non regardé : sable clair, zone réservée aux professionnels.

> **v2.74 (15 déc. 2026)** : les ZMEL et les zones portuaires reçoivent le même liseré. Attendu : `zmel-halo` et `zonesport-halo` blancs, opaques, 5 px, placés juste sous leur contour, lui-même de 2 px ; case ZMEL décochée → le liseré disparaît avec la couche. Les cultures marines (images) ne sont pas concernées. **Vérifié en réel sur la version publiée** — 15 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude, ria d'Étel sur la photo aérienne : les ZMEL (17 contours à l'écran) sont cernées de blanc et se détachent de l'aplat Natura 2000 ; couches `zmel-halo` et `zonesport-halo` présentes (blanc, 5 px), contours à 2 px ; aucune erreur JavaScript. Aucune zone portuaire à l'écran à cet endroit : son liseré n'a pas été vu à l'œil. Série complète rejouée avant publication : entièrement au vert.

*Harnais : `test_accessibilite_couches_chromium.js` (Playwright, 1440 × 900). Voir DOCUMENTATION_FONCTIONNELLE.md §5.0.*

### 25.1 Ordre de dessin
1. Les 6 dernières couches du style sont, dans l'ordre : `aot-cercles-fill`, `aot-cercles-line`, `aot-points-c`, `mon-cercle-fill`, `mon-cercle-halo`, `mon-cercle-line` *(v2.58 : `ports-pts-halo` et `ports-pts-c` retirées avec les ports fictifs)*.
2. `aot-points-c` est au-dessus de toutes les couches en tuiles (`*-layer`).

### 25.2 Zones AOT
1. `zones_aot-halo` existe : `#ffffff`, 3,5 px, juste sous `zones_aot-line`.
2. Le contour garde l'expression orange `#b34000` / gris `#6a6a6a`.

### 25.3 ZMEL
1. `zmel-fill` a `fill-pattern = hachure-zmel` et l'image est chargée.
2. `zmel-line` reste `#f9a825`, plein.
3. La vignette ZMEL de la légende contient un `<pattern id="hach-zmel">`.
4. `zones_aot-fill` n'a pas de motif.

### 25.4 Cercle du plaisancier
1. Longueur 9 m, profondeur 5 m, point à ~15 m d'un mouillage existant → propriété `conflit = true`, couleur `#c9191e`.
2. Point loin de tout mouillage → `conflit = false`, `#18753c`.
3. `mon-cercle-line` : `line-dasharray` piloté par `conflit` (`[2, 1.5]` si vrai) ; `mon-cercle-halo` blanc.

### 25.5 Changement de fond
1. Passer en Simple → les 8 couches restent les dernières, `zones_aot-halo` présent, hachures ZMEL (motif et image) présentes.
2. `pageerror` : 0.

### 25.6 Non couvert — à vérifier en réel
- Le rendu visuel des tirets, liserés et hachures sur les tuiles réelles (harnais réseau coupé) ; le contraste effectif sur une côte claire (sable, rochers).

---

## 26. Un clic à terre efface le point précédent *(v2.54 ; bandeau rouge v2.63)*

> **v2.63** — le message « Attention, vous êtes à terre. » / « Positionnez votre mouillage sur une étendue d'eau. » est lu dans le **bandeau rouge** du volet (`.env-verdict--non`), et la ligne `#coords-hint` doit être vide. *Dernière exécution : 14 déc. 2026, Chromium en local — 14 OK, 0 échec.*

*Pourquoi ce test : jusqu'à la v2.53, la branche « à terre » sortait avant la
remise à zéro du point précédent — repère, cercle, phrase de masquage et coches
du guide restaient affichés (constaté sur la version publiée le 27/11/2026).*

Harnais : `tests/test_terre_chromium.js`. Réseau coupé sauf LIMTM simulé. Le
point de départ est choisi par la recherche (en mer, comme un clic) ; le clic
à terre est un **vrai clic souris** sur la carte, avec `estSurLEau` forcé à
`false` et le trait terre-mer du Shom indisponible (comportement prudent).

### 26.1 Point en zone, puis clic à terre
1. Rechercher `43.2678, 6.6228` (Var, zone 1) → 1 repère, coordonnées visibles, étape « emplacement choisi » cochée.
2. Clic à terre → `#coords-popup.terre`, message « Attention, vous êtes à terre… » ; **0 repère** ; `position === null` ; `#report-block` masqué ; étape décochée ; source `mon-cercle` vide.

### 26.2 Point hors zone, puis clic à terre
1. Rechercher `47.50, -3.05` (baie de Quiberon, rattachement 56 simulé) → phrase « … hors des zones autorisées par la DDTM … » visible.
2. Clic à terre → message « vous êtes à terre » ; `#report-masque` **caché** ; 0 repère.
3. `pageerror` : 0.

### 26.3 Non couvert par le harnais
- Le vrai verdict « à terre » (fond de carte et Shom réels) : vérifié en réel à Riantec — Stervins (voir « Dernière exécution »).
- L'estran reconnu par le Shom comme domaine maritime : chemin inchangé, couvert par les tests réels du §10.

## 27. ZMEL au millésime 2026 de Géolittoral *(v2.56 ; réponse dans le volet v2.63)*

> **v2.63** — le harnais lit la réponse dans le volet (`repondreZone(infosZmel(…))`) : bandeau bleu, sous-titre « Ici, la demande se fait auprès du gestionnaire de la zone. », aucune fenêtre ouverte ; titre, capacité et note inchangés. *Dernière exécution : 14 déc. 2026 — 9 OK, 0 échec.*

1. `data/zmel.geojson` : 701 features, toutes dans l'emprise métropole + Antilles, en degrés ; mêmes champs que le jeu précédent ; identique à `data/zmel-reel.geojson` ; aucune adresse e-mail dans les attributs.
2. Carte servie en HTTP : la couche `zmel` charge les 701 contours (pas le jeu `SECOURS`) ; hachures conservées ; une ZMEL de Loire-Atlantique et une des Antilles sont dessinées.
3. Clic sur une ZMEL : fenêtre avec nom, commune, capacité ; note « Zone officielle (Cerema / Géolittoral, millésime 2026, licence CC-BY)… ».
4. Aucune erreur de page.

*Dernière exécution : 4 déc. 2026, en local servi en HTTP (Chromium) — points 1 à 4 OK (701 contours chargés, hachures, fenêtres vérifiées à La Bernerie-en-Retz, Séné, Saint-Pierre et Bréhat, 0 erreur de page). Harnais rejoués : tous au vert ; `test_interface_chromium.js` instable (§10.9bis) sur cette version comme sur la précédente, avec au moins un passage à 22/22 sur chacune. Version publiée : vérifiée le 4 déc. 2026 (701 contours chargés, vrai clic sur la ZMEL « Plage des Carrés », La Bernerie-en-Retz : fenêtre, capacité et nouvelle note conformes).*

## 28. Fenêtre ZMEL sans nombre de postes *(v2.57)*

1. ZMEL avec « Non renseigné » (Île-de-Bréhat) ou « Non concerné » : aucune phrase « Capacité d'accueil » ; le reste de la fenêtre est inchangé.
2. ZMEL avec un nombre : « Capacité d'accueil : {n} navires. »
3. Aucune erreur de page.

*Dernière exécution : 7 déc. 2026, en local servi en HTTP (Chromium) — points 1 à 3 OK sur les 701 zones : 130 fenêtres sans phrase de capacité (« Non renseigné », « Non concerné », vide), 571 avec, 0 phrase fautive, 0 erreur de page. Harnais rejoués : tous au vert (deux ont dépassé le délai de chargement au premier passage, machine occupée, et passent au second). Version publiée : vérifiée le 8 déc. 2026 (701 contours ; Île-de-Bréhat sans phrase de capacité, Plage des Carrés « 37 navires »).*

## 29. Zones portuaires du Shom, détection couche décochée, ports fictifs retirés *(v2.58)*

*Harnais : `test_zones_portuaires_chromium.js` (Playwright, 1440 × 900, réseau coupé, WFS du Shom simulé par `page.route` : une zone nommée à Douarnenez, une zone sans nom avec un `ninfom` contenant du HTML, une zone qui recouvre la ZMEL « Etel - Le Pradic »). Voir DOCUMENTATION_FONCTIONNELLE.md §4.0 C1, §4.1.a, §5.*

### 29.1 Couche et légende
1. Une seule requête `hrbare_polygon`, `propertyName=objnam,nobjnm,ninfom,geometry`.
2. Source `zonesport`, couches `zonesport-fill` (vert `#006700`, opacité 0,15) et `zonesport-line`, cochée par défaut ; case « Zones portuaires », statut ✓.
3. Pictos « Informations portuaires » et « Zones portuaires » non cliquables ; picto ZMEL toujours cliquable. *(v2.59)* « Informations portuaires » décochée par défaut (`ports-layer` masquée).
4. Plus de source ni de couche `ports-pts`, plus de `modalePort` ni de `portsData`.

### 29.2 Clic dans une zone portuaire
> **v2.63** — là où les points ci-dessous disent « fenêtre », lire « volet ». Contrôles ajoutés : bandeau bleu et sous-titre « Ici, la demande se fait auprès du gestionnaire du port. », aucune fenêtre ; ni section ni coordonnées à copier ; barre réduite « Zone portuaire » ; une nouvelle réponse redéplie le volet réduit. *Dernière exécution : 14 déc. 2026 — §29 à 32 OK, 0 échec.*
1. Zone nommée : fenêtre « Zone portuaire : Port de Douarnenez » (nom français `nobjnm` préféré à `objnam`), texte « …dépend du gestionnaire du port (capitainerie)… » et « …auprès de la capitainerie du port ou de la DDTM… », **sans** la phrase sur l'ancre ; note « Limites de port : Shom, 2021, Informations portuaires, Licence Ouverte. Le Shom ne diffuse ni capacité d'accueil ni contact. » ; aucun repère.
2. Zone sans nom : titre « Zone portuaire » ; « Information du Shom : … » ajoutée, HTML échappé.
3. *(v2.59)* Zone sans nom dont la note est « Limite du port de Concarneau » : titre « Zone portuaire : Port de Concarneau », pas de ligne « Information du Shom ».

### 29.3 Priorité et couche décochée
1. Point dans une ZMEL située dans une zone portuaire : la fenêtre ZMEL s'ouvre.
2. Couches « Zones portuaires » et « ZMEL » décochées (masquées) : un clic dans la zone portuaire et un clic dans la ZMEL ouvrent toujours leur fenêtre, sans repère.
3. Aucune erreur de page.

### 29.4 Shom en panne
1. Requête refusée : statut ✗ « Service injoignable depuis ce navigateur », pas de source `zonesport`.
2. Clic à Douarnenez : pas de fenêtre de zone portuaire. Aucune erreur de page.

### 29.5 À vérifier en réel (version publiée)
> **v2.63 — vérifié en réel sur la version publiée**, 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude (800 px), clics rejoués par `traiterPointCarte` : port de Douarnenez (`48.0990, -4.3250`) → volet, bandeau bleu « Zone portuaire : Port de Douarnenez » / « Ici, la demande se fait auprès du gestionnaire du port. », texte et note, aucune fenêtre, ni repère ni coordonnées ; ZMEL d'Étel - Le Pradic → bandeau bleu « Zone de mouillages et d'équipements légers : Etel - Le Pradic » / « … du gestionnaire de la zone. » ; point à terre (`48.2, -3.0`) → bandeau rouge « Attention, vous êtes à terre. ». Aucune erreur JavaScript. Ce jour-là la couche « cultures marines » était en ✗ (service injoignable), sans lien avec ces réponses. **Pas vérifié** : un vrai clic à la souris, et le rendu sur un vrai téléphone.
1. La couche charge les 94 zones du vrai flux (statut ✓) ; un vrai clic dans le port de Douarnenez (`48.0990, -4.3250`) ouvre « Zone portuaire : Port de Douarnenez ».
2. Un clic dans le port de Saint-Tropez place un point comme en mer (pas de zone chez le Shom).

*Dernière exécution : 8 déc. 2026, en local servi en HTTP (Chromium) — §29.1 à §29.4 : 25 OK, 0 échec. Harnais rejoués : tous au vert, sauf `test_interface_chromium.js` (§10.9bis « virgule ambiguë », et parfois §10.8) et `test_fond_recherche_chromium.js` (démarrage avant chargement du fond), instables avec le réseau ouvert : mêmes échecs constatés le même jour sur la version publiée précédente (3 passages sur 3 pour §10.9bis), donc sans lien avec la v2.58. Version publiée : vérifiée le 8 déc. 2026 (dcb42c4) — 94 zones chargées, statut ✓, plus de pastilles de ports ; clic dans le port de Douarnenez (`48.0990, -4.3250`) : « Zone portuaire : Port de Douarnenez » et la note Shom, couche cochée puis décochée ; console : seulement les 404 de tuiles hors emprise déjà documentés. Essai local sur le vrai flux le même jour : « Port de Brest » à `48.38, -4.47` ; à Saint-Tropez, l'ancienne position de pastille tombe à terre (pas de zone Shom).*

*v2.59 — 8 déc. 2026, en local servi en HTTP (Chromium) : §29 à 28 OK, 0 échec (3 contrôles ajoutés). Autres harnais au vert, sauf §10.9bis (instabilité connue). Version publiée : vérifiée le 8 déc. 2026 (c8f5d3c) — « Informations portuaires » décochée, 94 zones ; clic à Concarneau (`47.873, -3.909`) : « Zone portuaire : Port de Concarneau », sans ligne « Information du Shom ».*

## 30. Accueil dans le volet *(v2.64 ; remplace la fenêtre « 4 étapes »)*

*Harnais : `test_accueil_chromium.js` (Playwright). Réseau coupé sauf LIMTM simulé (83). Dernière exécution : 15 déc. 2026 (v2.72), en local servi en HTTP (Chromium) — 25 OK, 0 échec.*

> Les tests plus anciens de ce document qui parlent de la « modale d'accueil », du bouton « Commencer » ou des étapes cochées (`et-0`, `et-1`) décrivent les versions antérieures à la v2.64.

### 30.1 Au chargement
1. Aucune fenêtre ; le volet est ouvert sur l'accueil, titre « Bienvenue sur la carte des mouillages individuels d'AMIDOMAR » *(v2.72)*.
2. *(v2.72)* Deux paragraphes : « Nouvelle demande ? », avec l'encadré ports et ZMEL, puis « Poursuite d'occupation ou instruction ? », avec la note sur les rayons d'évitage.
3. « Effacer le point » masqué, « Réduire » présent ; ni coordonnées, ni section voisins, ni bandeau, ni repère.
4. Le focus n'est pas pris. Échap ne ferme rien.
5. À 900 px : le volet a la hauteur de son texte et laisse le bouton des territoires dégagé.
6. *(v2.72)* À 900 px : la liste des territoires s'ouvre au-dessus de l'accueil, tous ses boutons sont cliquables.

### 30.2 Réduire
1. La barre réduite porte le titre de l'accueil.

### 30.3 Emplacement, puis retour
1. Un emplacement remplace l'accueil (bandeau, « Effacer le point » visible, volet en pleine hauteur).
2. « Effacer le point » retire le repère et ramène à l'accueil.
3. « ? » depuis un volet réduit : accueil déplié, repère retiré, focus sur le titre.

### 30.4 Vue « mouillage existant »
1. `?vue=existant` : titre « Visualiser votre mouillage actuel », trois consignes.

### 30.5 Téléphone et carte embarquée
1. 390 × 844 : accueil dans le volet du bas, 60 % de l'écran au plus, pas de débordement, recherche et boutons de carte cliquables.
2. `?embed` : accueil dans le volet, focus non pris, page non défilée.

### 30.6 Non couvert — à vérifier en réel
1. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude (800 px) : au chargement, aucune fenêtre, volet ouvert sur « Où puis-je demander un mouillage ? », « Effacer le point » masqué ; un clic rejoué en mer (`43.2678, 6.6228`) remplace l'accueil par le bandeau « Demande d'autorisation possible dans cette zone » avec son repère ; « Effacer le point » retire le repère et ramène à l'accueil. Aucune erreur JavaScript. Harnais rejoués avant publication : tous au vert sauf les deux instables connus (`test_interface_chromium.js`, 1 à 3 échecs variables sur la liste de recherche ; `test_fond_recherche_chromium.js`, course au chargement, passe en le relançant).
2. Page du site qui embarque la carte : pas de saut de page à l'arrivée.
3. Lecture par un lecteur d'écran ; test utilisateur d'un plaisancier novice sur téléphone, sans fenêtre d'accueil.

## 31. Pastilles de couche et « Afficher sur la carte » *(v2.65)*

*Harnais : `test_pastilles_couches_chromium.js` (Playwright). Réseau coupé sauf LIMTM simulé (83) et herbier de posidonie simulé. Point `43.045, 6.155`.*

### 31.1 Couche décochée
1. La ligne « Herbier de posidonie » porte la pastille verte de sa couche ; son nom est inchangé. *(v2.69)* La pastille est **à droite du nom**, sur la même ligne.
2. La couche étant décochée par défaut, le lien « Afficher sur la carte » est visible.
3. Clic : la case « Herbiers de posidonie » du panneau Couches est cochée, le compteur du bouton passe à 10, le lien disparaît.
4. Case décochée dans le panneau Couches : le lien revient dans le volet.

### 31.2 Titres de section
1. « Mouillages voisins » : pastille des AOT, pas de lien tant que la couche est cochée ; décochée, le lien apparaît et recoche.
2. « Zone autorisée » (Var) : pastille des zones autorisées, pas de lien.
3. « Profondeur et fond » : pas de pastille. Accueil : aucune pastille.

### 31.3 Port et ZMEL
1. Ligne « Sur la carte : Zones portuaires » / « Sur la carte : ZMEL » avec la pastille (harnais §23 et §27).

### 31.4 Non couvert — à vérifier en réel
1. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude, point `43.045, 6.155` : pastilles sur « Zone autorisée », « Site Natura 2000 » (deux pastilles) et « Mouillages voisins », aucun lien tant que les couches sont cochées ; couche Natura 2000 habitats décochée dans le panneau Couches → le lien « Afficher sur la carte » apparaît sur la ligne, compteur à 8 ; clic sur le lien → case recochée, calque de nouveau visible sur la carte, compteur à 9, lien disparu. Aucune erreur JavaScript. Ce jour-là, le service réel ne signalait pas d'herbier à ce point : le lien sur une couche décochée par défaut n'a été vu que dans le harnais. Série complète rejouée avant publication : au vert, hors les deux instables connus (`test_interface_chromium.js`, `test_fond_recherche_chromium.js`).
2. Pastilles Natura 2000, maërl, coralligène, arrêté de biotope, cultures marines : même code que l'herbier, non rejouées une à une.

## 32. Le repère prend la couleur de la réponse *(v2.66)*

*Harnais : `test_repere_couleur_chromium.js` (Playwright). Réseau coupé sauf LIMTM simulé (83).*

> Les tests plus anciens qui parlent d'un « marqueur rouge » décrivent les versions antérieures à la v2.66 : le repère est rouge seulement quand la réponse l'est.

1. `43.2678, 6.6228` (zone autorisée du Var) : bandeau vert, repère vert `#18753c`, plus aucun rouge `#e53935`.
2. `43.045, 6.155` (hors zone) : bandeau rouge, repère rouge `#ce0500`.
3. Juste après un clic : repère gris `#6a6a6a` tant que la réponse n'est pas connue, jamais la couleur du point précédent ; puis la couleur de la réponse.
4. « Effacer le point » retire le repère ; le suivant prend la couleur de sa réponse.

### Non couvert — à vérifier en réel
1. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude : `43.045, 6.155` → bandeau rouge « Nouvelle demande d'autorisation impossible dans cette zone », repère rouge `#ce0500` ; `43.2678, 6.6228` → bandeau vert, repère vert `#18753c`, lisible sur la photo aérienne. Aucune erreur JavaScript. Le repère gris (une à deux secondes pendant la vérification) n'a pas été regardé à l'œil sur la photo. Série complète rejouée avant publication : au vert, hors un contrôle de l'instable connu `test_interface_chromium.js`.
2. Bandeau réservé aux professionnels (gris foncé) : même code, non rejoué.

## 33. Panneau permanent à gauche sur grand écran *(v2.68)*

*Harnais : `test_panneau_permanent_chromium.js` (Playwright). Réseau coupé sauf LIMTM simulé (83).*

> Les tests plus anciens de ce document joués à 1440 px qui parlent d'un volet « calé en bas à gauche », de sa hauteur sous la recherche, du dégagement du repère ou du bouton « Réduire » décrivent les versions antérieures à la v2.68 ; ces comportements ne valent plus qu'en dessous de 1 000 px.

### 33.1 Grand écran (1440 px), accueil
1. Le panneau est une colonne de 420 px collée au bord gauche, du haut de la carte au bas de l'écran.
2. La carte commence à droite du panneau ; recherche, « ? » et bouton des territoires sont sur la carte.
3. Pas de bouton « Réduire » ; pas de défilement horizontal.

### 33.2 Une réponse
1. Le panneau garde sa place et sa taille ; le repère est sur la carte, hors du panneau ; le contenu long défile dans le panneau.
2. Le sélecteur de territoires s'ouvre sur la carte, pas sous le panneau.

### 33.3 Changement de largeur
1. À 900 px : volet flottant comme avant, « Réduire » présent, le volet se réduit.
2. Retour à 1440 px : le volet réduit est déplié d'office, panneau permanent en place.

### 33.4 Seuil et téléphone
1. À 1 000 px : panneau permanent, recherche entière dans la carte, pas de défilement horizontal.
2. À 390 px : volet du bas inchangé, carte pleine largeur.

### 33.5 Non couvert — à vérifier en réel
1. **Vérifié en réel sur la version publiée** — 14 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude en 1440 × 900 : accueil puis réponse au point `43.2678, 6.6228` dans la colonne de 420 px, carte de 420 à 1440 px, repère vert sur la carte, pas de bouton « Réduire », pastille « Zone autorisée » hachurée, aucune erreur JavaScript. Série complète rejouée avant publication : entièrement au vert. **Non vérifié** : plein écran ; carte embarquée dans une page large ; un vrai écran d'ordinateur hors émulation.
2. Lecteur d'écran : ordre de lecture panneau puis carte.

## 34. Volet à deux positions sur téléphone *(v2.70)*

*Harnais : `test_volet_telephone_chromium.js` (Playwright, 390 × 844). Réseau coupé sauf LIMTM simulé (83).*

> Les tests plus anciens joués à 390 px qui parlent du bouton « Réduire » ou de la barre réduite d'une ligne décrivent les versions antérieures à la v2.70.

### 34.1 Accueil
1. Accueil en position haute ; poignée visible (au moins 24 px de haut), nommée « Réduire le détail » ; pas de bouton « Réduire ».
2. Poignée touchée : position basse, la ligne de résumé porte le titre de l'accueil, la poignée devient « Afficher le détail ».
3. *(v2.85)* Accueil ouvert, champ de recherche touché : l'accueil se replie en position basse et le champ garde le focus (place pour le clavier). **À vérifier sur un vrai téléphone, clavier ouvert.**

### 34.2 Une réponse
1. Elle arrive en position basse : bandeau entier (titre, cartouche), « Effacer le point », poignée.
2. Ni sections, ni « Non vérifié ici », ni coordonnées, ni ligne de résumé, ni lien du bandeau.
3. Moins de 40 % de l'écran ; le repère reste visible au-dessus du volet.
4. *(v2.71)* Volet collé au bas et aux deux bords de l'écran. Sources des fonds de carte repliées en bouton « i », posé au-dessus du volet.

### 34.3 Position haute
1. Poignée touchée : tout le détail, du bas du bandeau « Prototype de travail » au bas de l'écran *(v2.71 ; 60 % au plus en v2.70)* ; le focus reste sur la poignée.
3. *(v2.71)* En position haute, la recherche est recouverte par le volet ; rabaisser le volet la rend.
4. *(v2.71)* Après un passage en position haute, la carte n'a pas bougé : le repère est toujours visible au-dessus du volet rabaissé.
2. Entrée au clavier sur la poignée : retour en position basse.

### 34.4 Glissement
1. Vers le haut : position haute ; vers le bas : position basse, sans double bascule.
2. Un mouvement de 8 px compte comme un toucher.

### 34.5 Nouvelle réponse, effacement
1. Nouveau point alors que le volet était haut : retour en position basse.
2. « Effacer le point » depuis la position basse : accueil en position haute. Pas de débordement horizontal.

### 34.6 Ordinateur
1. À 1440 px et à 900 px : pas de poignée ; « Réduire » présent à 900 px.

> **v2.71 vérifiée sur la version publiée**, taille téléphone émulée (375 × 812), navigateur intégré de l'app Claude, 15 déc. 2026 : volet collé au bas et aux bords (0 à 375 px, bas à 812) ; position haute du bas du bandeau (104 px) au bas de l'écran ; sources repliées en « i » au-dessus du volet ; après un aller-retour en position haute, le repère est resté en place. Aucune erreur JavaScript. Série complète rejouée sur la v2.71 avant le correctif du décalage de carte ; après ce correctif, cinq harnais rejoués (§10, §22, §24, §30, §34) et l'intégrité. Non vérifié : un vrai téléphone (barres du navigateur, glissement au doigt).

> **Essai de Nicolas sur son iPhone, 15 déc. 2026** (v2.71 publiée) : comportement du volet conforme à l'attendu (« Oui, c'est bon »). Android et lecteurs d'écran mobiles : non essayés.

### 34.7 Non couvert — à vérifier en réel
1. **Glissement au doigt sur un vrai téléphone** (le harnais le simule à la souris), sur iPhone et sur Android.
   - **Vérifié en réel sur la version publiée**, taille téléphone émulée (375 × 812) dans le navigateur intégré de l'app Claude, 14 déc. 2026 : accueil en position haute avec la poignée ; réponse au point `43.2678, 6.6228` en position basse (bandeau vert et cartouche, 206 px de haut, repère visible au-dessus) ; un vrai clic sur la poignée ouvre le détail (quatre sections, 374 px). Aucune erreur JavaScript. Série complète rejouée avant publication : au vert après adaptation de `test_detail_deplie_chromium.js` (sur téléphone, il faut ouvrir le détail avant de déplier une ligne). Le glissement n'a pas été essayé en ligne.
2. Lecteur d'écran mobile (VoiceOver, TalkBack) : annonce de la poignée.
3. Navigateurs anciens sans `:has()` : la ligne de résumé n'apparaît pas en position basse quand il n'y a pas de bandeau.

## 33. Retrait de la vue « mouillage existant » *(v2.75)*

> Tous les tests de ce document qui ouvrent la carte avec `?vue=existant` et attendent un accueil ou un comportement particulier décrivent les versions 2.26 à 2.74.

1. `?vue=existant` : accueil normal « Bienvenue sur la carte… », pas de liste de consignes (`test_accueil_chromium.js`, §30.4).
2. `?vue=existant`, Côtes-d'Armor hors zone : coordonnées retenues, comme sans le paramètre (`test_regles_locales.js`, §17.3).
3. `?vue=existant&test=1`, zone autorisée du Var : le bouton « Débuter ma demande » est présent, comme sur la carte normale (`test_preremplissage_dn_chromium.js`, §23.5).

**Vérifié en réel sur la version publiée** — 15 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/?vue=existant, navigateur intégré de l'app Claude : accueil normal « Bienvenue sur la carte des mouillages individuels d'AMIDOMAR », aucune liste de consignes ; point rejoué en Côtes-d'Armor (`48.80, -3.00`) → bandeau rouge « Nouvelle demande d'autorisation impossible dans cette zone », bloc « À reporter » masqué, message « Coordonnées GPS non proposées… ». Aucune erreur JavaScript. Série complète rejouée avant publication : au vert (`test_interface_chromium.js`, instable connu, 20/22 puis 22/22 en le relançant).

## 35. Panneau épuré et sources repliées *(v2.76)*

> Les tests antérieurs qui attendent « Non vérifié ici » replié, un lien « Voir les règles locales » dans le bandeau, un compteur à côté de « Environnement » ou la bande des sources dépliée sur grand écran décrivent les versions 2.61 à 2.75.

Harnais `test_panneau_epure_chromium.js` (Var, 43.045, 6.155, un herbier simulé) :

1. « Non vérifié ici (n) » est ouvert, juste sous le bandeau ; *n* compte ses lignes ; la dernière dit « Mouillages voisins : positions simulées sur ce prototype. »
2. Titre « Ce que la carte a vérifié » avant la première ligne ; quatre lignes dans l'ordre Zone autorisée, Environnement, Mouillages voisins, Profondeur et fond ; chacune porte un état (`data-etat`).
3. Environnement avec un herbier : signe « ! », nom en orange `#b34000`, sans encadré ni fond ; l'étiquette précède le nom, sans pastille ; plus de compteur ; la pastille de couche reste.
4. Plus de lien « Voir les règles locales » dans le bandeau ; le lien de la ligne « Zone autorisée » déplie la règle locale ; « Voir ce que ça implique » est un lien souligné sur sa ligne.
5. La mention « positions simulées » du bloc « Mouillages voisins » n'est affichée qu'avec des voisins.
6. Sources de la carte : repliées derrière « i » à 1 440 px ; « Ne pas utiliser pour la navigation » affiché à côté ; les mentions obligatoires (deux DOI, « non certifiés pour la navigation ») toujours présentes ; un clic sur « i » les affiche et efface la mention courte.
7. *(v2.77)* À 850 × 700 px : le panneau flottant touche le bas de l'écran (écart 0, coins arrondis en haut seulement), reste à droite du bouton des territoires et sous la recherche ; la barre réduite touche aussi le bas.

Harnais adaptés : `test_regles_locales.js` (§17, §21.4 : plus de lien dans le bandeau), et ceux listés dans l'historique de la v2.76.


**Vérifié sur la version publiée (v2.77)** — 15 déc. 2026, navigateur intégré en 850 × 700, Riantec (47.70703, -3.32736) : le panneau touche le bas de l'écran (bas à 700 px), bord gauche à 66 px, bouton des territoires dégagé (bord droit à 58 px). Console : uniquement des réponses 404 de tuiles du fond IGN (`data.geopf.fr/wmts`), sans rapport avec cette version ; pas d'erreur de script. Non essayé : tablette réelle.

**Exécution du 15 déc. 2026 (v2.77)** — série complète des harnais : tout au vert, `test_panneau_epure_chromium.js` 24 OK. `test_interface_chromium.js` (§10) a rendu 2 échecs dans la série puis 22 OK, 0 échec relancé seul (instabilité déjà connue de ce harnais). Vu à l'écran en local à 850 × 700 (ouvert, réduit, accueil), 1 280 × 800 et 375 × 812 : ces deux dernières largeurs inchangées.

**Exécution du 15 déc. 2026** — série complète des harnais : tout au vert après adaptation de six harnais à la nouvelle présentation (`test_regles_locales.js` 83, `test_detail_deplie_chromium.js` 24, `test_habitats_chromium.js` 25, `test_interdit_chromium.js` 16, `test_mouillages_voisins_chromium.js` 33, `test_volet_telephone_chromium.js` 23) ; `test_panneau_epure_chromium.js` 21 OK.

**Vérifié en réel sur la version publiée** — 15 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré de l'app Claude, 1 280 × 800, emplacement 47.70703, -3.32736 (Riantec — Stervins) : « Non vérifié ici (2) » ouvert (cultures marines, mouillages voisins simulés) ; titre « Ce que la carte a vérifié » ; Zone autorisée ✓, Environnement ! (orange), Mouillages voisins ✓, Profondeur et fond ≈ ; plus de lien dans le bandeau ; sources repliées derrière « i » (24 px), « Ne pas utiliser pour la navigation » affiché à côté ; aucune erreur en console. Vu en local seulement, à 375 × 812 : volet bas puis haut, mêmes lignes. **Non essayé** : téléphone réel, lecteur d'écran.

---

## 36. Bandeaux de réponse, ligne des zones, repli en rouge, rubrique du bas *(v2.78)*

> Les tests antérieurs qui attendent « Sous réserve de places disponibles. », « Consultez les zones autorisées par la DDTM… », la ligne « Zone autorisée », « Emplacement rattaché à », la ligne « Environnement », le cartouche « Zone sensible : étude d'incidence », le titre « À reporter dans le formulaire de demande » ou le paragraphe « Coordonnées GPS non proposées… » décrivent les versions antérieures à la 2.78. Sous un bandeau rouge ou gris, « Non vérifié ici », « Zone sensible », « Mouillages voisins » et « Profondeur et fond » sont repliés : les ouvrir avec « Autres informations sur cet emplacement » avant de les contrôler.

Harnais `test_bandeaux_chromium.js` (réseau coupé, département simulé) :

1. **Vert** (47.70703, -3.32736, Riantec — Stervins) : titre « Demande d'autorisation possible dans cette zone », ligne « Sous réserve de validation de la DDTM. » ; « Avant votre demande, vérifiez : » avec « Mouillages voisins » et « Profondeur et fond » (et « Zone sensible » en tête quand la ligne a un contenu) ; « Pour effectuer votre demande : » avec « Nouvelle demande » et « Poursuite d'occupation » ; liens soulignés ; plus de cartouche « Zone sensible ».
2. Lignes : « Zones autorisées par la DDTM du Morbihan », « Zone sensible », « Mouillages voisins », « Profondeur et fond » ; plus de « Emplacement rattaché à » ; « Cet emplacement est dans une zone autorisée (Riantec — Stervins) » + « Voir les autres zones » ; rien de replié.
3. Bas du panneau : « Pour effectuer votre demande », « Nouvelle demande d'occupation ? » avec le bouton, « Demande de poursuite d'occupation ? », « Reportez ces informations dans le formulaire de poursuite : », coordonnées copiables.
4. Chaque lien du bandeau donne le focus à sa cible et l'amène dans le panneau (Profondeur et fond, Nouvelle demande, Poursuite d'occupation, Zones autorisées les plus proches).
5. **Rouge hors zone** (47.6124, -3.2148) : « La DDTM n'en délivre que dans ses zones autorisées. » ; « Pour une nouvelle demande, consultez : » avec « Zones autorisées les plus proches » et « ZMEL et ports sur la carte » ; « Vous avez déjà une autorisation ici ? » avec « Poursuite d'occupation » ; trois zones les plus proches affichées d'office ; « Voir toutes les zones » ouvre la liste complète ; la phrase de règle n'est pas répétée.
6. « ZMEL et ports sur la carte » est un lien tant qu'une des deux couches est décochée ; un clic coche les deux, le lien devient un texte.
7. « Autres informations sur cet emplacement » : replié à l'arrivée (`aria-expanded="false"`), il masque « Non vérifié ici » et les trois autres lignes ; un clic les affiche.
8. Rouge : coordonnées affichées pour la poursuite, ni « Nouvelle demande d'occupation ? » ni bouton, pas de paragraphe « Coordonnées GPS non proposées ».
9. **Côtes-d'Armor** (48.795, -2.985) : « La DDTM ne délivre plus de nouvelle autorisation dans ce département. » ; « Liste d'attente de la DDTM » ; ligne « Zones autorisées par la DDTM des Côtes-d'Armor », « Aucune zone ouverte aux nouvelles demandes dans ce département », un seul lien « S'inscrire sur la liste d'attente », affiché d'office ; coordonnées affichées.
10. **Var, fiche en brouillon** (43.045, 6.155) : bandeau rouge, ligne « Zones autorisées par la DDTM du Var », pas de « Nouvelle demande » sous un bandeau rouge.
11. Téléphone, volet réduit : titre du bandeau visible, paragraphes de liens masqués.

12. *(v2.79)* **Orange, habitat sensible** (inventaires OFB simulés) : herbier en zone autorisée → bandeau `#b34000`, titre « Habitat sensible : nous vous invitons à déplacer votre mouillage », ligne « Cet emplacement est sur un herbier de posidonie. Une ancre ou une chaîne l'abîme durablement, un fond de sable à proximité convient mieux. », lien « Afficher les herbiers sur la carte » (un clic coche la couche, le lien disparaît), les deux paragraphes du vert gardés, conseil de « Zone sensible » déplié d'office, bouton et coordonnées gardés, repère orange ; maërl → « un banc de maërl », « Afficher les bancs de maërl sur la carte » ; herbier hors zone → le bandeau reste rouge ; herbier dans un département sans fiche → orange, mention « Règles locales non renseignées ici » gardée ; maërl avec département introuvable (48.36270, -4.44715) → orange, « Règles locales non vérifiées ici » ; département introuvable sans habitat → pas de bandeau.
14. *(v2.85)* **Cartouche blanc et bandeau harmonisé** : la mention des mouillages voisins est dans un cartouche blanc, texte et triangle de la couleur du bandeau (automatisé, §15) ; titre orange « Habitat sensible : il est préférable de déplacer votre mouillage » (automatisé, §36) ; à l'œil : texte et liens du bandeau tous en 13,5 px, titre en 16 px, même espace entre les paragraphes.
13. *(v2.82)* **Mouillages voisins en bas du bandeau** (automatisé dans `test_mouillages_voisins_chromium.js`, §15) : « Mouillages voisins : rayon d'évitage à vérifier » est la dernière ligne du bandeau, avec le triangle d'attention ; longueur du navire saisie → « Risque de collision : à lire ci-dessous », même place, même triangle, fond rouge. À l'œil : bandeaux orange, rouge et neutre, volet réduit du téléphone.

`test_regles_locales.js` (§21.1) couvre en plus : zone professionnelle (gris, « Zone réservée aux professionnels. », sans paragraphe du titulaire), lien « Zone sensible » en tête quand il y en a une, paragraphe du titulaire seulement quand les coordonnées sont affichées.

**À vérifier à la main** (non automatisé) : arrêté de biotope et parcelle de cultures marines à l'écran (« Zone protégée par arrêté de biotope. » + « ZMEL et ports sur la carte », pas de paragraphe du titulaire) ; limite de deux départements (titre « Zones autorisées », une carte par DDTM) ; cartouche rouge « Risque de collision » sous un bandeau rouge (il déplie les autres informations) ; lecture sur un vrai téléphone.

**Exécution du 16 déc. 2026 (v2.78)** — série complète des harnais : tout au vert après adaptation de quinze harnais aux nouveaux textes et au repli en rouge. `test_bandeaux_chromium.js` 30 OK, `test_regles_locales.js` 85, `test_detail_deplie_chromium.js` 24, `test_interdit_chromium.js` 16, `test_mouillages_voisins_chromium.js` 33, `test_panneau_epure_chromium.js` 24, `test_preremplissage_dn_chromium.js` 40, `test_regles_locales_chromium.js` 17, `test_terre_chromium.js` 13, `test_zones_secteurs_chromium.js` 9. `test_interface_chromium.js` (§10, recherche) : 2 échecs dans la série, 1 échec puis 22 OK, 0 échec relancé seul (instabilité déjà connue, sans rapport avec les bandeaux). Vérifié à l'écran en local (navigateur intégré, 1 280 × 900 et 375 × 812) : vert à Riantec, rouge hors zone dans le Morbihan, Côtes-d'Armor, Finistère (« Non renseigné »), arrêté de biotope simulé (en zone et hors zone). **Non vérifié** : zone réservée aux professionnels à l'écran (couverte par le harnais Node seulement), limite de deux départements, parcelle de cultures marines, cartouche « Risque de collision » sous un bandeau rouge, vrai téléphone.

**Vérifié sur la version publiée (v2.78)** — 16 déc. 2026, https://mtes-mct.github.io/carte-mouillage-amidomar/, navigateur intégré en 1 280 × 900 : Riantec (47.70703, -3.32736) bandeau vert, « Sous réserve de validation de la DDTM. », les deux paragraphes de liens, ligne « Zones autorisées par la DDTM du Morbihan », « Zone sensible », rubrique « Pour effectuer votre demande » en deux parties ; Morbihan hors zone (47.6124, -3.2148) bandeau rouge, trois zones les plus proches, « Autres informations sur cet emplacement » replié, coordonnées données sans « Nouvelle demande » ; Côtes-d'Armor (48.795, -2.985) « Liste d'attente de la DDTM », « Aucune zone ouverte aux nouvelles demandes dans ce département », coordonnées et nom du site Natura 2000 donnés. Console : seules les erreurs 404 habituelles des tuiles IGN. Téléphone : vérifié en local seulement (émulation 375 × 812), pas sur la version publiée ni sur un vrai téléphone.

**Exécution du 17 déc. 2026 (v2.79)** — série complète des harnais lancée sur le bandeau orange : quatre harnais qui simulent un herbier attendaient encore le bandeau vert ou le conseil replié (`test_detail_deplie_chromium.js`, `test_habitats_chromium.js`, `test_repere_couleur_chromium.js`, `test_volet_telephone_chromium.js`) ; adaptés puis relancés : 24, 25, 8 et 23 OK, 0 échec. `test_fond_recherche_chromium.js` s'est arrêté en erreur dans la série puis 29 OK relancé seul (instabilité déjà connue). Après l'ajout du cas « département introuvable » : `test_bandeaux_chromium.js` 41 OK, et relance des harnais proches (intégrité, règles locales, interdiction, préremplissage, panneau épuré, terre), tous au vert. La série complète n'a pas été rejouée après ce dernier ajout. Vérifié à l'écran en local au point 48.36270, -4.44715 (banc de maërl, rade de Brest), 1 280 × 900.

**Vérifié sur la version publiée (v2.79)** — 17 déc. 2026, navigateur intégré en 1 280 × 900 : rade de Brest (48.36270, -4.44715, banc de maërl) bandeau et repère orange, « Cet emplacement est sur un banc de maërl. », lien « Afficher les bancs de maërl sur la carte », conseil déplié, bouton gardé ; même point avec la recherche du département neutralisée : bandeau orange, « Règles locales non vérifiées ici » ; Riantec (47.70703, -3.32736) toujours vert ; Morbihan hors zone (47.6124, -3.2148) toujours rouge. Non vérifié : herbier de posidonie ou zostères en ligne, vrai téléphone.

**Exécution du 17 déc. 2026 (v2.82)** — série complète des harnais au vert sur la base v2.80 (26 harnais, 0 échec, `test_mouillages_voisins_chromium.js` 37 OK). La v2.81 (nature du fond) ayant été publiée entre-temps, la version fusionnée a rejoué les harnais concernés : intégrité, mouillages voisins, bandeaux, préremplissage, volet téléphone, règles locales. Vérifié à l'écran en local (43.2676, 6.6233, Saint-Tropez, 1 280 × 900 et 375 × 812) : bandeau orange, rouge et neutre (département simulé pour ces deux-là), « Risque de collision » après saisie, volet réduit du téléphone.

**Vérifié sur la version publiée (v2.82)** — 17 déc. 2026, navigateur intégré en 1 280 × 900, Saint-Tropez (43.2676, 6.6233, herbier réel) : « Mouillages voisins : rayon d'évitage à vérifier » dernière ligne du bandeau orange avec le triangle ; longueur 12 m saisie → « Risque de collision : à lire ci-dessous » au même endroit ; longueur effacée → retour à la mention. Non vérifié : vrai téléphone.

**Exécution du 18 déc. 2026 (v2.85)** — série complète des harnais : 25 au vert, `test_regles_locales_chromium.js` 16/17 au premier passage (coordonnées en bas du panneau à 900,2 px pour un écran de 900 px : arrondi du défilement, le bandeau étant plus haut). Tolérance d'un pixel ajoutée à ce contrôle, puis 17/17. §15 39/39, §34 24/24, §36 41/41. Vérifié à l'écran en local : bandeaux vert, orange, « Risque de collision » (1 280 × 900), bandeau orange et accueil replié au toucher de la recherche (375 × 812). Non vérifié : vrai téléphone, clavier ouvert.

**Vérifié sur la version publiée (v2.85)** — 18 déc. 2026, navigateur intégré en 375 × 812 : champ de recherche touché → accueil replié, champ actif ; Saint-Tropez (43.2676, 6.6233) → titre « Habitat sensible : il est préférable de déplacer votre mouillage », cartouche blanc, texte orange. Non vérifié : vrai téléphone, clavier ouvert.


**Exécution du 28 déc. 2026 (contrôle avant commit, carte inchangée, v2.85)** — sur un clone temporaire, données fictives : e-mail, téléphone (deux formats), n° de sécurité sociale, IBAN, secret, CSV, Excel et PDF refusés ; adresses de service, téléphone de fiction, Excel autorisé, `data/zmel*.geojson` modifiés et dépôt entier (71 fichiers) acceptés ; un vrai format de téléphone ajouté dans `data/zmel.geojson` reste refusé. Carte : 3 harnais Node, données AOT et 22 harnais navigateur au vert, 0 échec. Contrôle non automatisé dans `tests/` : à rejouer si `.gitleaks.toml` ou le hook change.

---

## 37. Niveaux de zoom demandés à l'IGN *(v2.86)*

Automatisé : `tests/test_niveaux_ign_chromium.js` (faux serveur IGN : images du niveau 6 au niveau 16, 404 ailleurs). *Pourquoi ce test existe* : jusqu'à la v2.85, la carte demandait aussi les niveaux 0 à 5 et 17 à 19, qui n'existent pas (`data/SOURCES.md` §3).

1. Natura 2000 habitats et oiseaux, parcs naturels marins, ZNIEFF marines et APB : bornés aux niveaux 6 à 16.
2. Ouverture, puis zooms 3,5 / 5 / 8 / 12 / 15 / 16,5 / 18 : aucune demande hors de ces niveaux.
3. Zooms 16,5 et 18 : les cinq calques restent dessinés (niveau 16 agrandi).
4. Changement de fond (Aérienne → Simple) : bornes conservées, mêmes résultats.
5. **À vérifier en réel** : à l'ouverture, les seuls 404 IGN restants sont hors emprise (niveau 6, rangée 24) ; de près, plus aucun 404 de niveau 17 ou plus.

**Exécution du 28 déc. 2026 (v2.86)** — §37 22/22 ; contre-épreuve sur la v2.85 : 8 échecs, comme attendu. Série complète : 27 harnais, tous au vert sauf `test_interface_chromium.js`, instable (aléa connu du géocodeur) : 0 à 3 échecs selon le passage, les mêmes sur la v2.85 rejouée en alternance (3 passages chacune). En local avec les **vraies images de l'IGN**, navigateur intégré : 4 erreurs 404 à l'ouverture (niveau 6, rangée 24), 1 dans le golfe du Morbihan au zoom 16,5 (réponse gardée en mémoire), 0 à Port-Cros, Bréhat et Brest ; Natura 2000 bien affiché de près sur les deux fonds. Playwright 1.65.1 attendait Chromium 1255, absent du poste : tests joués avec le Chromium 1259 déjà installé.

**Vérifié sur la version publiée (v2.86)** — 28 déc. 2026, commit `f7b5bb6`, navigateur intégré : cinq calques bornés à 6-16, légende toute en ✓ ; 4 erreurs 404 à l'ouverture (30 avant), 1 dans le golfe du Morbihan au zoom 16,5 (réponse gardée en mémoire), 0 à Port-Cros, Bréhat et Brest ; Natura 2000 bien affiché de près.
