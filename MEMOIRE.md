# Carte AMIDOMAR — mémoire du projet

> Ce que Claude doit savoir pour travailler sur la carte et qui n'a pas sa
> place dans la spec (`DOCUMENTATION_FONCTIONNELLE.md`) ni dans
> `data/SOURCES.md` : contexte, arbitrages de Nicolas, façon de travailler,
> pièges rencontrés.
>
> Repris le 14/11/2026 de la mémoire du projet Cowork (partie carte
> seulement ; ce qui concerne la base de données, les démarches en ligne et
> les accès reste dans le dépôt privé).
>
> ⚠️ **Dépôt PUBLIC** : rien de sensible ici (adresse de service, clé,
> identifiant, compte, nom ou coordonnées d'une personne).
>
> Lire ce fichier en début de session. Le compléter au fil de l'eau
> (cf. `CLAUDE.md`, « Mémoire du projet »).

---

## 1. Le projet en bref

- **AMIDOMAR** : expérimentation de l'État sur les autorisations
  d'occupation temporaire (AOT) de **mouillage individuel** sur le domaine
  public maritime naturel.
- Territoires test : **DDTM 22, 29, 56, 83**. Expérimentation réelle de
  janvier à juin.
- Pivot : « **Simplifier** » la première demande (parcours léger) /
  « **Réparer** » la poursuite d'occupation et la résiliation (le cœur).
- Briques autour de la carte : les **formulaires en ligne** (Démarches
  Numériques, 4 démarches), une **base de données** (Grist) qui préremplit
  les formulaires et doit à terme alimenter la carte, et **Sites.conformes**
  (contenu pédagogique public, point d'entrée).
- Repère visuel : **cartes.gouv.fr** est la référence retenue pour la carte
  interactive (préférée à Ma carte IGN et Google My Maps) ; la barre de
  recherche de la carte est alignée sur la sienne (v2.36).

## 2. Documents de référence de ce dépôt

- **`DOCUMENTATION_FONCTIONNELLE.md` = la spec unique et exhaustive** de la
  carte. Aucun document de spec à côté. Pour toute question sur le
  fonctionnement actuel, la lire d'abord : la réponse y est en général
  (rattachement départemental, fichiers de données, règles locales).
- **`data/SOURCES.md` = la référence unique des sources de données** : toute
  nouvelle source, tout test, tout flux cassé y est consigné.
- **`TESTS_FONCTIONNELS.md`** + harnais de **`tests/`** : compléter les
  harnais existants, ne jamais les réécrire de zéro.
- Un seul exemplaire à jour de chaque document : pas de copie en double.

## 3. Règles territoriales de la carte

- Les règles métier dépendent du département :
  - **22** : modale « Règles locales », pas d'affichage des coordonnées GPS
    hors ports / ZMEL ;
  - **83** : idem hors zones autorisées, avec deux listes (zones réservées
    aux professionnels, zones ouvertes à tous) ;
  - **56** (13/11/2026, mis à jour le 20/11/2026) : mouillage seulement dans
    des zones spécifiques. Une seule liste pour tout le département. La DDTM
    ne délivre plus d'AOT individuelle que sur les secteurs de **Lorient,
    Lanester, Riantec et Hœdic** (8 zones) : plus rien à Belle-Île, à Gâvres,
    dans le golfe, en baie de Quiberon ni entre Quiberon et Carnac. Les zones
    à usage particulier (plongeurs, vedettes à passagers, club nautique) ne
    sont pas intégrées (confirmé par la DDTM).
- Libellé usager des « zones tampon » du 83 : **« zone réservée uniquement
  aux professionnels »**. « Zone tampon » reste un terme interne DDTM.
- **Masquage des coordonnées GPS** (v2.33, arbitré le 02/11/2026) :
  - actif seulement si la fiche DDTM n'est pas en `brouillon` (le Var y
    reste tant que sa liste de zones est incomplète) ;
  - l'entrée `?vue=existant` n'est pas concernée ;
  - département inconnu → coordonnées affichées ;
  - deux départements à égalité de rayon → coordonnées affichées avec les
    deux messages.
- Pendant le pilote, **c'est Nicolas qui saisit la configuration** (messages,
  zones) dans les fichiers du dépôt, pas les DDTM. Objectif à terme : une
  interface dans la base de données par DDTM (message de la modale, zones,
  règle de masquage).
- Choix technique : **le fonctionnement le plus simple possible**.

## 4. Vocabulaire (à respecter dans tous les textes de la carte)

- **« Poursuite d'occupation », jamais « renouvellement »** : un titre sur le
  domaine public maritime est précaire et révocable, il n'y a pas de droit
  au renouvellement. « Renouvellement » ne sert que de terme de recherche.
- **« Résiliation » remplace « renonciation »** partout (12/11/2026).
- **« Navire » remplace « bateau »** partout.
- La résiliation se fait en **deux démarches distinctes** (intention, puis
  preuve de retrait / remise en état).
- Les textes ont deux objectifs : que l'usager aille au bout sans abandonner,
  et qu'il comprenne vraiment les bonnes pratiques de mouillage.

## 5. Façon de travailler avec Nicolas

- **Expliquer les étapes techniques comme à un débutant complet** : où
  mettre le fichier, quelle commande taper, à quoi s'attendre. Attente
  permanente.
- Poser des questions de clarification avant une tâche complexe ; confirmer
  le périmètre avant un gros livrable.
- Corrections chirurgicales : modifier ce qui est signalé, sans toucher au
  reste.
- Formats de livrables : .docx (notes, relecture), .xlsx multi-onglets
  (feuilles de route), .pptx en palette DSFR avec formes natives, .pdf (note
  sponsor d'une page). Relectures DDTM en tableaux.
- Couleurs DSFR : Bleu France `#000091`, orange d'alerte `#B34000`.
- Diagrammes Mermaid et tableaux de flux, dans le style beta.gouv.
- Navigateur de Nicolas : Firefox (pas d'extension Claude in Chrome). Pour
  vérifier la carte publiée après un push : navigateur intégré de l'app
  Claude.
- GitHub : la carte se publie avec le compte **`nicolas-viennot-beta`**.
  L'autre compte de Nicolas (personnel) n'a aucun droit sur ce dépôt.
  Toujours confirmer le compte avant une écriture.

---

## 6. Journal des apprentissages

> Une entrée datée par apprentissage clé, la plus récente en haut. Ce qui
> relève du fonctionnement de la carte va dans la spec ; ce qui relève d'une
> source va dans `SOURCES.md` ; ici, le reste.

- **28/12/2026** — Contrôle des données personnelles avant chaque commit,
  validé par Nicolas (idée reprise de la PR 3106 de `betagouv/csplab`, déjà
  en place côté base) : règles dans `.gitleaks.toml`, refus des exports et
  documents dans le hook `pre-commit`. Écarté : GitHub Actions, car on pousse
  directement sur `main` et l'alerte arriverait après la mise en ligne.
  Limites : ni noms, ni adresses postales, ni contenu des images et des
  fichiers binaires (Excel, `.dbf`). Pièges : (1) le hook vit dans `.git/`,
  il n'est pas versionné — à réinstaller sur un nouveau poste ou un nouveau
  clone ; il est partagé par les worktrees ; (2) une branche antérieure au
  28/12 n'a pas `.gitleaks.toml` : e-mails, téléphones, n° de sécurité
  sociale et IBAN n'y sont pas contrôlés tant qu'elle n'a pas repris
  `main` ; (3) faux positif connu : le numéro d'un arrêté préfectoral a la
  forme d'un téléphone dans `data/zmel*.geojson`, exception limitée à ce
  numéro et à ces deux fichiers. L'adresse e-mail du responsable de projet a
  été retirée de la doc ; elle reste dans l'historique git (Nicolas le sait).
- **17/12/2026** — v2.83 : nom du ou des sites Natura 2000 prérempli,
  « ; » entre deux sites, car certains noms contiennent une virgule (essai
  de Nicolas conforme aux Glénan). Piège : deux sessions ont travaillé en
  même temps sur le lien vers le formulaire (v2.84 publiée par l'autre) —
  `git fetch` juste avant chaque commit, comme prévu.
- **18/12/2026** — v2.85 : retour de l'essai de Nicolas sur son téléphone.
  Il veut l'alerte des mouillages voisins dans un cartouche blanc distinct,
  des espaces réguliers et un traitement homogène des titres et des liens
  du bandeau. Titre orange en une phrase, sans retour à la ligne forcé.
  L'émulation ne montre pas le clavier : un repli d'accueil se vérifie sur
  un vrai téléphone.
- **17/12/2026** — v2.82 : l'alerte « mouillages voisins » passe en bas du
  bandeau, avec un triangle d'attention (demande de Nicolas). Ordre de
  lecture voulu d'un bandeau : la réponse, les liens, puis l'alerte.
- **17/12/2026** — v2.80 : « Oui » prérempli à la question herbier / maërl
  du formulaire. Même règle que pour Natura 2000 : ne jamais envoyer un
  « Non » que la carte ne peut pas garantir. Piège : deux sessions
  préparaient chacune une « v2.79 » le même jour — vérifier `origin/main` et
  les autres sessions avant de prendre un numéro. Avant d'attribuer un échec
  de harnais à l'instabilité, le rejouer sur la version précédente.
- **17/12/2026** — v2.79 : bandeau orange « habitat sensible ». Règle
  posée par Nicolas : sur un herbier, du maërl ou du coralligène, la carte
  **invite** à déplacer le mouillage — jamais un ordre ni un refus, car ce
  n'est pas interdit. Conséquence : la demande reste possible (paragraphes
  du bandeau, bouton, coordonnées gardés). Il a refusé la tournure « Ce
  n'est pas interdit, mais… » dans le texte : on dit l'effet (« l'abîme
  durablement ») et la solution (« un fond de sable à proximité »), sans
  commenter le droit. À faire confirmer par la DDTM du Var : le ton
  « invitation » pour la posidonie, espèce protégée.
- **16/12/2026** — v2.78 : bandeaux de réponse réécrits. **Principe de
  lecture fixé par Nicolas** : l'usager lit d'abord le bloc de couleur, qui
  est la réponse. En rouge, tout le reste est facultatif sauf les zones
  autorisées ; en vert, il doit repérer zone sensible et mouillages
  voisins ; partout, le moins de redites possible. **Décisions du jour** :
  (1) les titres des bandeaux ne changent pas (« Demande d'autorisation
  possible / impossible dans cette zone ») — on demande une autorisation,
  pas un mouillage, et « ancrage » est réservé à ce qui tient au fond ;
  (2) les coordonnées GPS sont redonnées hors zone, **pour la poursuite
  d'occupation** : la retenue de la v2.33 est renversée, la règle locale
  ne ferme plus que la nouvelle demande (à dire aux DDTM 22 et 56) ;
  (3) « Environnement » s'appelle « Zone sensible ». Méthode qui a marché :
  avis d'experts simulés en plusieurs passes, puis démonstration sur la
  carte en ligne corrigée par Nicolas, cinq fois de suite, avant d'écrire
  une ligne de code. Il corrige la **structure** avant les mots (« c'est
  mal structuré » : il voulait deux paragraphes titrés, pas une phrase).
  Non validé, à ne pas faire sans lui : remplacer « corps-morts » par
  « ancrages » dans la réponse ZMEL.
- **15/12/2026** — v2.77 : panneau flottant collé au bas de l'écran entre
  701 et 999 px. Nicolas a vu sur une capture la bande de carte de 40 px
  laissée sous le panneau (reste de la bande des sources, repliée en
  v2.76) et a demandé ce que font les autres cartes. À retenir : quand on
  retire un élément, relire ce qui avait été réglé autour de lui (ici la
  marge du panneau).

- **15/12/2026** — v2.76 : panneau épuré et sources repliées. Nicolas a
  envoyé deux captures de la maquette en demandant pourquoi ses
  améliorations n'étaient pas en ligne : j'avais écrit « toutes les
  livraisons de la maquette sont en ligne » alors que seuls le contenu et
  l'ordre avaient été repris, pas la présentation. **Même faute que le
  14/12** (v2.68) : avant de dire « fait », comparer à l'écran la maquette et
  la carte en ligne, au même emplacement, et lister d'abord les écarts.
  Il a rappelé que des échanges avaient déjà eu lieu sur la maquette :
  relire les arbitrages (pastilles à droite, recherche sur la carte, version
  simple pour port et ZMEL) avant de montrer quoi que ce soit. Validé sur
  démonstration dans le navigateur intégré. Sa remarque sur la bande des
  sources : regarder comment font les cartes de l'État (cartes.gouv.fr n'en
  affiche pas) ; la clause « ne pas utiliser pour la navigation » reste
  visible à côté du bouton « i ».

- **15/12/2026** — v2.74 : liseré blanc étendu aux ZMEL et aux zones
  portuaires (oui de Nicolas). Les cultures marines, reçues en images,
  ne peuvent pas en avoir. Le même jour, Nicolas décide de **ne pas garder
  la vue « mouillage existant »** (`?vue=existant`) : le panneau actuel
  couvre les différents cas. Retrait fait en v2.75 (option A validée : adresse conservée mais ignorée, coordonnées retenues hors zone comme pour tout le monde).
- **15/12/2026** — v2.73, « Débuter ma demande ». La démarche de première
  demande est encore en test, et sa page demande de ne pas communiquer le
  lien aux usagers. Arbitrage de Nicolas : bouton visible de tous mais
  inactif ; actif seulement avec `?test=1` dans l'adresse de la carte. À la
  publication de la démarche : nom définitif, clés revérifiées, bouton
  actif pour tous, notes de test retirées. Le navigateur intégré est
  connecté au compte administrateur de Nicolas sur le site des démarches :
  n'y faire que des lectures (ouvrir un lien prérempli crée un brouillon).
- **15/12/2026** — v2.72, texte d'accueil : Nicolas tient à un **titre de
  bienvenue** et à **deux paragraphes par profil**, ouverts par une question
  (« Nouvelle demande ? », « Poursuite d'occupation ou instruction ? »).
  Pièges : il affine parfois un texte dans un aparté de la discussion —
  y chercher la dernière version avant d'intégrer ; un accueil plus long
  change la hauteur du volet, vérifier ce qu'il recouvre à 900 px.
- **15/12/2026** — v2.71, après essai de Nicolas sur son téléphone : la
  v2.70 avait ajouté la poignée sans changer la forme du volet (flottant,
  bridé à mi-écran). Leçons : sur téléphone, Nicolas attend le
  comportement des applications de cartographie grand public (volet collé
  en bas, position haute plein écran) ; un contrôle « ne dépasse pas X »
  ne prouve pas que le rendu est celui attendu ; l'émulation ne remplace
  pas son essai sur un vrai téléphone, à demander avant de dire « prêt ».
- **14/12/2026** — v2.70 : volet à deux positions sur téléphone. Choix
  de Nicolas : une réponse arrive en **position basse** (bandeau seul,
  carte et repère visibles). Le glissement au doigt n'a pu être testé
  qu'en simulation : à lui de l'essayer sur son téléphone.
- **14/12/2026** — Préférence de Nicolas (v2.69) : une pastille ou une
  légende se place **à droite du nom**, jamais à gauche — à gauche, elle
  désaligne la ligne par rapport aux lignes voisines qui n'en ont pas.
- **14/12/2026** — v2.68 : panneau permanent à gauche sur grand écran.
  Nicolas a relevé que la **structure** de la maquette n'était pas
  appliquée alors que j'annonçais les six livraisons « traitées » : ne plus
  présenter comme fait ce qui n'a été livré qu'à moitié ; dans un bilan,
  dire d'abord ce qui manque. Il a levé lui-même la réserve « attendre un
  test utilisateur ». Il veut aussi le **volet à deux positions sur
  téléphone** (à faire en livraison séparée). Clés du formulaire de
  première demande reçues de l'autre environnement (lien de test) pour
  « Débuter ma demande » : à proposer, sans afficher le bouton sur la carte
  publique tant que la démarche n'est pas publiée (recommandation à
  faire valider).
- **14/12/2026** — v2.67 : zones autorisées en **hachures Bleu France**
  (décision de Nicolas, après démonstration ; renverse l'aplat orange).
  Sa question de départ : garder assez de contraste pour une version
  accessible. Principe retenu : le contraste se règle par la **forme du
  tracé** (hachures, trait foncé doublé de blanc), aucune teinte seule ne
  tenant à la fois sur la photo et sur le plan. Fond par défaut : la photo
  reste. Les autres couches (ZMEL, cultures marines, zones portuaires) ont
  le même défaut de contraste sur la photo : non traité, à proposer.
- **14/12/2026** — Livraison 6 de la refonte (v2.66), réduite au repère,
  qui prend la couleur de la réponse. Nicolas a demandé à **voir avant de
  valider** : une démonstration dans le navigateur intégré, sur la carte en
  ligne, sans toucher au dépôt, a suffi. Restent à arbitrer par lui : la
  couleur des zones autorisées (orange aujourd'hui) et le fond de carte par
  défaut (photo, décision du 27/11).
- **14/12/2026** — Livraison 5 de la refonte (v2.65), **revue avant de
  la faire** : la maquette remplaçait le panneau Couches par une légende,
  ce qui contredisait la décision du même jour de garder les boutons de
  carte. Retenu par Nicolas : des pastilles de couche dans le volet et un
  lien « Afficher sur la carte ». Leçon : avant de dérouler une livraison
  de la maquette, la confronter aux décisions prises depuis.
- **14/12/2026** — Livraison 4 de la refonte (v2.64) : l'accueil est dans
  le volet, la fenêtre « 4 étapes » et ses coches disparaissent. Arbitrages
  de Nicolas : **version courte** (un titre, trois phrases, textes validés) ;
  pas de liste des départements dans l'accueil pour l'instant ; le **panneau
  permanent à gauche attend un test utilisateur**. Piège : un volet toujours
  ouvert recouvre ce qu'il y a dessous (sélecteur de territoires) — sur
  ordinateur l'accueil a donc la hauteur de son texte. Reste à faire côté
  démarches : relire le texte d'aide du formulaire de première demande, qui
  décrit l'ancien écran.
- **14/12/2026** — Livraison 3 de la refonte (v2.63) : zone portuaire, ZMEL
  et clic à terre répondent **dans le volet** (bandeau bleu pour port et
  ZMEL, rouge à terre), plus dans une fenêtre. Arbitrage de Nicolas :
  **version simple** — bandeau, texte, note, sans les quatre sections —
  parce que la demande n'y relève pas de la DDTM. Principe à retenir : ne
  pas afficher une ligne de vérification là où la carte ne vérifie rien.
  Les repères de couleur de la maquette attendent la livraison « styles ».
- **14/12/2026** — Refonte de la carte engagée, en six livraisons validées une
  à une (maquette dans l'artefact « Refonte carte AMIDOMAR »). Principe posé
  par Nicolas le 10/12 : lecture la plus simple possible pour l'instructeur
  (zone autorisée ? risque environnemental ? pression autour du mouillage ?)
  et pour le plaisancier. Arbitrages : (1) le risque de collision remonte
  dans le bandeau en **cartouche rouge**, comme la zone sensible, **dès
  maintenant** sur les positions simulées, mention « positions simulées »
  gardée (10/12) ; (2) le détail se **déplie sous sa ligne** (« Voir… » /
  « Masquer… »), plus de vue détail à part —
  livré en v2.62 le 14/12, la vue détail de la v2.44 est retirée ;
  (3) « Profondeur et fond » est une quatrième ligne de ce que la carte a
  vérifié ; (4) les boutons de carte (fonds, couches, plein écran, zoom,
  échelle) restent ceux de la version en ligne ; (5) futur bouton « Débuter
  ma demande » avec coordonnées et nom de zone copiables dessous (livraison
  à part). Livraison 1 = v2.61. Piège : une maquette validée ne dit pas le
  poids du chantier — lire le code avant d'annoncer « rien de structurel »,
  et découper en versions publiables. Autre piège (v2.61) : une section qui
  « dit toujours son état » ne doit pas affirmer « aucun » quand sa donnée
  n'est pas encore chargée — prévoir l'état « vérification en cours ».
- **14/12/2026** — Le dépôt a été transféré le 11/12/2026 à l'organisation
  **`MTES-MCT`** (`MTES-MCT/carte-mouillage-amidomar`) ; la carte est publiée
  sur https://mtes-mct.github.io/carte-mouillage-amidomar/ et l'ancienne
  adresse ne répond plus (404 constaté le 14/12). Les adresses plus anciennes
  citées plus bas dans ce journal sont celles de l'époque.
- **30/11/2026** — Arbitrage de Nicolas (v2.55) : l'étiquette du point de
  vigilance Natura 2000 est « Zone sensible », comme la ZNIEFF ; l'étude
  d'incidence n'est annoncée que dans le détail. L'étiquette qualifie la
  zone, la conséquence se lit en dépliant.
- **20/11/2026** — Réponses de la DDTM 56 sur les zones du Morbihan (v2.50) :
  7 des 15 zones importées de sa couche SIG n'étaient plus délivrées (Belle-Île,
  Gâvres, ria d'Étel). Piège : une couche SIG transmise par une DDTM n'est pas
  forcément à jour, la faire relire avant de la dire complète. Arbitrages de
  Nicolas : on **retire** une zone fermée (pas d'état « fermée » en grisé) ;
  une zone qui ferme à une date proche est retirée tout de suite ; la limite
  de 10 m à Riantec reste dans le message générique, pas affichée par zone.
- **20/11/2026** — Retour UX de Nicolas : un panneau qui change de taille
  quand on ouvre un détail fait perdre l'œil. Règle qui en découle : **un
  changement de vue ne déplace pas le cadre**, seul le contenu change (modèle
  Google Maps). Pistes présentées en maquettes cliquables (artefact), A + D
  retenues (v2.49). Nicolas aime choisir sur maquettes plutôt que sur
  description. Suite logique validée le même jour : **les outils de carte
  vont à l'opposé du panneau** (en bas à droite), comme chez Google Maps et
  Citymapper, vérifiés en ligne.
- **19/11/2026** — Relecture de tous les bandeaux avec Nicolas (v2.48) :
  **un seul titre quand la demande n'est pas possible**, « Nouvelle demande
  d'autorisation impossible dans cette zone ». Nicolas proposait « refusée » ;
  « impossible » retenu car la carte ne décide rien et l'usager n'a rien
  déposé. Règle qui en découle : un libellé ne prête pas à la carte une
  décision de l'administration. Autres arbitrages : la **règle locale prime**
  sur l'interdiction au point, qui reste visible dessous ; les phrases suivent
  le cas (DDTM sans zone / avec zones), pas le département ; « par la DDTM »,
  jamais « par le département » ; ne pas promettre « les places » que la carte
  ne connaît pas. La liste d'attente des Côtes-d'Armor est tenue par la DDTM.
  Façon de travailler qui a marché : afficher tous les textes possibles d'un
  composant côte à côte avant de les réécrire.

- **19/11/2026** — Arbitrage de Nicolas : les textes **écrits par nous**
  sont au **vouvoiement** (« Pour mouiller, évitez ces fonds rocheux.
  Ancrez-vous dans les zones sableuses. »), comme le reste de la carte. Les
  messages repris **tels quels** d'une source publique (OFB, Nav&Co) gardent
  leur « je ». Et des avertissements courts : une réserve qui n'ajoute rien
  à « sur place, c'est ce que vous voyez qui compte » est retirée.

- **19/11/2026** — Bouton « Commencer une première demande pour cet
  emplacement » (v2.45), validé par Nicolas : lien de préremplissage DN,
  sans serveur. Arbitrages : commune et lieu-dit **seulement dans les zones
  autorisées** de la carte (pas de nouvelle source) ; ne jamais envoyer une
  valeur incertaine (service muet → champ vide, jamais « non »). Piège : DN
  ignore **sans message** une clé de champ changée ou une valeur hors liste
  — revérifier le lien après chaque retouche du formulaire DN. Le champ
  Commune de DN exige le **code postal**. Livré caché tant que les clés ne
  sont pas relevées côté DN (travail de l'autre dépôt).
- **19/11/2026** — Panneau du point : pas de deuxième colonne (la carte
  reste l'objet principal, et rien ne tiendrait sur téléphone). Les contenus
  longs s'ouvrent en **vue détail** ; libellé du retour choisi par Nicolas,
  « ← Retour à la synthèse de l'emplacement ». « Point » est un mot de la
  carte, pas de l'usager : dire « emplacement ». Éviter « analyse », qui
  promet une expertise que la carte indicative ne donne pas.

- **19/11/2026** — Arbitrage de Nicolas : **pas de détail sur les
  interdictions là où la DDTM n'autorise déjà pas le mouillage** (règles
  locales). Une source de réglementation (ex. règles Nav&Co de l'OFB) ne
  sert donc qu'**à l'intérieur des zones autorisées** et dans les
  départements **sans règle locale** (29 à ce jour). Règle qui en découle :
  avant de proposer une source réglementaire, la croiser d'abord avec
  `zones-aot.geojson` et `ddtm-messages.json` pour mesurer ce qu'elle
  apporterait vraiment.
- **19/11/2026** — Textes des règles locales : Nicolas veut des textes
  **courts et homogènes** — une phrase « La DDTM du … », pas de seconde
  ligne, un bouton qui nomme l'action. Le détail garde les explications.
- **19/11/2026** — Un harnais qui « échoue à cause du harnais » peut cacher
  un vrai défaut : l'arrêt du §10.7 traîné depuis la v2.38 était un
  chevauchement réel (panneau sur la recherche, liste de résultats dessous).
  Avant de conclure « limite du harnais », reproduire le geste de l'usager.

- **19/11/2026** — Arbitrage de Nicolas : le bandeau de verdict montre le
  **fonctionnement final**, comme si la donnée était exhaustive, même quand
  la fiche DDTM est en brouillon (Var). Pas de mention « provisoire » dans
  le bandeau, seulement un lien « Voir les règles locales » ; la réserve
  reste dans le détail de la règle. Règle qui en découle : ne pas affaiblir
  un message de premier niveau par une réserve, la porter au niveau détail.

- **18/11/2026** — Repasse UX du panneau du point (v2.40), menée en trois
  itérations d'un artefact de maquettes avant / après. Arbitrages de
  Nicolas : la **réponse d'abord** (bandeau « Demande d'autorisation possible
  dans cette zone » / « Pas de nouvelle autorisation de mouillage dans cette
  zone ») ; **un sens par couleur** (vert/rouge la réponse, Bleu France la
  règle de l'État, orange l'attention, gris les faits) ; points de vigilance
  **regroupés**, un seul bouton « Ce que ça implique » ; « Précision sur la
  zone ». Façon de travailler qui a marché : maquettes DSFR sur les vrais
  contenus, à côté de captures de la version publiée, avant de coder.

- **18/11/2026** — Herbiers, maërl, coralligène de l'OFB branchés (v2.39).
  Deux arbitrages de Nicolas : **reprendre le message de l'OFB tel quel**
  (application Nav&Co) pour que deux services de l'État ne tiennent pas deux
  discours, et **un habitat sensible ne bloque jamais le clic** (inventaire
  non opposable). Règle qui en découle : quand une source publique porte
  déjà un message usager, le reprendre plutôt que d'en écrire un autre.
- **18/11/2026** — Piège : les inventaires de l'OFB contiennent des **noms de
  personnes** (auteurs, validateurs). Ne jamais lire ces champs depuis la
  carte (dépôt et site publics) : limiter `propertyName` aux champs utiles.
- **18/11/2026** — Sur le Mac de Nicolas, les harnais Chromium d'un worktree
  tournent avec le Playwright du dossier principal :
  `NODE_PATH=<projet>/tests/node_modules node test_….js`. Avec le réseau
  ouvert, `test_interface_chromium.js` s'arrête au §10.7 (le panneau monte
  jusqu'au champ de recherche) — déjà le cas avant la v2.39.

- **14/11/2026** — Passage de Cowork à Claude Code. La carte a son propre
  `CLAUDE.md` et cette mémoire. Les harnais de test sont entrés dans le dépôt
  (`tests/`, auparavant `scripts/tests-carte/` hors dépôt).
- **14/11/2026** — Le dépôt a été renommé brièvement `Amidomar`, puis de
  nouveau **`nicolas-viennot-beta/carte-mouillage-amidomar`** : la carte est
  publiée sur https://nicolas-viennot-beta.github.io/carte-mouillage-amidomar/.
  Piège : après un renommage, certaines réponses de GitHub restent en retard
  (la redirection masque le changement). Vérifier le nom réel avec
  `gh api repos/nicolas-viennot-beta/<nom>` avant de conclure.
- **14/11/2026** — Push : Claude peut pousser sur `main` une fois la solution
  validée par Nicolas (remplace l'ancienne règle Cowork « commits locaux
  seulement, Nicolas pousse lui-même »).
- **14/11/2026** — Plusieurs sessions Claude peuvent travailler en parallèle
  sur ce dépôt : toujours `git fetch` et relire l'état de `main` juste avant
  de committer.
- **27/11/2026** — Fond Aérienne par défaut (v2.51). Piège : au large, hors
  emprise des prises de vue IGN, l'orthophoto renvoie des tuiles blanches
  (pas des 404) — la mer paraît blanche. Les couches en tuiles (Natura,
  APB, ZNIEFF…) reçoivent leur couleur du serveur : aucun motif ni couleur
  ne peut y être changé côté carte, seulement l'opacité.
- **27/11/2026** — Boutons de carte façon cartes.gouv.fr (v2.52), validés
  par Nicolas sur une capture annotée. Pièges : (1) les règles de survol de
  MapLibre (`.maplibregl-ctrl button:not(:disabled):hover`) écrasent la
  couleur d'un bouton maison posé dans un coin de carte — préfixer nos
  règles par `#map-wrap` ; (2) le panneau du point, calé en bas à gauche,
  recouvrait le bouton des territoires — il commence désormais à 66 px du
  bord ; (3) le navigateur intégré de l'app Claude refuse le plein écran,
  le vérifier dans Playwright (qui l'accepte). Les silhouettes des
  territoires viennent d'IGN Admin Express (Licence ouverte), embarquées.
- **27/11/2026** — Audit d'accessibilité des couches confié à un agent
  indépendant ; Nicolas a retenu 4 recommandations sur maquette avant /
  après (v2.53, cf. DOCUMENTATION_FONCTIONNELLE.md §5.0). Méthode qui a
  marché : maquette hors dépôt + captures avant / après sur fond aérien,
  avant toute modification. Piège : un onglet en arrière-plan du navigateur
  intégré ne charge pas la carte — mesurer et capturer au premier plan.

- **04/12/2026** — ZMEL passées au millésime 2026 de Géolittoral (v2.56),
  validé par Nicolas. Pièges : (1) le flux WMS Géolittoral répond hors
  navigateur mais n'envoie pas d'en-tête CORS : le tester depuis l'origine
  publiée avant de promettre un branchement ; (2) les pages Géolittoral
  refusent la lecture automatisée (403), le navigateur intégré les ouvre ;
  (3) `test_interface_chromium.js` §10.9bis est instable d'un passage à
  l'autre : comparer avec la version précédente avant d'accuser une
  modification.

- **08/12/2026** — Zones portuaires du Shom branchées (v2.58), validé par
  Nicolas. Arbitrages : (1) une zone portuaire fonctionne **comme une ZMEL**
  (fenêtre au clic, pas de point) ; (2) **ZMEL et zones portuaires restent
  reconnues au clic même couche décochée** — masquer une couche ne doit pas
  faire placer un point d'AOT dans un port ; (3) **retirer les données
  fictives** plutôt que les garder « en attendant » : les 6 ports de
  plaisance (réels, mais places et contacts inventés) sont partis, même si
  Saint-Tropez, Hyères, Cavalaire et Port-Haliguen n'ont plus de fenêtre.
  Pièges : un flux officiel n'est pas exhaustif (94 ports, surtout commerce
  et pêche) — mesurer sa couverture sur nos départements avant de promettre ;
  les décisions transmises par une autre session (« Oui, transmets ») ne
  valent pas feu vert de réalisation, le redemander à Nicolas.
