# Carte AMIDOMAR — Documentation Fonctionnelle

**Version:** 2.86 (décembre 2026)  
**Dernière mise à jour:** 28 décembre 2026  
**URL déploiement:** https://mtes-mct.github.io/carte-mouillage-amidomar/

---

## 1. Vue d'ensemble

La **Carte AMIDOMAR** est un outil d'aide au choix d'un emplacement de mouillage individuel, destiné à être consulté avant le dépôt d'une demande d'AOT (Autorisation d'Occupation Temporaire) sur Démarches Simplifiées.

### Objectifs
- Simplifier la recherche d'un emplacement de mouillage
- Sensibiliser aux impacts écologiques des choix de mouillage
- Afficher les zones protégées et régulations applicables
- Guider les usagers vers des zones moins sensibles
- Faciliter la collecte de données GPS précises
- Permettre à un titulaire d'AOT de **retrouver son mouillage existant** et d'en vérifier le contexte réglementaire et environnemental *(v2.26)*

### Public cible
- **Principal:** Plaisanciers non experts cherchant un mouillage
- **Principal également *(v2.26)*:** Plaisanciers **déjà titulaires** d'une AOT, qui viennent vérifier si leur dispositif est adapté au site — notamment avant une demande de poursuite d'occupation. La carte les accueille par une marche à suivre dédiée, accessible à l'URL `?vue=existant` (voir §3 et §8)
- **Secondaire:** Instructeurs DDTM consultants l'outil

---

## 2. Disposition de l'interface

### Boutons de carte, façon cartes.gouv.fr *(v2.52)*
> Décision de Nicolas du 27/11/2026 : reprendre l'ergonomie de [cartes.gouv.fr/explorer-les-cartes](https://cartes.gouv.fr/explorer-les-cartes/) (capture annotée, points 1 à 5). Tous les boutons suivent le même gabarit, relevé sur cartes.gouv.fr le 27/11/2026 : **carré de 48 px**, fond blanc, picto 24 px **Bleu France `#000091`**, coins de 4 px, ombre légère. Le bouton dont le panneau est ouvert passe en plein Bleu France. Pictos : ceux de cartes.gouv.fr (jeu d'icônes du DSFR, Remix Icon, licence Apache 2.0), recopiés en SVG dans le code. Voir §4.9.

| Où | Bouton | Rôle |
|---|---|---|
| Haut gauche | ❓ **Aide** | à **gauche de la recherche**, sur la même ligne (à la place du bouton menu de cartes.gouv.fr) ; rouvre la modale de marche à suivre |
| Haut gauche | 🔍 **Recherche** | commune, lieu-dit ou **coordonnées GPS** (voir §4.6) — présentation cartes.gouv.fr depuis la v2.36, placeholder « Lieu ou Coordonnées GPS » |
| Haut droite | 🗺️ **Fond de carte** | ouvre le panneau des fonds : **Simple** (Plan IGN) et **Aérienne** (photographie, fond à l'ouverture depuis la v2.51) — voir §4.7 |
| Haut droite | 📚 **Couches** | ouvre le panneau des couches (même contenu que l'ancien bandeau « Couches affichées », légende ✓ / ✗ comprise) ; une **pastille** porte le nombre de couches cochées |
| Bas droite | ⛶ **Plein écran** | au-dessus du zoom ; met la page entière en plein écran (le bandeau RF s'efface, la mention de prototype reste) ; second clic pour sortir. Absent quand le navigateur ne le permet pas (iPhone, carte embarquée sans autorisation) |
| Bas droite | ➕ ➖ **Zoom** | deux boutons collés ; grisés aux zooms extrêmes. L'**échelle** est à leur gauche |
| Bas gauche | 🇫🇷 **Territoires** | ouvre la grille des territoires (silhouettes) — voir §4.10 |

- **Retirés en v2.52** : « me localiser » (géolocalisation) et la boussole (orientation), ainsi que le bandeau bleu « Couches affichées » de la colonne de droite. La carte ne tourne de toute façon qu'au clic droit maintenu.
- **Panneaux** : ceux de droite (Fond de carte, Couches) s'ouvrent **à gauche des boutons**, alignés sur le haut de la colonne ; celui des territoires **à droite de son bouton**, aligné sur son bas. En-tête bleu clair `#E3E3FD` de 48 px (picto, titre, croix), corps blanc qui défile. Un seul panneau ouvert par côté. **Fermés au chargement** (comme le bandeau des couches depuis la v2.32) : les couches restent toutes chargées et affichées, les pastilles ✓ / ✗ continuent d'être renseignées. Échap ou la croix referment et rendent le focus au bouton.
- **Sur téléphone** (≤ 700 px) : boutons de 40 px ; le « ? » reste à gauche de la recherche ; tous les autres forment **une colonne à droite**, dans cet ordre : fond, couches, territoires, plein écran, zoom (le volet du point occupe le bas de l'écran et les aurait recouverts). Le volet s'arrête sous cette colonne. Un seul panneau ouvert à la fois, étiré sur la largeur. L'échelle reste en bas à droite.
- ~~v2.49 : zoom, orientation, géolocalisation et aide en bas à droite~~ et ~~v2.36 : fond de carte en bas de « Couches affichées »~~ — remplacés par la disposition ci-dessus.

Le panneau « Mon mouillage » (supprimé en v1.2), le formulaire intégré au popup (v1.2 à v2.2) puis le bloc de droite « Calcul rayon d'évitage » (v2.3 et v2.4) ont été successivement abandonnés : depuis **v2.5**, le formulaire du rayon d'évitage est dans le bloc de proximité de la modale centrale (voir §4.0 C6 et §4.2). Depuis la **v2.52**, il n'y a plus de colonne de droite permanente : les couches s'ouvrent depuis le bouton « Couches ».

### Centre
- **Carte interactive** — affichage des couches, clics pour saisir un emplacement
- **Popup de coordonnées** (bas à gauche ; *v2.52* : à 66 px du bord au lieu de 16 px, à droite du bouton des territoires, comme les panneaux de gauche de cartes.gouv.fr — sur téléphone, inchangé) — deux commandes en haut à droite depuis la **v2.27** : « Réduire ▾ » et « Effacer le point ✕ » (anciennement « Fermer »). Réduit, le popup devient une barre d'une ligne, au même endroit, portant le nombre de points à vérifier et les coordonnées ; cliquer dessus le redéploie. Depuis la **v2.32**, les deux chevrons de ce panneau sont eux aussi dessinés en pastille, comme celui du bandeau de droite : cadre gris et chiffre Bleu France sur « Réduire » (20 px), cadre et fond Bleu France sur la barre réduite (22 px). Voir §4.2

---

## 3. Parcours utilisateur

> **v2.75 : une seule porte d'entrée** — la vue `?vue=existant` est retirée (voir l'historique) ; la phrase qui suit décrit les versions 2.26 à 2.74.
>
> **Deux portes d'entrée, une seule carte *(v2.26)*.** L'URL sans paramètre s'adresse à l'usager qui **cherche** un emplacement ; l'URL `?vue=existant` à celui qui en **occupe déjà un** et vient le vérifier. Seule la modale d'accueil change — tout le reste de la carte (clic, popup, couches, copie des coordonnées) est identique dans les deux cas. Voir §8 pour les URL et §3 Étape 0bis pour le contenu de la seconde modale.

### Étape 0 — Orientation : accueil dans le volet *(v2.64 ; avant : modale d'accueil)*

> **v2.64 — l'accueil s'affiche dans le volet** (solution validée par Nicolas le 14/12/2026, quatrième livraison de la refonte, version courte). **Ce bloc fait foi** ; la description de la modale qui suit est conservée pour l'historique.
>
> À l'ouverture, **aucune fenêtre** : le volet est ouvert (classe `accueil`, fonction `afficherAccueil`) avec, mot pour mot :
> - *(textes de la v2.72, qui remplacent ceux de la v2.64)* titre « **Bienvenue sur la carte des mouillages individuels d'AMIDOMAR** », puis « Vérifiez si un emplacement convient à votre navire et à l'environnement. » ;
> - premier paragraphe, « **Nouvelle demande ?** » : « Cliquez en mer, à l'endroit souhaité. La carte vous indique si une demande y est possible et les précautions à prendre pour protéger les fonds marins. » ;
> - dans ce même paragraphe, encadré vert « Avez-vous pensé au port ou à la zone de mouillages organisés (ZMEL) ? C'est la solution qui abîme le moins les fonds marins. Cliquez sur l'une de ces zones pour savoir comment demander une place. » ;
> - second paragraphe, « **Poursuite d'occupation ou instruction ?** » : « Saisissez les coordonnées GPS du mouillage dans la recherche. La carte affiche les règles de la zone, l'environnement et les mouillages voisins. », puis en italique « Les rayons d'évitage sont des estimations : vérifiez toujours sur place. »
>
> Comportement :
> - le premier clic sur la carte (ou une recherche) remplace l'accueil par la réponse ;
> - « **Effacer le point** », la touche Échap et le bouton « **?** » ramènent à l'accueil (« ? » efface le point en cours et pose le focus sur le titre) : le volet ne disparaît plus ;
> - sur l'accueil, « Effacer le point » est masqué (il n'y a pas de point) et Échap ne fait rien ; « Réduire » reste, la barre réduite porte le titre de l'accueil ;
> - **ordinateur** : le volet d'accueil ne prend que la hauteur de son texte, accroché en haut au même endroit que le volet d'une réponse, pour laisser la carte et le sélecteur de territoires dégagés ; **téléphone** : volet du bas, 60 % de l'écran au plus ;
> - aucun focus posé au chargement (carte embarquée : la page hôte ne défile pas).
>
> Version courte choisie : pas de liste des départements avec « Voir les zones » (présente dans la maquette), qui demanderait une liste de zones sans emplacement — évolution possible après test utilisateur.
>
> **Décision renversée** : le guide « Choisir un emplacement de mouillage en 4 étapes » et ses **coches de progression** (v2.12, v2.13). `majEtapes`, `copieFaite`, la fenêtre `#guide` et ses styles sont retirés. La consigne « Copiez les coordonnées GPS » n'est plus dans l'accueil : le volet la donne au moment utile.
>
> **Non fait** en v2.64 : le panneau permanent à gauche — **fait en v2.68** sur les écrans d'au moins 1 000 px (voir l'historique) ; la règle « le volet d'accueil ne prend que la hauteur de son texte » ne vaut plus qu'entre 701 et 999 px.
- Modale « *Choisir un emplacement de mouillage en 4 étapes* » (v2.12 ; « Fonctionnement de la carte pour un choix d'emplacement de mouillage responsable » auparavant)
- Quatre étapes numérotées, une seule phrase chacune, l'action en gras :
  1. **Recherchez ou zoomez** sur le secteur qui vous intéresse. Le champ de recherche accepte une commune, un lieu-dit ou des coordonnées GPS (ex. 43.267710, 6.622611).
  2. *(bloc vert)* **Regardez d'abord si un port ou une ZMEL vous convient** : c'est de loin l'option la moins dommageable pour les fonds marins. Cliquez dessus pour savoir comment faire une demande.
  - Intertitre : « Si aucun port ni ZMEL ne convient : »
  3. **Cliquez sur l'emplacement** où vous souhaitez mouiller : la carte vous indique les interdictions, les recommandations et les mouillages voisins trop proches.
  4. **Copiez les coordonnées GPS** et collez-les dans votre formulaire de demande d'AOT mouillage.
- Les étapes 1 et 2 sont des consignes fixes ; les étapes 3 et 4 suivent l'état du parcours (✓ quand un emplacement est choisi, puis quand les coordonnées sont copiées). Depuis v2.13, tout nouveau clic sur la carte les remet à zéro : un clic refusé (cultures marines, arrêté de protection de biotope) laisse l'étape 3 « en cours », et un nouvel emplacement accepté décoche l'étape 4 tant que ses coordonnées n'ont pas été copiées. La saisie du navire n'est plus une étape de la marche à suivre (le formulaire reste affiché à moins de 100 m d'une AOT, voir §4)
- Bouton « Commencer » en bas de la modale
- Se ferme par « Commencer », ✕, Échap, ou clic extérieur
- Réouvrable via le bouton ❓

### Étape 0bis — Orientation « mouillage existant » *(v2.26 ; dans le volet depuis la v2.64 ; **retirée en v2.75**)*

> **v2.75 (15/12/2026) — vue retirée.** Décision de Nicolas : la vue « mouillage existant » n'est pas gardée. Le paramètre `?vue=existant` est ignoré, l'adresse ouvre la carte normale. Ce qui suit est conservé pour l'historique.


> **v2.64** : même principe que l'étape 0 — plus de fenêtre, l'accueil est dans le volet, titre « **Visualiser votre mouillage actuel** », suivi des trois consignes ci-dessous en liste numérotée (textes inchangés). Le bouton « Visualiser mon mouillage » disparaît avec la fenêtre.

Affichée **à la place** de la modale ci-dessus quand l'URL porte `?vue=existant`. Elle s'adresse à l'usager qui occupe déjà un emplacement : l'étape « port ou ZMEL » n'a pas de sens pour lui, et son point de départ n'est pas la carte mais une coordonnée qu'il possède déjà.

- Titre : « *Visualiser votre mouillage actuel* »
- Trois étapes numérotées, même gabarit visuel que la modale par défaut (puce, action en gras) :
  1. **Récupérez les coordonnées GPS** de votre mouillage actuel (dans le formulaire de demande de poursuite ou dans votre arrêté d'AOT), au format décimal (ex. 43.267710, 6.622611).
  2. **Collez-les dans le champ de recherche** en haut de la carte, puis validez : la carte se centre sur votre emplacement.
  3. **Vérifiez les données contextuelles** affichées — interdictions, recommandations, mouillages voisins — pour savoir si votre dispositif actuel est adapté au site.
- Les étapes 1 et 3 sont des consignes fixes ; **l'étape 2 est la seule étape suivie** (elle porte l'identifiant `et-0` et passe au ✓ dès qu'un emplacement est défini, par recherche ou par clic). Il n'y a pas d'étape « copier les coordonnées » : l'usager arrive avec les siennes, le parcours s'arrête à la vérification.
- Bouton « Visualiser mon mouillage » (au lieu de « Commencer »), mêmes fermetures (✕, Échap, clic extérieur) et même réouverture par le bouton ❓.
- Aucun lien de bascule vers l'autre parcours n'est proposé dans la modale : les deux portes d'entrée sont indépendantes, chacune diffusée dans son propre contexte (document de démarche, page du site).

> **Pourquoi l'étape 2 passe par le champ de recherche et non par un clic** : la coordonnée de l'arrêté est précise au dix-millionième de degré. La retrouver à l'œil sur la carte produirait un point voisin mais faux ; la saisir dans le champ de recherche rejoue exactement le traitement du clic à la bonne position (voir §4.6).

### Étape 1 — Cliquer sur la carte
Un clic sur la carte déclenche désormais un **traitement unifié**, quel que soit l'endroit cliqué (voir §4.1 pour le détail de la cascade). **Depuis la v2.25**, saisir des coordonnées GPS dans le champ de recherche produit exactement le même traitement : la carte se centre sur le point, puis le clic est rejoué à cet endroit (voir §4.6). Tout ce qui suit vaut donc pour les deux gestes.

1. **Clic dans une ZMEL ou une zone portuaire** → la modale dédiée s'ouvre directement, que la couche soit cochée ou non *(v2.58)*, voir §4.1.a. Pas de coordonnées, pas de popup d'environnement.
2. **Clic à terre** → popup rouge « Vous êtes à terre », pas de coordonnées (inchangé, voir §4.4).
3. **Clic sur une zone de cultures marines** → popup rouge d'interdiction, pas de marqueur ni de coordonnées : un mouillage individuel n'y est pas envisageable.
4. **Clic ailleurs sur l'eau** → un bref message « Vérification de la zone… » s'affiche d'abord, le temps d'interroger le WFS de la Géoplateforme sur les **arrêtés de protection de biotope (APB)** (voir §4.3bis) :
   - **Si le point est dans un APB** → popup rouge d'interdiction (même traitement que les cultures marines), nommant l'arrêté : pas de marqueur, pas de coordonnées.
   - **Sinon** (aucun APB, ou service indisponible/trop lent : défaut non bloquant) → un marqueur est posé, les coordonnées GPS s'affichent, et un popup contextualisé s'ouvre au-dessus des coordonnées (voir §4.2) :
     - Interrogation des zones Natura 2000 / ZNIEFF au point cliqué (API Carto IGN, avec repli sur le WFS de la Géoplateforme, voir §4.3) → popup vert (« pas de contre-indication identifiée ») ou neutre/orange (zone(s) trouvée(s), listées) selon le résultat, avec dans tous les cas une mention rappelant que certaines zones (parcs naturels marins, aires marines protégées, herbiers, baignade, zones réglementaires...) ne sont pas détectables automatiquement et doivent être vérifiées par ailleurs.
   - Si le point cliqué est à **moins de 100 m d'une AOT existante** — vérification silencieuse, indépendante de la case « AOT de mouillage existantes » —, la modale devient plus concise *(v2.5)* : le bloc environnement est réduit à une ligne avec un bouton « Détails » (replié par défaut), et un bloc orange « D'autres mouillages sont enregistrés à proximité » intègre les deux champs du calcul ; le résultat vert ou rouge s'affiche dessous (voir §4.0 C6 et §4.2). Au-delà de 100 m, rien ne s'affiche : le risque de conflit avec un mouillage existant est jugé négligeable et on ne complexifie pas inutilement le parcours.
5. Bouton « Copier » dans le popup pour copier les coordonnées
6. Bouton « Réduire » en haut à droite du popup *(v2.27)* : masque le contenu sans rien perdre — le marqueur, les coordonnées et les saisies restent en place — et laisse une barre résumant ce qui a été détecté ; un clic sur cette barre redéploie le panneau. Cliquer un autre point laisse la barre réduite et la met à jour — voir §4.2
7. Bouton « Effacer le point » en haut à droite du popup *(v2.1, renommé en v2.27 — il s'appelait « Fermer »)* : désélectionne entièrement le point (marqueur, coordonnées, cercle d'évitage) ; les valeurs du calcul d'évitage sont **conservées** *(v2.3)* — voir §4.2

### Étape 2 — Copier ce qu'il faut reporter *(revu en v2.16)*
1. Le bas du popup porte un bloc « À reporter dans le formulaire de demande », distinct du contexte environnemental
2. Chaque valeur y a son propre bouton « Copier » : le nom de la zone Natura 2000 (quand il y en a une) et les coordonnées GPS
3. Les coller directement dans le formulaire Démarches Numériques

4. *(v2.45)* Sous les valeurs, un bouton **« Commencer une première demande pour cet emplacement »** ouvre la Première demande (démarche DN 152356) dans un nouvel onglet, avec un brouillon déjà rempli — voir §4.8. Les boutons « Copier » restent, pour l'usager qui arrive sur DN par un autre chemin ou si un champ n'est pas rempli.

> Seule la copie des **coordonnées** valide l'étape 4 de la marche à suivre : c'est d'elle que parle l'étape, et toutes les positions n'ont pas de nom de zone à reporter.

---

## 4. Fonctionnalités clés

### 4.0 Réactions au clic — référence des contenus affichés (cas C1 à C6)

**Cette section est la seule référence** pour ce que la carte affiche après un clic : zone déclenchante, contenu, textes exacts et variables. Elle remplace le document séparé `claude_AMIDOMAR_Spec_Reactions_Clic_v1.md` (produit le 17/09/2026, jamais versionné dans ce dossier), abandonné en v2.3 : un seul document de spécification, celui-ci. Les sections 4.1 à 4.4 décrivent le mécanisme (ordre de la cascade, API interrogées, robustesse). Les commentaires du code renvoient aux numéros C1 à C6 ci-dessous.

Les variables sont notées `{…}`. Les textes sont reproduits tels qu'affichés (retours à la ligne du code non significatifs).

| Cas | Zone déclenchante | Affichage |
|---|---|---|
| C1 | Zone portuaire du Shom *(v2.58 ; avant : point de port de plaisance fictif)* — couche cochée ou non | Modale centrale avec fond grisé |
| C2 | ZMEL (surface sur la carte, couche cochée ou non depuis la v2.58, ou pictogramme de la légende) | Modale centrale avec fond grisé |
| C3 | Terre | Popup rouge, sans coordonnées |
| C4 | Parcelle de cultures marines (cadastre conchylicole d'une DDTM) | Popup rouge, sans marqueur ni coordonnées *(donnée réelle depuis v2.18)* |
| C4 bis | Arrêté de protection de biotope (APB) | Popup rouge, sans marqueur ni coordonnées |
| C5 | Tout autre point sur l'eau *(v2.19 : une information absente n'affiche plus rien — pas de carte « aucun zonage détecté », et pas de bloc du tout si aucune carte n'a lieu d'être)* | Marqueur, puis popup en deux parties *(v2.16)* : « Contexte environnemental » (une carte repliable par information) et « À reporter dans le formulaire de demande » (nom de la zone et coordonnées, chacun avec son bouton « Copier ») |
| C6 | Point C5 situé à moins de 100 m d'une AOT existante | Même popup que C5, plus un bloc de proximité, qui se réduit au résultat une fois le calcul fait (v2.7), avec repli différé automatique après une pause de frappe (v2.8) |

#### C1 — Zone portuaire *(v2.58, remplace « Port de plaisance » ; dans le volet depuis la v2.63)*

> **v2.63 — la réponse s'affiche dans le volet** (solution validée par Nicolas le 14/12/2026, troisième livraison de la refonte). Plus de fenêtre au milieu de l'écran : le volet s'ouvre sur un **bandeau bleu** (`#0063cb`, pictogramme d'information) « **Zone portuaire : {nom}** » (ou « Zone portuaire ») / « Ici, la demande se fait auprès du gestionnaire du port. », puis le texte et la note de source ci-dessous. Version simple, choisie par Nicolas : **pas les quatre sections** (la demande ne relève pas de la DDTM, et la carte ne vérifie rien dans un port), ni repère, ni coordonnées à copier. Barre réduite : « Zone portuaire ». Le point précédent est effacé. Renverse la partie « fenêtre au clic » de la décision du 08/12/2026 (v2.58) ; le reste de cette décision tient (pas de point, zone reconnue même couche décochée, ZMEL prioritaire). Ce qui suit décrit les textes, **inchangés** ; seul le contenant change.
- Zone déclenchante : un polygone de la couche « Zones portuaires » (Shom, `hrbare_polygon`, §5), **que la couche soit cochée ou non** (décision de Nicolas, 08/12/2026). Le pictogramme de la légende n'ouvre rien.
- Titre : « Zone portuaire : {nobjnm} » (nom français), repli sur `objnam` (souvent en anglais) ; « Zone portuaire » seul quand le Shom ne donne aucun nom (55 zones sur 94). *(v2.59)* Sans nom, une note `ninfom` « Limite du port de X » donne le titre « Zone portuaire : Port de X » et n'est alors pas répétée dans le texte (Concarneau, Larvor).
- Corps : « Vous êtes dans une zone portuaire qui dépend du gestionnaire du port (capitainerie). Un mouillage en port est une excellente option pour préserver les écosystèmes marins. » puis « Renseignez-vous sur les places disponibles auprès de la capitainerie du port ou de la DDTM de votre département. » (texte validé par Nicolas le 08/12/2026, sans la phrase « le navire est amarré à un équipement fixe, sans ancre qui laboure le fond »).
  - si `ninfom` est renseigné (rare) et n'a pas servi de titre : « Information du Shom : {ninfom} », texte échappé (pas de HTML).
- Note : « Limites de port : Shom, 2021, Informations portuaires, Licence Ouverte. Le Shom ne diffuse ni capacité d'accueil ni contact. »
- Variables : `nobjnm`, `objnam`, `ninfom`.
- *Retiré en v2.58* : l'ancienne fenêtre « Port de plaisance : {nom} — Commune : {commune} », ouverte par 6 pastilles vertes (`data/ports-plaisance.geojson`, Port-Haliguen, Tréboul, Moulin Blanc, Port Saint-Pierre, Saint-Tropez, Cavalaire). Les ports sont réels, mais les places disponibles et les contacts étaient **inventés** : retirés à la demande de Nicolas (08/12/2026). **Conséquence** : Saint-Tropez, Hyères, Cavalaire et Port-Haliguen n'ont pas de zone chez le Shom (ni de ZMEL : un port n'est pas une ZMEL) ; un clic dans ces ports place donc un point comme en mer, avec le verdict habituel du département.

#### C2 — ZMEL *(dans le volet depuis la v2.63)*

> **v2.63 — la réponse s'affiche dans le volet** (solution validée par Nicolas le 14/12/2026, troisième livraison de la refonte). Même présentation que la zone portuaire : bandeau bleu « **Zone de mouillages et d'équipements légers : {titre}** » / « Ici, la demande se fait auprès du gestionnaire de la zone. », puis le texte et la note. Barre réduite : « Zone de mouillages (ZMEL) ». **Seule fenêtre conservée** : celle du pictogramme ZMEL de la légende (« Places disponibles »), qui ne porte sur aucun emplacement. Ce qui suit décrit les textes, **inchangés** ; seul le contenant change.
- Titre *(v2.9)* : « Zone de mouillages et d'équipements légers : {nom_zmel} - {lieu_dit_s} - {commune} », en ne gardant que les parties renseignées et différentes de `nom_zmel` (« cette zone » à la place de `nom_zmel` si le nom manque, par exemple au clic depuis la légende).
- Corps *(v2.9)* : « Vous êtes sur une ZMEL qui dépend de la commune ou du gestionnaire local. Les corps-morts y sont installés et entretenus, ce qui évite le labourage du fond par les ancres. C'est un très bon projet. S'y installer est **nettement moins dommageable** qu'un mouillage individuel. »
  - si une capacité est renseignée (`nb_postes_`, repli `nb_postes` pour l'ancien schéma fictif ; *v2.57* : les valeurs « Non renseigné » et « Non concerné » comptent comme absentes) : « Capacité d'accueil : {n} navires. » — affichée telle quelle, sans mise en forme du pluriel (la donnée source `nb_postes_` est un nombre total agrégé, en texte)
  - si `mailto` est renseigné : « Faites votre demande directement auprès de la ZMEL : {mailto} » (lien) ; sinon (cas de la quasi-totalité des vraies ZMEL, qui n'ont pas d'e-mail dans la donnée source) : « Renseignez-vous sur les places disponibles auprès de son gestionnaire ou de la DDTM de votre département. »
- Note *(v2.10, source mise à jour en v2.56)* : « Zone officielle (Cerema / Géolittoral, millésime 2026, licence CC-BY). Capacité d'accueil arrondie au total ; aucun contact e-mail direct n'est disponible dans cette source. »
- Variables : `nom_zmel` (repli `nom`), `lieu_dit_s`, `commune` (repli `nom_commune`), `nb_postes_` (repli `nb_postes`), `mailto`.

#### C3 — Clic à terre *(bandeau rouge depuis la v2.63)*

> **v2.63 — la réponse s'affiche dans le volet** (solution validée par Nicolas le 14/12/2026, troisième livraison de la refonte). Les mêmes mots, en **bandeau rouge** comme les autres réponses négatives : titre « **Attention, vous êtes à terre.** », phrase « Positionnez votre mouillage sur une étendue d'eau. ». La ligne de texte `#coords-hint` ne sert plus qu'à « Vérification de l'emplacement… » pendant l'attente du trait terre-mer. Ce qui suit décrit les textes, **inchangés** ; seul le contenant change.
- Popup rouge : « Attention, vous êtes à terre. Positionnez votre mouillage sur une étendue d'eau. » Pas de coordonnées, pas de marqueur. Détection : voir §4.4.
- *(v2.54)* Le point **précédent** est effacé : repère, cercle d'évitage, phrase « Coordonnées GPS non proposées… » et coches du guide d'étapes disparaissent, comme avec « Effacer le point ». Seule l'alerte reste. Un clic dans une ZMEL ou une zone portuaire, lui, ne touche pas au point choisi (sa fiche s'ouvre par-dessus).

#### C4 — Parcelle de cultures marines *(réécrit en v2.18)*
- *(v2.48)* Bandeau commun « **Nouvelle demande d'autorisation impossible dans cette zone** » (voir C5, tableau du bandeau), phrase « Vous êtes sur une parcelle de cultures marines. » sauf si la règle locale interdit aussi (elle prime), puis carte rouge « **Parcelle de cultures marines** » / « Mouillage interdit », bouton « Voir le détail ». Le texte ci-dessous est celui du détail (vue détail, §C5).
- Texte du détail : « **Vous êtes sur une parcelle de cultures marines — parcelle {parcelle}.** » puis, si le département publie ces champs, « {commune}, {espece}. » puis « Cette parcelle du domaine public maritime est déjà concédée : aucun mouillage individuel n'y est autorisable. Veuillez sélectionner un autre emplacement. » et enfin, en petit : « Source : cadastre conchylicole de la DDTM {departement} ({millesime}). »
- Variables lues dans le cadastre conchylicole de la DDTM, au clic : `{parcelle}` = `CM1PAR`, `{commune}` = `COMMUNE` (absent en Charente-Maritime), `{espece}` = `ESPECE`. `{departement}` et `{millesime}` viennent du registre `CADASTRES_CM` du code.
- Jusqu'en v2.17, ce cas reposait sur un **polygone fictif** de `data/cultures-marines.geojson` : l'interdiction s'affichait sur une zone inventée en rade d'Hyères, et nulle part ailleurs. Fichier supprimé en v2.18. Mécanisme : voir §4.3ter.
- Quatre autres issues, qui ne bloquent pas le clic et s'affichent en carte repliable dans le contexte environnemental (C5) : **parcelle à moins de 40 m** → « Parcelle de cultures marines à {n} m » *(v2.21)* ; parcelle absente → rien n'est dit ; secteur sans cadastre publié → « Cultures marines : non vérifiées ici » ; flux injoignable → « Cultures marines : vérification impossible ».

#### C4 bis — Arrêté de protection de biotope (APB)
- Pendant la vérification réseau : « *Vérification de la zone…* » (teinte neutre).
- Si le point est dans un APB *(v2.48)* : bandeau commun « **Nouvelle demande d'autorisation impossible dans cette zone** », phrase « Vous êtes dans une zone protégée par arrêté de biotope. » sauf si la règle locale interdit aussi (elle prime), lien « Voir le détail de la zone » ; dessous, carte rouge « **Arrêté de protection de biotope** » / « Mouillage interdit », bouton « Voir le détail ». Détail : « **Vous êtes dans un arrêté de protection de biotope — {noms des arrêtés}.** » puis « Cette zone est interdite au mouillage. Veuillez sélectionner un autre emplacement. » (jusqu'en v2.47, ce texte était un bloc rouge qui remplaçait tout le panneau). Mécanisme : §4.3bis.

#### C5 — Autre point sur l'eau : contexte environnemental et valeurs à reporter *(réorganisé en v2.16, repassé en v2.40, quatre sections fixes en v2.61)*

> **v2.85 — bandeau harmonisé, alerte en cartouche blanc, accueil replié au toucher de la recherche** (validé par Nicolas le 18/12/2026 après démonstration, retour de son essai sur téléphone). **Ce bloc complète les blocs v2.82 et v2.79.**
> 1. Titre du bandeau orange : « **Habitat sensible : il est préférable de déplacer votre mouillage** », sur une seule phrase (décision de Nicolas : pas de retour à la ligne forcé).
> 2. « Mouillages voisins : rayon d'évitage à vérifier » reste la dernière ligne du bandeau, avec le triangle, mais **dans un cartouche blanc** (le filet disparaît) : texte et triangle de la couleur du bandeau (vert `#18753c`, rouge `#ce0500`, orange `#b34000`, gris `#3a3a3a`, bleu `#0063cb` ; orange cerné de gris sur le neutre). « Risque de collision » garde son fond rouge cerné de blanc.
> 3. Homogénéité du bandeau : titre en 16 px ; texte, phrases d'introduction et **tous les liens** en 13,5 px (le texte et « Afficher les herbiers sur la carte » étaient en 12,5 px) ; 14 px entre les paragraphes, 16 px avant le cartouche.
> 4. Téléphone : toucher le champ de recherche quand l'accueil est ouvert **replie l'accueil** en position basse (la barre « Bienvenue… ▴ » le rouvre). Avant : l'accueil occupait jusqu'à 60 % de l'écran et, clavier ouvert, laissait trop peu de place au champ et à ses suggestions. Sans effet sur ordinateur, ni quand un point est affiché.
>
> **v2.82 — l'alerte « mouillages voisins » en bas du bandeau** (validé par Nicolas le 17/12/2026, après démonstration sur la carte en ligne). **Ce bloc fait foi sur la place et l'aspect des cartouches des mouillages voisins.** « Mouillages voisins : rayon d'évitage à vérifier » est la **dernière ligne du bandeau**, après les paragraphes de liens, sous un filet fin et précédée d'un **triangle d'attention** (avant : étiquette blanche entre la réponse et « Avant votre demande, vérifiez : »). Même place dans tous les bandeaux : vert, orange, rouge, gris, neutre (texte orange `#b34000` sur le neutre). « **Risque de collision : à lire ci-dessous** », qui la remplace une fois la longueur du navire saisie, prend la même place et le même triangle, et garde son fond rouge cerné de blanc. Volet réduit du téléphone : la mention reste visible, sous la réponse. Le texte et les conditions d'affichage ne changent pas.
>
> **v2.79 — bandeau orange « habitat sensible »** (validé par Nicolas le 17/12/2026, après démonstration sur la carte en ligne). **Ce bloc complète le bloc v2.78 ci-dessous.** Besoin exprimé par Nicolas : quand le point tombe sur un herbier ou du maërl, le pétitionnaire doit être **invité à déplacer son mouillage hors de l'habitat sensible** — invité, pas contraint, car ce n'est pas interdit.
>
> 1. **Quand** : le point touche un herbier (posidonie, zostères), un banc de maërl ou du coralligène des inventaires de l'OFB (les mêmes que la ligne « Zone sensible », §4.4), **et** le bandeau serait vert ou neutre. Un bandeau rouge ou gris (demande impossible), un arrêté de biotope, une parcelle de cultures marines ne changent pas. Si l'inventaire est injoignable, le bandeau reste vert et « Non vérifié ici » le dit.
> 2. **Bandeau orange `#b34000`**, texte blanc, repère de la carte orange :
>    - titre « **Habitat sensible : il est préférable de déplacer votre mouillage** » *(v2.85 ; avant : « nous vous invitons à déplacer votre mouillage »)* ;
>    - ligne « Cet emplacement est sur *un herbier de posidonie* (ou : *un banc de maërl*, *du coralligène* ; plusieurs habitats sont énumérés). Une ancre ou une chaîne l'abîme durablement, un fond de sable à proximité convient mieux. » ;
>    - lien « **Afficher les herbiers sur la carte** » (« les bancs de maërl », « le coralligène », « ces habitats ») tant que la couche est décochée : il l'affiche, pour voir où se déplacer ;
>    - puis, **comme dans le bandeau vert**, les cartouches des mouillages voisins et les paragraphes « Avant votre demande, vérifiez : » et « Pour effectuer votre demande : » (décision de Nicolas : ils restent, la demande n'est pas interdite). Sous un bandeau qui aurait été neutre, la mention des règles locales (« Règles locales non renseignées ici : … ») est gardée à leur place. **Département introuvable** (service muet, point loin des côtes ; ajout demandé par Nicolas le 17/12/2026) : le bandeau orange s'affiche quand même, avec « Règles locales non vérifiées ici : Renseignez-vous auprès de la DDTM avant de faire une demande. » ; sans habitat sensible, toujours pas de bandeau dans ce cas.
> 3. **Ligne « Zone sensible »** : le conseil (« Voir ce que ça implique ») est déplié d'office.
> 4. **Rien d'autre ne change** : rubrique du bas complète (bouton « Débuter ma demande », coordonnées), aucune ligne repliée.
>
> **Limites dites à Nicolas** : les inventaires de l'OFB sont indicatifs et non opposables (un herbier peut exister hors des zones dessinées, et l'inverse) ; pour la posidonie, espèce protégée, le ton « invitation » est à faire confirmer par la DDTM du Var ; le bandeau fait une dizaine de lignes (environ 280 px sur un téléphone, volet ouvert).
>
> **v2.78 — le bandeau dit la réponse, puis où aller** (validé par Nicolas le 16/12/2026, après plusieurs démonstrations sur la carte en ligne). **Ce bloc fait foi là où il contredit les blocs v2.76, v2.62 et v2.61 ci-dessous, ainsi que « Coordonnées retenues par une règle locale » (§ v2.33).** Principe de lecture donné par Nicolas : l'usager lit **d'abord le bloc de couleur**, qui est la réponse principale. En rouge, tout ce qui est dessous est facultatif, sauf les zones autorisées quand il y en a. En vert, il doit repérer les points d'attention secondaires (zone sensible, mouillages voisins). Le reste : le moins de redites possible.
>
> 1. **Bandeau vert.** Titre inchangé « **Demande d'autorisation possible dans cette zone** » (décision de Nicolas du 16/12/2026 : on demande une autorisation, pas un mouillage). Ligne « **Sous réserve de validation de la DDTM.** » (avant : « Sous réserve de places disponibles. »). Puis deux paragraphes de liens soulignés :
>    - « **Avant votre demande, vérifiez :** » — « Zone sensible » (seulement si la ligne a quelque chose à dire) · « Mouillages voisins » · « Profondeur et fond ». Chaque lien fait défiler le panneau jusqu'à sa ligne.
>    - « **Pour effectuer votre demande :** » — « Nouvelle demande » · « Poursuite d'occupation », qui mènent aux deux parties de la rubrique du bas (point 6). « Nouvelle demande » n'apparaît que si le bouton « Débuter ma demande » est proposé.
> 2. **Bandeaux rouges et gris.** Titre commun inchangé « **Nouvelle demande d'autorisation impossible dans cette zone** ». Une ligne dit pourquoi, un paragraphe dit où aller, un second s'adresse au titulaire :
>
>    | Cas | Ligne | « Pour une nouvelle demande, consultez : » | « Vous avez déjà une autorisation ici ? » |
>    |---|---|---|---|
>    | Hors des zones de la DDTM | « La DDTM n'en délivre que dans ses zones autorisées. » | « Zones autorisées les plus proches » (lien vers la ligne des zones) · « ZMEL et ports sur la carte » | « Poursuite d'occupation » |
>    | DDTM sans zone (Côtes-d'Armor) | « La DDTM ne délivre plus de nouvelle autorisation dans ce département. » | « Liste d'attente de la DDTM » (lien vers la ligne, qui porte le lien d'inscription) · « ZMEL et ports sur la carte » | « Poursuite d'occupation » |
>    | Zone réservée aux professionnels (gris) | « Zone réservée aux professionnels. » | « Zones autorisées les plus proches » · « ZMEL et ports sur la carte » | — |
>    | Arrêté de biotope, parcelle de cultures marines | « Zone protégée par arrêté de biotope. » / « Parcelle de cultures marines. » (la règle locale prime si elle interdit aussi) | « ZMEL et ports sur la carte » (et les zones les plus proches si la règle locale interdit aussi) | — |
>
>    « **ZMEL et ports sur la carte** » est un lien tant qu'une des deux couches est décochée : il les affiche (même mécanisme que « Afficher sur la carte », v2.65). Les deux couches affichées, c'est un simple texte. Les bandeaux neutres (règles locales non renseignées, à vérifier, à lire) sont inchangés.
> 3. **Plus de cartouche « Zone sensible »** dans le bandeau : le lien « Zone sensible » le remplace. Les cartouches des mouillages voisins restent (« Mouillages voisins : rayon d'évitage à vérifier », « Risque de collision : à lire ci-dessous »), placés avant les paragraphes de liens. Dans la **barre réduite** et le volet réduit du téléphone, les paragraphes de liens sont masqués : il reste le titre, la ligne et les cartouches.
> 4. **Ligne des zones.** Titre « **Zones autorisées par la DDTM du Morbihan** » (« des Côtes-d'Armor », « du Var », « du Finistère »… ; avant : « Zone autorisée »). La mention « Emplacement rattaché à : » disparaît, le nom de la DDTM est dans le titre. À la limite de deux départements : titre « Zones autorisées », l'avertissement et une carte par DDTM, comme avant. Sous le titre :
>    - dans une zone : « Cet emplacement est dans une zone autorisée (*nom de la zone*) » + « Voir les autres zones » ;
>    - hors zone, DDTM avec zones : **les trois zones les plus proches affichées d'office** (« Les plus proches de votre emplacement », nom cliquable, capacité, distance), puis « Voir toutes les zones » ; la phrase de règle n'est plus répétée, le bandeau la dit ;
>    - DDTM sans zone : « Aucune zone ouverte aux nouvelles demandes dans ce département », suivi **d'office** du texte de la DDTM et du lien « S'inscrire sur la liste d'attente » (plus de bouton à déplier) ;
>    - zone professionnelle, fiche sans retenue (`coordonnees_hors_zone` absent) : carte à déplier, comme avant ;
>    - sans fiche : « Non renseigné : la carte ne connaît pas les règles locales de cette DDTM. »
> 5. **« Environnement » devient « Zone sensible ».** L'étiquette « Zone sensible » n'est donc plus répétée devant « Site Natura 2000 » et « ZNIEFF » ; « Habitat fragile » et « Période sensible » gardent la leur.
> 6. **Quand la demande est impossible (rouge, gris)** : sous la ligne des zones, un bouton « **Autres informations sur cet emplacement** » replie « Non vérifié ici », « Zone sensible », « Mouillages voisins » et « Profondeur et fond ». Rien n'est retiré : un titulaire en poursuite peut les ouvrir. Un risque de collision (cartouche rouge) les déplie de lui-même.
> 7. **Rubrique du bas : « Pour effectuer votre demande »** (avant : « À reporter dans le formulaire de demande »), en deux parties :
>    - « **Nouvelle demande d'occupation ?** » — bouton « Débuter ma demande » et sa note ; **absente** sous tout bandeau rouge ou gris (hors zone, DDTM sans zone, zone professionnelle), fiche en brouillon comprise (Var) : le bas du panneau ne contredit pas le bandeau ;
>    - « **Demande de poursuite d'occupation ?** » — « Reportez ces informations dans le formulaire de poursuite : », puis le nom de la zone Natura 2000 (s'il y en a une) et les coordonnées GPS, chacun avec « Copier ».
> 8. **Les coordonnées GPS ne sont plus retenues** (décision de Nicolas du 16/12/2026, **renverse la règle de la v2.33**) : le titulaire installé hors zone en a besoin pour sa poursuite d'occupation, que le bandeau lui annonce. Le paragraphe orange « Coordonnées GPS non proposées… » n'est plus affiché (le champ `message_hors_zone` des fiches reste dans les données, inutilisé). Ce que la règle locale retient désormais, c'est la **nouvelle demande** : pas de bouton « Débuter ma demande » sous un bandeau rouge ou gris (avant la v2.78, le Var, en brouillon, gardait le bouton sous un bandeau rouge). La barre réduite donne les coordonnées dans tous les cas. Sur un arrêté de biotope ou une parcelle de cultures marines, rien ne change : pas de rubrique du bas, pas de coordonnées. **À dire aux DDTM concernées** (22, 56) : la carte redonne des coordonnées hors zone, pour la poursuite seulement.
>
> **Limites connues, dites à Nicolas** : le bandeau vert fait 8 à 9 lignes (plus du quart de l'écran d'un téléphone, volet ouvert) ; il n'y a pas encore de lien vers le formulaire de poursuite (démarche non publiée) ; le vocabulaire (DDTM, ZMEL, ZNIEFF) reste sans explication. Les avis d'« experts » qui ont nourri ces textes étaient des panels simulés, pas des agents de DDTM ni des plaisanciers.
>
> **v2.76 — panneau épuré** (présentation validée par Nicolas le 15/12/2026, après démonstration sur la carte en ligne ; elle applique l'habillage de la maquette « Refonte carte AMIDOMAR », que la v2.61 n'avait pas repris). **Ce bloc fait foi là où il contredit les blocs v2.61 et v2.62 ci-dessous.** Contenu, ordre et textes inchangés ; seule la présentation change, sur tous les écrans.
>
> 1. **« Non vérifié ici (n) » est ouvert**, sous le bandeau : fond gris, filet gris à gauche, une phrase par réserve, et sous chacune son lien « Que faire ici ». La dernière phrase est toujours « **Mouillages voisins : positions simulées sur ce prototype.** » : le bloc est donc toujours présent, et *n* compte cette réserve. **Renverse** le repli gardé en v2.61 (les réserves tiennent maintenant en une phrase chacune).
> 2. **Titre « Ce que la carte a vérifié »** au-dessus des quatre lignes.
> 3. **Une ligne par sujet : un signe, un nom, une phrase.** Le signe remplace le pictogramme de section : **✓** vert (rien à signaler), **!** orange (à regarder), **✕** rouge (bloquant), **?** gris (non renseigné ou non vérifié), **≈** gris (mesure : profondeur et fond). Le nom de la ligne prend la couleur de l'alerte (orange, rouge). Le signe n'est jamais seul à porter l'information : la phrase la dit.
>    - *Zone autorisée* : ✓ dans une zone autorisée ; ✕ quand le bandeau dit la demande impossible (hors zone, DDTM sans zone, zone réservée aux professionnels) ; ? quand les règles locales ne sont pas renseignées ou que le bandeau est neutre.
>    - *Environnement* : ! dès qu'un élément est listé ; ✓ si rien n'est repéré ; ? si une source n'a pas répondu.
>    - *Mouillages voisins* : ✓ sans voisin à moins de 100 m ou après un calcul sans recoupement ; ! tant que la longueur du navire n'est pas saisie ; ✕ en cas de risque de collision ; ? pendant le chargement des positions.
>    - *Profondeur et fond* : ≈, ou ? si rien n'a pu être lu.
> 4. **Plus d'encadrés ni d'étiquettes en pastille** : la règle locale, l'environnement, la profondeur et le fond se lisent comme des phrases, alignées sous le nom de la ligne. Dans « Environnement », l'étiquette précède le nom : « Zone sensible : Site Natura 2000 « nom du site » ». Le compteur à droite du titre « Environnement » disparaît. Les **pastilles de couche** et « Afficher sur la carte » (v2.65, v2.69) restent, ainsi que « Emplacement rattaché à » et « À compléter ».
> 5. **Les boutons « Voir… » deviennent des liens** soulignés, sur leur propre ligne, sous la phrase qu'ils précisent ; ils déplient toujours le détail sur place (v2.62).
> 6. **« Voir les règles locales » quitte le bandeau** : il ouvrait le même détail que le lien de la ligne « Zone autorisée » (« Voir les zones », « Voir les autres zones », « Voir la liste d'attente »…), qui reste seul. Le lien « Voir le détail de la zone » du bandeau d'interdiction (v2.48) est conservé.
> 7. La mention « positions simulées » du bloc « Mouillages voisins » ne s'affiche plus qu'en présence de voisins (décision du 10/12/2026 : elle reste dans le bloc) ; sans voisin, elle est dite dans « Non vérifié ici ».
>
> Non concernés : l'accueil, les réponses port, ZMEL et terre (version simple, v2.63), les cartes rouges d'interdiction (v2.48), « Débuter ma demande » et les valeurs à copier. Restent sur la carte, par décision du 14/12/2026 : la recherche, le « ? » et les boutons de carte. Non fait : réglage « affichage simple / détaillé ».

> **v2.61 — quatre sections fixes et cartouches dans le bandeau** (solution validée par Nicolas le 14/12/2026, maquette dans l'artefact « Refonte carte AMIDOMAR » ; première livraison de la refonte). **Ce bloc fait foi là où il contredit la description v2.40 qui suit**, conservée pour l'historique. Objectif : qu'un instructeur comme un plaisancier lise toujours les mêmes réponses au même endroit — la zone est-elle autorisée, y a-t-il un enjeu environnemental, y a-t-il des mouillages voisins.
>
> Le panneau se lit désormais dans cet ordre :
>
> 1. **Bandeau de verdict** — titres et phrases inchangés (v2.48). Il porte en plus, sous la phrase, jusqu'à deux **cartouches** (`poserCartouche`) :
>
>    | Cartouche | Quand | Aspect |
>    |---|---|---|
>    | « **Zone sensible : étude d'incidence** » | un site Natura 2000 au point | texte orange `#b34000` sur blanc |
>    | « **Zone sensible** » | une ZNIEFF au point, sans site Natura 2000 | idem |
>    | « **Mouillages voisins : rayon d'évitage à vérifier** » | un mouillage enregistré à moins de 100 m, longueur du navire pas encore saisie | idem |
>    | « **Risque de collision : à lire ci-dessous** » | calcul fait, les rayons d'évitage se recoupent | **blanc sur rouge** `#ce0500`, liseré blanc |
>    | (aucun) | calcul fait sans recoupement, ou aucun voisin à moins de 100 m | — |
>
>    Le titre du bandeau **ne change pas** : un « Demande d'autorisation possible » reste vert, le cartouche dit la réserve. Sans bandeau (département inconnu), aucun cartouche. Le cartouche « collision » repose sur les **248 positions simulées** : il est affiché dès maintenant par décision de Nicolas du 10/12/2026, avec la mention « positions simulées » dans la section (point 5).
> 2. **« Non vérifié ici (n) · {sources} »** — remonté **juste sous le bandeau** (il était en bas du panneau depuis la v2.28) : un verdict ne doit pas cacher ses réserves. Toujours une ligne repliée qui nomme chaque source non vérifiée ; la déplier montre les cartes. Laissée repliée : dépliée d'office, elle repoussait les quatre sections hors de l'écran quand plusieurs services ne répondent pas.
> 3. **Zone autorisée** (ex « Règles locales ») — même carte de règle locale, mêmes textes (§4.4ter). Sans fiche de la DDTM : « Non renseigné : la carte ne connaît pas les règles locales de cette DDTM. »
> 4. **Environnement** (ex « Points de vigilance ») — même bloc orange et même bouton « Ce que ça implique » quand il y a des points. **Sans point, la section reste et le dit** : « Aucune zone sensible ni habitat fragile repéré. » ; si une des sources (zonages, habitats, faune) n'a pas répondu : « Aucune zone sensible repérée par les sources qui ont répondu : voir « Non vérifié ici ». »
> 5. **Mouillages voisins** — **toujours affichée**, avec une ligne d'état : « {n} à moins de 100 m, le plus proche à {d} m. » ou « Aucun à moins de 100 m. » (« Vérification en cours… » tant que les positions ne sont pas chargées, puis mise à jour automatique). Le formulaire (longueur, colonne d'eau) et le résultat n'apparaissent que s'il y a un voisin à moins de 100 m (§4.2, inchangé). Sous la section, en permanence : « Sur ce prototype, les mouillages voisins sont des positions simulées, pas des autorisations réelles. »
> 6. **Profondeur et fond** (ex « Précision sur la zone ») — mêmes cartes (§4.4bis, §4.4quinquies). Si ni la profondeur ni le fond ne sont établis : « Non vérifié ici : voir sous le bandeau. »
>
> **Décisions antérieures renversées par la v2.61** (assumé, validé le 14/12/2026) :
> - *v2.19 « rien trouvé, rien affiché »* et *« au-delà de 100 m, rien ne s'affiche »* (§4.2) : les quatre sections sont fixes et disent leur état, pour qu'une absence se lise comme une réponse et non comme un oubli.
> - *v2.55 (30/11/2026) « l'étude d'incidence ne s'annonce que dans le détail »* et *« ne pas affaiblir un message de premier niveau »* (19/11/2026) : la zone sensible et le risque de collision remontent en cartouche dans le bandeau (décision de Nicolas, 10/12/2026). L'étiquette du point Natura 2000 dans la section reste « Zone sensible ».
> - *v2.34 « Mouillages voisins avant les points de vigilance »* : l'ordre est maintenant Zone autorisée, Environnement, Mouillages voisins, Profondeur et fond.
> - *v2.28 « Non vérifié ici » replié en bas du panneau* : remonté sous le bandeau.
>
> **v2.62 — le détail se déplie sous sa ligne** (décision de Nicolas, 14/12/2026 ; avis unanime des experts consultés sur la maquette). **Remplace la vue détail de la v2.44 et le glissement de la v2.49**, décrits plus bas pour l'historique.
> - Un bouton « **Voir…** » déplie le détail **dans sa carte**, juste sous la ligne qu'il précise ; le reste du panneau ne bouge pas et reste lisible. Le même bouton devient « **Masquer…** » et replie. Libellés : « Voir les zones » / « Masquer les zones », « Voir ce que ça implique » / « Masquer ce que ça implique » (ex « Ce que ça implique »), « Voir le détail » / « Masquer le détail » ; un bouton dont le libellé ne commence pas par « Voir » (« Que faire ici », « En savoir plus »…) devient « Masquer », comme avant.
> - **Ce qui montre le lien entre le détail et sa ligne** : le chevron du bouton (▾ replié, ▴ déplié) et un **filet vertical à gauche du détail**, à la couleur de la carte (Bleu France pour la règle locale, orange pour l'environnement, rouge pour une interdiction).
> - **Le lien du bandeau fonctionne de la même façon** : « Voir les règles locales » (ou « Voir le détail de la zone ») déplie la carte visée et l'amène à l'écran ; il devient « Masquer les règles locales » et replie au second clic. Lien du bandeau et bouton de la carte disent toujours le même état (`basculerDetail`, `aria-expanded`).
> - Disparaissent : le lien « ← Retour à la synthèse de l'emplacement », le rappel « Votre emplacement : … », le titre de vue, le glissement sur téléphone, et le sens particulier d'Échap dans une vue (Échap efface le point, comme ailleurs). Un nouvel emplacement repart replié.
> - Décision renversée : *v2.44 « un détail n'allonge plus le panneau, il en change la vue »*. Contrepartie assumée : la liste des zones du Var allonge le panneau quand elle est dépliée ; il défile.

> **v2.40 — repasse UX du panneau** (validée par Nicolas le 18/11/2026, maquettes dans l'artefact « Panneau du point AMIDOMAR », version 3). Le panneau se lit dans cet ordre, chaque partie sous un intitulé de 14 px en gras avec pictogramme, séparée de la précédente par un filet :
>
> 1. **Bandeau de verdict** (`bandeauVerdict`) — la réponse à « puis-je demander ici ? », en aplat de couleur :
>
>    | Cas | Bandeau | Couleur |
>    |---|---|---|
>    | Fiche DDTM avec `coordonnees_hors_zone: false`, point dans une zone ouverte à tous | « **Demande d'autorisation possible dans cette zone** » / « Sous réserve de places disponibles. » | vert `#18753c` |
>    | Même fiche, point hors de ses zones (Morbihan, Var) | « **Nouvelle demande d'autorisation impossible dans cette zone** » / « Consultez les zones autorisées par la DDTM, ou les ZMEL et les ports sur la carte. » + « Voir les règles locales » | rouge `#ce0500` |
>    | Même fiche, DDTM sans aucune zone (Côtes-d'Armor) | « **Nouvelle demande d'autorisation impossible dans cette zone** » / « Inscrivez-vous sur la liste d'attente de la DDTM ou consultez les ZMEL et les ports sur la carte. » + « Voir les règles locales » | rouge |
>    | Point dans une zone réservée aux professionnels | « **Nouvelle demande d'autorisation impossible dans cette zone** » / « Cette zone est réservée aux professionnels. » + « Voir les règles locales » | gris `#3a3a3a` |
>    | Règle locale qui n'interdit pas (ou pas de fiche, deux départements, département inconnu), mais APB ou parcelle de cultures marines au point *(v2.48)* | « **Nouvelle demande d'autorisation impossible dans cette zone** » / « Vous êtes dans une zone protégée par arrêté de biotope. » ou « Vous êtes sur une parcelle de cultures marines. » + « **Voir le détail de la zone** » | rouge |
>    | Pas de fiche (Finistère et autres) | « **Règles locales non renseignées ici** » / « Renseignez-vous auprès de la DDTM avant de faire une demande. » | neutre, contour gris |
>    | Fiche sans `coordonnees_hors_zone: false` | « **Règles locales à lire ci-dessous** » | neutre |
>    | Deux départements | « **Règles locales à vérifier** » / « Cet emplacement est à la limite de deux départements : voir ci-dessous. » | neutre |
>    | Département inconnu (service injoignable) | pas de bandeau | — |
>
>    Le bandeau donne **le verdict final, comme si la liste des zones était exhaustive**, y compris pour une fiche en `brouillon` (Var) (décision de Nicolas, 19/11/2026). Il est suivi, **pour toutes les DDTM** dès qu'une carte de règle locale existe, d'un lien « **Voir les règles locales** » qui ouvre le détail de cette carte — où reste, pour le Var, la mention « Information provisoire, en cours de validation avec la DDTM ». Sans fiche (Finistère…), pas de carte à ouvrir : pas de lien. *(v2.40 : badge « Information provisoire » ; v2.41 : lien pour les seules fiches en brouillon ; v2.42 : lien pour toutes.)* « **Nouvelle** autorisation » et non « autorisation » : un titulaire installé hors zone peut toujours demander la poursuite de son occupation. Aucune donnée ni champ de fiche ajouté : les phrases sont communes à tous les départements, le verdict reprend la règle déjà appliquée par `decisionCoordonnees`.
>
>    **v2.48 — un seul titre pour « pas possible »** (décisions de Nicolas, 19/11/2026) : « **Nouvelle demande d'autorisation impossible dans cette zone** » pour tous les cas où la demande n'est pas possible, en écho au vert « Demande d'autorisation possible dans cette zone ». « Impossible » et non « refusée » : la carte ne décide rien et l'usager n'a encore rien déposé. La phrase dit pourquoi et où aller. **La règle locale prime** ; à défaut, l'interdiction constatée au point (APB, parcelle de cultures marines). Quand les deux interdisent, l'interdiction au point reste affichée en carte rouge sous la règle locale (sans quoi, en Côtes-d'Armor, l'usager ne saurait jamais qu'il est dans un APB). Les phrases suivent le **cas** (DDTM sans zone / avec zones), pas le département : rien n'est ajouté à `data/ddtm-messages.json`. « Par la DDTM » et non « par le département » (collectivité, qui ne délivre pas les AOT) ; « les ZMEL et les ports sur la carte » et non « les places » : la carte ne connaît pas les places disponibles. La liste d'attente des Côtes-d'Armor est tenue par la DDTM. La zone professionnelle garde le gris. Mise en œuvre : `verdictLocal` (le cas) et `bandeauVerdict(…, interdit)` (le rendu).
> 2. **Règles locales** — inchangées dans leur texte ; carte en **Bleu France** `#000091` pour ses trois états (la couleur du verdict est passée au bandeau). Voir §4.4ter.
> 3. **Mouillages voisins** — s'il y en a. Carte **neutre** (bordure grise) au lieu de l'orange ; badge « À compléter » dans l'intitulé tant que le calcul n'est pas fait, puis résultat vert ou rouge (§4.2).
> 4. **Points de vigilance** — un seul bloc orange avertissement (`#b34000` sur `#fff4f3`, filet gauche épais), compte dans l'intitulé. **Replié**, il ne montre qu'une liste : le nom du point en noir gras (et, pour Natura 2000, le nom du site en seconde ligne), et une étiquette de ce que ça implique. **Un seul bouton** « Ce que ça implique » déplie le détail de chaque point, puis l'avertissement « inventaire indicatif » **une seule fois**. Ordre fixe :
>
>    | Rang | Point | Étiquette | Détail |
>    |---|---|---|---|
>    | 1 | « Site Natura 2000 » + noms des sites | Zone sensible *(v2.55 ; avant : « Étude d'incidence »)* | « Une étude d'incidence sera réalisée pour toute demande d'autorisation de mouillage sur une zone Natura 2000. » (v2.42) |
>    | 2 | « Herbier de posidonie », « Herbier de zostère … » quand le message OFB dit « espèce protégée » | Espèce protégée | message OFB tel quel + lien (§4.3quater) |
>    | 3 | Autres herbiers, « Banc de maërl », « Coralligène » | Habitat fragile | message OFB, ou texte de la carte (maërl, coralligène) |
>    | 3,5 | « Site sensible pour les oiseaux » ou « … pour les phoques » + nom du site et période (« période sensible : hiver ») | Période sensible | message OFB (Nav&Co) tel quel + source (§4.3quinquies, v2.43) |
>    | 4 | « ZNIEFF » | Zone sensible | texte ZNIEFF ci-dessous |
>    | 5 | « Parcelle de cultures marines à {n} m » | Rayon d'évitage | « Votre rayon d'évitage peut l'atteindre : il serait préférable d'envisager un autre emplacement. » + parcelle (§4.3ter) |
>
>    Le titre nomme l'habitat (« Herbier de posidonie ») : « Zone fragile : vigilance mouillage » n'est plus affiché.
> 5. **Précision sur la zone** (ex « Contexte environnemental » pour les faits) — profondeur puis nature du fond, cartes **neutres** (fond blanc, filets gris) dans un même cadre ; mêmes textes et boutons qu'avant (§4.4bis, §4.4quinquies).
> 6. **« Non vérifié ici (n) · {sources} »** — ex « Ce que la carte n'a pas pu vérifier » : une **ligne repliée** (`<details>`, pointillés gris) qui contient les cartes incertaines (fond non cartographié, cultures marines non vérifiées ou injoignables, zonages ou habitats injoignables).
> 7. **À reporter dans le formulaire** — inchangé.
>
> **Vue détail avec retour** *(v2.44, option A validée par Nicolas le 19/11/2026)* : « Voir les zones » (ou tout bouton de la carte de règle locale, par ex. « Voir la liste d'attente »), « Voir les règles locales » du bandeau et « Ce que ça implique » des points de vigilance **n'allongent plus le panneau** : ils en changent la vue. Tout le reste est masqué ; en tête, « **← Retour à la synthèse de l'emplacement** » (libellé choisi par Nicolas), le rappel du verdict sur une ligne colorée (« Votre emplacement : {titre du bandeau} »), puis un titre — « Zones autorisées — Var (83) », « Règles locales — Côtes-d'Armor (22) » quand le détail ne contient pas de zones, « Points de vigilance (n) ». Dans la vue vigilance, chaque point est encadré avec son étiquette ; l'avertissement « inventaire indicatif » reste unique. Un clic sur une zone recadre la carte sans quitter la vue. Le retour (lien ou **Échap**) rend le panneau tel qu'il a été quitté (défilement, saisie du navire) et remet le focus sur le bouton qui a ouvert la vue ; Échap n'efface plus le point tant qu'une vue est ouverte. Un nouvel emplacement ferme la vue. Ces boutons portent un chevron « › » ; les détails courts (profondeur, nature du fond, « Non vérifié ici ») restent en accordéon sur place. Mise en œuvre : `ouvrirVue` / `fermerVue`, classe `en-vue` sur `#coords-popup` ; le contenu reste dans `#env-block`, d'où des styles et des écouteurs inchangés. Aucune donnée ni texte ajouté hormis le lien de retour et les titres de vue.
>
> **Panneau de hauteur fixe** *(v2.49, pistes A et D validées par Nicolas le 20/11/2026)* : ouvrir ou fermer une vue ne déplace plus le panneau. Avant, ancré en bas et à la hauteur de son contenu, il rétrécissait en vue détail (courte) et son bord haut descendait de plusieurs centaines de pixels : l'œil perdait le texte à lire. Désormais le panneau ouvert a toujours la même hauteur : **sur ordinateur**, toute la place libre entre le bas de l'écran et le dessous de la recherche (`--panneau-hauteur-max`, mesurée depuis la v2.42) ; **sur téléphone** (moins de 700 px), un volet d'au plus **60 % de la hauteur d'écran**, qui s'arrête aussi sous les boutons de carte (environ 53 % sur un écran de 844 px) et laisse voir le point au-dessus. Seul le contenu change et défile à l'intérieur. Sur téléphone, le détail **glisse depuis la droite** (0,25 s) et la synthèse revient depuis la gauche, sauf si l'usager a demandé à réduire les animations. La barre réduite garde sa taille d'une ligne. Contrepartie acceptée : un contenu court (vérification en cours, à terre) laisse du blanc en bas du panneau. Pistes écartées : dépliage sur place (défaisait la v2.44), second volet à côté (deux panneaux à maintenir, plus de carte cachée). Mise en œuvre : règle `#coords-popup:not(.reduit) { height: … }`, `glisserVue()`.
>
> **Barre réduite** : le compte porte sur les **points de vigilance** (« 3 points de vigilance »). Un bandeau rouge ou gris passe devant : « Nouvelle demande impossible ici » *(v2.48 ; avant : « Pas de nouvelle autorisation ici », et « Mouillage interdit ici » pour l'APB et les cultures marines)*.
>
> **Un sens par couleur** : vert / rouge = la réponse (le rouge garde un seul sens, « vous ne pouvez pas demander ici », bandeau ou carte d'interdiction au point) ; Bleu France = la parole de l'État ; orange = attention ; gris neutre = un fait ou une saisie ; gris pointillé = on ne sait pas.
>
> Le texte qui suit décrit la présentation **v2.16 à v2.39** ; ses textes de détail restent valables, ses couleurs et ses intitulés sont remplacés par ce qui précède.

Le popup se lit en deux parties titrées, pour qu'on distingue d'un coup d'œil ce qui est une information de ce qui est une action.

**Partie 1 — « Contexte environnemental ».** Une carte par information, **toutes repliées au départ** (décision de Nicolas, 13/10/2026). Chaque carte montre un titre, une ligne de conséquence et un bouton qui déplie le détail. La ligne repliée porte déjà l'essentiel : c'est ce qui rend le repli acceptable, un bandeau replié qui ne dirait rien obligerait l'usager à cliquer pour savoir s'il doit cliquer.

**Deux groupes, les faits d'abord** *(v2.28)*. Les cartes qui **constatent** quelque chose restent sous « Contexte environnemental ». Celles qui disent que la vérification **n'a pas pu avoir lieu** — point hors couverture de la source, ou service injoignable — passent sous un second intitulé, « Ce que la carte n'a pas pu vérifier », en retrait et plus discret, et sont rendues en **gris neutre avec un filet gauche pointillé** (`env-carte--incertain`). Ce traitement les sort du registre du constat sans les effacer : les supprimer ferait croire qu'il n'y a rien là où on ne sait pas. **Le tri se fait sur la classe posée par `carteEnv`, pas sur le libellé** — un titre se reformule, une classe est contractuelle. Si un groupe est vide, son intitulé ne s'affiche pas. Six cartes sont concernées à ce jour : nature du fond non cartographiée, cultures marines non vérifiées, cultures marines injoignables, zonages de protection injoignables, habitats sensibles injoignables *(v2.39)*, sites sensibles pour les oiseaux et les phoques injoignables *(v2.43)*. Elles restent des `.env-carte` : le compte « N points à vérifier » de la barre réduite les inclut, ce qui est exactement ce que ce libellé promet.

Deux couleurs seulement, et elles portent un sens : **bleu** pour les zonages de protection — quel que soit leur nombre, Natura 2000 et ZNIEFF étant de même nature —, **sable** pour la nature du fond, qui est un conseil et non une contrainte. **Gris-bleu** pour les usages de la mer *(v2.18)*. Le rouge est réservé aux interdictions (C3, C4, C4 bis), qui ne sont pas des cartes mais colorent tout le bloc. Plus de vert depuis la v2.19 : « rien de détecté » ne s'affiche plus du tout.

| Carte | Couleur | Ligne repliée | Bouton | Détail déplié |
|---|---|---|---|---|
| Natura 2000 | bleu | « **Site Natura 2000** — {noms des sites} » / « étude d'incidence à prévoir » | « Ce que ça implique » | « Une étude d'incidence sera réalisée pour toute demande d'autorisation de mouillage sur une zone Natura 2000. » *(texte de Nicolas, v2.42 ; avant : « … suite à votre demande. Le nom de la zone est à reporter dans le formulaire : il est repris ci-dessous, avec un bouton pour le copier. »)* |
| ZNIEFF | bleu | « **ZNIEFF** — zone naturelle sensible » / « rien à reporter dans le formulaire » | « Ce que ça implique » | « Zone Naturelle d'Intérêt Écologique, Faunistique et Floristique. Cette zone est sensible, merci d'adopter des pratiques de mouillage durables. » |
| Aucun zonage | — | **rien n'est affiché** *(v2.19)* : l'absence de carte dit déjà qu'il n'y a rien. Si aucune carte n'a lieu d'être, le bloc entier disparaît, titre compris | — | — |
| Vérification impossible | bleu | « **Zonages de protection : vérification impossible** » / « service distant momentanément injoignable » | aucun | — |
| Herbier *(v2.39)* | bleu | « **Zone fragile : vigilance mouillage** — herbier de posidonie / de zostère marine / de zostère naine » / « évitez les zones sombres, ancrez dans le sable » | « Comment mouiller ici » | le message de l'OFB **tel quel** (champ `subtitle` de la couche Nav&Co, ex. « Posidonie : espèce protégée. Pour mouiller j'évite les zones sombres, j'ancre dans les zones sableuses. »), le lien vers le texte de référence (`url` : arrêté du préfet maritime n°123/2019, Légifrance ou brochure OFB), puis l'avertissement « inventaire indicatif » — voir §4.3quater |
| Banc de maërl, coralligène *(v2.39)* | bleu | « **Zone fragile : vigilance mouillage** — banc de maërl » (ou « — coralligène ») / « évitez ce fond, ancrez dans le sable » | « Comment mouiller ici » | texte écrit pour la carte (les inventaires n'en portent pas), même construction que le message OFB, puis l'avertissement « inventaire indicatif » — voir §4.3quater |
| Habitats sensibles injoignables *(v2.39)* | gris (incertaine) | « **Herbiers et habitats fragiles : vérification impossible** » / « inventaire de l'OFB momentanément injoignable » | « Que faire ici » | renvoi vers les couches « Habitats sensibles » de la légende et rappel « les taches sombres sont de l'herbier » |
| Cultures marines non vérifiées ou injoignables | gris-bleu | voir §4.3ter | « Que faire ici » | voir §4.3ter |
| Nature du fond | sable | voir §4.4bis | « Comment mouiller ici » ou « Que faire ici » | voir §4.4bis |

Le bouton reprend son libellé d'origine quand on replie ; déplié, il affiche « Masquer ». Les libellés nomment une **action** et non un contenu (« Ce que ça implique » plutôt que « Détails ») : un verbe appelle le clic, un nom ne l'appelle pas.

Pendant l'interrogation, le bloc affiche « *Vérification des zonages environnementaux…* ».

**Partie 2 — « À reporter dans le formulaire de demande ».** Un cadre à deux lignes, chacune avec sa valeur et son bouton « Copier » (« Copié ! » pendant 2 s) :
- « Nom de la zone Natura 2000 » → `{noms des sites}`. **Cette ligne disparaît s'il n'y a pas de site Natura 2000** : les ZNIEFF n'ont pas de nom dans la source (message générique), afficher une ligne vide serait pire que l'omettre.
- « Coordonnées GPS en degrés décimaux (DD) » → `{lat}, {lng}` à 6 décimales. Seul le couple de valeurs est copié, pas le libellé.

> **Retiré en v2.16** : la mention « D'autres zonages (Herbiers de posidonie et de zostère, Parcs naturels marins, Aires marines protégées, zones de baignade ou réglementaires) […] vérifiez-les visuellement » (décision de Nicolas, 13/10/2026, pour alléger). Ces zonages restent affichables dans la légende, et leur absence de vérification automatique reste documentée au §4.1.d et au §5. Le seul rappel conservé dans le popup est celui sur les herbiers, porté par la carte « nature du fond ».
>
> **v2.39** : les herbiers, le maërl et le coralligène sont désormais **vérifiés au clic** (inventaires de l'OFB, §4.3quater) et annoncés par leur propre carte « Zone fragile : vigilance mouillage ». Restent non vérifiés au clic : parcs naturels marins, aires marines protégées, zones de baignade et zones réglementaires.

#### C6 — Proximité d'une AOT existante (< 100 m)
> **v2.61** : la section « Mouillages voisins » est affichée **dans tous les cas** avec sa ligne d'état, et le bandeau porte un cartouche tant que le rayon n'est pas vérifié ou qu'il y a un risque de collision (voir C5, bloc v2.61). Ce qui suit décrit le formulaire et le résultat, inchangés.

Détection silencieuse (indépendante de la case « AOT de mouillage existantes »). Tout se passe dans la modale centrale : le popup de C5, puis le bloc de proximité, qui se réduit au résultat une fois le calcul fait (v2.7). Mécanisme et formule : §4.2.

> **Retiré en v2.16** : le « bloc environnement réduit à une ligne » introduit en v2.5 pour ce cas, avec son bouton « Détails ▾ » et ses quatre titres de synthèse. Il n'avait plus d'objet — depuis la v2.16, le contexte est présenté en cartes qui tiennent déjà sur une ligne chacune, qu'un mouillage soit proche ou non. Le popup de C6 est donc exactement celui de C5, augmenté du bloc de proximité.

- **Bloc de proximité, calcul pas encore fait** (fond orange, `.jaune-box`) : « **D'autres mouillages sont enregistrés à proximité.** » (gras), à la ligne « Vérifier que votre rayon d'évitage ne soit pas en collision avec un autre navire. », puis une ligne par champ : « Longueur de mon navire (m) » et « Colonne d'eau à marée haute (m) » (placeholder « à saisir »). Pas de bouton « Détails » à ce stade — les champs sont visibles directement.
- **Bloc de proximité, calcul fait** *(v2.7, texte de collision revu v2.8)* : le message ci-dessus est **remplacé** par le résultat, et le bloc change de couleur — vert (pas de chevauchement) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, ne semble pas être en collision avec les rayons d'évitage des navires à proximité. » ; rouge (chevauchement) *(v2.8)* : « Le rayon d'évitage de votre navire est estimé à **{r} m** avec un risque de collision. Modifier l'emplacement ou vérifier sur place. » — dans les deux cas suivi du sous-titre « *Estimation indicative qui ne remplace pas une vérification sur place.* ». Un bouton « Détails ▾ » apparaît à droite du message ; l'usager peut rouvrir pour consulter ou corriger les valeurs, qui recalculent le résultat en direct.
- **Repli automatique différé, jamais pendant la frappe** *(v2.8)* : dès que le calcul se complète, le bloc bascule en vert/rouge et un minuteur de repli automatique (700 ms) est armé, puis **réarmé à chaque nouvelle frappe** dans l'un des deux champs — il ne se déclenche donc jamais en pleine saisie, seulement après une courte pause une fois le résultat affiché, pour regagner de la visibilité sur la carte sous la modale sans action supplémentaire de l'usager. Avant v2.8, le repli n'attendait que la sortie du champ (blur) ; désormais il se produit après une pause de frappe, sans nécessiter de clic ailleurs. Une réouverture manuelle des « Détails » désarme ce repli automatique : le bloc ne se referme plus tout seul ensuite, même après une nouvelle modification des champs.
- Colonne d'eau à marée haute *(v2.6)* : **pré-remplie par une estimation** (profondeur au point + marée haute du port de référence le plus proche), modifiable ; note en italique sous le champ : « Estimation : profondeur ≈ {p} m (EMODnet) + marée haute de vives-eaux ≈ {h} m (port de référence : {port}, Shom). Modifiable. » (« marée haute » sans « de vives-eaux » en Méditerranée ; variante « …, moins un fond découvrant à marée basse ≈ {x} m (EMODnet). Modifiable. » sur l'estran). Pendant le calcul : « Estimation de la colonne d'eau en cours… ». Échec : champ vide, « Estimation indisponible à cet endroit : saisissez la valeur. ». Après correction par l'usager : « Valeur modifiée à la main. ». Détail : §4.2.
- Variables : `{r}` = colonne d'eau × 1,5 + longueur, arrondi au mètre.

### 4.1 Traitement unifié du clic sur la carte

Le clic sur la carte suit une cascade de priorité unique, implémentée dans le gestionnaire `map.on('click', ...)` :

#### a. ZMEL et zones portuaires (priorité la plus haute)
Les **ZMEL** (Zones de Mouillages et d'Équipements Légers) et les **zones portuaires** du Shom *(v2.58)* ouvrent leur **modale** (et non un popup) :
- **ZMEL** — Modale affichant le nom de la zone (avec lieu-dit et commune, v2.9), la capacité d'accueil réelle (`nb_postes_`, v2.10) et un contact (`mailto`, resté placeholder : la donnée source n'a pas de champ e-mail et les fiches officielles Légicem ne sont pas accessibles publiquement, voir §11 v2.9)
- **Zones portuaires** — Modale affichant le nom du port quand le Shom le donne, et un renvoi vers la capitainerie ou la DDTM (le Shom ne diffuse ni capacité ni contact)
- Textes exacts des deux modales : §4.0 (C1, C2). La phrase « Pas d'AOT individuel sur cette zone » a été retirée en v1.5
- **Ordre** : ZMEL d'abord, puis zone portuaire (une ZMEL située dans un port ouvre la fiche de la ZMEL)
- **Couche cochée ou non** *(v2.58, décision de Nicolas du 08/12/2026)* : le test se fait au début de `traiterPointCarte`, sur les contours chargés (`zoneAuPoint`, test point dans polygone sur `zonesChargees`), et non plus sur les couches dessinées (`queryRenderedFeatures`, qui ignorait une couche décochée). Masquer la couche ne fait donc plus placer un point d'AOT dans une ZMEL ou un port. Le curseur « main » au survol reste réservé aux zones affichées
- Ce cas court-circuite tout le reste de la cascade : pas de marqueur, pas de coordonnées, pas de popup d'environnement
- Si le WFS du Shom ne répond pas (délai 8 s), la couche est marquée ✗ « Service injoignable depuis ce navigateur » et le clic dans un port se déroule comme ailleurs en mer

#### b. Clic à terre
Voir §4.4 — popup rouge, aucune coordonnée (depuis la v2.16, c'est tout le bloc « À reporter dans le formulaire de demande » qui est masqué). **Depuis la v2.14**, un verdict « à terre » de la détection locale n'est plus définitif : il est soumis au trait terre-mer du Shom (§4.4.2), qui place l'estran du côté mer. Un point confirmé sur le DPM lève l'avertissement et le clic se poursuit dans la cascade normale (cultures marines, APB, puis zones protégées). Un point confirmé à terre, ou un service Shom injoignable, conserve le comportement d'avant.

#### c. Cultures marines (interdiction, vérification locale)
Un clic dans une zone de cultures marines (`data/cultures-marines.geojson`) affiche un popup rouge d'interdiction (pas de marqueur, pas de coordonnées) : un mouillage individuel n'est pas envisageable dans une zone de concession conchylicole. Cette vérification est instantanée (donnée déjà chargée sur la carte, pas d'appel réseau).

#### c bis. Arrêtés de protection de biotope — APB (interdiction, vérification réseau) *(v2.0)*
Contrairement aux cultures marines, aucune couche APB n'est chargée localement : la vérification interroge le WFS de la Géoplateforme (voir §4.3bis). **Décision de Nicolas (22/09/2026) :** l'APB étant lui aussi une interdiction, il est traité comme les cultures marines dans son résultat (popup rouge, pas de marqueur, pas de coordonnées), mais avec une différence de méthode assumée : la vérification étant réseau, elle est **attendue avant tout affichage** plutôt que faite après coup comme Natura 2000/ZNIEFF. Sur **chaque** clic en mer (hors ports/ZMEL/terre/cultures marines), un message « Vérification de la zone… » s'affiche donc d'abord, sans marqueur ni coordonnées, pendant l'appel au WFS (délai borné à 4 s). Si le service échoue ou dépasse ce délai, la vérification est considérée négative par défaut (non bloquant, comme pour Natura 2000/ZNIEFF) et le clic se poursuit normalement.

#### d. Tous les autres clics sur l'eau (hors APB)
1. Un marqueur est posé et les coordonnées GPS calculées
2. Une requête est envoyée à l'**API Carto de l'IGN** (module *nature*, couches `natura-habitat`, `natura-oiseaux`, `znieff1`, `znieff2`) pour identifier si le point se trouve dans une zone Natura 2000 (habitats/oiseaux) ou ZNIEFF, avec repli sur le WFS de la Géoplateforme en cas d'échec ou de réponse vide en mer (ZNIEFF) — voir §4.3 pour le détail technique
3. Le résultat est affiché dans un **popup non bloquant** (teinte verte si aucune zone identifiée, teinte neutre/orange sinon), avec **deux messages distincts possibles** : un message Natura 2000 (habitats et oiseaux réunis, listant le ou les noms de site, annonçant qu'une étude d'incidence sera réalisée suite à la demande et que le nom de la zone est à reporter dans le formulaire de demande — texte exact au §4.0, C5.1) et/ou un message ZNIEFF générique (sans nom ni type de zone, invitant à des pratiques de mouillage durables) — les deux peuvent s'afficher ensemble. Le tout est accompagné d'une mention rappelant que certaines couches (parcs naturels marins, aires marines protégées, zones de baignade, zones réglementaires) ne sont pas couvertes par cette vérification automatique et restent à la charge de l'usager/instructeur
4. Si le point est à moins de 100 m d'une AOT existante (vérification silencieuse), le bloc environnement est réduit à une ligne et un bloc de proximité avec le formulaire de calcul et le résultat s'affiche dans le même popup (voir §4.0 C6 et §4.2)

Les couches Natura 2000, ZNIEFF, Parcs naturels marins, Aires marines protégées et les quatre couches « Habitats sensibles » *(v2.39)* restent par ailleurs **affichables/masquables normalement** dans le panneau « Couches affichées » (voir §5) : leur éventuelle non-détectabilité au clic ne change rien à leur affichage sur la carte. Les habitats sensibles sont interrogés au clic **que leur case soit cochée ou non** (§4.3quater).

### 4.2 Rayon d'évitage (message, formulaire et résultat dans la modale centrale)

> **Titre et place du bloc** *(v2.30)*. Le bloc porte l'intitulé **« Mouillages voisins »**, au même format que « Règles locales » et « Contexte environnemental » : il nomme ce qui déclenche le bloc — d'autres mouillages sont enregistrés à moins de 100 m — et non le calcul, qui en est le contenu. Depuis la **v2.34** (demande de Nicolas, 2 novembre 2026), il se place **juste avant « Contexte environnemental »**, donc après « Règles locales », qui garde la tête : le voisinage dimensionne directement l'emplacement et appelle une saisie, il ne doit pas passer après les cartes de contexte. Ordre complet : Règles locales → Mouillages voisins → Contexte environnemental → Ce que la carte n'a pas pu vérifier → À reporter. Sans contexte établi, il se place avant « Ce que la carte n'a pas pu vérifier » ; sans aucune des deux sections, en fin de `#env-block`. L'ancrage se fait sur les classes `popup-section--contexte` puis `popup-section--incertain`, jamais sur les libellés. (v2.30 à v2.33 : entre « Contexte environnemental » et « Ce que la carte n'a pas pu vérifier ».) Tant que la longueur du navire (ou la colonne d'eau) n'est pas saisie, le bloc garde le style orange `jaune-box` (fond `#fff4ed`, filet `#b34000`) ; il ne passe au rouge ou au vert qu'une fois le calcul fait. `placerBlocEvitage()` déplace le nœud (il ne le recrée pas, pour ne pas perdre les saisies ni les écouteurs) et ne le fait **que** dans le mode « cartes » ; sur un point à terre, une interdiction ou pendant le message d'attente, `#env-block` est une boîte colorée et le bloc reste dessous.

> Textes exacts affichés : §4.0, cas C6. La présente section décrit le mécanisme.

> **v2.61** : la section est toujours affichée (ligne d'état `#voisins-etat`, mention « positions simulées ») ; seul `#proximite-block` (formulaire et résultat) reste réservé au cas d'un voisin à moins de 100 m. `placerBlocEvitage` s'ancre sur `h2.popup-section--precision` (« Profondeur et fond »), toujours présent ; `recalculer()` pose ou retire le cartouche du bandeau.

La détection de proximité est **silencieuse** : elle s'effectue dès qu'un point est posé sur l'eau, que la couche « AOT de mouillage existantes » soit cochée ou non dans la légende (v1.5). Elle se déclenche lorsque le point cliqué est à **moins de 100 m** d'une AOT existante — seule situation où un chevauchement de rayon d'évitage est réellement possible. Au-delà de 100 m, aucun message d'évitage ne s'affiche et l'usager obtient directement ses coordonnées.

**Tout dans la modale** *(v2.5)* : le bloc `#boat-block` du popup de coordonnées contient le message de proximité, les deux champs (`#in-loa`, `#in-depth`) et, dessous, le résultat (`#out-conflict`). Le bloc de droite « Calcul rayon d'évitage » (`#evitage-panel`, v2.3) et son résultat `#out-rayon` sont supprimés, ainsi que le repli automatique de « Couches affichées ». Le calcul est considéré comme **fait** quand les **deux** champs sont renseignés (valeurs > 0) — fonction `lireSaisieEvitage()`. Le champ « Colonne d'eau à marée haute » n'a pas de valeur pré-remplie.

- **Calcul pas encore fait**, clic à moins de 100 m d'une AOT : bloc orange avec les deux champs, rien dessous, pas de cercle ; à la saisie des deux champs, le message vert ou rouge apparaît sous le bloc orange, avec le cercle d'évitage sur la carte.
- **Calcul déjà fait** (valeurs conservées d'un clic précédent), clic à moins de 100 m d'une AOT : les champs sont déjà remplis et le message vert ou rouge s'affiche **directement** sous le bloc orange.
- **À tout moment**, l'usager peut modifier les champs (repliés ou dépliés via « Détails », v2.7) : le message et le cercle sont recalculés à chaque saisie.

Messages de résultat (`.evitage-resultat`, avec sous-titre `.evitage-sous-titre` « Estimation indicative qui ne remplace pas une vérification sur place. ») :
- Pas de chevauchement (vert, `.libre`) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, ne semble pas être en collision avec les rayons d'évitage des navires à proximité. »
- Chevauchement (rouge, `.chevauche`) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, risque une collision avec le rayon d'évitage des navires à proximité. Veuillez vérifier sur site ou modifier l'emplacement par précaution. »

Retirés en v2.3 : le rappel « Activez le filtre AOT pour les voir… » (`#rappel-filtre-aot`), l'invitation « Renseignez la longueur de votre navire… » (`.warn-box`), le chapeau `.chapeau-evitage` et le paragraphe disclaimer sous le formulaire (remplacé par le sous-titre des messages vert/rouge).

Calcul basé sur la formule (v1.5) :
```
rayon d'évitage = colonne d'eau à marée haute × 1,5 + longueur du navire
```
Le formulaire ne comporte que **deux champs** : « Longueur de mon navire (m) » et « Colonne d'eau à marée haute (m) ». Le champ « Longueur de la ligne de mouillage » (menu 3× / 5× / 7×) a été retiré en v1.5. Le rayon affiché est arrondi au mètre. Pour les AOT existantes, la même formule est appliquée avec `CONFIG.profondeurDefaut` comme colonne d'eau.

**Estimation automatique de la colonne d'eau à marée haute** *(v2.6)* — approximation assumée, décision de Nicolas (25/09/2026) : `colonne = profondeur au point + hauteur de marée haute`, arrondie à 0,1 m, pré-remplie dans `#in-depth` (modifiable).
- **Profondeur** : API EMODnet Bathymetry `https://rest.emodnet-bathymetry.eu/depth_sample?geom=POINT(lon lat)`, champ `avg` (altitude moyenne de la maille d'environ 115 m ; négative sous l'eau ; référence verticale : plus basses mers astronomiques sur les côtes à marée, niveau moyen ailleurs). La grille européenne intègre les levés du Shom. Testée en réel le 25/09/2026 depuis le site publié (CORS accepté, 60 à 370 ms) : Quiberon −12,35 m, Brest −23,6 m, Saint-Malo −1,86 m. Délai max `CONFIG.delaiProfondeur` (5 s).
- **Pourquoi pas le Shom directement** : les couches « MNT » du WMS INSPIRE du Shom ne sont pas interrogeables au point (`LayerNotQueryable` en GetFeatureInfo, testé le 25/09/2026) et leur export brut `image/x-bil` renvoie des valeurs incohérentes ; les API de prédiction de marée du Shom sont payantes.
- **Hauteur de marée haute** : table fixe `data/ram-ports.json` (Shom, Références Altimétriques Maritimes, 214 ports de métropole, extraite le 25/09/2026 du WFS `RAM_BDD_WLD_WGS84G_WFS:ram_3857`, Licence Ouverte, citer « Shom, 2025 »). Port retenu : le plus proche à vol d'oiseau (`distanceM`). Valeur `h` = **PMVE − PBMA** (pleine mer de vives-eaux moyenne, coefficient 95, décision de Nicolas : cas courant le plus défavorable) ; en Méditerranée, où la PMVE n'est pas publiée, **PHMA − NM**. Le fichier est chargé au premier besoin (`chargerPortsRAM`).
- **Cas limites** : si l'altitude EMODnet est positive (estran, fond découvrant), elle est retranchée de `h` ; si le résultat est inférieur à `CONFIG.colonneMin` (0,5 m), si EMODnet ne répond pas ou si la table n'est pas chargée → pas d'estimation, champ vidé s'il contenait une estimation, conservé s'il avait été saisi à la main.
- **Ordre des événements** : l'estimation est lancée dès que le point est à moins de 100 m d'une AOT, en parallèle de la vérification Natura 2000/ZNIEFF ; un jeton (`jetonEstimation`) ignore la réponse d'un clic précédent ou arrivée après fermeture du popup. Toute saisie dans le champ bascule en « valeur modifiée à la main » ; un nouveau clic près d'une AOT relance l'estimation et remplace la valeur.
- **Limites connues** : maille de 115 m (fond moyen, peu fidèle près des roches et des chenaux), port de référence choisi à vol d'oiseau (peut être de l'autre côté d'une pointe), marée de vives-eaux moyenne et non la marée du jour.

**Paramètres configurables** (dans `index.html`):
- `CONFIG.profondeurDefaut` — colonne d'eau à marée haute supposée pour les **AOT existantes** (5 m) ; depuis v2.3, elle ne pré-remplit plus le champ de l'usager
- `CONFIG.longueurAutres` — longueur supposée des autres navires (9 m)

**Sous-titre affiché à l'usager** *(v2.2 ; libellé v2.3 : « Estimation indicative qui ne remplace pas une vérification sur place. », intégré aux messages vert/rouge)* : auparavant « Estimation indicative : le rayon d'évitage ne remplace pas une vérification sur place. » Les limites détaillées auparavant (profondeur saisie non mesurée, longueur des autres navires supposée, vent/courant/nature du fond non pris en compte) restent vraies **techniquement** mais ne sont plus énumérées à l'usager dans le popup — décision de Nicolas (22/09/2026) pour raccourcir un popup jugé trop chargé ; ces limites restent documentées ici et dans le code (commentaires `CONFIG`).

**Fermeture du popup** *(v2.1)* : un bouton « Fermer » (croix + libellé, `aria-label="Fermer"`) en haut à droite du popup, ainsi que la touche Échap (uniquement quand le popup est visible), appellent `fermerPopupCoordonnees()`. Cette fonction ne se contente pas de masquer le popup : elle **désélectionne entièrement** le point choisi — retire le marqueur, vide `position`, efface le cercle d'évitage (via `recalculer()`), et remet le bouton « Copier » à son état initial. Contrairement à la modale ports/ZMEL (§4.1.a), il n'y a **pas de fermeture au clic en dehors** : le popup de coordonnées n'a pas d'overlay, la carte reste cliquable derrière, et un clic ailleurs sur l'eau a déjà son propre sens (choisir un autre point) — ajouter une fermeture au clic extérieur entrerait en conflit avec ce comportement existant. *(v2.3)* Les valeurs du formulaire d'évitage ne sont **plus effacées** à la fermeture : elles restent en place pour la session (champs de la modale depuis v2.5), de sorte qu'un clic suivant près d'une AOT affiche directement le résultat.

**Réduction du popup** *(v2.27)* : un bouton « Réduire ▾ » est placé à gauche de « Effacer le point ✕ », dans un bandeau d'actions commun (`#coords-actions`). Les deux commandes ne font **pas** la même chose, et c'est l'objet de l'évolution : effacer désélectionne le point, réduire ne touche à rien. L'usager qui voulait seulement **regarder la carte sous le panneau** — vérifier la côte, situer son emplacement — n'avait d'autre issue que de fermer, donc de perdre son point et de tout recommencer (demande de Nicolas, 15/10/2026).

- **Mécanisme** : `reduirePopup(reduit, opts)` pose ou retire la classe `.reduit` sur `#coords-popup`. Aucun état applicatif n'est modifié — `position`, `marker`, le cercle d'évitage, la longueur du navire saisie et l'estimation de colonne d'eau restent intacts. Rouvrir redonne exactement le panneau quitté. `opts.focus` (déplacer le focus) et `opts.degager` (rappeler `degagerPointSousPopup()`) valent `true` par défaut et sont mis à `false` sur le chemin piloté par la carte — voir plus bas.
- **Rendu réduit** : en CSS, `.reduit` masque tous les enfants du popup sauf la barre `#coords-resume` et le bandeau d'actions, et fait passer le popup en `display:flex` sur une seule ligne, à la même ancre (bas à gauche) — l'usager retrouve son panneau là où il l'a laissé. Un filet sépare la barre du bouton destructeur, qui reste accessible sans redéployer.
- **Contenu de la barre** (`majResumeReduit()`) : une première ligne compte les informations détectées — « **3 points à vérifier** », accord singulier à 1 — en comptant les `.env-carte` réellement présentes dans `#env-block` (contexte environnemental **et** règles locales : c'est ce que l'usager retrouvera en rouvrant). Dessous, les coordonnées du point, en monospace : c'est la valeur à recopier dans le formulaire, donc celle qu'on veut garder sous les yeux. **Un bandeau qui annonce ce qu'il cache donne une raison de le rouvrir** ; un bandeau muet n'en donne aucune.
- **Pourquoi « points à vérifier » et non « recommandations »** *(arbitrage de Nicolas après relecture UX, 15/10/2026)* : le compte inclut la carte des règles locales, qui énonce une **obligation**, et des cartes qui constatent une **absence de donnée** (« nature du fond non cartographiée ici »). Les appeler « recommandations » promettait un conseil là où il y a une règle ou un trou — inacceptable sur un produit dont l'objet est la compréhension réglementaire. « À vérifier » reste vrai dans les trois cas.
- **États sans carte** : « 0 point à vérifier » se lirait comme « rien à signaler ». Chacun a donc son libellé — « Mouillage interdit ici » (bloc rouge : APB, parcelle conchylicole ; « Nouvelle demande impossible ici » depuis la v2.48, comme le bandeau), « Vous êtes à terre » (classe `.terre`, sans coordonnées, comme le panneau déplié), « Vérification en cours… » pendant les appels réseau (drapeau `verifEnCours`), et « Emplacement sélectionné » en gris lorsqu'il n'y a effectivement rien à signaler.
- **L'alerte de recoupement prime sur le compte** : l'avertissement « votre rayon d'évitage en recoupe d'autres » vit dans `#coords-hint` (classe `.alerte` sur le popup), qui n'est pas une carte. Sans traitement particulier, replier le panneau le faisait disparaître et la barre annonçait sereinement « 2 points à vérifier ». La barre affiche donc « Recoupement possible » dès que cette classe est posée. Comme `recalculer()` peut la poser **après** l'affichage des cartes, `majResumeReduit()` est rappelée en fin de `traiterPointCarte`.
- **Mise à jour différée** : les cartes arrivent après des appels réseau. `afficherEnvironnement()` rafraîchit donc la barre si le panneau a été réduit entre-temps.
- **Un nouveau clic laisse le panneau réduit** *(arbitrage de Nicolas après relecture UX, 15/10/2026 — la première écriture redéployait à chaque clic)* : seule la barre se met à jour. Redéployer à chaque clic est défendable pour un primo-usager, mais va contre celui qui a précisément réduit **pour pouvoir cliquer ailleurs** et compare trois emplacements candidats. **Deux exceptions** (`deplierSiReduit()`) : point **à terre** et point **interdit** (APB, parcelle conchylicole) — ce sont des verdicts, pas des détails, et les laisser derrière une barre d'une ligne reviendrait à les cacher. Le redéploiement commandé par la carte ne déplace **pas** le focus (ce serait un vol en plein geste, enjeu iframe du §11 v2.25.1) et n'appelle **pas** `degagerPointSousPopup()` : à cet instant `position` contient encore l'ancien point, la carte glissait donc une première fois pour rien.
- **Signal de mise à jour** : la barre ne bougeant pas quand l'usager clique ailleurs, un bref fond `#e8edff` (classe `.maj`, 700 ms) signale qu'elle a changé — sans lui, l'usager doute d'avoir cliqué. Transition désactivée sous `prefers-reduced-motion`.
- **Pas de repli automatique** : réduire reste une action de l'usager, jamais de la carte.
- **Échap et « Effacer le point »** sont inchangés depuis l'état réduit : les deux ferment le popup et désélectionnent. `fermerPopupCoordonnees()` retire aussi `.reduit`, pour que la prochaine ouverture reparte dépliée — l'état réduit vaut pour l'emplacement qu'on vient d'abandonner, pas pour le suivant.

**Pourquoi « Fermer » est devenu « Effacer le point »** *(v2.27, suite à une relecture UX/DSFR)* : le bouton ne masque pas un panneau, il détruit la sélection (marqueur, position, cercle d'évitage, saisies) sans confirmation ni annulation. Tant qu'il était seul, « Fermer » passait ; posé à côté de « Réduire », qui est anodin et de même apparence, il devenait un piège — pour un plaisancier qui a saisi la longueur de son navire et obtenu une estimation, une chance sur deux de tout perdre. Le DSFR applique la même règle dans ses alertes, où le bouton de fermeture dit « Masquer le message » : **le libellé nomme l'effet, pas le geste.** Le survol du bouton destructeur passe en teinte d'avertissement (`#ffe9e6` / `#b34000`) et non d'erreur : effacer son point n'est pas une faute, c'est une perte.

**Accessibilité de la réduction** *(corrections issues de la relecture UX/DSFR du 15/10/2026 — trois défauts de la première écriture)* :
- **Ordre du DOM = ordre visuel.** `#coords-resume` est placée **avant** `#coords-actions` dans le HTML, sans propriété `order`. La première écriture faisait l'inverse et réordonnait en CSS : la tabulation suivant le DOM et non `order`, la première tabulation dans l'état réduit tombait sur l'action destructrice (WCAG 2.4.3 / 1.3.2). Dans l'état déplié, la barre est en `display:none` : sa place dans le DOM n'a aucun effet visuel.
- **Pas d'`aria-label` sur la barre.** Un `aria-label` **remplace** le contenu dans le calcul du nom accessible : un lecteur d'écran n'entendait ni le compte, ni les coordonnées — tout ce que la barre existe pour dire. Le préfixe `<span class="sr-only">Rouvrir le panneau — </span>` complète le texte visible au lieu de l'écraser, et le nom accessible contient donc le libellé visible (WCAG 2.5.3 ; pilotage vocal fonctionnel).
- **`aria-expanded` sur les deux boutons**, et `aria-controls` pointant vers `#coords-contenu`, nouveau conteneur qui enveloppe tout ce qui se replie (`#env-block`, `#boat-block`, `#coords-hint`, `#report-block` — les deux premiers y sont injectés par le script). Dans la première écriture, seul `#coords-reduire` portait l'attribut, et il passait en `display:none` au moment même du repli : la valeur `"false"` était écrite sur un élément sorti de l'arbre d'accessibilité, l'état replié n'existait donc pas pour un lecteur d'écran.
- **Anneau de focus explicite** (`:focus-visible`, `2px solid #0a76f6` avec `outline-offset:2px`, comme le DSFR) sur les trois commandes : le focus étant déplacé par programme à chaque bascule, l'anneau par défaut du navigateur — fin et variable selon l'OS — ne suffisait pas sur un panneau blanc posé sur une carte.
- **Cibles et espacement** : `min-height:32px` (le plus petit bouton DSFR, `fr-btn--sm`) là où elles faisaient 22 et 27 px, et `gap:8px` au lieu de 2 px — 2 px était hors de l'échelle d'espacement DSFR et, surtout, c'était l'écart séparant une action anodine d'une action destructrice sur écran tactile.
- **Bandeau d'actions dans le flux** et non plus en positionnement absolu : sa place était réservée par un `padding-top` figé de 30 px, alors que le bandeau grandit avec le texte — à 200 % d'agrandissement de texte seul, les boutons recouvraient la première carte (RGAA 10.4). `flex-wrap` permet au bandeau de passer sur deux lignes plutôt que de déborder.
- **Filet séparateur lisible** : `#929292` (3,1:1) au lieu de `#e5e5e5` (1,26:1). Le trait chargé de distinguer la commande destructrice était en pratique invisible, et sous le seuil de 3:1 d'un élément porteur d'information (WCAG 1.4.11).
- **`type="button"`** sur les deux commandes, et `role="region" aria-label="Emplacement sélectionné"` sur le popup, qui devient un repère retrouvable — utile en iframe.

> **Points relevés par la relecture UX/DSFR et volontairement laissés de côté** (hors périmètre de la v2.27, à traiter dans un passage DSFR dédié) : `.copy-btn` en `#1a73e8` (bleu Google) et `#2e7d32` (vert Material) au lieu de Bleu France `#000091` / `#18753c`, alors que c'est le bouton qui mène au formulaire DN ; tailles de texte à 10 et 11 px sous le plancher DSFR de 12 px, et en px plutôt qu'en rem ; six teintes « presque DSFR » (`#f0f4ff`, `#e8f5ec`, `#fff4ed`, `#00838f`, `#595959`, `#1e1e1e`) ; absence de `:focus-visible` sur les autres éléments interactifs du panneau ; absence de message de statut (`aria-live`) à la copie et à l'ouverture du panneau ; `.env-toggle-bloc { color:inherit }` sans effet, la teinte étant posée sur `.env-carte-resume` et non sur un ancêtre du bouton. Restent aussi à arbitrer : Échap qui détruit la sélection depuis la barre réduite, les coordonnées de la barre non sélectionnables à la souris (elles sont dans un `<button>`), et « Vous êtes à terre » qui décrit l'usager plutôt que le point.

**Bloc de résultat fusionné** *(v2.2 — textes remplacés en v2.3, voir plus haut)* : le rayon d'évitage estimé et le résultat du recoupement, auparavant deux blocs séparés (`.result-box` puis `.warn-box`/`.ok-box`), tiennent désormais dans un seul message, injecté dans `#out-conflict` par `recalculer()` :
- Chevauchement détecté (rouge, classe `.evitage-resultat.chevauche`) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, chevauche le rayon d'évitage estimé d'autres navires. Veuillez vérifier sur site ou modifier l'emplacement par précaution. »
- Pas de chevauchement (vert, classe `.evitage-resultat.libre`) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, ne semble pas chevaucher d'autres rayons d'évitage. »

Le message au-dessus des coordonnées (`#coords-hint`) qui répétait cette information (« Votre zone d'évitage en recoupe N déjà autorisées… » / « Estimation indicative… ») a été retiré de ce cas : `recalculer()` appelle désormais `messagePopup('', null)` une fois le bloc fusionné affiché, pour éviter la redite avec le sous-titre disclaimer, lui aussi permanent. Le hint reste utilisé pour les autres messages sans lien avec l'évitage (invitation à saisir la longueur du navire, avertissements terre/interdiction, etc.).

### 4.3 Intégration API Carto IGN (module *nature*)

Pour identifier automatiquement les zones Natura 2000 et ZNIEFF au point cliqué, la carte interroge l'**API Carto de l'IGN**, module *nature* : `https://apicarto.ign.fr/api/nature/...`.

- **Endpoints utilisés:** `natura-habitat` (Natura 2000 habitats), `natura-oiseaux` (Natura 2000 oiseaux), `znieff1`, `znieff2` (recherche par géométrie ponctuelle passée en paramètre `geom`) — **testés en réel le 21 septembre 2026** depuis un navigateur. Les codes `sic` et `zps`, introduits en v1.3 d'après la documentation sans test réel, renvoient une erreur 404 et ne doivent pas être réintroduits (voir historique v1.7)
- **Propriétés lues:** `sitename` pour `natura-habitat` et `natura-oiseaux` ; `nom` pour `znieff1` et `znieff2`. Le champ à lire est porté par chaque requête (propriété `champ`)
- **Accès:** API publique, sans clé
- **Robustesse:** chaque appel est borné par un délai de **8 secondes** (`AbortController`, porté de 4 à 8 secondes en v1.7) ; en cas de dépassement ou d'échec réseau, l'affichage bascule sur un état de secours (« interrogation indisponible ») sans jamais bloquer l'affichage des coordonnées GPS — la vérification des zones protégées est une information complémentaire, jamais un préalable au parcours principal
- **Messages:** un bloc Natura 2000 (habitats et oiseaux réunis) et un bloc ZNIEFF (générique, sans nom ni type de zone) s'affichent indépendamment l'un de l'autre selon le résultat — voir §4.1.d
- **Limite connue:** aucun endpoint équivalent n'existe à ce jour pour les Parcs naturels marins, les Aires marines protégées, les zones de baignade ou les zones réglementaires — ces zones ne sont donc **pas** vérifiées automatiquement au clic (mention rappelée à l'usager dans le popup, voir §4.1.d). L'APB, elle, est vérifiée (voir §4.3bis)
- **Délai d'attente (constaté le 21 septembre 2026):** les réponses Natura 2000 sont volumineuses (200 à 360 ko, géométrie complète du site) et mettent parfois 3 à 4,5 secondes : avec l'ancien délai de 4 secondes, une des deux requêtes Natura 2000 pouvait être coupée sur certains points (Golfe du Morbihan, Lavezzi) et `echec` passait à `true` alors que l'autre avait répondu. Le délai a été porté à 8 secondes en v1.7 (décision de Nicolas). Piste d'amélioration non retenue : alléger la requête
- **Repli sur le WFS de la Géoplateforme (v1.9):** si l'API Carto **échoue** (erreur ou délai de 8 s dépassé), la même question est posée au WFS de la Géoplateforme (`https://data.geopf.fr/wfs/ows`, `GetFeature`, filtre `INTERSECTS(geom,SRID=4326;POINT(lon lat))`, nom lu dans `nom_site`) sur les couches `patrinat_sic:sic`, `patrinat_zps:zps`, `patrinat_znieff1:znieff1` + `patrinat_znieff1_mer:znieff1_mer`, `patrinat_znieff2:znieff2` + `patrinat_znieff2_mer:znieff2_mer`, avec un délai de 6 s. Si l'API Carto **répond mais ne renvoie rien**, seules les couches ZNIEFF **marines** sont interrogées en WFS (délai 4 s) : l'API Carto ne les renvoie pas en mer, alors que les couches terrestres et Natura 2000 y sont bien couvertes, et redemander celles-ci au WFS ferait attendre l'usager pour rien (une réponse à 10 s a été observée sur `znieff2`). Le WFS n'est jamais interrogé en premier. `echec` ne passe à `true` que si l'API Carto **et** tout le repli ont échoué ; un résultat partiel du repli (terre ou mer seule) est conservé
- **CORS vérifié le 21 septembre 2026 :** le WFS répond aux requêtes émises depuis `https://nicolas-viennot-beta.github.io` (la réponse est lisible par la page). La CSP `connect-src 'self' https:` l'autorise déjà
- **Testé en réel (21 septembre 2026, depuis le site publié, avec le code de `interrogerZonesProtegees`) :** l'API Carto a dépassé les 8 s sur 3 points sur 4 (habitats et oiseaux à Port-Cros, ZNIEFF 1 à l'Île Riou) ; le repli a rendu « Rade d'Hyères », « Iles d'Hyères » et « ILE RIOU, ILOTS CONGLUÉ ET IMPÉRIAUX ». Au large de Quiberon, aucun résultat et `echec` à `false`. Durée totale du clic : 2 à 8 s, dominée par le délai de l'API Carto
- **Limite connue du repli :** le délai de 8 s de l'API Carto reste le principal temps d'attente ; le réduire (par exemple à 4-5 s) est possible maintenant qu'un repli existe, mais n'a pas été fait. Les ZNIEFF marines n'ont été confirmées que sur un point (Île Riou) ; aucun des autres points marins testés n'était dans une ZNIEFF marine

### 4.3bis Arrêtés de protection de biotope (APB) — vérification bloquante *(v2.0)*

- **Aucun endpoint API Carto :** le module *nature* de l'API Carto IGN (§4.3) ne couvre que Natura 2000 et ZNIEFF. Seul le WFS de la Géoplateforme expose les APB
- **Couche et champ :** `patrinat_apb:apb`, nom lu dans `nom_site` (confirmé le 22 septembre 2026, même mécanisme que le repli ZNIEFF)
- **Piège constaté (22/09/2026) :** un filtre `BBOX` sur cette couche attend l'ordre **latitude puis longitude**, à l'inverse du filtre `INTERSECTS`/`POINT` utilisé au clic (longitude puis latitude, comme pour les autres couches Patrinat). Sans conséquence sur le code (seul `INTERSECTS` est utilisé), mais à garder en tête pour toute requête `BBOX` future sur cette couche
- **Bloquant, contrairement à Natura 2000/ZNIEFF :** l'APB interdit le mouillage, alors que Natura 2000/ZNIEFF ne font que signaler une sensibilité. La vérification est donc faite **avant** tout affichage (marqueur, coordonnées), pas après coup — voir §4.1.c bis. Délai borné à 4 secondes (plus court que les 6-8 s des autres appels : ce service a répondu en quelques dizaines à quelques centaines de ms lors des tests, et il conditionne l'affichage de chaque clic, contrairement aux vérifications faites après coup)
- **Défaut non bloquant :** en cas d'échec ou de dépassement du délai, la vérification est considérée négative (comme si aucun APB n'était détecté) et le clic se poursuit normalement — la carte ne doit jamais empêcher l'accès aux coordonnées GPS pour une raison technique
- **Testé en réel le 22 septembre 2026** (requête directe, hors clic sur la carte publiée — voir `TESTS_FONCTIONNELS.md`, 5septies) : au centre approximatif de l'APB « Ile Dumet et ses abords » (-2,6214 / 47,4112, Loire-Atlantique), le WFS renvoie bien ce nom. Un point pris exactement sur un sommet du contour peut en revanche ne rien renvoyer (comportement du service, déjà rencontré sur `znieff2_mer` en v1.9) : ce n'est pas un point de test fiable, préférer un point net à l'intérieur du polygone
- **Menée en parallèle des cultures marines depuis la v2.18** (§4.3ter) : deux interdictions, un seul temps d'attente
- **Message affiché :** *(v2.48 : bandeau commun et carte rouge, voir C4 bis)* popup rouge (même traitement que les cultures marines), nommant l'arrêté : « Vous êtes dans un arrêté de protection de biotope — *nom*. Cette zone est interdite au mouillage. »
- **Non vérifié :** aucun clic réel sur la carte publiée n'a encore été fait dans un véritable APB (le test ci-dessus interroge directement le service, pas la carte) ; à confirmer après déploiement

### 4.3ter Cultures marines — cadastre conchylicole des DDTM *(v2.18)*

Vérification **bloquante**, en réseau, menée **en parallèle de l'APB** (§4.3bis) : les deux sont des interdictions, l'une n'a pas à attendre l'autre. Une parcelle de cultures marines est une parcelle du domaine public maritime déjà concédée à un tiers : aucune AOT individuelle n'y est autorisable.

**Pourquoi pas de source nationale — relevés du 13 octobre 2026.**

| Source | Volume | Interrogeable depuis un navigateur ? |
|---|---|---|
| Couche « fermes marines » (MARCUL) du Shom | 747 polygones, aucun nom de parcelle | oui, mais ce sont les installations portées sur la carte marine, pas le cadastre administratif |
| Cadastre aquacole national, Cerema/Géolittoral | 37 612 polygones, 6 792 linéaires, 65 points — soit 50 fois le Shom | **non** : aucun en-tête CORS, aucune géométrie renvoyée, ni WMS ni WFS sur ce service |
| Flux WMS national de Géolittoral | 207 couches interrogeables | oui, mais **ne contient pas** le cadastre (seulement le schéma départemental des structures) |
| Cadastres départementaux des DDTM, sur GéoIDE | 1 406 à 13 391 parcelles selon le département | **oui** : WFS 2.0.0 et WMS, en-têtes CORS présents, Licence ouverte 2.0 — c'est la source retenue |

Le cadastre aquacole national du Cerema est bien la version harmonisée des fichiers DDTM (téléchargeable : `cadastre_2026.zip` sur Géolittoral), mais il n'est pas appelable depuis une page web. Les cadastres départementaux le sont : c'est donc eux que la carte interroge, département par département.

**Registre `CADASTRES_CM`** (dans `index.html`, déclaré **avant** le tableau `COUCHES` qui s'en sert — ordre à conserver, sous peine d'erreur d'initialisation) :

| Dép. | Couche | Entités | Millésime | Champs lus |
|---|---|---|---|---|
| 29 Finistère | `L_CADASTRE_CONCHYLICOLE_S_029` | 1 406 | juin 2026 | `CM1PAR`, `COMMUNE`, `ESPECE`, `NATURE_EXP` |
| 35 Ille-et-Vilaine | `L_CADASTRE_CONCHYLICOLE_S_035` | 2 194 | mars 2024 | idem |
| 17 Charente-Maritime (surfaces) | `L_CADASTRE_CONCH_S_017` | 13 391 | février 2023 | `CM1PAR`, `ESPECE` seulement |
| 17 Charente-Maritime (linéaires) | `L_CADASTRE_CONCH_L_017` | 1 254 | février 2023 | `CM1PAR`, `ESPECE` seulement |

Chaque entrée porte son `emprise` WGS84, telle que déclarée par le `GetCapabilities` du flux : un clic hors de cette emprise n'engendre **aucune requête**. Un clic en Charente-Maritime en engendre deux (surfacique et linéaire), menées en parallèle.

**Mécanique de la requête.**
- `BBOX` et non `INTERSECTS` : MapServer ne gère pas `CQL_FILTER` (propre à GeoServer)
- **Ordre des axes :** en WFS 1.1.0 et `EPSG:4326`, la `BBOX` attend **latitude puis longitude** — vérifié sur ces flux le 13/10/2026. Même piège que celui déjà relevé sur `patrinat_apb:apb` (§4.3bis)
- Rayon de la boîte envoyée : `CONFIG.proximiteCulturesMarines` (40 m) pour **toutes** les couches depuis la v2.21 — la requête sert désormais à la fois au blocage et à la détection de voisinage. Jusqu'à 20 entités sont demandées, et c'est la plus proche qui est retenue
- **La distance est mesurée, pas déduite de la BBOX.** Les `<gml:posList>` renvoyés sont lus et la distance du point à chaque segment est calculée, en approximation plate (1° de latitude = 111 320 m, 1° de longitude = autant × cos(latitude)) : suffisant à quelques dizaines de mètres. Pour une couche surfacique, un test d'appartenance (lancer de rayon) met la distance à zéro quand le point est à l'intérieur ; pour une couche linéaire, on n'est jamais « dedans », seule la distance au tracé compte
- **MapServer filtre sur la géométrie réelle, pas sur le rectangle englobant** — vérifié le 14/10/2026 sur un bouchot diagonal de la baie du Mont-Saint-Michel : un point à 53 m de la parcelle mais à l'intérieur de son rectangle englobant ne renvoie rien. C'est ce qui rend la méthode utilisable : les bouchots sont des bandes diagonales dont le rectangle englobant couvre largement les couloirs entre parcelles, et un filtre par rectangle aurait signalé à tort tous ces couloirs
- Le WFS 1.1.0 ne répond qu'en GML (`application/json` renvoie une erreur) : la réponse est lue au `DOMParser`, champs repérés par nom local, sans dépendre du préfixe `ms:`
- Délai borné par `CONFIG.delaiCulturesMarines` = 4 000 ms. Latences mesurées : **147 ms** sur un point sans parcelle, **736 ms** au premier appel sur une parcelle

**Cinq issues, à ne pas confondre** — c'est le point important de cette fonctionnalité :

| Issue | Condition | Conséquence |
|---|---|---|
| `parcelle` | distance ≤ `CONFIG.blocageCulturesMarines` (5 m), ou point à l'intérieur du polygone | popup rouge, clic refusé (C4) |
| `proximite` *(v2.21)* | distance ≤ `CONFIG.proximiteCulturesMarines` (40 m) | carte d'information, **le clic n'est pas bloqué** |
| `aucune` | le flux a répondu, rien dans les 40 m | rien n'est dit : le silence vaut mieux qu'une ligne de plus |
| `horsFlux` | aucune emprise ne contient le point | carte « Cultures marines : non vérifiées ici » |
| `indisponible` | le flux n'a pas répondu, ou a renvoyé un `ExceptionReport` | carte « Cultures marines : vérification impossible » |

Quand deux flux couvrent le point (Charente-Maritime, surfacique et linéaire), c'est la parcelle **la plus proche** qui l'emporte.

**La parcelle voisine *(v2.21)*.** Jusqu'à la v2.19, la carte était binaire : sur la parcelle, ou silence. Un clic de Nicolas en baie du Mont-Saint-Michel, le 14/10/2026, à 36 m d'un parc à moules, ne disait rien — alors que le seul rayon d'évitage d'un voilier de 10 m dépasse cette distance et que la chaîne finirait sur les pieux. D'où une troisième voie : **signaler sans bloquer**. Rien n'interdit juridiquement de mouiller à côté d'une concession ; élargir le blocage aurait été refuser un emplacement licite.

- Carte affichée : « **Parcelle de cultures marines à {n} m** » / « votre rayon d'évitage peut l'atteindre », bouton « Que faire ici », détail « Il serait préférable d'envisager un autre emplacement. » puis, en petit, le numéro de parcelle, la commune, l'espèce et la DDTM source. Texte écrit par Nicolas le 14/10/2026 — ne pas le reformuler sans lui.
- Seuil : `CONFIG.proximiteCulturesMarines` = 40 m (choisi par Nicolas).

Un `ExceptionReport` est traité comme une **panne**, jamais comme une absence de parcelle : MapServer répond en HTTP 200 avec ce document, et le prendre pour un vide reviendrait à déclarer un secteur libre alors qu'on n'en sait rien. C'est exactement ce que renvoie aujourd'hui la DDTM 50 (voir plus bas).

**Départements sans flux exploitable, au 13 octobre 2026.**
- **Manche (50)** : le flux existe et répond au `GetCapabilities`, mais tout `GetFeature` plante — `msGetEncodedString(): Unknown identifier. Encoding not supported by libiconv (8859part1)`. Bug serveur côté GéoIDE, à signaler à la DDTM 50 : une fois corrigé, le département s'ajoute en une ligne du registre
- **Morbihan (56)** (mise à jour avril 2026), **Vendée (85)**, **Loire-Atlantique (44)**, **Gironde (33)** : fichier à télécharger seulement, pas de flux. Pour les intégrer, il faudrait héberger le fichier converti en GeoJSON dans `data/` et le remettre à jour à la main
- **Méditerranée** : la donnée nationale ne recense que 51 parcelles sur le Var et les Alpes-Maritimes réunis, et 7 en Corse. L'absence de flux y est donc peu gênante — mais la carte le dit quand même (issue `horsFlux`)

**Affichage.** Les mêmes quatre flux sont affichés en WMS sous l'unique case « Cultures marines » de la légende (`GetMap`, `EPSG:3857`, `image/png`, en-têtes CORS vérifiés le 13/10/2026). Le tableau `COUCHES` accepte depuis la v2.18 une **liste** de flux dans `tiles` : une source et une couche sont créées par flux, la case de légende les bascule ensemble.

### 4.3quater Habitats sensibles — herbiers, maërl, coralligène (OFB) *(v2.39)*

Demande de Nicolas (18/11/2026) : compléter la donnée environnement avec les inventaires nationaux de l'OFB (Life intégré Marha). **Signaler, jamais bloquer** (décision de Nicolas, 18/11/2026) : un inventaire n'est pas opposable, son absence ne vaut pas absence d'habitat.

**Affichage — quatre cases dans « Habitats sensibles »**, décochées au chargement (§5). Elles remplacent la couche Ifremer, qui ne couvrait que l'Occitanie.

**Au clic** — `interrogerHabitatsSensibles`, dans le même peloton que les zonages (`Promise.all`, elle n'allonge pas l'attente), délai `CONFIG.delaiHabitats` (4 000 ms ; 80 à 310 ms observés le 18/11/2026). Trois couches du WFS `https://wxs.ofb.fr/geoserver/habitat/wfs`, filtre `INTERSECTS(geom, SRID=4326;POINT(lon lat))` :

| Couche interrogée | Champs lus | Carte |
|---|---|---|
| `eco_met_herbiers_emprise_simple_ofb_pol_3857` (couche Nav&Co : posidonie + zostères, 3 527 secteurs, métropole) | `herbier`, `subtitle`, `url` | « Zone fragile : vigilance mouillage — herbier de … » |
| `eco_met_banc_maerl_2024_ofb_pol_3857` | `legende` | « … — banc de maërl » |
| `eco_med_coralligene_ofb_pol_3857` | `biocenose` | « … — coralligène » |

- **Pourquoi la couche Nav&Co pour les herbiers, et pas les couches affichées** : c'est elle qui porte le **message usager de l'OFB** (`title` « Zone fragile : vigilance mouillage », `subtitle`) et le texte de référence (`url`). Décision de Nicolas (18/11/2026) : **reprendre ce message tel quel**, pour que deux services de l'État ne tiennent pas deux discours. Ses polygones sont des **secteurs**, plus larges que les herbiers dessinés : un clic peut afficher la carte herbier à un endroit où la couche affichée ne montre pas d'herbier. C'est voulu : la vigilance porte sur le secteur.
- **Maërl et coralligène** : les inventaires ne portent pas de message ; le texte est écrit pour la carte. **Relu et validé par Nicolas le 19/11/2026**, au **vouvoiement** comme le reste de la carte (v2.47 ; avant : « j'évite ces fonds, j'ancre dans les zones sableuses », sur le modèle de l'OFB) :
  - maërl : « Le maërl est formé d'algues calcaires qui grandissent de moins d'un millimètre par an : une ancre ou une chaîne qui racle le fond le détruit pour des décennies. Pour mouiller, évitez ces fonds. Ancrez-vous dans les zones sableuses. »
  - coralligène : « Le coralligène est un récif construit en plusieurs siècles par des algues calcaires et des animaux fixés : l'ancre et la chaîne le brisent. Pour mouiller, évitez ces fonds rocheux. Ancrez-vous dans les zones sableuses. »
  - Les messages de l'OFB (herbiers, sites oiseaux et phoques) restent **tels quels**, à la première personne : règle du 18/11/2026 inchangée.
  - Chiffres (« moins d'un millimètre par an », « plusieurs siècles ») **non vérifiés** dans une source.
- **Recherche à 50 m, pour le lien DN seulement** *(v2.80)* : `herbierOuMaerlProche` interroge en plus les couches herbiers et maërl (pas le coralligène) à moins de 50 m du point. Le résultat n'est **jamais affiché** : les points de vigilance restent calculés au point exact. Voir §4.8.
- **Un message par type d'herbier** : plusieurs polygones identiques au point ne donnent qu'une carte.
- **Champs limités** (`propertyName`) : les inventaires portent aussi des noms d'auteurs et de validateurs, qui n'ont rien à faire dans la carte (dépôt public) — ils ne sont jamais demandés.
- **Avertissement affiché une seule fois sous les habitats** : « Inventaire de l'OFB, indicatif : il ne fait pas foi. Sur place, c'est ce que vous voyez qui compte. » *(v2.47, raccourci à la demande de Nicolas ; avant : « … il ne fait pas foi. Un habitat peut exister hors des zones cartographiées ; sur place, c'est ce que vous voyez qui compte. »)*
- **Trois issues** : habitat trouvé → carte(s) bleue(s) dans « Contexte environnemental » ; rien → **rien n'est affiché** (comme Natura 2000 depuis v2.19) ; au moins une des trois couches injoignable → carte grise « Herbiers et habitats fragiles : vérification impossible », sous « Ce que la carte n'a pas pu vérifier ».
- **Ordre** : après Natura 2000 et ZNIEFF, avant la profondeur et la nature du fond.
- Licence Ouverte / Etalab 2.0, sans clé ; CORS ouvert (`*`). Détail des couches, mesures et limites : `data/SOURCES.md` §4.
- Voir `TESTS_FONCTIONNELS.md` §20 et le harnais `tests/test_habitats_chromium.js`.

### 4.3quinquies Sites sensibles pour les oiseaux et les phoques (OFB, Nav&Co) *(v2.43)*

Demande de Nicolas (19/11/2026), après l'exploration des services de l'OFB : signaler au point les sites où des oiseaux hivernent ou nichent, ou où des phoques se reposent. **Signaler, jamais bloquer** : c'est de la sensibilisation, pas une règle.

**Pourquoi cette couche et pas les règles de mouillage de l'OFB.** Arbitrage de Nicolas (19/11/2026) : pas de détail sur les interdictions là où la DDTM n'autorise déjà pas le mouillage. Croisées avec les 72 zones autorisées d'alors (`data/zones-aot.geojson`, 65 depuis la v2.50), les règles Nav&Co n'apportent aucune interdiction de mouillage utile, et les réserves, cœurs de parc et arrêtés d'habitat naturel aucune zone. Les sites oiseaux et phoques recoupaient 4 zones autorisées du Morbihan (Kersabu, Les Salles, Le Plessis, Port La Croix) ; il en reste 3 depuis le retrait de Kersabu (v2.50) et couvrent le Finistère, sans règle locale. Détail : `data/SOURCES.md`.

**Au clic** — `interrogerSitesFaune`, dans le même peloton que les zonages et les habitats (`Promise.all`), délai `CONFIG.delaiHabitats` (environ 110 ms mesurés le 19/11/2026). Une couche du WFS `https://wxs.ofb.fr/geoserver/usage/wfs` : `us_met_cmonspot_secteur_sensibilite_ofb_pol_3857_vue` (822 sites, Bretagne, Normandie, Pays de la Loire ; **rien en Méditerranée**), filtre `INTERSECTS(geom, SRID=4326;POINT(lon lat))`, champs lus `nom_site`, `saison`, `messa_sens`, `gr_pho`.

- **Point de vigilance**, rang 3,5 (après les habitats, avant les ZNIEFF) : « **Site sensible pour les oiseaux** » (ou « **… pour les phoques** » quand `gr_pho` vaut 1), sous-titre « {nom du site}, période sensible : hiver » (ou « été »), étiquette « **Période sensible** ».
- **Détail : le message de l'OFB tel quel** (`messa_sens`, celui de l'application Nav&Co), un paragraphe par ligne, suivi de « Message de l'Office français de la biodiversité (application Nav&Co). » Décision de Nicolas (19/11/2026), même règle que les herbiers : deux services de l'État ne tiennent pas deux discours. Ces messages s'adressent aux pratiquants de loisirs nautiques, souvent à la première personne (« je cantonne ma pratique… ») : écart de ton connu et accepté.
- **HTML du message jamais injecté** : 23 sites y glissent `<u>` et des liens `<a href=https://… target=_blank>` (attributs sans guillemets, et une cible collée à l'adresse, `…la-reglementation_blank`). Le texte est échappé, les balises retirées, les liens https reconstruits (`target="_blank" rel="noopener"`, cible collée retirée de l'adresse) — `messageOFBEnHTML`.
- **Un point par site** : plusieurs polygones identiques (même nom, saison, message) n'en donnent qu'un.
- **Pas de couche affichable** : l'OFB ne met pas cette couche en cache de tuiles ; le point au clic suffit.
- **Trois issues** : site trouvé → point de vigilance ; rien → rien n'est affiché ; OFB injoignable → carte grise « Sites sensibles pour les oiseaux et les phoques : vérification impossible » dans « Non vérifié ici ».
- Données surtout de 2015 à 2020 (`d_donnee`), Licence Ouverte / Etalab 2.0, sans clé ; CORS ouvert (`*`).
- Voir `TESTS_FONCTIONNELS.md` §20 bis et le harnais `tests/test_faune_chromium.js`.

### 4.4 Détection terre/eau

Depuis la v2.14, la détection se fait en **deux instances** : une détection locale instantanée (§4.4.1), puis, et seulement lorsque celle-ci annonce « à terre », un arbitrage par le **trait terre-mer du Shom** (§4.4.2). Motif : la détection locale classe les plages, dunes et marais comme de la terre, alors que l'**estran** — le haut de plage qui découvre à marée basse — relève du domaine public maritime et peut légitimement porter un mouillage. Les faux « vous êtes à terre » signalés par la DDTM des Côtes-d'Armor venaient de là.

**Refonte de la v2.17.** La première instance cherchait *la terre* et laissait passer tout point où elle n'en trouvait pas. Or la terre ordinaire n'est pas un objet du fond Plan IGN : un champ, une plage, une dune ou un bourg sans bâti au pixel cliqué ne portent aucun objet. Un clic en pleine campagne ressortait donc « indéterminé », c'est-à-dire autorisé, et n'était jamais soumis au Shom. Depuis la v2.17, c'est **l'eau** qui doit être prouvée : sans preuve d'eau et avec les tuiles chargées, le point est tenu pour terrestre, puis arbitré par le Shom comme depuis la v2.14. Le second verrou porte sur l'arbitrage lui-même : zéro objet renvoyé par le Shom ne vaut « mer » que si la couche couvre bien l'endroit (§4.4.2).

#### 4.4.2 Arbitrage par le trait terre-mer du Shom *(v2.14)*

- **Source:** couche WFS `LIMTM_2154_WFS:limite_terre_mer_france_metropolitaine_polygones` du service INSPIRE du Shom (`https://services.data.shom.fr/INSPIRE/wfs`). Aucune clé d'API, aucun conventionnement. Licence Ouverte Etalab v2.0.
- **Ce que porte la donnée:** d'après la métadonnée du produit, « la Limite terre-mer correspond à la laisse des plus hautes mers astronomiques (PHMA) dans le cas d'une marée de coefficient 120 et dans des conditions météorologiques normales […] elle correspond aussi à la limite haute du rivage en matérialisant le haut de l'estran ». C'est la définition du **DPM naturel** (art. L2111-4 du CGPPP), issue du croisement d'un modèle de PHMA et du MNT littoral Litto3D®/RGE ALTI®, à 1 à 5 m de résolution (échelle de saisie 1:2000).
- **Méthode:** la couche porte les **surfaces terrestres**. Un filtre `CQL_FILTER=INTERSECTS(geom,SRID=4326;POINT(lng lat))` renvoie donc **zéro objet si le point est côté mer** (estran compris) et un objet, avec son `numdep`, s'il est à terre. `propertyName=id,numdep` évite de rapatrier la géométrie : réponse de 150 à 300 octets, 25 à 250 ms mesurés sur les trois sites de test.
- **Test de couverture *(v2.17)*:** « zéro objet » ne suffit pas à conclure « mer ». La couche ne couvre que les **départements littoraux**, mais elle les couvre **entièrement**, jusqu'à leur limite intérieure : mesuré le 13/10/2026, Vire, Falaise et Lisieux (14), Évreux (27) et Rennes (35) renvoient bien 1 objet, tandis qu'Argentan (61), Laval (53), Niort (79), Paris et Lyon renvoient 0. Un point très à l'intérieur des terres serait donc lu comme « en mer ». Une **seconde requête est donc menée en parallèle** de la première, avec un filtre `DWITHIN(geom, point, CONFIG.rayonCouvertureShom, kilometers)` : y a-t-il de la terre cartographiée autour du point ? Des objets autour et zéro au point → mer ou estran, verdict fiable ; zéro au point **et** zéro autour → hors couverture, la fonction ne conclut pas et renvoie `null` (repli prudent). Les deux requêtes partagent le même `AbortController` et le même délai, donc la latence reste celle d'un seul appel.
- **Calibrage du rayon — 20 km *(recalibré le 14/10/2026)*:** le rayon de 5 km retenu le 13/10/2026 avait été calibré sur des points de mer tous proches du rivage. Il était trop court : signalé par Nicolas le lendemain, un clic sur l'estran de la **baie du Mont-Saint-Michel** déclenchait un faux « vous êtes à terre », de façon capricieuse — à marée basse le point cliqué est à plus de 5 km de toute terre cartographiée, et l'on franchit l'isoligne en quelques mètres. Sur 24 points tirés au hasard dans la baie, le Shom répondait « mer » 24 fois, mais le test de couverture à 5 km échouait **8 fois**.

  Relevé du 14/10/2026 (nombre d'objets renvoyés selon le rayon, pour un point sans objet au point lui-même) :

  | Point | 5 km | 10 km | 20 km | 30 km | 50 km |
  |---|---|---|---|---|---|
  | Large de Dunkerque | 0 | 0 | 1 | 1 | 1 |
  | Baie de Somme, nord de la baie du Mont-Saint-Michel | 0 | 1 | 1 | 1 | 1 |
  | Centre de la baie du MSM, rade de Brest, golfe du Morbihan, bassin d'Arcachon | 1 | 1 | 1 | 1 | 1 |
  | Niort (79) | 0 | 1 | 1 | 1 | 1 |
  | Argentan (61), Laval (53) | 0 | 0 | 1 | 1 | 1 |
  | Alençon (61), Angers (49), Chartres (28) | 0 | 0 | 0 | 0 | 1 |
  | Paris, Lyon, Le Mans (72), Poitiers (86) | 0 | 0 | 0 | 0 | 0 |

  **Aucun rayon ne sépare les deux cas** : la mer en exige au moins 20 km, les villes de l'intérieur moins de 10. Le choix se fait donc sur la conséquence, qui n'est pas symétrique — bloquer un plaisancier sur un estran légitime casse le cœur du service, ne pas avertir quelqu'un qui clique à Niort ne coûte rien. D'où **20 km**.
- **Risque résiduel assumé *(v2.17, révisé le 14/10/2026)*:** Niort, Argentan et Laval ne sont plus avertis ; Paris, Lyon, Le Mans, Poitiers, Chartres, Alençon et Angers le restent. **Piste pour supprimer ce compromis**, si le besoin s'en fait sentir : résoudre le département du point (ADMINEXPRESS, Géoplateforme) plutôt que de raisonner en distance — un point en mer n'appartient à aucun département, un point à Niort appartient à un département non littoral.
- **Point d'attention — projection:** la couche est en Lambert 93 (EPSG:2154). Le préfixe `SRID=4326;` du filtre est **obligatoire** ; sans lui, le service renvoie silencieusement zéro objet, ce qui se lirait à tort comme « en mer ». Même convention que `interrogerWFS` (§4.3).
- **Coût pour l'usager:** aucun sur un clic en pleine eau — le service n'est interrogé **que** sur le cas contesté, c'est-à-dire quand la détection locale annonce « à terre ». Pendant l'attente, le popup affiche « Vérification de l'emplacement… ». Délai borné par `CONFIG.delaiTraitTerreMer` (3 000 ms).
- **Robustesse:** si le service est injoignable, lent, hors couverture géographique (le produit ne couvre que la France métropolitaine) ou hors couverture départementale (v2.17), la fonction renvoie `null` et **l'avertissement « à terre » de la détection locale est maintenu** — c'est-à-dire le comportement d'avant la v2.14, le comportement prudent. Un échec du Shom ne peut donc jamais laisser passer un clic qui aurait été refusé auparavant.
- **Jeton de clic:** l'avertissement comportant désormais une attente réseau, un compteur `jetonClic` fait abandonner la vérification d'un clic qu'un clic plus récent a remplacé. Le même garde-fou a été ajouté après l'attente APB.
- **Ce que l'arbitrage ne dit pas:** le trait terre-mer répond à « suis-je sur le DPM ? », pas à « y a-t-il assez d'eau pour mon bateau ? ». Un point d'estran est sur le DPM *et* au sec à marée basse. La seconde question reste traitée par l'estimation de la colonne d'eau (§4.2, EMODnet + RAM).
- **Mention obligatoire:** la citation « Shom-IGN, 2021 (doi:10.17183/LIMTM) » et la clause « non certifié pour la navigation » sont portées par l'attribution de la carte (`attributionControl.customAttribution`), la couche n'étant pas affichée et n'ayant donc pas de source de tuiles pour la porter.
- **Contrôles de non-régression** (valeurs relevées en réel le 12/10/2026) : anse de Pen Hat (-4,6050 / 48,2870) → 0 objet, donc mer ; bourg de Camaret (-4,5920 / 48,2795) → 1 objet, `numdep` = 29, donc terre ; estran de la baie du Mont-Saint-Michel (-1,6100 / 48,6330), à +13 m au-dessus du niveau de référence → 0 objet, donc mer. Relevés complémentaires du 13/10/2026 : champ au sud de Caen (-0,022765 / 49,095841) → 1 objet, `numdep` = 14 ; cap Blanc-Nez (1,762662 / 50,930565) → 1 objet, `numdep` = 62 ; Paris et Lyon → 0 objet au point **et** 0 dans les 5 km, donc hors couverture. Voir `TESTS_FONCTIONNELS.md` §1, tests 9 à 15 et 24 à 29.

#### 4.4.1 Détection locale (première instance)

La détection locale ne peut pas se fonder sur le fond de carte visible par l'usager : le fond « Aérien » (photographie aérienne) ne comporte, en vecteur, que les routes et voies ferrées — aucune couche d'occupation du sol, de bâti ou de relief. Un point cliqué loin de toute route (champ, plage, maison isolée) y serait donc à tort classé comme « en mer ».

- **Méthode:** Une carte de référence invisible (« carte fantôme »), jamais affichée à l'écran, reste en permanence calée sur le fond vectoriel **Simple** (Plan IGN) et synchronisée sur le centre/zoom/orientation de la carte visible. C'est cette carte fantôme qui est interrogée à chaque clic, quel que soit le fond réellement affiché à l'usager (Simple ou Aérien).
- **Ce que porte réellement le fond Plan IGN** *(mesuré le 13/10/2026 sur la carte fantôme, dont le style ne compte qu'une source, `plan_ign`)* :

  | Point cliqué | Objets au point | Couleur du pixel |
  |---|---|---|
  | Mer, du zoom 6 au zoom 14 | `hydro_surf` | `rgb(151,205,213)` |
  | Estran (baie de Somme) | `hydro_surf` + `ocs_nature_sol_surf` | `rgb(192,229,219)` |
  | Champ, plage, dune, bourg de Camaret | **aucun** | `rgb(240,240,237)` |

  La terre ordinaire n'est donc **pas** un objet : seuls le bâti, les routes, la végétation et l'hydrographie sont dessinés, le reste n'est que l'aplat de fond du style. Le socle générique OpenMapTiles (`landcover`, `landuse`, `building`, `aeroway`) évoqué depuis le 18 septembre 2026 **n'existe pas** sur cette carte ; ses noms restent dans la liste `TERRE`, sans effet, au cas où le fond évoluerait.
- **Ordre des tests *(v2.17)*:**
  1. **Objet terrestre** (`oro_relief`, `ocs_`, `bati_`, `routier_`, `ferre`) au point → **terre**. Cette priorité est volontaire : l'estran, qui porte à la fois `ocs_` et `hydro_surf`, part ainsi à l'arbitrage du Shom plutôt que d'être conclu ici.
  2. **Objet d'eau** (`hydro_`, qui porte la mer, les estuaires, les grands cours d'eau et les plans d'eau intérieurs) au point → **eau**.
  3. **Couleur de la mer** : lecture du pixel rendu sur la carte fantôme, eau si la couleur est proche de celle de la couche `water` du style (`rgb(151,205,213)`, tolérance ±6 par canal) — sert au cas où la mer serait peinte en fond plutôt qu'en objet. Cette lecture nécessite `preserveDrawingBuffer: true` sur la carte fantôme.
  4. **Aucune preuve d'eau** : si les tuiles de la carte fantôme sont chargées → **terre** (soumise au Shom) ; sinon → indéterminé, le contrôle ne bloque pas.
- **Critères ignorés:** Toponymes et limites administratives (débordent en mer)
- **Robustesse:** le seul cas « indéterminé » restant est celui des tuiles de la carte fantôme (fond Simple) non chargées — y compris quand le fond **Aérien** est, lui, parfaitement chargé et affiché. Ce cas ne bloque pas l'usager.
- **Coût:** Cette méthode charge une seconde carte MapLibre en tâche de fond (invisible), avec son propre jeu de tuiles vectorielles — léger surcoût réseau et mémoire, sans impact visuel pour l'usager.
- **Bug corrigé le 13 octobre 2026 (v2.17) :** signalé par Nicolas sur deux captures — un champ au sud de Caen et un point à l'intérieur des terres au cap Blanc-Nez — la détection ne produisait **aucun** avertissement « à terre », à tous les zooms testés (6 à 16). Cause : aucun objet terrestre n'existe au pixel cliqué sur ces points (voir le tableau ci-dessus), la couleur de fond `rgb(240,240,237)` ne correspondait à aucune teinte d'eau, et le code concluait alors « indéterminé », verdict qui laisse passer le clic et n'appelle jamais le Shom. Le Shom, lui, répondait correctement sur les deux points (1 objet, `numdep` 14 et 62). Correction : inversion de la charge de la preuve (voir « Ordre des tests » ci-dessus). Effet de bord corrigé dans le même mouvement : le code se terminait par `return mapTerrain.areTilesLoaded() ? null : null;`, deux branches identiques, donc un test sans effet.
- **Bug corrigé le 18 septembre 2026 :** un marais ou une plage/dune, sans bâti ni route à proximité, n'était détecté par aucun des deux jeux de couches IGN d'origine et retombait, à tort, sur une confirmation « eau » — la seconde teinte de référence alors utilisée (`rgb(199,228,219)`) était en outre à 7 près de la couleur exacte des marais et des plages sur ce style (`rgb(192,229,219)`), ce qui confirmait activement ces zones de terre comme « eau ». Voir §11 (v1.6) et `TESTS_FONCTIONNELS.md` §1.7.

### 4.4bis Nature du fond au clic *(v2.15)*

Affichée dans le bloc environnement **uniquement quand le mouillage n'est pas interdit** — donc jamais sur un clic à terre, en cultures marines, en APB, ni sur un port ou une ZMEL.

- **Source:** couche WFS `NDF_BDD_WLD_WGS84G_WFS:natures_fond_50000` (« Natures de fond au 1/50 000 », Shom). Attribut géométrique `geometry`, filtre `INTERSECTS` au point, même mécanisme qu'au §4.4.2. Interrogée **en parallèle** des zonages Natura 2000/ZNIEFF (`Promise.all`) : elle n'allonge pas l'attente. Délai borné par `CONFIG.delaiNatureFond` (3 000 ms).
- **Du code au libellé:** l'attribut `typelem` porte un code (`NFS`, `NFRoche`…). Les 24 libellés de la table `NATURES_FOND` **n'ont pas été devinés** : la légende officielle du service a été extraite (`GetLegendGraphic`, 33 entrées), puis, pour chaque code, la couleur réellement rendue par le WMS au point a été comparée à celle de la pastille de légende. **23 codes sur 24 correspondent à l'identique.** Seul `NFSFC`, un unique polygone dans toute la France, est déduit du schéma de nommage.
- **Quatre familles** (`sable`, `vase`, `graviers`, `dur`) regroupent ces 24 codes pour choisir le conseil affiché. Le libellé montré à l'usager reste celui du Shom, pas la famille.
- **Conseil associé:** chaque famille porte un texte et un libellé de lien vers la page [Bien mouiller pour préserver les fonds marins](https://amidomar.beta.gouv.fr/bien-mouiller--pr%C3%A9server-les-fonds-marins/), le libellé nommant le type de fond (« Voir les bonnes pratiques d'ancrage sur fond sableux », « …sur sol dur »). **Les textes des familles `sable` et `dur` ont été rédigés par Nicolas le 12/10/2026 : ne pas les reformuler sans lui** ; `vase` et `graviers` suivent la même construction. **Le conseil est volontairement environnemental, jamais une appréciation de tenue d'ancre** : le produit porte la mention « ne pas utiliser pour la navigation », et un conseil de tenue serait du conseil nautique sur une donnée non certifiée pour cet usage.
- **Rappel systématique:** « La nature du fond ne dit rien des herbiers : sur place, les taches sombres sont de l'herbier, à éviter. » *(reformulé en v2.39 ; avant : « Cette carte ne représente pas les herbiers… », devenu faux depuis que la carte affiche les herbiers de l'OFB)*. C'est une carte **sédimentaire** — un fond de sable n'exclut pas un herbier. Les herbiers ont leur propre carte au clic depuis la v2.39 (§4.3quater).
- **Trois cas distincts, trois comportements** (présentation en carte repliable depuis la v2.16, voir C5) :

| Réponse du service | Ligne repliée | Bouton | Détail déplié |
|---|---|---|---|
| Un polygone, code connu | « **Nature du fond : {libellé Shom}** (Shom) » / le résumé de la famille (« ne laissez pas votre chaîne racler le fond », « emprise et ragage de la chaîne à surveiller »…) | « Comment mouiller ici » | le conseil complet de la famille, le lien vers les bonnes pratiques, puis le rappel herbiers |
| Aucun polygone, ou code inconnu | « **Nature du fond : à vérifier** » / « non cartographiée à cet endroit » | « Que faire ici » | « Le fond marin n'est pas cartographié à cet endroit : vérifiez-le sur place pour décider de votre dispositif d'ancrage. » + le lien + le rappel herbiers |
| Service injoignable, lent ou en erreur | **aucune carte** — pas de bloc, pas de message d'erreur | — | — |

> **v2.16** : le rappel sur les herbiers est désormais présent dans les **deux** cas où une carte s'affiche, y compris « à vérifier » — c'est précisément quand on ne sait rien du fond qu'il compte le plus.

> **Point de vigilance majeur — la couverture n'est pas nationale.** Le produit est la synthèse de 45 cartes sédimentaires publiées entre 1990 et 2023, et les feuilles non publiées laissent des trous. Taux de réponse mesuré le 12/10/2026 sur 30 points en mer tirés au hasard par territoire : **Morbihan 100 %, Var 97 %, Finistère 87 %, Ille-et-Vilaine 27 %, Côtes-d'Armor 3 %**. Le cas « à vérifier » sera donc courant, et majoritaire dans les Côtes-d'Armor — c'est la raison d'être du message explicite plutôt que d'un silence.

- **Mention obligatoire:** « Shom, 2025. Natures de fond au 1/50 000, doi:10.17183/HOM_GEOL_NATURES_FOND_50 », Licence Ouverte Etalab v2.0, portée par l'attribution de la carte.
- Voir `TESTS_FONCTIONNELS.md` §1, tests 16 à 23.

### 4.4ter Rattachement départemental et règles locales de la DDTM *(v2.22)*

> **v2.40** : les trois états de la carte de règle locale (orange hors zone, vert en zone, gris en zone réservée aux professionnels) sont désormais **tous en Bleu France** ; c'est le **bandeau de verdict** placé au-dessus qui porte la couleur de la réponse (§4.0 C5). Les classes `env-carte--ddtm`, `--ddtm-ok`, `--ddtm-pro` et les textes sont inchangés. Les mentions de couleur de cette section décrivent la présentation antérieure.

**Pourquoi.** Les plaisanciers interrogés ne savent pas à quel service s'adresser, et les règles changent d'un département à l'autre — parfois radicalement. Les Côtes-d'Armor ne délivrent plus d'AOT de mouillage individuel ; le Var ne les délivre que sur certaines zones dédiées. Afficher ce que la zone *contient* sans dire ce que l'administration *autorise* laissait l'usager engager une démarche qui n'existe plus.

**Méthode, et sa limite.** La couche du trait terre-mer du Shom (`LIMTM_2154_WFS:limite_terre_mer_france_metropolitaine_polygones`, déjà utilisée au §4.4.2) porte un attribut `numdep`. Mais elle décrit des **surfaces terrestres** : au point cliqué, qui est en mer, il n'y a par construction aucun objet — c'est ainsi que la mer est détectée. On ne lit donc **jamais** le département au point. `interrogerDepartement` cherche la terre la plus proche par cercles successifs (`DWITHIN`), et retient le département de ce qu'elle trouve. C'est une inférence, pas la lecture d'un attribut, et aucune limite départementale ne s'étend en mer dans cette couche.

Trois configurations la mettent en défaut : une limite départementale qui touche la mer, une île dont le département diffère de la côte en face, et un point au large à équidistance. D'où la ligne « Emplacement rattaché à … », affichée systématiquement à droite du titre de section : ce n'est pas un avertissement, mais elle rend l'erreur repérable par quelqu'un qui sait où il mouille.

**Rayons progressifs, et pourquoi on s'arrête au premier qui répond.** Relevé réel du 14/10/2026 (objets retournés → départements trouvés) :

| Point cliqué | 1 km | 2 km | 5 km |
|---|---|---|---|
| Rade de Brest | 6 → 29 | 8 → 29 | 31 → 29 |
| Golfe du Morbihan | 2 → 56 | 6 → 56 | 33 → 56 |
| Rade de Toulon | 38 → 83 | 43 → 83 | 50 → 83 |
| Les Sept-Îles | 6 → 22 | 33 → 22 | 50 → 22 |
| Baie de Saint-Brieuc | 0 | 0 | 14 → 22 |

Un point au milieu d'une grande baie n'a aucune terre à 2 km : il faut pouvoir élargir. Mais au-delà de 5 km le plafond de `count` (50) est atteint, ce qui peut **masquer** un second département — le premier rayon qui répond est donc le seul dont le résultat soit sûr, et élargir au-delà dégraderait la réponse au lieu de l'affiner.

**Deux départements au plus petit rayon** : on n'arbitre pas. Le bloc affiche « Ce point est proche de la limite entre … , qui n'appliquent pas les mêmes règles. » puis les messages des deux DDTM.

**Affichage.** Un bloc « Règles locales » (`popup-entete-section`), placé **avant** « Contexte environnemental » : une règle départementale peut réorienter toute la démarche, la lire après la nature du fond n'aurait pas de sens. Le message lui-même réutilise `carteEnv`, dans une quatrième teinte `env-carte--ddtm` (orange DSFR `#b34000`) et, depuis la v2.23, une **bordure complète** de 2 px au lieu du filet gauche des trois autres cartes : celles-ci décrivent le contexte, celle-ci énonce une règle qui prime sur le reste, et un cadre fermé la détache du groupe au lieu de l'y ranger. Orange et non rouge : le rouge reste l'interdiction au point précis (biotope, parcelle conchylicole), qui ferme l'emplacement ; une règle départementale réoriente la démarche, elle ne condamne pas le point. Un département connu mais sans message particulier (29 à ce jour) n'affiche que la ligne de rattachement.

**Source des messages : `data/ddtm-messages.json`.** Fichier **provisoire**. L'interface instructeur Grist prévue pour que les agents DDTM gèrent leurs bandeaux par périmètre n'existe pas encore ; en attendant, les messages vivent dans le dépôt, mais avec **les noms de champs de la future table DDTM de Grist** (`ddtm`, `message_titre`, `message_consequence`, `message_detail`, `liste`, `lien`, `libelle_lien`, `brouillon`, et depuis la v2.33 `coordonnees_hors_zone`, `message_hors_zone` et les champs `*_zone_pro`), pour que le basculement soit un script d'export et non une réécriture de la carte.

**Tous les champs sont du texte brut, jamais du HTML**, et la carte les échappe à l'affichage. Ce n'est pas une précaution théorique : ce fichier sera demain rédigé par des agents DDTM via Grist, et du HTML injecté dans la page serait une faille. Les liens sont en outre filtrés sur `https://` — une URL `javascript:` saisie par mégarde ne devient pas cliquable. Quatre tests couvrent ce point (`TESTS_FONCTIONNELS.md` §9).

Le drapeau `brouillon: true` fait ajouter « Information provisoire, en cours de validation avec la DDTM … » sous le message. Il reste posé sur le **83** ; le **56** est publié (`brouillon: false`), sa liste étant complète.

**État de la liste du Var (v2.35).** **57 zones sur 16 communes, de Bandol à Saint-Raphaël, pour 1 765 unités.** Depuis le 3 novembre 2026, l'ouest du département est couvert : **29 zones sur 7 communes** (Bandol, La Seyne-sur-Mer, Toulon, Hyères, La Londe-les-Maures, Bormes-les-Mimosas, Le Lavandou — 1 025 unités) relevées sur les cartes n°1 à 26 de la DDTM du Var / SML-BLO (octobre 2022), avec deux triangles (Baie du Lazaret M1, Madrague de Giens D) et un pentagone (Lazaret M3) ; les cartes n°23 à 25 et 27 à 30 n'ont pas été transmises. Le golfe de Saint-Tropez et l'est comptent 28 zones sur 9 communes pour 740 unités : 4 des 5 zones tropéziennes de la v2.23 (cartes n°41 et 42 : La Bouillabaisse, Les Canebiers 2 à 4 — **la zone 5 des Canebiers a été retirée le 2 novembre 2026**, la DDTM 83 ayant annoncé sa suppression) et, depuis le 2 novembre 2026, 24 zones relevées sur les cartes n°31 à 52 de la DDTM du Var / SML-BLO (octobre 2022 et mai 2023) — Cavalaire-sur-Mer, La Croix-Valmer, Ramatuelle, Saint-Tropez (La Rabiou, La Moutte, Les Salins), Gassin, Grimaud, Roquebrune-sur-Argens, Fréjus, Saint-Raphaël. Tous les sommets ont été lus à la main sur les étiquettes des PDF (aucune donnée géoréférencée dans les fichiers), convertis des degrés-minutes au décimal, et contrôlés : aucun polygone auto-intersecté, et une surface par unité comprise entre 300 et 3 000 m² pour chacune. Sur la **carte n°38 (Ramatuelle, Bonne Terrasse, zone 11)**, les étiquettes de sommets sont inversées sur le PDF : les coordonnées ont été réattribuées aux sommets selon leur position (N, E, S, O), lecture confirmée. Détail des sources et des anomalies de lecture dans `data/SOURCES.md`.

La liste **reste à valider et le texte le dit** : sept numéros de cartes manquent (23 à 25, 27 à 30) et aucun périmètre n'a encore été confirmé par la DDTM 83. Chaque zone est rangée sous sa commune, la note « Information provisoire, en cours de validation avec la DDTM … » (drapeau `brouillon`) le dit en bas de la carte, et ce drapeau reste à `true` sur le 83 — ce qui, depuis la v2.33, a une conséquence précise sur les coordonnées (voir ci-dessous).

**État de la liste du Morbihan (v2.38, réduite en v2.50).** **8 zones sur 4 communes, pour 290 emplacements** : Lorient (Le Scorff — Pont Saint-Christophe, 50), Lanester (Le Scorff — Pont Saint-Christophe, 30 ; Le Plessis, 15), Riantec (Les Salles, 35 ; Les Deux Moulins, 30 ; Kerner, 20 ; Stervins, 60), Hœdic (Port La Croix, 50). Nicolas a transmis le 13 novembre 2026 la couche SIG de la DDTM 56, `N_ZONE_MOUILLAGE_INDIVID_S_056` (MapInfo, Lambert 93), qui couvre **tout le département** : 25 entités. Contrairement au Var, **aucun relevé manuel** : les géométries sont reprojetées telles quelles en WGS 84 (script conservé dans `Amidomar/Morbihan/conv.py` et `build.py`). Sur décision de Nicolas :
- **10 zones réservées à un usage particulier ne sont pas reprises** : 8 mouillages pour plongeurs du PNR du golfe (type « NUC », un emplacement de 315 m² chacun, à Larmor-Baden, Baden et Sarzeau), 1 zone pour vedettes à passagers (Hœdic, Anse du Port de l'Argol) et 1 zone pour club nautique (Erdeven, île de Roëlan). Aucune n'est donc dessinée en gris : la DDTM 56 n'a qu'une liste. **Confirmé par la DDTM 56 le 20/11/2026** : « ce ne sont pas des zones pour les particuliers ».
- **7 zones importées en v2.38 ont été retirées en v2.50**, sur les réponses de la DDTM 56 transmises par Nicolas le 20/11/2026 (la couche SIG n'est donc plus à jour sur ces points) :
  - **Le Palais** — Port Jean, Port Yorc'h, Port Guen, Port Fouquet (99 emplacements) : il n'existe plus de mouillage individuel au Palais, le secteur est passé en ZMEL (« Anse de Le Palais et La Coulisse », qui contenait déjà ces 4 zones). Rien ne change à l'écran : un clic y ouvrait déjà la modale ZMEL.
  - **Sauzon** — Ster Ouen (4) : la DDTM précise « idem pour tout Belle-Île ». Retrait déduit de cette réponse, validé par Nicolas.
  - **Gâvres** — Kersabu (15) : Gâvres figure parmi les secteurs où la DDTM ne délivre plus de mouillage individuel. Retrait déduit de cette réponse, validé par Nicolas.
  - **Ria d'Étel** — zone sans attribut (gid 241, ~15 500 m²) : elle passe en ZMEL au 1er janvier 2027. Retirée dès maintenant, à la demande de la DDTM et sur confirmation de Nicolas, bien qu'elle reste formellement en vigueur jusqu'au 31/12/2026.
- **Où la DDTM 56 délivre encore des AOT individuelles** (réponse du 20/11/2026) : secteurs de **Lorient, Lanester, Riantec et Hœdic** — exactement les 4 communes des 8 zones gardées. Elle n'en délivre plus dans le golfe du Morbihan, en baie de Quiberon, entre Quiberon et Carnac, ni sur les secteurs de Groix, Ploemeur, Larmor-Plage, Gâvres, Port-Louis. L'absence de zone dans ces secteurs est donc voulue, pas une lacune de la couche.
- Plus aucun **MultiPolygon** dans le fichier (c'était Le Palais — Port Jean) ; `zoneAOTauPoint` et `anneauxZone` continuent de les gérer, et le harnais garde le cas avec une zone fabriquée.
- Aucune des 8 zones gardées ne chevauche une ZMEL.
- Pas de secteurs : les zones sont listées par commune, d'ouest en est. La seule condition propre restante — longueur maximale de 10 m pour les navires de plaisance dans les 4 zones de Riantec, **toujours d'actualité selon la DDTM 56 (20/11/2026)** — est conservée dans la propriété `remarques` mais **pas affichée** zone par zone ; le texte `message_detail_zone` invite à se rapprocher de la DDTM pour connaître les conditions de la zone (la mention « mouillage avant-arrière », propre à Port Jean et Port Fouquet, en a été retirée en v2.50). Afficher la limite de 10 m sur les zones de Riantec serait une évolution à part, non faite (arbitrage de Nicolas, 20/11/2026). Textes de la fiche 56 rédigés sur le modèle du 83, à faire relire par la DDTM 56.

**Les zones sont désormais des polygones : `data/zones-aot.geojson`.** Les quatre sommets de chaque zone, donnés en degrés-minutes décimales sur les cartes PDF, ont été convertis en décimal et versés dans un GeoJSON. Ce fichier sert **deux fois** : il dessine la couche `zones_aot` sur la carte, et il alimente la liste du message DDTM. Les zones ne sont donc pas recopiées dans `data/ddtm-messages.json` — une zone est une géométrie, et la dupliquer en texte garantirait de voir les deux listes diverger. Le lien entre les deux fichiers est la propriété `ddtm` portée par chaque entité.

Trois conséquences pour l'usager :
- **La carte répond elle-même à la question.** Si le point cliqué tombe dans une zone, la carte de règle locale **passe au vert** : elle n'annonce plus une restriction mais une autorisation. Lui faire déduire d'une liste de noms s'il est au bon endroit, alors que la carte sait le calculer, serait lui laisser le travail que l'outil existe pour faire.

  *Pourquoi la carte change de couleur plutôt que de s'accompagner d'un second bloc (v2.24).* La première version ajoutait un bandeau vert au-dessus de la carte orange. L'usager lisait donc, l'un sous l'autre, « cet emplacement est autorisé » et « la DDTM ne délivre plus d'AOT en dehors de certaines zones » — à lui de faire la synthèse. Ce n'est pas une information de plus : c'est la **même** règle locale, dont la réponse change selon l'endroit. Une seule carte, deux états.

  Mise en page de l'état vert, alignée sur celle de l'orange : première ligne = titre, complément, puis le **nom de la zone entre parenthèses** (ses propres tirets le rendraient illisible accolé au complément) ; seconde ligne = la conséquence, « identifier les autres zones autorisées » ; et le bouton garde le libellé « Voir les zones » dans les deux états, l'action étant la même — ouvrir la liste. Seule la réponse change.

  Les textes de l'état « en zone » viennent du fichier de messages (`message_titre_zone`, `message_complement_zone`, `message_consequence_zone`, `message_detail_zone`), **pas du code** : « La DDTM du Var autorise… » est une phrase propre à un département, et la coder en dur obligerait à repasser par un développeur pour chaque DDTM qui rejoindra le dispositif. En l'absence de ces champs, une phrase neutre est utilisée.

  La zone occupée **sort de la liste** dépliable, dont le bouton propose « les autres zones autorisées » : y faire figurer celle où l'on se trouve déjà contredirait son libellé.
- **La liste est rangée Secteur → Commune → Zone (v2.37).** Demande de Nicolas après une maquette validée le 10 novembre 2026 (canvas « AMIDOMAR — Zones du Var par secteur ») : 57 zones à plat se lisaient mal.
  - **En tête, « Les plus proches de votre emplacement »** *(« … de votre point » jusqu'en v2.44)* : les `CONFIG.zonesProches` (3) zones les plus proches du point cliqué, avec leur commune et leur distance au bord du polygone (`distanceZone`, même approximation plate que le cadastre conchylicole ; « 180 m », « 1,6 km »). C'est ce que cherche l'usager qui explore sans mouillage : il clique là où il voudrait mouiller et voit d'abord ce qui est autorisé autour.
  - **Puis « Toutes les zones du Var »**, en `<details>` natifs, **tous repliés** (clavier et lecteur d'écran gérés par le navigateur) : le secteur affiche son étendue, son nombre de communes, de zones et d'emplacements (« Bandol → Le Lavandou · 7 communes · 29 zones · 1 025 emplacements ») ; chaque commune son nombre de zones et d'emplacements ; chaque zone son nom sans répéter la commune, puis « 30 emplacements, exposition ouest, profondeur 0 à 1 m ». Le total d'un groupe n'est donné que si toutes ses zones ont une capacité.
  - **Le secteur vient du numéro de carte DDTM**, lu dans le champ `source` de la zone (« carte n°6 »), comparé aux plages `secteurs` de la fiche DDTM dans `data/ddtm-messages.json` (83 : cartes 1 à 30 → « Secteur Ouest Var », 31 à 99 → « Secteur Est Var »). Rien n'est recopié dans le GeoJSON. Une zone sans numéro ou hors plage tombe sous « Autres zones » ; une fiche sans `secteurs` liste ses communes directement. Les cartes 27 à 30, non transmises, seraient rangées à l'ouest : limite à confirmer avec la DDTM 83.
  - **Communes d'ouest en est** (longitude la plus faible de leurs zones), zones dans l'ordre du GeoJSON.
  - **« emplacements » remplace « unités »**, mot déjà employé par le message « en zone » (« La capacité indiquée est le nombre d'emplacements »).
  - **Texte du Var** (fiche 83) : nouveau titre « La DDTM du Var délivre de nouvelles AOT de mouillage individuel uniquement dans les zones autorisées listées ci-dessous, et après vérification des disponibilités » ; le paragraphe « Zones connues à ce jour, sur 16 communes… » (et son pendant « Les autres zones connues… » en zone) est retiré, il doublait les comptes des secteurs et la note `brouillon`. Le libellé du titre de liste vient de `libelle_toutes_zones`.
- **Les noms de zone sont cliquables** et recadrent la carte dessus (`cadrerSurZone`), avec une marge à gauche pour que la zone ne se retrouve pas sous le popup. La liste reste ouverte : on passe d'une zone à l'autre sans tout rouvrir.
- **Les zones sont visibles** sur la carte, sous la case « Zones de mouillage autorisées (AOT) », dans le même orange que la carte de règle locale — c'est la même nature d'information.

**Contrôle de cohérence de la saisie.** Surface de chaque polygone rapportée à sa capacité : 937, 1 016, 863, 914 et 1 065 m² par mouillage. Cinq zones relevées séparément qui convergent toutes vers ~1 000 m² (soit un rayon d'évitage d'environ 18 m) : une erreur de chiffre sur une coordonnée aurait fait sortir l'une des cinq de cet intervalle. Ce contrôle ne remplace pas une validation par la DDTM 83, il écarte seulement la faute de frappe.

**Le test point-dans-zone réutilise `pointDansAnneau`**, écrit pour le cadastre conchylicole (§4.3ter). Une seconde implémentation avait été écrite puis retirée : les déclarations de fonction étant hissées, le doublon écrasait silencieusement l'originale et cassait **aussi** la détection des parcelles conchylicoles. Attrapé par le test d'exécution réelle, pas par le test de syntaxe. Seule différence à gérer : cette fonction attend des anneaux en « lat, lon » (ordre du WFS), le GeoJSON les donne en « lon, lat ».

**Secours hors ligne** volontairement **vide** (`SECOURS['data/ddtm-messages.json']`) : un message d'orientation périmé est pire que pas de message, et ce secours ne sert qu'à l'ouverture par double-clic.

#### Coordonnées retenues par une règle locale *(v2.33)*

> **v2.78 — règle renversée (décision de Nicolas, 16/12/2026).** Les coordonnées GPS sont de nouveau données partout en mer (hors arrêté de biotope et parcelle de cultures marines) : elles servent à la **poursuite d'occupation** du titulaire. La décision décrite ci-dessous (`coordonnees_hors_zone`, garde-fous `brouillon` et zones professionnelles) est conservée telle quelle, mais elle ferme désormais **la nouvelle demande** (bouton « Débuter ma demande » et sous-titre « Nouvelle demande d'occupation ? » absents), plus les coordonnées. Le paragraphe `#report-masque` n'est plus affiché. Le reste de cette section est gardé pour l'historique.

**Pourquoi.** Dans les Côtes-d'Armor, aucune nouvelle AOT de mouillage individuel n'est délivrée en dehors des ports et des ZMEL ; dans le Var, aucune en dehors des zones dédiées. Jusqu'ici la carte énonçait la règle (carte orange) mais proposait tout de même des coordonnées GPS à recopier : l'usager pouvait engager une démarche qui n'aboutirait pas. Depuis la v2.33, **la même règle locale retient les coordonnées** là où la DDTM ne délivre pas.

**Une seule règle, aucun cas par département dans le code.** La fiche DDTM de `data/ddtm-messages.json` porte un champ `coordonnees_hors_zone` : à `false`, les coordonnées ne s'affichent que si le point cliqué tombe dans une zone de `data/zones-aot.geojson` appartenant à cette DDTM **et ouverte à tous** (propriété `public` = `tous`). Absent ou `true` : comportement d'avant, coordonnées partout. Les Côtes-d'Armor n'ont aucune zone dans le GeoJSON — ports et ZMEL ont leur propre modale, sans coordonnées — donc les coordonnées n'y sont jamais proposées en mer ; le Var les propose dans ses 57 zones, le Morbihan dans ses 15 (v2.38). Un nouveau territoire qui rejoint le dispositif, c'est une ligne de fiche et des polygones, pas du code.

**Ce que voit l'usager.** Le bloc « À reporter dans le formulaire de demande » laisse la place à un paragraphe orange (`#report-masque`) qui dit pourquoi, avec le texte `message_hors_zone` de la fiche DDTM (à défaut, une phrase neutre nommant la DDTM). Le marqueur reste posé et tout le reste du popup est inchangé : la règle réoriente, elle ne ferme pas la carte. La barre réduite n'affiche pas non plus les coordonnées. La décision est prise **après** le rattachement départemental, jamais avant : pendant l'attente réseau, le bloc est visible avec le point, et c'est voulu — une panne ne doit pas le faire disparaître. Fonctions `decisionCoordonnees` et `masquerCoordonnees`.

**Quatre garde-fous**, arbitrés avec Nicolas le 2 novembre 2026 :
- **`brouillon: true` désactive le masquage.** Tant que la liste des zones d'une DDTM est en cours de constitution, retenir les coordonnées à Hyères parce que seules les zones du golfe sont saisies serait faux. La carte dit la règle sans encore en tirer la conséquence. **C'est l'état actuel du Var** : le masquage y est prêt mais inactif ; il s'activera en passant `brouillon` à `false`, quand la liste sera jugée complète. Dans les Côtes-d'Armor et, depuis la v2.38, dans le **Morbihan** (`brouillon: false`), il est **actif**.
- **(Retiré en v2.75 : la vue n'existe plus, la règle vaut pour tous ; le titulaire a ses coordonnées dans son arrêté.)** Avant : **l'entrée `?vue=existant` n'est pas concernée.** Le titulaire d'une AOT en cours a un emplacement légitime ; la règle porte sur les *nouvelles* demandes.
- **Département inconnu** (Shom injoignable, point au large sans terre à 10 km) : coordonnées affichées. Le masquage est un levier pédagogique, pas une interdiction, et une panne réseau ne bloque jamais le parcours.
- **Deux départements au plus petit rayon** : coordonnées affichées, avec les deux messages. L'usager a l'information pour juger ; retenir les coordonnées sur une inférence incertaine serait pire.

**Conséquence sur la marche à suivre** : l'étape « copier les coordonnées » reste affichée « en cours » quand elles sont retenues. C'est assumé — l'étape dit ce qu'il faudrait faire, le paragraphe dit pourquoi ce n'est pas possible ici.

#### Zones réservées uniquement aux professionnels *(v2.33)*

La DDTM du Var distingue deux listes de zones : celles ouvertes à tous, et des zones réservées uniquement aux professionnels, qu'elle appelle « zones tampon ». Chaque entité de `data/zones-aot.geojson` porte donc une propriété **`public`** : `tous` (défaut) ou `professionnels`. Lue à un seul endroit du code (`zoneReserveePro`), casse et espaces tolérés.

Pour un plaisancier, une zone réservée aux professionnels n'est pas une autorisation. Un clic dedans donne un **troisième état** de la carte de règle locale — ni orange (hors zone), ni verte (autorisée) : fond gris `#f1f1f1` et cadre orange (`env-carte--ddtm-pro`), titre « Cet emplacement est dans une zone réservée uniquement aux professionnels », textes lus dans les champs `*_zone_pro` de la fiche DDTM (repli sur une phrase neutre), **et pas de coordonnées** (même mécanisme que ci-dessus). Sur la carte, ces zones sont dessinées en **gris** `#6a6a6a` au lieu de l'orange (expression `couleurExpr` de la couche `zones_aot`). Dans la liste « Voir les zones », elles restent listées — les cacher les ferait passer pour libres — avec la mention « réservée uniquement aux professionnels ». Le libellé « zone tampon » reste un terme interne de la DDTM : l'usager lit toujours « réservée uniquement aux professionnels ».

Aucune zone de ce type n'est saisie à ce jour : le mécanisme est en place pour la première que la DDTM 83 transmettra.

### 4.4quater Dégagement du point cliqué sous le popup *(v2.22)*

Le popup est à position fixe, en bas à gauche (§2). Un clic qui tombe dessous place le marqueur sous le panneau : l'usager ne voit plus l'emplacement qu'il vient de choisir, au moment précis où le panneau lui en parle. C'est l'angle mort que la v2.21 avait assumé en déplaçant le popup du centre vers le bas-gauche.

`degagerPointSousPopup` compare la position écran du marqueur au rectangle du popup et, s'il est recouvert, fait glisser la **carte** (`map.panBy`) — pas le popup. Déplacer le panneau du côté opposé au clic marcherait aussi, mais un panneau qui saute d'un bord à l'autre entre deux clics désoriente, surtout quand on compare deux emplacements voisins ; déplacer la carte garde l'interface immobile et le marqueur dans son contexte géographique.

Le glissement est **horizontal** par défaut (le point sort par la droite du popup), ce qui préserve la latitude et donc la lecture de la côte. Il devient **vertical** quand il ne reste pas assez de place à droite — cas des fenêtres sous 700 px, où le popup occupe toute la largeur. Marge de 24 px. Aucune animation si le point n'est pas masqué, et durée nulle si le système demande de réduire les animations (`prefers-reduced-motion`).

Appelé **deux fois** : dès la pose du marqueur, pour que le point soit visible tout de suite plutôt qu'au bout d'une seconde d'attente réseau ; puis après l'affichage des cartes, car le popup grandit vers le haut (il est ancré en bas) et peut recouvrir à nouveau un point dégagé verticalement. Sans effet dans le cas courant, le dégagement ayant été horizontal.

### 4.4quinquies Profondeur au point *(v2.29)*

**Ce que l'usager voit.** Une carte sable, **première du contexte environnemental**, juste avant « Nature du fond » : les deux décrivent le même point, et c'est la profondeur qui dimensionne la chaîne. Elle s'affiche **toujours** — une profondeur n'est jamais une simple bonne nouvelle, elle est le chiffre dont dépend le rayon d'évitage, donc la règle v2.19 (« une information absente n'affiche rien ») ne s'y applique pas.

**Les deux bornes de la marée, pas la seule sonde.** La sonde est rapportée au zéro hydrographique ; le champ d'évitage demande une colonne à marée haute. Affichés côte à côte sans lien, ce sont deux nombres distants du marnage pour le même point, et rien ne dit à l'usager qu'ils parlent du même endroit. La carte annonce donc « **Profondeur : 13,7 à 19,1 m selon la marée** », au dixième comme le champ, et le détail nomme la valeur haute comme étant celle qui sert au calcul.

> **En Méditerranée, pas de fourchette.** La référence verticale d'EMODnet y est le **niveau moyen** et non les plus basses mers, et le marnage est négligeable : « au plus bas de la marée » y serait faux. La bascule se fait sur `port.ref === 'PMVE-PBMA'`, le même test que la note du §4.2. Troisième cas, distinct : **aucun port de référence disponible** — un seul nombre également, mais le texte dit que la pleine mer n'a pas pu être estimée, au lieu d'affirmer que la marée ne change rien.

**Le millésime s'affiche toujours, sans seuil** *(décision de Nicolas, 26/10/2026)*. « Sondé en 2013 au lidar » et « sondé en 1898 au plomb de sonde » se passent de commentaire : la technique raconte l'histoire mieux qu'une année comparée à un seuil, et un seuil serait une règle de plus à tenir.

**La technique de sondage vient de `tecsou`, pas de `instrument`** *(v2.29, après relecture de Nicolas)*. `tecsou` est un vocabulaire contrôlé du Shom, combinable par « | » ; `TECHNIQUES_SONDAGE` ne retient que la **première** technique citée, la principale, et la rend par un libellé court **préposition comprise** (« au plomb de sonde », « au sondeur multifaisceaux », « au lidar ») pour éviter les accords hasardeux. Même principe que `NATURES_FOND` : un code inconnu n'affiche **rien** plutôt qu'un terme incompréhensible. Le champ `instrument` est volontairement ignoré — il porte le modèle de l'appareil, sans accents (« sondeur multifaisceaux simrad em2040 »), sans intérêt pour un plaisancier.

**Sources, et pourquoi deux.**
- **La valeur** vient d'EMODnet Bathymetry (`depth_sample`). C'est la seule profondeur interrogeable au point, et la grille européenne diffuse les levés du Shom : les valeurs marines portent `reference.organisation_id = 540`, l'EDMO du Shom. Le WMS « MNT » du Shom n'est pas interrogeable au point et il n'existe pas de WCS — vérifié les 25/09, 12/10 et 15/10/2026, voir `data/SOURCES.md` §5.
- **Le millésime** vient du Shom, couches WFS « Levés bathymétriques », découpées en **quatre périodes** donc interrogées toutes les quatre. La jointure se fait sur `id_md`, qui contient l'identifiant renvoyé par EMODnet ; à défaut, on retient le levé le plus récent couvrant le point. Délai borné par `CONFIG.delaiLevesBathy` (4 000 ms ; 31 à 89 ms observés).

> **Piège à ne pas rouvrir** : l'identifiant de levé **ne porte pas l'année**. `S199206700` a pour dates réelles 19900512 → 19910531, soit un levé de 1990-1991. Seuls `sursta` et `surend` font foi.

**Trois issues, distinctes.** Service muet → carte grise « Profondeur : vérification impossible ». A répondu mais pas de profondeur marine ici (valeur positive sans `reference`) → carte grise « Profondeur : non renseignée ici ». Sinon la profondeur. Les deux premières ne se confondent pas : « aucun levé ici » est une information, « le service n'a pas répondu » n'en est pas une.

**Fond découvrant.** Une valeur positive *avec* provenance marine désigne l'estran. La carte dit alors « Fond découvrant : 0 à 4,2 m selon la marée » et le détail prévient que le navire se posera : c'est l'information utile, pas la hauteur du caillou.

**Une seule interrogation par clic.** `interrogerProfondeur()` est lancée une fois au traitement du clic ; la même promesse alimente l'estimation de colonne d'eau (§4.2) **et** le peloton `Promise.all` des zonages. `chargerPortsRAM()` sort donc de sa condition « AOT à moins de 100 m », la borne haute étant désormais nécessaire à l'affichage.

### 4.5 État des sources cartographiques
Panneau « Couches » (bouton pile, en haut à droite, depuis la v2.52 ; bandeau « Couches affichées » auparavant) avec icônes:

| Icône | Signification |
|-------|---------------|
| ✓ | Source joignable et chargée |
| ✗ | Source injoignable depuis ce navigateur |
| ○ | Fichier local présent mais vide — à compléter |
| ≈ | Données de secours (page ouverte en local via `file://`) |

Les couches marquées **« À venir »** (voir §5) n'affichent aucune de ces icônes : leur case à cocher est grisée et désactivée, et aucune requête n'est faite pour elles tant qu'aucune source interrogeable n'est disponible.

### 4.6 Recherche par coordonnées GPS *(v2.25)*

#### Pourquoi un seul champ, et non deux
Le champ accepte à la fois les libellés de lieu (commune, lieu-dit) et les coordonnées. Deux champs auraient obligé l'usager à classer sa saisie **avant** de taper : se tromper de champ ne renvoie alors aucun résultat, sans rien dire du pourquoi — l'échec le plus difficile à récupérer. Ici la machine tranche seule, ce qu'elle peut faire sans ambiguïté : `43.267710, 6.622611` n'est pas un nom de commune.

#### Mise en œuvre — un provider ajouté, aucun code de la librairie modifié
Le champ est celui de carte-facile (`CarteFacile.SearchControl`, voir `vendor/VERSIONS.txt`). Ce contrôle accepte une liste de **providers** interrogés en parallèle, chacun disposant de son propre quota de résultats (`maxResults`, 5 par défaut) :

```js
map.addControl(new CarteFacile.SearchControl({
  providers: [GpsGeocoder, CarteFacile.GeopfGeocoder]
}), 'top-left');
```

`GpsGeocoder` est placé **en premier** : les entrées étant empilées dans l'ordre des providers, le point GPS arrive en tête de la liste déroulante. Aucun résultat « commune / lieu-dit » de la Géoplateforme n'est perdu au passage, et la librairie vendorisée n'est pas touchée (elle reste remplaçable par `npm install carte-facile`).

#### Formats acceptés
| Format | Exemple | Pourquoi |
|--------|---------|----------|
| Degrés décimaux | `43.267710, 6.622611` | Format des formulaires DN et de Grist |
| Virgule décimale, séparateur virgule | `43,267710, 6,622611` | Ce que donne un copier-coller depuis Excel ou Grist |
| Virgule décimale, séparateur espace ou `;` | `43,267710 6,622611` | Copie de deux cellules voisines, le cas le plus courant chez un instructeur *(v2.31)* |
| Séparateur espace ou `;` | `43.267710 6.622611` | Tolérance de saisie |
| Hémisphères en suffixe | `43,2677N 6,6226E` | Les lettres séparent les deux coordonnées à elles seules *(v2.31)* |
| Degrés-minutes décimales | `43°16.063'N 6°37.357'E` | Cartes marines, arrêtés, GPS de bord |
| Degrés-minutes-secondes | `43°16'03.8"N 6°37'21.4"E` | Variante rencontrée dans les arrêtés |

Les hémisphères `N/S` et `E/W/O` sont acceptés en suffixe et donnent le signe ; sans eux, le signe est celui du nombre.

#### Règle de lecture de la virgule *(v2.31)*
Dans une saisie GPS, la virgule a deux rôles incompatibles : **séparateur décimal** à la française (`43,267710`, ce que produisent un téléphone, Excel et Grist en locale FR) et **séparateur entre latitude et longitude** (`43.267710, 6.622611`). Refuser toute virgule serait de la friction pure pour un plaisancier ou un instructeur français ; la deviner, c'est risquer de poser le point à des centaines de kilomètres du mouillage sans le dire. La virgule est donc lue comme décimale dans les trois cas où c'est la **seule** lecture possible :

| Cas | Exemple | Pourquoi la lecture est certaine |
|-----|---------|----------------------------------|
| La saisie contient un `°` | `43°16,063'N` | Le format est nautique : toute virgule entre deux chiffres y est forcément décimale |
| Un autre séparateur sépare déjà les deux coordonnées | `43,267710 6,622611`, `43,267710; 6,622611`, `43,2677N 6,6226E` | L'espace, le `;` ou la lettre d'hémisphère joue déjà le rôle de séparateur ; les virgules restantes ne peuvent être que décimales |
| Quatre groupes d'entiers séparés par des virgules | `43,267710, 6,622611` | Deux paires à virgule décimale, aucune autre lecture possible |

Les espaces qui entourent une virgule ou un `;` sont retirés avant d'y chercher un séparateur : sans cela, l'espace de `43,26, 6,62` ferait croire que les deux coordonnées sont déjà séparées.

**Le cas indécidable est refusé, pas deviné.** Deux ou trois entiers séparés par des seules virgules, sans aucun point : `43,16` se lit 43.16 aussi bien que 43 / 16, et il en va de même de `44,1`, `-1,16` ou `43, 6`. Aucun point n'est proposé ; le déroulant montre les deux lectures et le format qui lève le doute.

Conséquence assumée : une paire de **degrés entiers** (`43, 6`) n'est plus acceptée telle quelle. Un degré vaut environ 111 km de côté — une précision sans usage pour un mouillage — et l'usager est invité à écrire `43.0, 6.0` s'il la voulait vraiment.

Avant la v2.31, `43,16` était accepté **en silence** comme le couple 43 / 16, et le sous-titre de l'entrée en affichait l'équivalent nautique `43°16.000'N` — soit exactement la lecture degrés-minutes que la saisie n'avait pas voulu dire. Un point pouvait ainsi se poser à plusieurs centaines de kilomètres du mouillage sans que rien ne le signale, et les saisies à virgule séparées par un espace ou un `;` — les plus fréquentes dans un copier-coller de deux cellules — étaient refusées alors que leur lecture ne faisait aucun doute.

#### Garde-fou sur l'inversion latitude / longitude
C'est l'erreur la plus courante sur des coordonnées recopiées. Si le couple saisi tombe **hors** de l'emprise France métropolitaine (`EMPRISE_FR` : 41,0–51,6 N / −5,6–9,8 E, Corse comprise) mais que le couple **inversé** y tombe, le point est corrigé et le résultat le dit : « Latitude et longitude semblaient inversées : remises dans l'ordre ». Un point réellement hors emprise reste accepté sans correction. `EMPRISE_FR` est à élargir si l'expérimentation gagne l'outre-mer.

#### Ce qui s'affiche dans la liste déroulante
- **Coordonnées reconnues** → une entrée épinglée, `Point GPS — 43.267710, 6.622611`, avec le format nautique correspondant en sous-titre (ou le message d'inversion le cas échéant). Rien ne bouge sur la carte avant que l'usager ne sélectionne l'entrée : il valide d'abord l'interprétation qui en est faite.
- **Saisie faite de chiffres et de signes de coordonnées mais non interprétable** (ex. `43.26`) → une entrée d'aide donnant le format attendu, plutôt qu'un déroulant vide. Son libellé **reprend la saisie telle quelle** : le contrôle recopiant le libellé dans le champ quand on sélectionne une entrée, cliquer sur cette aide laisse la saisie intacte au lieu de l'effacer.
- **Virgule indécidable** (`43,16`) *(v2.31)* → **aucune** entrée « Point GPS » : une entrée d'aide « **Écrivez 43.16 ou 43 16 — virgule ambiguë** ». Les deux lectures sont calculées depuis la saisie et données **déjà corrigées** : `43.16` et `43 16` sont l'une et l'autre des saisies que le parseur accepte, l'usager n'a qu'à recopier celle qu'il visait. Même mécanique de libellé que l'aide au format : la saisie reste dans le champ si l'on clique dessus.
  - **Le sous-titre du déroulant est tronqué au-delà d'environ 40 caractères**, comme le placeholder l'est au-delà de 32. Une consigne plus explicite (« écrivez la décimale avec un point : 43.267710, 6.622611 ») s'affichait « Virgule ambiguë — écri… » : l'usager lisait le diagnostic et perdait la solution. Mesuré au rendu le 26/10/2026 ; toute reformulation de ce message doit être revérifiée dans le déroulant, pas seulement dans le code.
- **Texte non numérique** (`Saint-Tropez`, `Le Pradic`) → le provider GPS ne renvoie rien et laisse la place à la Géoplateforme.

#### Sélection d'un point : le clic carte est rejoué
`onSelect` centre la carte (`jumpTo`, **zoom minimum : échelle « 1 km »**, voir plus bas), attend que la carte soit peinte, puis **rejoue le clic** à cet endroit :

```js
map.fire('click', { lngLat, point: map.project(lngLat), originalEvent: null });
```

L'usager obtient donc d'emblée tout ce qu'un clic produit : terre/eau et arbitrage Shom (§4.4), cultures marines et APB (§4.1.c, c bis), zones protégées et nature du fond (§4.3, §4.4bis), règles locales et zone autorisée (§4.4ter), mouillages voisins et rayon d'évitage (§4.2), coordonnées reportables (§4.0 C5). Les écouteurs de couche (port, ZMEL) répondent également, comme à la souris.

Le corps du gestionnaire de clic a été extrait dans une fonction nommée, `traiterPointCarte(lngLat, point)`, appelée par `map.on('click', …)` comme par la recherche : **un seul chemin de code**, donc aucune divergence possible entre les deux gestes. La fonctionnalité est le symétrique de l'étape 4 de la marche à suivre, où l'usager **copie** des coordonnées vers son formulaire ; elle sert surtout aux instructeurs DDTM, qui disposent d'une coordonnée (Ad'hoc, arrêté, signalement) et veulent savoir ce qu'il y a à cet endroit.

**Attente avant le clic rejoué** *(corrigée en v2.25.2)* — `attendreCartePeinte()` attend l'événement **`idle`** de MapLibre, qui garantit « plus de transition de caméra, toutes les tuiles chargées, tous les fondus terminés », et vérifie au passage que la carte fantôme (§4.4.1) a suivi, puisque `estSurLEau` la lit. Plafond de 6 s ; au-delà le clic part quand même, et `estSurLEau` renvoie alors `null` (« on ne sait pas »), cas non bloquant déjà prévu. Si la caméra ne bouge pas (point déjà à l'écran au même zoom), l'attente est **sautée** : aucun `idle` ne serait émis et on paierait le plafond pour rien.

> **Pourquoi pas un simple `isMoving()` + `areTilesLoaded()`** — c'était la première version, et elle était fausse. `jumpTo` est instantané, donc `isMoving()` est faux immédiatement, et `areTilesLoaded()` parle des **tuiles**, pas des couches GeoJSON du projet. En arrivant de loin, le clic partait sur un cadrage pas encore peint et `queryRenderedFeatures` ne trouvait rien : une coordonnée saisie sur un port ouvrait le popup de coordonnées au lieu de la modale du port, alors qu'un vrai clic au même endroit l'ouvrait. Le défaut est invisible en harnais headless (sans fond de carte, les deux gestes partent en branche « à terre » avant d'atteindre `queryRenderedFeatures`) : il n'a été vu qu'en conditions réelles, sur la version publiée. Voir TESTS_FONCTIONNELS.md §10.10 et §10.12.

**Niveau de zoom à l'arrivée** *(v2.25.3, plancher relevé en v2.60)* — `Math.max(map.getZoom(), zoomEchelleUnKm(lat))` : on arrive au cadrage où l'échelle en bas à droite affiche **« 1 km »** (zoom ≈ 12,2 à 12,3 : 12,33 à 43° N, 12,21 à 47,7° N, 12,16 à 49,5° N). Le zoom est **calculé selon la latitude** du point, car la taille d'un pixel au sol varie avec elle : un zoom fixe réglé pour le Var afficherait « 500 m » dans les Côtes-d'Armor. Formule de MapLibre (tuiles de 512 px) : mètres par pixel = 40 075 016,686 × cos(lat) / (512 × 2^zoom) ; on vise 1 km sur 90 px, sous les 100 px de largeur maximale de l'échelle, pour que son arrondi tombe toujours sur 1 km. En v2.60 (demande de Nicolas, 09/12/2026), le plancher à 14 (échelle « 300 m ») restait trop zoomé pour se repérer. Historique :  Le plancher était à 16 : en venant de la vue France (zoom 5), le point arrivait sur un cadrage si serré qu'il ne restait plus de littoral pour se repérer, le popup et le panneau de légende occupant déjà une bonne part de l'écran. À 14, le golfe entier est lisible. Un **plancher** plutôt qu'un zoom fixe : qui était déjà plus près garde son échelle, ce qui sert à un instructeur vérifiant plusieurs coordonnées à la suite (choix reconfirmé par Nicolas le 09/12/2026).

> À ne pas confondre avec le plafond `maxZoom: 16` du `fitBounds` qui recadre sur une zone AOT cliquée depuis le bloc de règles locales (§4.4ter) : là c'est un **maximum**, ici un **minimum**. Avoir pris l'un pour l'autre est précisément l'erreur de la v2.25.

#### Signalement des deux possibilités à l'usager
Le label du `SearchControl` est **masqué visuellement** (`clip: rect(0,0,0,0)` dans `carte-facile.css`) et un contrôle flottant au-dessus de la carte n'offre pas de place pour un texte d'aide sous le champ : le `fr-hint-text` du DSFR n'est pas applicable ici. Trois signaux le remplacent :
1. le **placeholder** — « Lieu ou Coordonnées GPS » depuis la **v2.36** (auparavant « Commune, lieu-dit ou coordonnées »). La limite de 32 caractères est conservée par prudence : le champ ne fait plus 280 px mais il se réduit sur petit écran (voir ci-dessous) ;
2. l'**étape 1 de la marche à suivre**, qui porte l'exemple chiffré ;
3. l'**entrée d'aide au format** dans le déroulant, affichée au moment exact où l'usager tâtonne.

Le contrôle n'ouvre pas de déroulant champ vide (`minChars: 3`) : il n'y a donc pas de suggestions au focus.

#### Présentation du champ — alignée sur cartes.gouv.fr *(v2.36)*
Mesures relevées le 6 novembre 2026 sur cartes.gouv.fr/explorer-les-cartes (barre de recherche DSFR `fr-search-bar`, grande taille), reprises par surcharge CSS dans `index.html` — `vendor/carte-facile.css` n'est pas modifié :

| Élément | Valeur |
|---|---|
| Hauteur | 48 px (champ et bouton) |
| Largeur | 545 px ; réduite à `100vw − 312 px` (`− 288 px` sous 1 100 px) pour ne jamais passer sous la colonne de droite, plancher 240 px |
| Champ | fond `#EEEEEE`, coins supérieurs arrondis 4 px, trait bas 2 px Bleu France `#000091` (`box-shadow: inset 0 -2px 0 0`) |
| Texte | Marianne 16 px / 24 px, `#3A3A3A` ; placeholder `#666`, italique |
| Bouton | carré 48 × 48, fond `#000091` (survol `#1212ff`), loupe 24 px `#F5F5FE`, coin supérieur droit arrondi 4 px |
| Focus | anneau DSFR 2 px `#0a76f6` sur le champ et le bouton |

Le bouton ✕ d'effacement reste à l'intérieur du champ, à droite. Le déroulant de résultats n'est pas restylé.

### 4.7 Fond de carte *(v2.36 ; bouton « Fond de carte » depuis la v2.52)*

**Ce que voit l'usager** — voir §2 : le bouton « Fond de carte » (picto carte, en haut à droite) ouvre un panneau listant les deux fonds, une ligne chacun : vignette de 48 px, nom, coche ✓ et cadre Bleu France sur le fond actif. Groupe de boutons radio (`role="radiogroup"`, `role="radio"`, `aria-checked`) : Tab entre sur le fond actif, les flèches passent d'un fond à l'autre. *(v2.36 à v2.51 : deux vignettes côte à côte en bas de « Couches affichées ».)*

**Fond à l'ouverture** *(v2.51, demande de Nicolas du 27/11/2026)* — la carte s'ouvre sur **Aérienne** (constante `FOND_DEFAUT`, qui fixe à la fois le style de départ de la carte et le fond coché). La photo aide le plaisancier à reconnaître son mouillage (côte, roches, bateaux). Rien d'autre ne change : `sourcesFond` relève au démarrage les sources du fond affiché (`Ortho IGN`, `plan_ign`), la détection terre / mer lit toujours la carte fantôme sur Simple. **Limite constatée le 27/11/2026** : au large, hors de l'emprise des prises de vue IGN (vers 15 km de la côte, ex. 47.62, -3.80 au zoom 14), le serveur renvoie des tuiles **blanches** — la mer y paraît blanche. Sans effet sur les mouillages, tous près de la côte ; l'usager peut repasser en Simple. Libellés lus dans le style lui-même (`metadata.fr.name`), vignettes `CarteFacile.mapThumbnails`.

**Pourquoi le `MapSelectorControl` de carte-facile a été retiré** — en plus du regroupement demandé (tout ce qui règle l'affichage au même endroit), le contrôle d'origine appelait `map.setStyle(style)` sans précaution. Constaté le 6 novembre 2026 sur la version publiée (v2.35) : passer en Aérienne faisait tomber le style de 321 à 155 couches et de 19 à 2 sources — **toutes les couches AMIDOMAR disparaissaient** (AOT, ports, ZMEL, zonages, cercle d'évitage) jusqu'au rechargement de la page, et revenir en Simple ne les rendait pas.

**Méthode** — `changerFond(cle)` appelle `map.setStyle(CarteFacile.mapStyles[cle], { transformStyle })`. La fonction `transformStyle` reçoit le style sortant et le style entrant ; elle reprend du style sortant :
- toutes les sources qui ne sont **pas** dans `sourcesFond` (le relevé des sources du fond fait au démarrage, cf. §10) ;
- les couches qui s'appuient sur ces sources, **dans leur ordre**, reposées par-dessus le nouveau fond.

Visibilité, filtres et données GeoJSON du moment font partie du style sérialisé : ils sont conservés. `sourcesFond` est ensuite remplacé par les sources du nouveau fond seul, pour que l'alerte « Fond de carte indisponible » ne compte que les échecs du fond affiché. Un clic avant la fin du démarrage (`sourcesFond` encore nul) est ignoré : on ne saurait pas encore distinguer le fond de nos couches.

La **carte fantôme** de détection terre/mer (§4.4) n'est pas concernée : elle reste en permanence sur le fond Simple.

### 4.8 Bouton « Commencer une première demande pour cet emplacement » *(v2.45)*

**Le besoin** — l'usager recopiait à la main dans DN ce que la carte lui donne ; avec le chantier Natura 2000, cela ferait 4 à 5 valeurs. Le bouton ouvre la démarche **déjà remplie** (validé par Nicolas le 19/11/2026, étude « Carte vers DN » du 17/11/2026, option A).

**Mécanisme** — fonction de préremplissage de Démarches Numériques par **lien** : `https://demarche.numerique.gouv.fr/commencer/<nom-de-la-démarche>?champ_<id>=<valeur>&…`. Ouvrir le lien crée un brouillon prérempli, que DN rattache au compte de l'usager quand il se connecte (ou crée son compte). Aucun serveur, aucune clé : l'adresse est construite dans le navigateur, **au clic** (le rayon d'évitage peut être calculé après l'ouverture du panneau). Ouverture en nouvel onglet (`target="_blank"`, `rel="noopener"`), nécessaire aussi dans l'iframe d'amidomar.beta.gouv.fr.

**Valeurs envoyées** — chacune seulement si elle est sûre ; sinon le champ reste vide et l'usager le remplit :

| Valeur | Quand | Format envoyé |
|---|---|---|
| Coordonnées GPS | toujours (le bouton est dans le bloc « À reporter », absent quand une règle locale retient les coordonnées, sur terre, port, ZMEL, cultures marines, APB) | `lat, lng`, 6 décimales, comme affiché |
| Département | un seul département au rattachement (§4.4ter) ; deux à égalité → rien | code, ex. `83` |
| Commune | point **dans une zone de mouillage autorisée** de la carte (Var, Morbihan) — arbitrage de Nicolas du 19/11/2026 : pas de nouvelle source | `[code postal, code INSEE]` (exigé par DN), table `DN_PREREMPLISSAGE.communes` relevée sur geo.api.gouv.fr le 19/11/2026 (Le Palais, Sauzon et Gâvres retirés en v2.50, avec leurs zones) ; commune absente de la table → rien |
| Lieu-dit | même condition | `lieu` de la zone, ex. « La Bouillabaisse » |
| Natura 2000 | API Carto (ou son repli) a répondu : site trouvé → `true` + nom(s) ; vérifié vide → `false`. Service injoignable → **rien** (jamais « non » par défaut) | `true` / `false` ; *(v2.83)* noms dans le champ « Nom du ou des sites Natura 2000 », séparés par « ; » (certains noms contiennent une virgule) |
| Rayon d'évitage | calcul fait dans la carte (mouillage existant à moins de 100 m **et** longueur + colonne saisies, §4.2) | mètres entiers |
| Nature du fond | *(v2.84)* le Shom répond : correspondance par **code**, voir le tableau ci-dessous ; une ou deux options (« Sable », « Vase », « Roche »), graviers seuls → rien. *(v2.81)* S'y ajoutent « Herbier (posidonie, zostère) » et « Maërl » quand l'OFB en connaît un **au point exact** (à 50 m seulement : rien, cela ne dit pas le fond sous le mouillage) ; jamais la matte morte. Pour la part du Shom, même règle que la passe « contexte » de la base (arbitrages des 17/11 et 17/12/2026) | libellé exact de l'option DN |
| Herbier ou maërl à moins de 50 m *(v2.80)* | un herbier ou un fond de maërl est connu de l'OFB à moins de 50 m (une seule des deux couches suffit, même si l'autre est muette) → « Oui ». Rien de connu ou service muet → **rien**, et **jamais « Non »** : l'inventaire n'est pas opposable, et un « Non » à tort ferait sauter la description des incidences (besoin validé par Nicolas le 17/12/2026). Même méthode que la base des AOT | `Oui`, libellé exact de l'option DN (choix simple) |

**Nature du fond : code Shom → options cochées** *(v2.84, validé par Nicolas le 17/12/2026)* :

| Options cochées | Codes Shom |
|---|---|
| Sable | NFS, NFSF, NFSG, NFGS, NFSFG |
| Vase | NFV, NFGV, NFVG |
| Sable **et** Vase | NFSV, NFSFV, NFVS, NFVSF, NFSGV, NFSSi, NFSFSi |
| Sable **et** Roche | NFCS, NFSC, NFSFC |
| Roche | NFRoche, NFC, NFCG, NFGC, NFCV |
| aucune | NFG |

**Jamais dans le lien** : longueur ou immatriculation du navire, colonne d'eau saisie, ni rien qui désigne l'usager. Le lien contient la position du mouillage souhaité, comme le bouton « Copier ».

**Quand le bouton est caché** — tant que `DN_PREREMPLISSAGE.demarche` ou la clé du champ GPS est vide (état livré en v2.45 : les clés DN ne sont pas encore relevées) ; pendant les vérifications du point (un lien partirait à moitié vide) ; dans la vue `?vue=existant` (pas une première demande) ; après « Effacer le point ».

**Configuration** — bloc `DN_PREREMPLISSAGE` (§6). Les clés `champ_…` se relèvent sur la page `/preremplir/<nom>` de la démarche (option « opendata » activée côté DN). **Piège** : un champ DN supprimé puis recréé change de clé, et DN ignore alors la valeur **sans message** ; une valeur hors liste ou hors bornes est ignorée de même. Dans un choix multiple, **une seule** valeur inconnue fait refuser tout le tableau *(constaté le 17/12/2026)*. Après toute retouche du formulaire DN, revérifier le lien (TESTS_FONCTIONNELS.md §23.6).

**Limites** — l'usager peut modifier les valeurs préremplies (c'est sa déclaration) ; les brouillons d'une démarche en mode test sont supprimés à chaque retouche du formulaire DN.

---

### 4.9 Boutons de carte façon cartes.gouv.fr *(v2.52)*

**Ce que voit l'usager** — voir §2 (tableau des boutons).

**Pourquoi** — décision de Nicolas du 27/11/2026 : l'usager retrouve les repères de la carte de l'État (mêmes boutons, mêmes pictos, mêmes panneaux) sans réapprendre une interface. Option écartée : embarquer les extensions Géoplateforme de cartes.gouv.fr, prévues pour OpenLayers (autre bibliothèque de carte), donc une dépendance lourde.

**Mise en œuvre** — les boutons sont dessinés dans `index.html` (classe `.amd-btn`, fonctions `boutonCarte`, `controleCarte`) plutôt que restylés depuis ceux de MapLibre : un seul gabarit pour tous. Ils sont posés dans les coins de MapLibre (`top-left`, `top-right`, `bottom-right`, `bottom-left`). Zoom : `map.zoomIn()` / `map.zoomOut()`. Plein écran : `document.documentElement.requestFullscreen()` — la page entière et non la seule carte, parce que le panneau du point et les fenêtres sont posés hors de la carte. Panneaux : `panneauCarte`, `basculerPanneau`, `placerPanneau`. Sur téléphone, `placerOutilsCarte` déplace le bouton des territoires et la colonne plein écran / zoom dans la colonne de droite (mêmes éléments, mêmes écouteurs). L'attribution court sur toute la largeur du bas de la carte : sa hauteur réelle est mesurée (`suivreAttribution`) pour poser le bouton des territoires au-dessus. La recherche ne réserve plus la place d'une colonne de droite : `min(545 px, 100vw − 140 px)` sur ordinateur, `100vw − 116 px` sur téléphone.

**Mesures relevées sur cartes.gouv.fr** (27/11/2026) : boutons 48 × 48, fond `#FFFFFF`, picto `#000091`, coins 4 px, ombre `0 1px 3px rgba(0,0,18,.16)` ; bouton actif `#000091`, picto `#F5F5FE` ; en-tête de panneau 48 px, `#E3E3FD`, titre 16 px `#000091` ; ombre de panneau `0 3px 9px rgba(0,0,18,.16)`.

### 4.10 Sélecteur de territoires *(v2.52)*

**Ce que voit l'usager** — le bouton France (en bas à gauche) ouvre une grille de 8 territoires, chacun avec sa silhouette : France hexagonale, Corse, Guadeloupe, Martinique, Guyane, La Réunion, Saint-Pierre-et-Miquelon, Mayotte. Un clic recadre la carte sur le territoire et referme le panneau.

**Outre-mer** — décision de Nicolas du 27/11/2026 : au clic sur un territoire d'outre-mer, la carte se recadre **et** affiche, sous la recherche, le message « 🚧 En construction : AMIDOMAR n'est pas encore disponible dans ce territoire. » (bord orange `#B34000`, refermable par sa croix). Pas de message pour la France hexagonale ni pour la Corse ; choisir l'un d'eux efface le message. Raison : les couches propres d'AMIDOMAR (AOT, ZMEL, ports, règles locales DDTM) ne couvrent que les départements pilotes, et la couverture outre-mer des autres couches n'a pas été vérifiée. Ce message remplace la mention « départements pilotes » proposée au départ.

**Territoires retenus** — ceux où le domaine public maritime relève de l'État. Écartés : Polynésie française, Nouvelle-Calédonie, Wallis-et-Futuna (compétence propre de ces collectivités) ; Saint-Barthélemy et Saint-Martin non retenus faute de vérification.

**Silhouettes et recadrage** — contours IGN **Admin Express COG 2018** (Licence ouverte) : départements via le jeu `france-geojson` (version avec outre-mer), Saint-Pierre-et-Miquelon via geo.api.gouv.fr (contours des communes). Simplifiés (Douglas-Peucker) pour une vignette de 40 px, îlots invisibles retirés, et recopiés dans `index.html` (constante `TERRITOIRES`, environ 20 ko) : aucun appel réseau. L'emprise de chaque territoire (`bbox`) sert au recadrage (`map.fitBounds`, marge 40 px). Le picto du bouton est la silhouette de la France hexagonale en contour. Script de génération conservé hors dépôt (scratchpad de la session du 27/11/2026) ; à refaire si un contour change.

## 5. Couches cartographiques

### 5.0 Lisibilité sur la photo aérienne *(v2.53)*

Audit d'accessibilité demandé par Nicolas le 27/11/2026, confié à un agent indépendant (WCAG 2.2, simulation des trois daltonismes), après le passage au fond Aérienne par défaut (v2.51). Quatre recommandations retenues par Nicolas :

| Élément | Avant | Après | Pourquoi |
|---|---|---|---|
| Ordre de dessin | Mouillages existants, ports et cercle du plaisancier créés avant la boucle des couches, donc **sous** les zonages en tuiles (aplats à 70 %) | Remontés **au-dessus de tout** (`COUCHES_DESSUS`, `moveLayer` en fin d'initialisation) ; ordre conservé au changement de fond | Condition pour que le reste soit visible |
| Cercle du plaisancier | Trait rouge (chevauche) ou vert (libre), 2,5 px | Même couleur, **liseré blanc** de 5 px dessous (`mon-cercle-halo`) ; trait **en tirets** quand il chevauche (propriété `conflit`, `line-dasharray` piloté par l'objet) | Rouge et vert confondus par les daltoniens, surtout sous Natura 2000 (WCAG 1.4.1, 1.4.11) |
| Zones de mouillage autorisées | Contour orange `#b34000`, 2,7:1 sur la mer sombre | Même contour, **liseré blanc** de 3,5 px dessous (`zones_aot-halo`, drapeau `lisere`) | Seuil de 3:1 non atteint (WCAG 1.4.11) |
| Zones de mouillage autorisées *(v2.67)* | Aplat orange à 35 %, contour orange, liseré blanc de 3,5 px à 80 % | **Hachures Bleu France `#000091`** sur fond blanc translucide (55 %), contour Bleu France de 2 px, **liseré blanc opaque de 5 px** ; hachures et contour gris `#6a6a6a` pour les zones réservées aux professionnels | L'orange est la couleur de « l'attention » alors que ces zones sont celles où la demande est possible ; la forme (hachures) distingue la couche sans dépendre de la teinte |
| ZMEL et zones portuaires *(v2.74)* | Contour seul, 1,5 px (jaune `#f9a825`, vert `#006700`) | Même contour à 2 px, **liseré blanc opaque de 5 px** dessous (`zmel-halo`, `zonesport-halo`, drapeau `lisere`) | Même défaut que l'ancien orange des zones autorisées sur la mer sombre de la photo |
| ZMEL | Aplat orange à 35 % | **Hachures** orange en diagonale (`fill-pattern`, motif 8 × 8 dessiné en canevas, drapeau `hachure`) ; contour plein inchangé ; vignette de légende hachurée elle aussi | Se confondaient avec les AMP pour tous, avec Natura 2000 et les APB pour les daltoniens (WCAG 1.4.1) |

**Ce qui ne peut pas être changé** : les zonages en tuiles (Natura 2000, APB, ZNIEFF, AMP, PNM, habitats, cultures) arrivent déjà colorés par le serveur ; seule leur opacité est réglable côté carte. **Écarté par l'agent** : des tirets sur les 248 cercles d'évitage (illisible), un motif sur les zones AOT (concurrence avec les ZMEL). **Non retenu à ce stade** (évolutions possibles) : opacité des tuiles de 0,7 à 0,55, trait des cercles d'évitage plus clair, vignettes de légende des ports, du maërl et de la posidonie.

### Protection de la nature
- 🟨 **Natura 2000 — habitats (SIC/ZSC)** — couche WMTS, identifiable au clic via l'API Carto IGN (voir §4.3)
- 🟩 **Natura 2000 — oiseaux (ZPS)** — couche WMTS (**cochée par défaut** depuis v2.4, comme la couche habitats), identifiable au clic via l'API Carto IGN
- 🟦 **Parcs naturels marins** — couche WMTS, affichable/masquable normalement — non identifiable au clic (aucune API disponible)
- 🔵 **ZNIEFF marines (type 1)** — couche WMTS visible sur la carte ; l'identification au clic interroge en réalité les couches nationales `znieff1` **et** `znieff2` de l'API Carto IGN (pas seulement le type 1, et couverture mer/terre exacte non confirmée — voir §4.3)
- 🟢 **Aires marines protégées** — couche WMTS (masquée par défaut), affichable/masquable normalement — non identifiable au clic (aucune API disponible)
- ⬜ **Arrêtés de protection de biotope (APB)** *(v1.8)* — couche WMTS `Patrinat_APB` (IGN / INPN), **cochée par défaut**, statut `verifie` : nom de couche et tuiles confirmés le 21 septembre 2026 (voir §11, v1.8). Affichage seul, non identifiable au clic. Le serveur dessine les APB en orange vif (rvb 255, 128, 0), en fins contours et petits aplats : peu visibles quand on est dézoomé, et couleur proche de celle des aires marines protégées (légende : `#ff8000`, relevée sur les tuiles le 21/09/2026)

### Usages de la mer
- 🟢 **Informations portuaires** — couche SHOM (image de symboles : sans nom de port, gestionnaire ni limites). Affichage seul, **décochée par défaut depuis la v2.59** (ses pictogrammes de poisson, d'ancre et d'équipements se superposaient aux contours des zones portuaires ; décision de Nicolas, 08/12/2026) ; depuis la v2.58, son pictogramme n'ouvre plus de fenêtre, et les 6 pastilles de ports de plaisance (places fictives) qui l'accompagnaient sont retirées
- 🟢 **Zones portuaires** *(v2.58)* — limites de port du Shom, WFS `INFORMATIONS_PORTUAIRES_BDD_WFS:hrbare_polygon`, lu en direct au chargement (CORS ouvert, ~1,3 Mo, 1 à 2 s, délai borné à 8 s ; champs limités à `objnam`, `nobjnm`, `ninfom`). Cochée par défaut, aplat vert `#006700` à 15 % et contour. « Shom, 2021. Informations portuaires », Licence Ouverte. **94 zones, couverture partielle** : surtout ports de commerce, de pêche et militaires ; la plupart des ports de plaisance n'y sont pas (Var : rade de Toulon seulement) ; les circonscriptions des grands ports maritimes couvrent des estuaires entiers (Bordeaux, Rouen, Nantes-Saint-Nazaire, Le Havre). Clic : §4.0 C1
- 🟢 **ZMEL** — fichier local `data/zmel.geojson` *(v2.56)* : 701 contours (288 noms, 211 communes, 19 départements, métropole et Antilles), © Cerema / Géolittoral d'après CACEM et DGAMPA, millésime 2026, licence CC-BY, converti depuis les shapefiles téléchargés le 04/12/2026 (`data/ZMEL_2026_12/`) — copie de référence dans `data/zmel-reel.geojson` ; capacité d'accueil telle que dans la source, contact (`mailto`) absent de la source
- 🟢 **Cultures marines** *(v2.18)* — cadastre conchylicole des DDTM, en WMS sur GéoIDE, quatre flux sous une seule case : Finistère (1 406 parcelles, juin 2026), Ille-et-Vilaine (2 194, mars 2024), Charente-Maritime surfacique (13 391) et linéaire (1 254, février 2023). Un clic sur une parcelle déclenche un popup d'interdiction, sur la donnée réelle de la DDTM (§4.3ter). Pas de flux ailleurs : Manche (WFS en panne côté serveur), Morbihan, Vendée, Loire-Atlantique, Gironde (fichier à télécharger seulement). Remplace le polygone fictif de `data/cultures-marines.geojson`, supprimé

- 🟦 **Zones de mouillage autorisées (AOT)** *(v2.23, étendue en v2.33 et v2.38 ; **hachures Bleu France depuis la v2.67**, avant : aplat orange — voir l'historique)* — fichier local `data/zones-aot.geojson`, cochée par défaut. Zones où une AOT de mouillage individuel reste délivrable. **Var — couverture quasi complète, à valider** : 57 zones sur 16 communes, de Bandol à Saint-Raphaël, relevées à la main sur les cartes PDF n°1 à 26 et 31 à 52 de la DDTM 83 (octobre 2022 – mai 2023) et à faire confirmer par elle ; cartes n°23 à 25 et 27 à 30 non transmises. **Morbihan (v2.38, réduite en v2.50) — couverture complète** : 8 zones sur 4 communes (Lorient, Lanester, Riantec, Hœdic), importées de la couche SIG de la DDTM 56 (10 zones à usage particulier écartées, 7 zones retirées le 20/11/2026 sur réponse de la DDTM, voir §4.4ter). Propriété `public` : les zones réservées uniquement aux professionnels sont dessinées en **gris** `#6a6a6a` (aucune à ce jour). Un clic dans une zone **ne court-circuite pas** le parcours, contrairement aux ports et aux ZMEL : être dans une zone est une bonne nouvelle, le choix d'emplacement se poursuit normalement. Orange `#b34000`, le même que la carte « Règles locales » du popup. Depuis la **v2.32**, 50 des AOT simulées sont posées dans les 5 zones tropéziennes d'alors (dont 13 dans la zone 5 des Canebiers, retirée du référentiel en v2.33 — elles y restent, sans nom de zone : des AOT existantes dans une zone que la DDTM ferme) : zoomé sur Saint-Tropez, l'usager voit donc une zone autorisée déjà occupée, ce qui est le cas de figure que le parcours doit savoir montrer

### Habitats sensibles *(refait en v2.39)*
Quatre inventaires nationaux de l'**OFB** (Life intégré Marha), une case par habitat comme les fiches de l'OFB, toutes **décochées au chargement**, statut `verifie`. Couleurs de légende = celles du style du serveur (`GetLegendGraphic`, 18/11/2026), la plus fréquente quand il y en a plusieurs. **Indicatifs, non opposables.** Identifiables au clic, voir §4.3quater.
- 🟩 **Herbiers de zostères (2024)** — tuiles du cache OFB (WMTS), `eco_met_herbier_zostere_2024_ofb_pol_3857`, Manche et Atlantique. Légende `#82ce36` (zostère naine ; zostère marine en `#33d8a6`). Le test de joignabilité utilise une tuile du golfe du Morbihan (`tuileTest`) : la tuile par défaut, en Méditerranée, est hors couverture et le serveur y répond par une erreur
- 🟩 **Herbiers de posidonie (2022)** — WMS classique (pas de cache côté OFB, affichage un peu plus lent au zoom), `eco_med_herbier_posidonia_oceanica_2022_pol_3857`, Méditerranée et Corse. Légende `#33a02c` ; la matte morte est en jaune
- 🟥 **Bancs de maërl (2024)** — WMTS, `eco_met_banc_maerl_2024_ofb_pol_3857`. Légende `#ff258e` (fonds à rhodolithes, les plus nombreux) ; bancs de maërl en bordeaux, mosaïques en rose pâle, fonds à Peyssonnelia en orange
- ⬜ **Coralligène** — WMTS, `eco_med_coralligene_ofb_pol_3857`, Méditerranée. Légende `#aaaaaa`

Non affiché : le flux combiné « posidonie + zostères 2022 » (`eco_met_herbiers_2022_ofb_pol_3857`) — ses zostères sont plus anciennes que l'inventaire 2024, il ferait doublon. La couche Ifremer (`BIOMED_POSI_PALAVAS_P`, `BIOMED_POSI_ALBERES_P`), qui ne couvrait que l'Occitanie, est retirée.

### À venir
- ⬜ **Zone de baignade / zone réglementaire** — entrée unique, grisée et non sélectionnable, mention « À venir » : regroupe deux types de zones pour lesquelles aucune source interrogeable n'a été identifiée à ce jour. Cette entrée matérialise le sujet dans la légende sans (encore) charger de donnée. Les APB, qui y figuraient jusqu'en v1.7, ont désormais leur propre couche (voir « Protection de la nature »).

### Autres couches
- 🔴 **AOT de mouillage existantes** (libellé depuis v2.4 ; « AOT existantes » auparavant) — **248 positions simulées, fictives**, rejouées en **v2.32** sur 8 sites des DDTM **22, 29, 56 et 83**, à raison de 62 par département : Paimpol–Bréhat et Erquy–Saint-Cast (22), rade de Brest et baie de Douarnenez (29), baie de Quiberon et golfe du Morbihan (56), golfe de Saint-Tropez et rade d'Hyères (83). Chaque position est posée **entre 100 et 200 m du trait terre-mer du Shom**, distance mesurée sur le service lui-même et conservée dans la propriété `distance_cote_m` (voir `data/SOURCES.md` §10 pour la méthode). Dans le Var, **50 des 62 positions sont à l'intérieur des 5 zones de mouillage autorisées** de Saint-Tropez, réparties au prorata des capacités déclarées ; les 12 autres sont en rade d'Hyères, hors zone cartographiée. Propriétés portées : `ref`, `site`, `departement`, `longueur_navire`, `distance_cote_m`, et `zone_autorisee` pour les seules positions varoises en zone

### Couches interrogées sans être affichées
Ces sources n'apparaissent pas dans le panneau « Couches » : elles ne sont jamais dessinées, seulement interrogées au point cliqué.
- **Trait terre-mer (Shom, LIMTM)** *(v2.14)* — arbitre le verdict terre/mer, voir §4.4.2. France métropolitaine, millésime 2021. Citation obligatoire portée par l'attribution de la carte.
- **Natures de fond au 1/50 000 (Shom)** *(v2.15)* — nature du fond et conseil d'ancrage au clic, voir §4.4bis. **Couverture partielle** (3 % des points testés en Côtes-d'Armor, 100 % dans le Morbihan). Citation obligatoire portée par l'attribution.
- **APB (Géoplateforme, WFS)** — vérification bloquante, voir §4.3bis. La couche APB est par ailleurs affichable, elle, en WMTS.
- **Natura 2000 / ZNIEFF (API Carto IGN)** — voir §4.3.

### État des sources problématiques
- **Habitats sensibles (OFB)** *(v2.39)* : inventaires indicatifs, non opposables ; la posidonie n'est pas mise en cache par l'OFB (WMS plus lent). Remplacent la couche Ifremer, limitée à l'Occitanie
- **Parcs naturels marins, Aires marines protégées:** Aucune API d'identification de zone au clic identifiée à ce jour (contrairement à Natura 2000 et ZNIEFF, couverts par l'API Carto IGN — module *nature*, endpoints `natura-habitat`, `natura-oiseaux`, `znieff1`, `znieff2`) — restent affichées/masquables normalement, simplement absentes de la vérification automatique au clic
- **Niveaux de zoom des calques IGN / INPN** *(v2.86)* : Natura 2000 habitats et oiseaux, parcs naturels marins, ZNIEFF marines et APB ne sont demandés qu'aux niveaux servis par l'IGN (6 à 16) ; au-delà, l'image du niveau 16 est agrandie
- **APB:** couche WMTS `Patrinat_APB` ajoutée en v1.8, tuiles confirmées ; pas d'identification au clic
- **Zones de baignade, zones réglementaires:** Aucune source publique interrogeable identifiée — regroupées dans l'entrée « À venir » du panneau (voir ci-dessus)
- **Zones portuaires** *(v2.58)* : Shom, millésime 07/2021, couverture partielle (voir « Usages de la mer ») ; absence de zone ≠ hors port. Pas de données de secours : en panne, pas de couche ni de fenêtre
- **ZMEL:** couche nationale Cerema / Géolittoral, millésime 2026 (v2.56), en fichier local à remplacer à la main à chaque mise à jour (annuelle d'après Géolittoral). Le flux WMS existe mais le navigateur le bloque depuis la carte (pas d'en-tête CORS) ; pas de contact e-mail dans la source
- **Cultures marines** *(v2.18)* : branchées sur les cadastres conchylicoles des DDTM publiés sur GéoIDE (Finistère, Ille-et-Vilaine, Charente-Maritime), affichées en WMS et interrogées au clic en WFS. Pas de flux exploitable ailleurs — Manche (WFS en panne côté serveur), Morbihan, Vendée, Loire-Atlantique, Gironde (téléchargement seulement). Voir §4.3ter
- **Réserves naturelles nationales:** Couche retirée de la configuration (n'apparaît plus dans « Couches affichées »)

---

## 6. Configuration et personnalisation

### Blocs configurables (dans `index.html`)

#### `CONFIG`
```javascript
const CONFIG = {
  profondeurDefaut: 5,      // colonne d'eau supposée pour les AOT existantes (m) — ne pré-remplit plus le champ usager (v2.3)
  delaiProfondeur: 5000,    // délai max de l'API EMODnet pour l'estimation de la colonne d'eau (ms, v2.6)
  colonneMin: 0.5,          // en dessous, pas d'estimation proposée (m, v2.6)
  delaiTraitTerreMer: 3000, // délai max du trait terre-mer du Shom, consulté seulement quand la détection locale annonce « à terre » (ms, v2.14)
  rayonCouvertureShom: 20,  // rayon du test de couverture du trait terre-mer (km, v2.17, recalibré le 14/10/2026) — voir §4.4.2
  delaiLevesBathy: 4000,    // délai max des quatre couches « Levés bathymétriques » du Shom (ms, v2.29 ; 31 à 89 ms observés)
  delaiNatureFond: 3000,    // délai max de la couche Natures de fond du Shom, interrogée en parallèle des zonages (ms, v2.15)
  delaiDepartement: 4000,   // délai max du rattachement départemental, interrogé en parallèle des zonages (ms, v2.22) — voir §4.4ter
  rayonsDepartement: [1, 2, 5, 10], // rayons essayés dans l'ordre pour trouver la côte la plus proche (km, v2.22) — voir §4.4ter
  delaiHabitats: 4000,        // délai max des inventaires d'habitats de l'OFB (ms, v2.39) — voir §4.3quater
  delaiCulturesMarines: 4000, // délai max du cadastre conchylicole des DDTM (ms, v2.18) — voir §4.3ter
  proximiteCulturesMarines: 40, // en deçà, une parcelle voisine est signalée sans bloquer (m, v2.21)
  zonesProches: 3,          // zones autorisées proposées en tête de liste, triées par distance au point (v2.37) — voir §4.4ter
  blocageCulturesMarines: 5,  // en deçà, on considère être SUR la parcelle (m, v2.21)
  longueurAutres: 9,        // longueur supposée des autres navires (m)
  // ... autres paramètres
};
```

#### `DN_PREREMPLISSAGE` *(v2.45)*
Lien vers la Première demande — voir §4.8.
```javascript
const DN_PREREMPLISSAGE = {
  base: 'https://demarche.numerique.gouv.fr/commencer/',
  demarche: '',   // nom de la démarche 152356 dans l'adresse — vide : bouton caché
  champs: { gps:'', departement:'', commune:'', lieuDit:'', natura:'', naturaSite:'', rayon:'', natureFond:'', herbier50m:'' },
  natureFond: { NFS:['Sable'], NFSV:['Sable','Vase'], NFCS:['Sable','Roche'], … },  // code Shom → options DN, 24 codes (v2.84)
  fondHabitat: { herbiers:'Herbier (posidonie, zostère)', maerl:'Maërl' },   // OFB au point exact → option DN (v2.81)
  communes: { 'Saint-Tropez':['83990','83119'], … }                         // [code postal, INSEE]
};
```
Une clé vide n'est pas envoyée. Une commune ajoutée aux zones autorisées (`data/zones-aot.geojson`) doit être ajoutée à `communes` pour être préremplie.

#### `GRIST`
```javascript
const GRIST = {
  url: 'data/bateaux-exemple.json',  // positions des navires existants
  latitude: 'latitude',
  longitude: 'longitude'
};
```

#### `COUCHES`
Tableau des sources cartographiques affichées — chaque entrée peut être:
- **Couche WMTS/WMS:** `tiles: WMTS(couche, format)` — `tiles` accepte depuis la v2.18 une **liste** d'URL : une source et une couche sont créées par flux (`id`, `id-1`, `id-2`…), et la case de légende les bascule ensemble. Utilisé pour les quatre flux du cadastre conchylicole (§4.3ter)
- **Tuiles du cache OFB** *(v2.39)* : `tiles: WMTS_OFB(couche)` (GeoWebCache de l'espace `habitat`, grille `EPSG:900913`). Champ optionnel `tuileTest: [z, x, y]` : tuile demandée par le test de joignabilité ✓/✗ quand la tuile par défaut (Méditerranée) est hors de la couverture de la couche (zostères)
- **Fichier GeoJSON local:** `geojson: 'data/fichier.geojson'` — *(v2.58)* l'adresse peut aussi être celle d'un flux distant qui renvoie du GeoJSON (zones portuaires du Shom) ; champs optionnels `delai` (ms, abandon de la requête au-delà) et `opacite` (opacité de l'aplat, 0,35 par défaut)
- **Couche de mouillages:** `aot: true` + `geojson`
- **Couche « à venir » (non chargée, case grisée):** `aVenir: true` — aucune source, aucun écouteur, aucune requête ; utilisé uniquement pour l'entrée combinée « Zone de baignade / zone réglementaire » (créée en v1.2 sous le nom « APB / zone de baignade / zone réglementaire », scindée en v1.8). Les couches Parcs naturels marins, Aires marines protégées et Herbiers de posidonie et de zostère, qui portaient temporairement ce marquage en cours d'itération, ont été **repassées en affichage normal** : seule leur absence de vérification automatique au clic est documentée (§4.1.d, §5), pas leur affichage.

### Données de secours
Si une source ne charge pas:
1. Vérifier la présence dans `SECOURS` (dictionnaire embarqué)
2. Si présente → données de secours utilisées (marquées ≈)
3. Si absente → statut ✗, fichier non affiché

L'entrée `data/cultures-marines.geojson` a été retirée de `SECOURS` en v2.18 : le fichier n'existe plus, la couche est désormais servie en WMS par les DDTM (§4.3ter).

Les flux du cadastre conchylicole n'ont **volontairement pas** de données de secours : une parcelle de secours périmée affirmerait une interdiction qui n'a plus cours, ou l'inverse. En cas de panne, la carte dit qu'elle ne sait pas (issue `indisponible`).

---

## 7. Considérations de sécurité

### ✅ Principes appliqués
- **Aucun secret dans le dépôt** — site statique, tout est visible
- **Pas de données réelles versionnées** — les positions doivent être récupérées à l'exécution
- **CSP:** `connect-src 'self' https:;` autorise les appels réseau vers n'importe quelle origine HTTPS (nécessaire pour interroger l'API Carto IGN, voir §4.3, et, depuis v2.6, l'API EMODnet Bathymetry, voir §4.2 — seules les coordonnées du point cliqué lui sont envoyées) ; aucun script tiers n'est chargé
- **Mention de prototype** — visible en permanence, même en mode embed
- **Géolocalisation:** ~~Consentement navigateur, position ne quitte pas le poste~~ — bouton « me localiser » retiré en v2.52 : la carte ne demande plus la position de l'usager

### ⚠️ Recommandations
- Ne jamais placer de clé d'accès privée dans les URLs (GRIST.url notamment)
- Ne pas versionner des fichiers de positions réelles
- Les données sensibles doivent être récupérées à l'exécution via API sécurisée

---

## 8. Utilisation locale vs en ligne

### En ligne (recommandé)
- Déployer sur GitHub Pages
- Tout fonctionne automatiquement
- Sources cartographiques joignables

### En local (développement/démonstration)
```bash
python3 -m http.server 8000
# Puis ouvrir http://localhost:8000
```
- Fichiers `data/*.geojson` ne sont pas lisibles (restriction `file://`)
- Les données de secours `SECOURS` prennent le relais
- Couches concernées marquées ≈

### Mode embed
```
https://mtes-mct.github.io/carte-mouillage-amidomar/?embed
```
- Masque le bandeau institutionnel
- Donne toute la hauteur à la carte
- Utile pour intégration dans une démarche
- **La marche à suivre s'ouvre sans prendre le focus** *(v2.25.1)*. Elle reste affichée au démarrage, mais plus aucun `focus()` n'est posé à l'initialisation : un focus posé dans une iframe fait défiler la page qui l'embarque jusqu'à celle-ci, et les pages d'amidomar.beta.gouv.fr s'ouvraient alors en plein milieu, à la hauteur de la carte. Les réouvertures au clic (bouton ❓, modale d'orientation) posent bien le focus, mais avec `preventScroll: true`, qui produit le même effet sans le saut.

### Vue « mouillage existant » *(v2.26 ; **retirée en v2.75**)*

> **v2.75 (15/12/2026) — vue retirée.** Décision de Nicolas : la vue « mouillage existant » n'est pas gardée. Le paramètre `?vue=existant` est ignoré, l'adresse ouvre la carte normale. Ce qui suit est conservé pour l'historique.

```
https://mtes-mct.github.io/carte-mouillage-amidomar/?vue=existant
```
- Remplace la modale d'accueil par « Visualiser votre mouillage actuel » (voir §3 Étape 0bis)
- **Seule la modale change** : couches, clic, popup, recherche GPS et copie des coordonnées sont rigoureusement identiques à la vue par défaut
- URL destinée à être diffusée dans les documents et formulaires de la démarche de **poursuite d'occupation**, pour ne pas renvoyer un titulaire d'AOT vers un guide de choix d'emplacement
- **Comportement par défaut préservé** : paramètre absent, mal orthographié ou porteur d'une autre valeur (`?vue=nimportequoi`) → la modale historique à 4 étapes s'affiche. Aucune redirection entre les deux URL.
- Cumulable avec `?embed` (`?embed&vue=existant`) : les deux paramètres sont lus indépendamment
- Le paramètre reste dans la barre d'adresse après fermeture de la modale : l'URL est partageable et peut être collée telle quelle dans un document de démarche

---

## 9. Checklist de test complet

À effectuer **avant chaque mise à jour** pour prévenir les régressions.
(Un test automatisé, exécuté par Claude via lecture/exécution de code, existe en complément dans [`TESTS_FONCTIONNELS.md`](./TESTS_FONCTIONNELS.md) — voir `CLAUDE.md` à la racine du dossier pour la politique complète.)

### ✅ 1. Interaction Ports — Hover
- [ ] Survoler le **picto port** (carré vert) dans la légende → curseur doit changer en pointeur
- [ ] Survoler un **point port** sur la carte → curseur doit changer en pointeur
- [ ] Sortir du survol → curseur revient à normal
- [ ] Pas de message d'erreur dans la console (F12)

### ✅ 2. Interaction Ports — Clic
- [ ] Cliquer sur le **picto port** dans la légende → modale s'ouvre avec nom du port
- [ ] Cliquer sur un **point port** sur la carte → modale s'ouvre avec info port, mention « Pas d'AOT individuel sur cette zone »
- [ ] Modale affiche le **nombre de places disponibles** (fictif)
- [ ] Modale affiche le **contact** (capitainerie)
- [ ] Aucun marqueur ni coordonnées GPS n'apparaissent (le clic port court-circuite la cascade générale)
- [ ] Pas d'erreur console

### ✅ 3. Fermeture modale ports
- [ ] Cliquer sur le bouton ✕ de la modale → modale se ferme
- [ ] Appuyer sur Échap → modale se ferme
- [ ] Cliquer en dehors de la modale → modale se ferme

### ✅ 4. Interaction ZMEL — Hover
- [ ] Survoler le **picto ZMEL** (carré orangé) dans la légende → curseur change en pointeur
- [ ] Survoler la **zone ZMEL** sur la carte → curseur change en pointeur
- [ ] Sortir du survol → curseur revient à normal
- [ ] Pas d'erreur console

### ✅ 5. Interaction ZMEL — Clic
- [ ] Cliquer sur le **picto ZMEL** dans la légende → modale s'ouvre avec titre « Zone de mouillages... » et mention « Pas d'AOT individuel sur cette zone »
- [ ] Cliquer sur la **zone ZMEL** sur la carte → modale s'ouvre
- [ ] Modale affiche le **nombre de postes** (`nb_postes`, fictif), le **gestionnaire** et un lien `mailto` (fictif)
- [ ] Aucun marqueur ni coordonnées GPS n'apparaissent
- [ ] Pas d'erreur console

### ✅ 6. Fermeture modale ZMEL
- [ ] Cliquer sur ✕ → modale se ferme
- [ ] Appuyer sur Échap → modale se ferme
- [ ] Cliquer en dehors → modale se ferme

### ✅ 7. Clic et modale d'orientation
- [ ] Cliquer sur la carte → modale d'orientation reste visibleOU disparaît selon la séquence
- [ ] La modale d'accueil affiche 4 étapes (étape 2 en vert) et se ferme par le bouton « Commencer »
- [ ] Rouvrir la modale d'orientation via ❓ → affiche l'étape en cours (étapes 3 et 4 uniquement)
- [ ] Les cases ✓ (complétées) et l'étape courante en bleu sont à jour

### ✅ 8. Curseur terre/eau
- [ ] Cliquer sur la **terre** (relief, bâti) sur le fond **Simple** → popup affiche alerte rouge « Vous êtes à terre »
- [ ] Cliquer sur la **terre** (loin de toute route) sur le fond **Aérien** → popup affiche également l'alerte rouge « Vous êtes à terre » (test de non-régression de la carte fantôme, voir §4.4.1)
- [ ] Aucune coordonnée GPS n'apparaît dans les deux cas ci-dessus
- [ ] *(v2.14)* Cliquer sur un **estran large** découvrant — baie du Mont-Saint-Michel, baie de Lancieux, golfe du Morbihan à marée basse — → un bref « Vérification de l'emplacement… » s'affiche, **puis l'avertissement est levé** : coordonnées GPS et bloc environnement apparaissent normalement (voir §4.4.2)
- [ ] *(v2.14)* Cliquer sur une **plage de sable** adossée à la mer → même comportement : l'avertissement est levé
- [ ] *(v2.14)* Cliquer dans un **bourg ou en pleine campagne** → l'avertissement « Vous êtes à terre » est bien maintenu après la vérification
- [ ] *(v2.14)* Couper le réseau, puis cliquer sur une plage → l'avertissement « Vous êtes à terre » est maintenu (repli prudent, pas de blocage de l'interface)
- [ ] *(v2.14)* Cliquer sur l'eau → **aucune latence ajoutée** et aucun appel au Shom dans l'onglet réseau (le trait terre-mer n'est consulté que sur un verdict « terre »)
- [ ] *(v2.17)* Cliquer sur un **champ, un pré ou une forêt sans bâti ni route alentour**, à plusieurs kilomètres de la côte → l'avertissement « Vous êtes à terre » s'affiche (c'est le bug corrigé en v2.17 : ce cas passait silencieusement)
- [ ] *(v2.17)* Rejouer le point ci-dessus **au zoom 8 puis au zoom 16** → même verdict aux deux zooms
- [ ] *(v2.17)* Cliquer en **plein Paris ou en plein Lyon** (hors département littoral) → l'avertissement « Vous êtes à terre » s'affiche bien, et n'est pas levé par le Shom (test du garde-fou de couverture, §4.4.2)
- [ ] *(v2.17)* Cliquer sur une **plage sèche** (au-dessus de la laisse des plus hautes mers) → avertissement maintenu, alors qu'un clic sur l'estran voisin est autorisé
- [ ] Cliquer sur l'**eau**, sur l'un ou l'autre fond, hors ZMEL/port/cultures marines → popup affiche les coordonnées GPS et un bloc environnement (vert ou neutre/orange selon les zones détectées)
- [ ] Popup affiche le **bouton Copier**

### ✅ 8bis. Nature du fond au clic *(v2.15)*
- [ ] Cliquer sur l'eau dans le **golfe du Morbihan** ou la **rade d'Hyères** → le bloc environnement indique « Nature du fond : … (Shom) », un conseil, un lien « Voir les bonnes pratiques » et le rappel sur les herbiers
- [ ] Cliquer sur l'eau au large de **Paimpol (22)** → « Nature du fond : à vérifier » (la couverture y est quasi nulle), et non un silence
- [ ] Le lien « Voir les bonnes pratiques » ouvre bien la page du site dans un nouvel onglet
- [ ] Cliquer **à terre**, en **cultures marines** ou en **APB** → aucune mention de nature du fond (le mouillage y est interdit)
- [ ] Cliquer sur un **port** ou une **ZMEL** → modale habituelle, aucune mention de nature du fond
- [ ] Le clic n'est pas visiblement plus lent qu'avant (la requête part en parallèle des zonages)
- [ ] L'attribution de la carte mentionne « Natures de fond au 1/50 000 : Shom, 2025 »

### ✅ 8ter. Popup réorganisée *(v2.16)*
- [ ] Cliquer sur l'eau dans un site Natura 2000 → le popup montre deux parties titrées : « Contexte environnemental » puis « À reporter dans le formulaire de demande »
- [ ] Les cartes du contexte sont **toutes repliées** à l'ouverture
- [ ] Chaque ligne repliée se suffit à elle-même (« étude d'incidence à prévoir », « ne laissez pas votre chaîne racler le fond »)

### ✅ 8sexies. Bloc « Mouillages voisins » *(v2.30, place revue en v2.34)*
- [ ] *(v2.34)* Cliquer à moins de 100 m d'une AOT sur un point qui a des règles locales et un contexte environnemental → ordre : « Règles locales », « Mouillages voisins », « Contexte environnemental », puis « Ce que la carte n'a pas pu vérifier »
- [ ] Longueur du navire vide → bloc « Mouillages voisins » en orange ; longueur et colonne d'eau saisies → rouge ou vert
- [ ] Saisir la longueur du navire, puis cliquer ailleurs puis revenir : la valeur saisie est conservée (le nœud est déplacé, pas recréé)
- [ ] Cliquer sur un point **à terre** ou **interdit** → le bloc n'atterrit pas dans l'encadré coloré

### ✅ 8quinquies. Profondeur au point *(v2.29)*
- [ ] Cliquer sur l'eau en Bretagne → carte « Profondeur : X à Y m selon la marée », **avant** « Nature du fond »
- [ ] Le détail nomme la valeur haute comme celle qui sert au rayon d'évitage, et le port de référence
- [ ] Cliquer en Méditerranée → **un seul nombre**, « la marée ne change pratiquement rien ici », aucune mention de « plus bas de la marée »
- [ ] Le millésime et la technique de sondage apparaissent dans le détail, quel que soit leur âge
- [ ] Aucun modèle d'appareil n'apparaît (« simrad », « deso », « hawkeye »…) : seul le libellé court
- [ ] Le chiffre du champ « Colonne d'eau à marée haute » est bien la borne haute annoncée par la carte

### ✅ 8quater. Deux groupes de cartes *(v2.28)*
- [ ] Cliquer sur un point où la nature du fond n'est pas cartographiée → la carte « Nature du fond : à vérifier » apparaît **sous « Ce que la carte n'a pas pu vérifier »**, en gris, filet pointillé
- [ ] Les cartes qui constatent (Natura 2000, nature du fond connue) restent sous « Contexte environnemental »
- [ ] Aucune carte incertaine → le second intitulé ne s'affiche pas ; aucune carte établie → le premier non plus
- [ ] La barre du popup réduit compte **toutes** les cartes, incertaines comprises
- [ ] Cliquer « Ce que ça implique » / « Comment mouiller ici » déplie la carte et le bouton devient « Masquer » ; recliquer replie et rend au bouton son libellé
- [ ] Le nom de la zone Natura 2000 apparaît dans le bloc du bas avec son propre bouton « Copier », qui affiche « Copié ! » 2 s
- [ ] Cliquer sur un point **sans** Natura 2000 → la ligne « Nom de la zone » disparaît, seules les coordonnées restent
- [ ] Copier le **nom de la zone** ne coche pas l'étape 4 de la marche à suivre ; copier les **coordonnées** la coche
- [ ] Cliquer sur un point en Natura 2000 **et** en ZNIEFF → deux cartes bleues empilées, puis la carte sable du fond
- [ ] Cliquer à terre → tout le bloc « À reporter » disparaît
- [ ] Vérifier sur téléphone que le popup reste lisible avec quatre cartes (Natura, ZNIEFF, fond, cultures marines non vérifiées) — cas d'un clic en rade d'Hyères depuis la v2.18

### ✅ 9. Cultures marines — cadastre conchylicole *(réécrit en v2.18)*
- [ ] Activer « Cultures marines » dans la légende, puis zoomer sur la rivière de Morlaix (environ 48,63 N / -3,86 E) → les parcelles s'affichent ; même chose à Cancale (35) et à Marennes-Oléron (17)
- [ ] Décocher la case → **les quatre flux** disparaissent ensemble ; recocher → tous reviennent
- [ ] Cliquer sur une parcelle affichée → popup rouge nommant la parcelle (`CM1PAR`), la commune et l'espèce, avec la mention de la DDTM source
- [ ] Aucun marqueur ni coordonnées GPS n'apparaissent, et les étapes 3 et 4 du guide repassent à zéro
- [ ] Cliquer juste à côté de la parcelle, sur l'eau libre → le parcours reprend normalement et **rien** n'est dit des cultures marines
- [ ] Cliquer dans un couloir entre deux blocs de bouchots en baie du Mont-Saint-Michel (48,649899 N / −1,684100 E) → **pas** de blocage, mais une carte « Parcelle de cultures marines à 10 m » *(v2.21 ; vérifié en ligne le 14/10/2026)*
- [ ] Cliquer en rade d'Hyères → carte repliée « Cultures marines : non vérifiées ici » (aucun cadastre publié sur ce secteur)
- [ ] Pas d'erreur console

### ✅ 10. Interrogation Natura 2000 / ZNIEFF (API Carto)
- [ ] Cliquer sur l'eau dans une zone couverte par Natura 2000 ou une ZNIEFF connue → le popup affiche le(s) nom(s) de zone après un court délai
- [ ] Cliquer sur l'eau à Port-Cros (environ 43,00 N / 6,40 E, rade d'Hyères) → le popup affiche « Rade d'Hyères » et « Iles d'Hyères » (Natura 2000) : cas de référence de la v1.7, qui ne fonctionnait pas avec `sic`/`zps`
- [ ] Cliquer sur l'eau dans un grand site Natura 2000 (Golfe du Morbihan, Lavezzi) → les noms s'affichent malgré une réponse lente (jusqu'à 4,5 s)
- [ ] Cliquer sur l'eau hors de toute zone connue → le popup affiche « pas de contre-indication identifiée » (teinte verte)
- [ ] Dans les deux cas, une mention rappelle que certaines couches (PNM, AMP, herbiers, baignade, zones réglementaires) ne sont pas vérifiées automatiquement
- [ ] Simuler une coupure/latence réseau (ou couper temporairement l'accès à `apicarto.ign.fr`) → le repli WFS prend le relais (v1.9) : les zones s'affichent après environ 8 s + quelques secondes ; l'état de secours n'apparaît que si `data.geopf.fr` est lui aussi coupé, sans bloquer l'affichage des coordonnées GPS
- [ ] Cliquer sur l'eau dans une ZNIEFF marine connue (par exemple autour de l'Île Riou, Marseille, 43,171 N / 5,380 E) → le message ZNIEFF s'affiche, même si l'API Carto ne renvoie rien
- [ ] Au large de Quiberon (environ 47,2 N / -3,9 E) → « pas de contre-indication », en quelques secondes
- [ ] Pas d'erreur bloquante en console

### ✅ 10bis. Arrêtés de protection de biotope — APB (v2.0)
- [ ] Cliquer n'importe où sur l'eau (hors ports/ZMEL/terre/cultures marines) → un bref message « Vérification de la zone… » s'affiche d'abord, sans marqueur ni coordonnées
- [ ] Cliquer dans un APB connu (par exemple au centre approximatif de « Ile Dumet et ses abords », -2,6214 N / 47,4112 E — un point pris exactement sur le contour peut ne rien renvoyer) → popup rouge nommant l'arrêté, pas de marqueur, pas de coordonnées, pas de vérification Natura 2000/ZNIEFF
- [ ] Cliquer hors de tout APB → après le message de vérification, le marqueur et les coordonnées apparaissent normalement, puis la vérification Natura 2000/ZNIEFF se lance comme avant
- [ ] Simuler une coupure ou une lenteur du service (`data.geopf.fr`) → au bout de 4 secondes, le clic se poursuit normalement (défaut non bloquant), sans jamais empêcher l'affichage des coordonnées
- [ ] Pas d'erreur bloquante en console

### ✅ 11. Proximité AOT et calcul du rayon d'évitage *(v2.7, v2.8)*
- [ ] Au chargement → plus de bloc « Calcul rayon d'évitage » ; *(v2.52)* plus de colonne de droite, seulement les boutons « Fond de carte » et « Couches »
- [ ] Calcul pas fait : cliquer sur l'eau à moins de 100 m d'une AOT → le bloc environnement tient sur **une ligne** (« Aucune zone bloquante détectée sur cet emplacement. », ou titre Natura 2000/ZNIEFF) avec un bouton « Détails ▾ » ; dessous, bloc orange : « **D'autres mouillages sont enregistrés à proximité.** », « Vérifier que votre rayon d'évitage… », puis les champs longueur et colonne d'eau, chacun sur sa ligne ; rien sous le bloc orange
- [ ] Cliquer sur « Détails ▾ » → le détail (mention des zonages non détectables, nom de la zone Natura 2000 le cas échéant) se déplie, le bouton devient « Masquer ▴ » ; recliquer le replie
- [ ] *(v2.6)* Au clic, la colonne d'eau se **pré-remplit** en une seconde environ, avec la note « Estimation : profondeur ≈ … (EMODnet) + marée haute de vives-eaux ≈ … (port de référence : …, Shom). Modifiable. » ; le port cité est bien le plus proche ; en Méditerranée, marée haute de 0,2 à 0,3 m environ
- [ ] *(v2.6)* Corriger la valeur → note « Valeur modifiée à la main. », le résultat suit
- [ ] *(v2.6)* Couper le réseau (ou bloquer `rest.emodnet-bathymetry.eu`) → « Estimation indisponible à cet endroit : saisissez la valeur. », le calcul reste possible à la main
- [ ] Vider la longueur → rien ne s'affiche sous le bloc orange
- [ ] Saisir aussi la colonne d'eau → sous le bloc orange, message vert (« … ne semble pas être en collision… ») ou rouge *(v2.8)* (« Le rayon d'évitage de votre navire est estimé à … m avec un risque de collision. Modifier l'emplacement ou vérifier sur place. ») avec le rayon (ex. 10 m et 4 m → 16 m) et le sous-titre « Estimation indicative qui ne remplace pas une vérification sur place. » ; le cercle se dessine
- [ ] Modifier un champ → le rayon, le message et le cercle se mettent à jour immédiatement
- [ ] *(v2.7/v2.8)* Saisir aussi la colonne d'eau (dernier champ complété) → le bloc orange devient vert/rouge, un bouton « Détails ▾ » apparaît ; les champs restent visibles pendant la frappe, puis se replient **automatiquement après une courte pause (~0,7 s)**, sans avoir besoin de cliquer ailleurs *(v2.8 — avant, le repli n'avait lieu qu'à la sortie du champ)*
- [ ] *(v2.8)* Taper un nombre à deux chiffres dans « Longueur de mon navire » (ex. « 20 ») caractère par caractère → aucune frappe perdue, le champ garde le focus et affiche bien « 20 » au final, le bloc ne se replie pas avant la fin de la pause
- [ ] *(v2.7)* Cliquer sur « Détails ▾ » → les champs réapparaissent avec leurs valeurs, bouton « Masquer ▴ » ; modifier une valeur puis attendre → les champs **restent visibles** (pas de repli automatique après une réouverture manuelle, même après une nouvelle saisie)
- [ ] Calcul fait : fermer le popup, cliquer à nouveau près d'une AOT → champs toujours remplis, message vert/rouge **directement**, bouton « Détails ▾ » présent mais replié
- [ ] Le rappel « Activez le filtre AOT » et l'invitation « Renseignez la longueur… » n'apparaissent plus
- [ ] Cliquer sur l'eau à plus de 100 m de toute AOT → aucun bloc de proximité ; bloc environnement **complet** (non réduit, sans bouton « Détails »), texte vert « Pas de contre-indication détectée automatiquement sur cette zone. »
- [ ] Pas d'erreur console

### ✅ 12. Copie des coordonnées
- [ ] Bouton « Copier » fonctionne (changement visuel du bouton)
- [ ] Coordonnées copiées dans le presse-papiers
- [ ] Peut être collées dans le formulaire Démarches Simplifiées
- [ ] Message de confirmation affiché (« Copié »)

### ✅ 12bis. Fermeture du popup de coordonnées *(v2.1)*
- [ ] Cliquer sur l'eau pour faire apparaître le popup → un bouton « Fermer ✕ » est visible en haut à droite
- [ ] Cliquer sur « Fermer » → le popup disparaît, le marqueur est retiré de la carte, le point n'est plus sélectionné
- [ ] Si un cercle d'évitage était affiché → il disparaît également à la fermeture
- [ ] *(v2.3, v2.5)* Si des valeurs avaient été saisies dans les champs du rayon d'évitage → elles sont **conservées** après fermeture
- [ ] Appuyer sur Échap pendant que le popup est visible → même effet que le bouton « Fermer »
- [ ] Appuyer sur Échap quand le popup n'est pas visible → aucun effet, pas d'erreur console
- [ ] Cliquer ailleurs sur l'eau (hors du popup) → **ne ferme pas** le popup : un nouveau point est sélectionné normalement (comportement volontairement différent de la modale ports/ZMEL)
- [ ] Pas d'erreur console

### ✅ 12ter. Réduction du popup de coordonnées *(v2.27)*
- [ ] Cliquer sur l'eau → « Réduire ▾ » est visible à gauche de « Effacer le point ✕ », nettement séparés, sans chevauchement avec la première carte
- [ ] Cliquer sur « Réduire » → le panneau devient une barre d'une ligne, au même endroit (bas à gauche)
- [ ] Le **marqueur reste sur la carte** et la carte sous le panneau redevient visible
- [ ] La barre affiche le nombre de points à vérifier (« 3 points à vérifier », « 1 point à vérifier » au singulier) et les coordonnées du point
- [ ] Cliquer sur la barre → le panneau se redéploie **à l'identique** : mêmes cartes, mêmes coordonnées, mêmes valeurs saisies dans le formulaire d'évitage, cercle d'évitage toujours affiché
- [ ] Panneau réduit → cliquer un **nouveau point sur l'eau** → le panneau **reste réduit**, la barre se met à jour (compte et coordonnées) et marque brièvement le changement par un fond bleu pâle
- [ ] Panneau réduit → cliquer un point **à terre** → le panneau se redéploie tout seul sur l'avertissement
- [ ] Panneau réduit → cliquer un point **interdit** (parcelle conchylicole ou APB) → le panneau se redéploie tout seul sur l'interdiction
- [ ] Panneau réduit → cliquer sur un **port ou une ZMEL** → la modale du port/ZMEL s'ouvre, le popup reste réduit et inchangé
- [ ] Panneau réduit → cliquer un nouveau point → **le focus ne saute pas** (en iframe : `window.scrollY` reste à 0)
- [ ] Panneau réduit → cliquer un nouveau point → la carte ne glisse **qu'une fois**, vers le nouveau point (pas de double recadrage)
- [ ] Panneau réduit → « Effacer le point » → le popup disparaît et le marqueur est retiré ; le clic suivant rouvre un panneau **déplié**
- [ ] Panneau réduit → Échap → même effet que « Effacer le point » *(comportement conservé, signalé comme à arbitrer)*
- [ ] Point à moins de 100 m d'une AOT avec **recoupement d'évitage** détecté, puis réduire → la barre dit « Recoupement possible », l'avertissement ne disparaît pas silencieusement
- [ ] Réduire **pendant** « Vérification des zonages… » → la barre dit « Vérification en cours… », puis le compte apparaît tout seul
- [ ] Au clavier dans l'état **réduit** : la **première** tabulation atteint la barre, la seconde « Effacer le point » (jamais l'inverse)
- [ ] Au clavier : chaque commande reçoit un anneau de focus bleu nettement visible ; Entrée replie, le focus passe sur la barre, Entrée redéploie
- [ ] Au lecteur d'écran : la barre annonce « Rouvrir le panneau — 3 points à vérifier 45.8… » (le compte et les coordonnées sont bien lus) et son état replié/déplié
- [ ] Agrandissement du texte à 200 % (zoom texte seul) → les boutons ne recouvrent pas la première carte
- [ ] Fenêtre étroite (< 700 px) → la barre réduite tient sur une ligne, texte et chevron restés groupés à gauche, « Effacer le point » à droite derrière un filet visible
- [ ] Pas d'erreur console

### ✅ 13. Visibilité des couches
- [ ] Décocher une couche dans la légende → disparaît de la carte
- [ ] Recocher → réapparaît
- [ ] Décoche des AOT → l'analyse de conflit se poursuit à l'identique (vérification silencieuse) ; seul le rappel « Activez le filtre AOT » apparaît en plus dans le message de détection
- [ ] Recocher AOT → analyse reprend
- [ ] Les couches Parcs naturels marins, Aires marines protégées et les quatre couches « Habitats sensibles » restent **cochables/décochables normalement** (elles ne sont plus grisées, seule leur non-détectabilité au clic est documentée)
- [ ] L'entrée « Zone de baignade / zone réglementaire » apparaît grisée avec la case décochée et désactivée, et la mention « À VENIR »
- [ ] La couche « Arrêtés de protection de biotope (APB) » apparaît dans « Protection de la nature », **cochée par défaut** ; la décocher la masque, la recocher la réaffiche
- [ ] *(v2.4)* Les deux couches « Natura 2000 — habitats (SIC/ZSC) » et « Natura 2000 — oiseaux (ZPS) » restent deux entrées distinctes de la légende, **toutes deux cochées par défaut**
- [ ] *(v2.4)* La couche AOT s'intitule « AOT de mouillage existantes et leur évitage »
- [ ] *(v2.32, bouton depuis v2.52)* Au chargement, le panneau « Couches » est **fermé** : seul le bouton pile est visible, avec sa pastille
- [ ] *(v2.52)* Cliquer le bouton « Couches » ouvre le panneau (bouton en Bleu France) ; recliquer, × ou Échap le referme
- [ ] *(v2.32)* Le bandeau est atteignable à la tabulation, affiche l'anneau de focus bleu, et répond à Entrée **et** à Espace
- [ ] *(v2.32)* Panneau replié, les couches restent affichées sur la carte, et les pastilles ✓/✗ sont bien renseignées une fois la liste dépliée
- [ ] *(v2.32)* Le chevron du bandeau bleu se voit d'un coup d'œil : pastille cadrée de 24 px, pas un simple caractère
- [ ] *(v2.32)* Dans le popup de gauche, les chevrons de « Réduire » et de la barre réduite sont eux aussi des pastilles cadrées, lisibles sans chercher
- [ ] *(v2.32)* Zoomé sur Saint-Tropez, des AOT simulées apparaissent **dans** les zones de mouillage autorisées
- [ ] *(v2.32)* Zoomé sur Paimpol, Erquy, Brest, Douarnenez, Quiberon, le golfe du Morbihan et Hyères, les AOT simulées longent le rivage et ne sont plus au large
- [ ] Les tuiles APB s'affichent sur des sites connus (statut ✓, par exemple Morbihan, Brest, Ajaccio, Camargue) ; sinon le statut ✗ signale un problème de service

### ✅ 14. État des sources (bandeau légende)
- [ ] Chaque couche interrogeable affiche ✓ (ok), ✗ (erreur), ○ (vide), ou ≈ (secours)
- [ ] Statut correspond à la réalité (source charge ou non)
- [ ] Au survol → tooltip affiche la raison (« Source joignable », « Fichier absent », etc.)
- [ ] L'entrée « À venir » n'affiche aucune icône de statut

### ✅ 15. Console navigateur
- [ ] Ouvrir F12 → onglet « Console »
- [ ] **Aucun message d'erreur ne doit apparaître**
- [ ] Aucun message « Erreur lors de l'attachement des gestionnaires »
- [ ] Aucun message « Erreur lors de l'ouverture de la modale »

### ✅ 16. Responsive et performances
- [ ] Carte fonctionne sur **mobile** (portrait/paysage)
- [ ] Carte fonctionne sur **tablette**
- [ ] Carte fonctionne sur **desktop** (large écran)
- [ ] Pas de ralentissements visibles
- [ ] Interactions sont fluides (pas de freezes)

### ✅ 17. Mode embed
- [ ] URL avec `?embed` → bandeau masqué, carte maximisée
- [ ] Toutes les fonctionnalités restent accessibles
- [ ] Modale d'orientation s'ouvre au démarrage
- [ ] Bouton ❓ visible même en embed
- [ ] *(v2.25.1)* Ouvrir une page d'amidomar.beta.gouv.fr qui embarque la carte (Première demande, Poursuite d'occupation, Renonciation) → la page s'affiche **en haut**, pas à la hauteur de l'iframe
- [ ] *(v2.25.1)* Dans la carte embarquée, fermer puis rouvrir la marche à suivre avec ❓ → le bouton de fermeture reçoit bien le focus (navigation au clavier, `Échap` ferme) **sans** que la page parente ne défile

### ✅ 18. Fond de carte *(bouton « Fond de carte » depuis v2.52)*
- [ ] Plus aucun sélecteur de fond flottant de carte-facile
- [ ] Cliquer le bouton « Fond de carte » (picto carte, en haut à droite) → panneau « Fond de carte » avec deux lignes **Simple** et **Aérienne** ; *(v2.51)* **Aérienne** encadré en bleu et coché ✓ au chargement
- [ ] À l'ouverture, la photographie s'affiche **et** les AOT, ports, ZMEL et zonages sont visibles dessus
- [ ] Cliquer **Simple** → le plan IGN s'affiche, les couches restent visibles ; cocher/décocher une couche fonctionne toujours
- [ ] Poser un point sur Simple, puis revenir en **Aérienne** → le point, son cercle et les couches sont toujours là
- [ ] Au clavier : Tab jusqu'au fond actif, flèche → / ← pour changer de fond
- [ ] Aucune erreur console pendant les bascules

---

### ✅ 25. Boutons de carte façon cartes.gouv.fr *(v2.52)*
- [ ] « ? » à gauche de la recherche, même hauteur (48 px) ; il rouvre la marche à suivre
- [ ] En haut à droite : « Fond de carte » puis « Couches » (pastille = nombre de couches cochées, qui change quand on coche / décoche)
- [ ] En bas à droite : plein écran au-dessus de + / −, l'échelle à gauche ; plus de « me localiser » ni de boussole
- [ ] Ouvrir « Couches » → panneau à gauche des boutons, en-tête bleu clair, bouton en Bleu France ; ouvrir « Fond de carte » le referme ; Échap ou × referment
- [ ] Plein écran → bandeau RF masqué, mention de prototype visible ; second clic → sortie
- [ ] Bouton France (en bas à gauche) → 8 territoires avec silhouette ; Guadeloupe → carte recadrée + message « 🚧 En construction… » ; Corse → recadrée, sans message
- [ ] Point ouvert : le panneau du point ne recouvre aucun bouton (il commence à droite du bouton France)
- [ ] Téléphone (390 px) : colonne à droite fond, couches, territoires, plein écran, zoom ; la recherche ne la touche pas ; un seul panneau à la fois

### ✅ 19. Règles locales — rattachement départemental *(v2.22)*
- [ ] Cliquer dans l'eau en rade de Brest → bloc « RÈGLES LOCALES », mention « Emplacement rattaché à : Finistère (29) » à **droite** du titre, et **aucune** carte orange
- [ ] Cliquer en baie de Saint-Brieuc → rattachement « Côtes-d'Armor (22) » et carte orange « ne délivre plus de nouvelles AOT… »
- [ ] Déplier la carte du 22 → le lien « S'inscrire sur la liste d'attente » ouvre bien la démarche, dans un nouvel onglet
- [ ] *(v2.38)* Cliquer en baie de Quiberon, hors zone → rattachement « Morbihan (56) », carte orange « La DDTM du Morbihan délivre… uniquement dans les zones autorisées… », **pas** de mention « Information provisoire », et à la place du bloc « À reporter » le paragraphe « Le Morbihan ne délivre plus de nouvelles AOT… »
- [ ] *(v2.38)* « Voir les zones » dans le Morbihan → « Toutes les zones du Morbihan », 4 communes listées directement (pas de secteur) — Lorient, Lanester, Riantec, Hœdic *(v2.50)* ; aucune zone du Var, ni Le Palais, Sauzon, Gâvres ou ria d'Étel
- [ ] *(v2.38)* Cliquer dans Riantec — Stervins (rade de Lorient) → carte **verte**, nom « (Riantec — Stervins) », coordonnées affichées
- [ ] *(v2.50)* Cliquer au Palais (Port Guen) → c'est la modale de la ZMEL « Anse de Le Palais et La Coulisse » qui s'ouvre ; plus aucun polygone orange à Belle-Île, à Gâvres ni dans la ria d'Étel
- [ ] *(v2.50)* Cliquer à Gâvres — Kersabu (47.70175, -3.32268) ou à Sauzon — Ster Ouen (47.37037, -3.25448) → bandeau rouge et carte orange « uniquement dans certaines zones autorisées », pas de coordonnées
- [ ] Cliquer en rade de Toulon → rattachement « Var (83) », carte orange, liste des zones **et** mention « Information provisoire » (tant que les zones ne sont pas renseignées)
- [ ] Le bloc « Règles locales » apparaît **au-dessus** de « Contexte environnemental »
- [ ] Cliquer très au large (plus de 10 km de toute côte) → **aucun** bloc « Règles locales », et aucune erreur console
- [ ] Couper le réseau puis cliquer → aucun bloc « Règles locales », le reste du popup fonctionne normalement

### ✅ 21. Zones de mouillage autorisées *(v2.23)*
- [ ] Rechercher « Saint-Tropez » → les zones apparaissent en orange sur la carte (La Bouillabaisse, Les Canebiers, puis La Rabiou, La Moutte et Les Salins vers l'est) ; « Grimaud » → 7 zones en baie de Grimaud et à Guerrevieille ; « Saint-Raphaël » → Île d'Or et Dramont ; *(v2.35)* « Hyères » → les 4 zones de la Madrague de Giens côte à côte, Le Pradeau, La Badine, La Bergerie, La Capte, Les Cabanes du Gapeau, Pothuau ; « La Seyne-sur-Mer » → les deux zones de la baie du Lazaret (un triangle, un pentagone)
- [ ] Décocher « Zones de mouillage autorisées (AOT) » dans la légende → les polygones disparaissent ; recocher → ils reviennent
- [ ] Cliquer **dans** une zone → la carte de règle locale est **verte**, première ligne « La DDTM du Var autorise les nouvelles AOT de mouillage individuel dans cette zone — sous réserve de places disponibles (Saint-Tropez — La Bouillabaisse, zone 1) », seconde ligne « identifier les autres zones autorisées », bouton « Voir les zones » ; **une seule** carte DDTM, aucun bandeau vert séparé ; et le parcours continue (marqueur posé, coordonnées affichées) — un clic en zone autorisée ne doit pas se comporter comme un clic sur un port
- [ ] Dans une zone, déplier « Identifier les autres zones autorisées » → **56** zones listées, celle où l'on se trouve n'y figure pas
- [ ] Cliquer dans le Var **hors** de toute zone → la carte est **orange**, titrée « ne délivre plus… », et les **57** zones sont listées sous « Voir les zones », chacune avec sa commune
- [ ] Déplier « Voir les zones » → les noms sont des liens soulignés
- [ ] *(v2.37)* Cliquer en mer à l'est de la presqu'île de Giens → en tête « Les plus proches de votre emplacement » : 3 zones d'Hyères avec leur distance, croissante ; dessous « Toutes les zones du Var » avec « Secteur Ouest Var » et « Secteur Est Var », **repliés**
- [ ] *(v2.37)* Ouvrir « Secteur Ouest Var » → 7 communes de Bandol au Lavandou ; ouvrir Hyères → 10 zones, nommées sans « Hyères — », avec « emplacements » (jamais « unités »)
- [ ] *(v2.37)* Cliquer une zone de la section « proches », puis une zone d'une commune ouverte → la carte se recadre à chaque fois, les sections restent ouvertes
- [ ] *(v2.37)* Sur téléphone (≈ 390 px), le panneau reste lisible : secteurs et communes sur une ou deux lignes, distance à droite
- [ ] Cliquer un nom → la carte se recadre sur la zone, celle-ci n'est **pas** cachée par le popup, et la liste reste dépliée
- [ ] Cliquer un second nom à la suite → le recadrage fonctionne aussi

### ✅ 22. Coordonnées retenues par une règle locale et zones réservées aux professionnels *(v2.33)*
- [ ] Cliquer en mer dans les Côtes-d'Armor (baie de Saint-Brieuc, Sept-Îles) → carte orange du 22, **aucun** bloc « À reporter dans le formulaire », à la place un paragraphe orange « Les Côtes-d'Armor ne délivrent plus de nouvelles AOT… les coordonnées GPS de cet emplacement ne sont donc pas proposées » ; le marqueur reste posé ; « Réduire » → la barre n'affiche pas de coordonnées
- [ ] Même point avec `?vue=existant` → le bloc « À reporter » est présent, coordonnées affichées
- [ ] Cliquer dans le Var hors zone, **tant que `brouillon` vaut `true`** → coordonnées affichées (masquage inactif), mention « Information provisoire »
- [ ] Passer `brouillon` à `false` dans `data/ddtm-messages.json` (test local) puis cliquer dans le Var hors zone → paragraphe « Le Var ne délivre plus… », pas de coordonnées ; cliquer dans une zone → carte verte et coordonnées
- [ ] Cliquer très au large (département inconnu) → coordonnées affichées
- [ ] Passer `public` à `professionnels` sur une zone (test local) → elle est dessinée en **gris** ; cliquer dedans → carte **grise à cadre orange** titrée « Cet emplacement est dans une zone réservée uniquement aux professionnels », pas de coordonnées ; dans la liste des zones depuis un autre point, elle porte la mention « réservée uniquement aux professionnels »
- [ ] Couper le réseau puis cliquer → coordonnées affichées (aucun rattachement, donc aucune retenue)
- [ ] Vérifier que la détection des parcelles conchylicoles marche toujours (§8) : les deux fonctionnalités partagent `pointDansAnneau`

### ✅ 20. Dégagement du point cliqué sous le popup *(v2.22)*
- [ ] Cliquer dans le coin **bas-gauche** de la carte, là où le popup s'affiche → la carte glisse et le marqueur (rouge jusqu'à la v2.65, à la couleur de la réponse depuis la v2.66) reste visible à droite du panneau
- [ ] Cliquer ailleurs sur la carte, loin du popup → **aucun** glissement
- [ ] Réduire la fenêtre sous 700 px, cliquer sous le popup → le glissement se fait vers le **haut**, pas vers la droite
- [ ] Activer « réduire les animations » dans le système → le glissement est instantané, sans transition
- [ ] Après l'arrivée des cartes (le popup grandit), le marqueur est toujours visible

### ✅ 22. Recherche par coordonnées GPS *(v2.25)*
- [ ] Saisir `43.267710, 6.622611` → une entrée épinglée « Point GPS — 43.267710, 6.622611 » **en tête** du déroulant, avec `43°16.063'N 6°37.357'E` en sous-titre
- [ ] Rien ne bouge sur la carte tant que l'entrée n'est pas sélectionnée
- [ ] Sélectionner l'entrée → la carte se centre, le marqueur (à la couleur de la réponse depuis la v2.66) est posé et le popup s'ouvre comme pour un clic (coordonnées reportables, environnement, règles locales)
- [ ] Saisir `43,267710, 6,622611` (virgule décimale, copie depuis Excel/Grist) → même point
- [ ] Saisir `43°16.063'N 6°37.357'E` → même point
- [ ] Saisir `43°16'03.8"N 6°37'21.4"E` → même point à ~1 m près
- [ ] Saisir `6.622611, 43.267710` (inversé) → le point est corrigé et le sous-titre indique l'inversion
- [ ] Saisir `43.26` → entrée d'aide « Format attendu : … » ; cliquer dessus **conserve** `43.26` dans le champ
- [ ] *(v2.31)* Saisir `43,267710 6,622611` (virgule décimale, séparateur espace — copie de deux cellules voisines) → même point
- [ ] *(v2.31)* Saisir `43,267710; 6,622611` → même point
- [ ] *(v2.31)* Saisir `43,2677N 6,6226E` → même point à une dizaine de mètres près
- [ ] *(v2.31)* Saisir `43°16,063'N 6°37,357'E` (virgule nautique) → même point que la version à point décimal
- [ ] *(v2.31)* Saisir `43,16` → **aucune** entrée « Point GPS » ; une entrée « Écrivez 43.16 ou 43 16 — virgule ambiguë », **affichée en entier** (non tronquée), et cliquer dessus **conserve** `43,16` dans le champ
- [ ] *(v2.31)* Saisir `44,1`, puis `-1,16`, puis `43, 6` → même refus explicite à chaque fois, jamais de point posé
- [ ] *(v2.31)* Saisir `Gruissan, Aude` → résultats de communes, **aucune** entrée « Virgule ambiguë » parasite
- [ ] Saisir `Saint-Tropez` → résultats de communes de la Géoplateforme, **aucune** entrée « Point GPS » parasite
- [ ] Saisir une coordonnée en Bretagne (`47.4869, -3.0997`, Port-Haliguen) → le point tombe bien dans le Morbihan, longitude négative gérée
- [ ] Le placeholder affiche « Lieu ou Coordonnées GPS » sans troncature *(v2.36)*
- [ ] *(v2.36)* Le champ a l'allure de celui de cartes.gouv.fr : 48 px de haut, fond gris clair, trait bleu en bas, bouton loupe carré bleu ; sur un écran plus étroit (≈ 900 px), il se réduit sans passer sous la colonne de droite

---

### ✅ 23. Vue « mouillage existant » *(v2.26)*
- [ ] Ouvrir la carte **sans paramètre** → modale « Choisir un emplacement de mouillage en 4 étapes », 4 étapes, bouton « Commencer »
- [ ] Ouvrir la carte avec **`?vue=existant`** → modale « Visualiser votre mouillage actuel », 3 étapes, bouton « Visualiser mon mouillage »
- [ ] Dans cette vue, l'étape « port ou ZMEL » (bloc vert) et l'étape « copier les coordonnées » sont **absentes**
- [ ] Coller une coordonnée (ex. `43.267710, 6.622611`) dans le champ de recherche → la carte se centre, le popup s'ouvre, et **l'étape 2 passe au ✓** en gardant son numéro 2 (pas 3)
- [ ] Cliquer directement sur la carte dans cette vue → même traitement que dans la vue par défaut (marqueur, popup, couches), l'étape 2 passe au ✓
- [ ] Bouton ❓ → rouvre bien la modale « Visualiser votre mouillage actuel », pas celle par défaut
- [ ] Ouvrir avec **`?vue=nimportequoi`** → modale par défaut à 4 étapes (aucune régression du comportement historique)
- [ ] Ouvrir avec **`?embed&vue=existant`** → bandeau masqué **et** modale « mouillage existant »

---

## 10. Résolution de problèmes courants

### Une page qui embarque la carte s'ouvre au milieu au lieu du haut *(v2.25.1)*
**À vérifier dans cet ordre :**
1. **Un `focus()` est-il posé pendant l'initialisation du script ?** C'était la cause en octobre 2026 : `ouvrirGuide()` posait le focus sur `#guide-fermer` au démarrage, et le navigateur fait défiler la page porteuse jusqu'à l'iframe dont un élément prend le focus. Le correctif passe `{ sansFocus: true }` à l'ouverture automatique.
2. **Un focus posé plus tard l'est-il avec `preventScroll: true` ?** `ouvrirGuide` et `ouvrirModale` doivent l'être — sans quoi le saut revient à la première réouverture.
3. **Ce n'est pas une ancre.** L'URL de l'iframe n'a pas de `#`, et aucun paramètre d'URL ne pilote ce comportement : le seul paramètre lu est `embed`, qui masque le bandeau. Rien à corriger côté CMS du site porteur.
4. **Mesurer plutôt que supposer :** sur la page porteuse, comparer `window.scrollY` au chargement avec la position de l'iframe (`iframe.getBoundingClientRect().top + window.scrollY`). Un écart de quelques dizaines de pixels signe un défilement vers l'iframe, pas une restauration de position ni une ancre.

### Une coordonnée saisie n'ouvre pas le popup, ou tombe au mauvais endroit *(v2.25)*
**À vérifier dans cet ordre :**
1. **L'entrée a-t-elle été sélectionnée ?** Taper les coordonnées ne suffit pas : il faut cliquer l'entrée « Point GPS » (ou la valider au clavier). C'est volontaire — l'usager confirme l'interprétation avant que la carte bouge.
2. **Le popup dit « vous êtes à terre » ?** Le point est pris en charge normalement ; c'est la détection terre/eau qui parle (§4.4). Si le fond de carte ne s'est pas chargé, la détection locale n'a rien à lire et l'arbitrage Shom ne peut pas répondre : vérifier d'abord le fond de plan.
3. **Le point tombe à l'autre bout de la carte ?** Latitude et longitude sont probablement inversées *et* le couple inversé tombait lui aussi dans l'emprise France — le garde-fou ne peut alors pas trancher. Vérifier l'ordre : latitude d'abord.
4. **Rien ne s'affiche dans le déroulant ?** La saisie fait-elle au moins 3 caractères (`minChars` du contrôle) ? Une saisie de chiffres non interprétable doit afficher l'entrée « Format attendu » — si même elle n'apparaît pas, le provider n'est pas branché : vérifier que `GpsGeocoder` figure bien dans `providers` au `map.addControl`.
5. **Après une mise à jour de carte-facile :** le contrôle doit toujours exposer l'option `providers` et consommer `label`, `description`, `icon`, `center` et `data` d'un résultat. Une refonte de son API casserait la recherche GPS sans erreur de syntaxe.

### Une saisie à virgule affiche « Virgule ambiguë » au lieu du point *(v2.31)*
C'est volontaire, et ce n'est pas un refus de la virgule : `43,16` peut se lire 43.16 (décimale française) comme 43 / 16 (latitude, longitude), et la carte ne choisit pas à la place de l'usager. Lever le doute suffit :
- recopier l'une des deux saisies que le message propose — `43.16` ou `43 16` ;
- écrire la décimale avec un point — `43.16, 6.37` ;
- ou séparer les deux coordonnées autrement que par une virgule — `43,16 6,37`, `43,16; 6,37` ;
- ou garder le format nautique — `43°16.063'N 6°37.357'E`.

Si à l'inverse une saisie à virgule dont la lecture est certaine (`43,267710 6,622611`, `43,267710, 6,622611`) affiche ce message, c'est un vrai défaut : vérifier `normaliserSaisieGps` et rejouer le jeu de cas du §4.6 des TESTS_FONCTIONNELS.md.

### Les parcelles de cultures marines ne s'affichent pas, ou le clic ne les détecte pas *(v2.18)*
**À vérifier dans cet ordre :**
1. **Le secteur est-il couvert ?** Seuls le Finistère, l'Ille-et-Vilaine et la Charente-Maritime publient un flux. Partout ailleurs, c'est normal : le popup affiche « Cultures marines : non vérifiées ici ».
2. **Le flux répond-il ?** Ouvrir dans un navigateur le `GetCapabilities` du flux concerné (URL dans `CADASTRES_CM`). S'il répond mais que le clic ne détecte rien, tester un `GetFeature` : un `ExceptionReport` signale une panne serveur côté GéoIDE — c'est le cas de la DDTM 50 depuis au moins le 13/10/2026 (encodage `8859part1`).
3. **Ordre des axes :** si une requête construite à la main ne renvoie jamais rien, vérifier que la `BBOX` est bien en **latitude, longitude** (WFS 1.1.0 + `EPSG:4326`) et non l'inverse.
4. **Emprise :** une parcelle visible mais non détectée au clic peut être hors de l'`emprise` enregistrée dans `CADASTRES_CM` (emprises relevées le 13/10/2026 ; à rafraîchir si une DDTM étend sa couche).
5. **Une seule couche s'affiche sur quatre :** vérifier que `tiles` est bien une liste et que les couches `cultures-1-layer`, `cultures-2-layer`, `cultures-3-layer` existent (`map.getLayer(...)` en console).

### Ports/ZMEL ne réagissent pas au clic
**Diagnostic:**
1. Ouvrir F12 → Console
2. Vérifier qu'aucun message d'erreur n'apparaît
3. Si « Erreur lors de l'attachement » → les couches n'existent pas

**Solutions:**
- Vérifier que le fichier `data/zmel.geojson` existe et est valide, et que le WFS du Shom (zones portuaires) répond
- Vérifier que le serveur fonctionne (mode local) ou que GitHub Pages est accessible (en ligne)

### Curseur ne change pas au survol
**Diagnostic:**
- Les handlers `mouseenter/mouseleave` ne sont pas attachés
- Couche inexistante ou non chargée

**Solutions:**
- Voir ci-dessus (ports/ZMEL ne réagissent pas)

### Cercle d'évitage ne s'affiche pas
**Diagnostic:**
- Le point cliqué est à plus de 100 m de toute AOT existante → comportement normal (v1.2), le calcul ne s'applique qu'à moins de 100 m (voir §4.2 et §9.11)
- *(v2.3)* Un des deux champs du rayon d'évitage (bloc de proximité de la modale depuis v2.5) est vide → le calcul n'est pas considéré comme fait (plus de colonne d'eau par défaut)
- Vérifier que des AOT existent dans `data/aot-existantes.geojson`
- Vérifier que la couche « Autres mouillages » est cochée

**Solutions:**
- Recharger la page (Ctrl+R)
- Vérifier l'état de la source dans la légende
- Se rapprocher (moins de 100 m) d'une AOT existante pour tester le formulaire

### Le popup d'environnement reste bloqué sur « interrogation en cours »
**Diagnostic:**
- L'appel à l'API Carto IGN (voir §4.3) met plus de 8 secondes à répondre ou échoue silencieusement, puis le repli WFS (6 s maximum) est lui aussi attendu

**Solutions:**
- Comportement attendu : au bout de 8 secondes (puis du délai du repli WFS, 6 s maximum), l'affichage bascule automatiquement sur un état de secours — aucune action requise, les coordonnées GPS restent accessibles dans tous les cas
- Vérifier la connexion réseau si le blocage semble anormalement long

### Le popup n'identifie aucune zone Natura 2000 alors que le point est dans un site
**Diagnostic:**
- Ouvrir la console réseau et vérifier que les appels vont bien vers `apicarto.ign.fr/api/nature/natura-habitat` et `natura-oiseaux` (et non `sic`/`zps`, qui renvoient une 404)
- Vérifier que le nom est lu sur `properties.sitename` pour Natura 2000 et `properties.nom` pour les ZNIEFF
- Sur un très grand site, une réponse de plus de 8 secondes est coupée : le popup affiche alors l'état de secours

### Un clic sur l'eau met du temps à afficher le marqueur et les coordonnées
**Diagnostic:**
- Comportement attendu depuis la v2.0 : chaque clic sur l'eau attend d'abord la réponse du WFS APB (§4.3bis), jusqu'à 4 secondes, avant d'afficher marqueur et coordonnées — ce n'est pas un bug
- Si l'attente dépasse nettement 4 secondes, vérifier que le délai de `interrogerAPB` n'a pas été modifié, et que `data.geopf.fr` répond (voir §4.3bis)

**Solutions:**
- Rétablir les codes et les champs ci-dessus dans `interrogerZonesProtegees` ; ne pas se fier à la documentation seule, tester l'appel en réel (voir `TESTS_FONCTIONNELS.md`, test 5quater)

### « Nature du fond : à vérifier » s'affiche presque partout *(v2.15)*
Ce n'est probablement pas une panne. La couche du Shom ne couvre pas tout le littoral : elle synthétise 45 cartes sédimentaires publiées entre 1990 et 2023, et il manque des feuilles entières. Mesuré le 12/10/2026 : 3 % de réponses en Côtes-d'Armor, 27 % en Ille-et-Vilaine, contre 87 à 100 % en Finistère, Morbihan et Var. Pour distinguer une vraie panne d'un trou de couverture : une panne n'affiche **aucun** bloc « Nature du fond », tandis qu'un trou affiche le message « à vérifier ».

### Faux « vous êtes à terre » au milieu d'un large estran *(corrigé le 14/10/2026)*
Symptôme caractéristique : l'avertissement apparaît sur un point d'estran manifestement maritime, **et disparaît quelques mètres plus loin**. Ce n'est pas le trait terre-mer qui se trompe, c'est le test de couverture (§4.4.2) : dans une baie très large à marée basse, le point peut être à plus de `CONFIG.rayonCouvertureShom` de toute terre cartographiée, et la fonction conclut à tort « hors couverture ». Le caractère capricieux vient de l'isoligne du rayon, qu'on franchit en quelques mètres.
Pour le diagnostiquer : interroger le service en réel sur le point, avec les deux filtres. `INTERSECTS` à 0 objet et `DWITHIN` à 0 objet alors que le point est évidemment en mer = rayon trop court. Rayon porté de 5 à 20 km le 14/10/2026.

### Un clic sur une plage ou un estran affiche encore « vous êtes à terre » *(v2.14)*
L'avertissement n'est levé que si le trait terre-mer du Shom répond, et répond « côté mer ». Dans l'ordre :
1. **Le point est-il vraiment sur le DPM ?** Au-dessus de la laisse des plus hautes mers astronomiques, le haut de plage est juridiquement terrestre : le verdict est alors correct.
2. **Le service répond-il ?** Dans l'onglet réseau, chercher l'appel à `services.data.shom.fr`. Une erreur, un délai dépassé (3 s) ou une absence d'appel conduit au repli prudent, qui maintient l'avertissement.
3. **Est-on en outre-mer ?** Le produit ne couvre que la France métropolitaine : hors métropole, la réponse est toujours un repli.
3 bis. **Est-on hors département littoral ?** *(v2.17)* Si le point et son voisinage de 5 km ne renvoient aucun objet, la couche ne couvre pas l'endroit : la fonction ne conclut pas et l'avertissement est maintenu. Normal à l'intérieur des terres, anormal sur un littoral — dans ce second cas, vérifier les deux appels au Shom dans l'onglet réseau.
4. **Le filtre porte-t-il bien `SRID=4326;` ?** Sans ce préfixe, la couche étant en Lambert 93, le service renvoie zéro objet — ce qui produirait l'inverse du bug (tout passerait pour de la mer). À vérifier si des clics en pleine campagne cessent d'être refusés.

### Un clic en pleine terre n'affiche aucun avertissement *(corrigé en v2.17)*
Symptôme : le popup affiche les coordonnées et le contexte environnemental alors que le point est manifestement à terre, sans qu'aucun appel à `services.data.shom.fr` n'apparaisse dans l'onglet réseau. C'est la signature de l'ancien comportement : la détection locale renvoyait « indéterminé » faute d'objet terrestre au pixel, et un verdict indéterminé n'appelait pas le Shom. Si le symptôme réapparaît :
1. **Y a-t-il un appel au Shom ?** S'il n'y en a aucun, le problème est dans la détection locale (`estSurLEau`), pas dans l'arbitrage.
2. **Que renvoie `estSurLEau` ?** Attendu : `false` sur tout point sans objet `hydro_` et sans la couleur de la mer, dès lors que `mapTerrain.areTilesLoaded()` est vrai. Un `null` à cet endroit signale une régression de la v2.17.
3. **La carte fantôme est-elle chargée ?** `mapTerrain.areTilesLoaded()` à `false` renvoie légitimement « indéterminé » : attendre le chargement et recliquer.

### Clic à terre ne fonctionne pas (sur l'un ou l'autre fond)
**Diagnostic:**
- Tuiles du fond **Simple** non chargées — y compris si le fond **Aérien** est affiché : la détection terre/eau dépend toujours de la carte fantôme calée sur le fond Simple (voir §4.4), jamais du fond réellement visible
- Contrôle déclaré indéterminé (laisse passer l'usager)

**Solutions:**
- Vérifier la connexion réseau
- Attendre le chargement des tuiles (y compris en tâche de fond, sur la carte fantôme)
- Cliquer ailleurs sur la carte

### La colonne d'eau ne se pré-remplit pas *(v2.6)*
**Diagnostic:**
- Note « Estimation indisponible à cet endroit » : l'API EMODnet n'a pas répondu en 5 s (`CONFIG.delaiProfondeur`), a répondu sans valeur, ou le point est asséché (colonne < 0,5 m) — vérifier dans l'onglet Réseau l'appel à `rest.emodnet-bathymetry.eu/depth_sample`
- `data/ram-ports.json` absent ou illisible : aucune estimation possible (la console réseau montre une erreur sur ce fichier)

**Solutions:**
- L'usager saisit la valeur à la main ; aucune action bloquante
- Valeur jugée fausse : c'est une approximation (maille de 115 m, port le plus proche à vol d'oiseau, vives-eaux moyennes), l'usager la corrige

### Une couche affichée ne semble jamais « valider » un clic (PNM, AMP, herbiers)
**Diagnostic:**
- Comportement normal (v1.2) : ces couches restent affichables/masquables normalement dans la légende, mais ne sont **pas interrogées** lors du clic (aucune API d'identification de zone disponible pour elles, voir §4.1.d et §5) — la mention générique de non-détection s'affiche dans le popup

**Solutions:**
- Aucune action requise ; intégrer ces couches à `interrogerZonesProtegees` dans `index.html` une fois une source adaptée identifiée

---

### Les coordonnées GPS n'apparaissent pas après un clic en mer *(v2.33)*
- **Symptôme** : marqueur posé, carte « Règles locales » orange, mais pas de bloc « À reporter dans le formulaire » — à la place, un paragraphe orange.
- **Ce n'est pas une panne** : la DDTM du point (`Emplacement rattaché à…`) porte `coordonnees_hors_zone: false` et `brouillon: false` dans `data/ddtm-messages.json`, et le point n'est pas dans une zone ouverte à tous de `data/zones-aot.geojson`. C'est le comportement attendu (§4.4ter).
- **Si les coordonnées devraient s'afficher** : vérifier que la zone existe dans le GeoJSON avec le bon `ddtm` et `public: "tous"` (une zone `professionnels` retient aussi les coordonnées) ; vérifier que le point y tombe vraiment (le test est géométrique, pas visuel) ; vérifier que l'URL ne porte pas `?vue=existant` à l'envers de ce qu'on croit. Pour désactiver temporairement le masquage d'une DDTM sans toucher au code : `brouillon: true`.

### Des AOT simulées semblent flotter au large, loin de toute côte *(v2.32)*

Ce n'est pas une erreur de placement. Les positions sont mesurées contre le
**trait terre-mer du Shom**, qui porte les roches, îlots et platiers découvrants
que le fond de plan vectoriel de l'IGN ne dessine pas à toutes les échelles. Un
mouillage à 120 m d'une roche cartographiée par le Shom paraît donc isolé sur le
fond IGN. Vérifié le 30/10/2026 au nord de Bréhat : 7 objets Shom dans un rayon
de 300 m autour du point `-3.0284, 48.8377`, le plus proche à 121 m, aucun visible
sur le fond. Pour s'en convaincre, interroger le WFS `LIMTM` sur une emprise de
300 m autour du point.

---

## 11. Historique des corrections

### v2.86 — 28 décembre 2026
**Calques nature de l'IGN : la carte ne demande plus d'images qui n'existent pas**
- Constat du 28/12/2026 sur la version en ligne : 30 erreurs 404 à l'ouverture, plus de 100 par vue de près. Elles venaient des calques Natura 2000, pas du fond de carte (détail : `data/SOURCES.md` §3).
- Ce qui change : les cinq calques IGN / INPN sont limités aux niveaux de tuile 6 à 16, les seuls servis. Validé par Nicolas le 28/12/2026 (« Prépare le correctif »).
- Pour l'usager : affichage identique aux zooms utiles, moins de demandes réseau. Une vraie panne redevient visible dans la console.
- Alternative écartée : ne rien changer (gêne presque nulle).
- Reste : 4 erreurs à l'ouverture (images hors de la zone couverte, côté Espagne) ; une erreur passagère de l'IGN peut être gardée 21 jours par le navigateur et laisser un trou sur la vue France.
- Tests : §37.

### Dépôt — 28 décembre 2026 (carte inchangée, toujours v2.85)
- Contrôle des données personnelles, des secrets et des exports avant chaque commit (`.gitleaks.toml` et hook git `pre-commit`), validé par Nicolas. Limites : ni noms, ni adresses postales, ni contenu des images et des fichiers binaires. Détail dans `CLAUDE.md` (règle 2) et `MEMOIRE.md`.
- Adresse e-mail retirée du §12.

### v2.85 — 18 décembre 2026
**Bandeau : nouveau titre orange, alerte en cartouche blanc, texte et liens harmonisés ; téléphone : l'accueil se replie quand on touche la recherche**
- Retour de Nicolas après essai sur son téléphone (18/12/2026), validé après démonstration (« OUI »).
- Ce qui change : voir le bloc « v2.85 » du §4.0 C5.
- Alternative écartée : titre sur deux lignes (« Habitat sensible », puis la phrase) ; Nicolas préfère une seule phrase.
- Tests : §15 (cartouche blanc), §34.1 point 3 (accueil replié), §36 (titre). Non vérifié : vrai téléphone avec le clavier ouvert.

### v2.84 — 17 décembre 2026
**Lien vers la Première demande : « Sable » et « Vase » séparés dans la « Nature du fond »**
- Besoin validé par Nicolas (17/12/2026) : le formulaire propose désormais « Sable » et « Vase » à la place de « Sable ou vase ». La carte envoyait encore l'ancien libellé, et DN refuse **tout** le tableau dès qu'une valeur est inconnue : ni sable, ni vase, ni l'herbier ou le maërl envoyés avec eux n'étaient plus préremplis.
- Ce qui change : la correspondance se fait par **code Shom** (tableau du §4.8) et non plus par famille. Un fond mixte coche deux options (« Sables vaseux » → « Sable » et « Vase »).
- Effets voulus : sables et cailloutis → « Sable » **et** « Roche » (au lieu de « Roche » seule) ; sables et graviers → « Sable », graviers envasés → « Vase » (rien auparavant). Graviers seuls : toujours rien.
- Inchangé : la clé du champ, l'affichage de la carte et ses conseils d'ancrage (toujours par famille), l'ajout de l'herbier et du maërl (v2.81).
- Même table que la base des AOT, qui préremplit la Poursuite.
- Vérifié en lecture le 17/12/2026 sur la page publique de préremplissage : clé inchangée, « Sable ou vase » absent, « Sable » et « Vase » présents.
- Tests : §23.10 de `TESTS_FONCTIONNELS.md`.

### v2.83 — 17 décembre 2026
**Lien vers la Première demande : nom du ou des sites Natura 2000 prérempli**
- Besoin validé par Nicolas (17/12/2026) : le formulaire a depuis ce jour un champ « Nom du ou des sites Natura 2000 » (facultatif). La carte connaît ces noms mais l'usager devait les recopier.
- Ce qui change : le lien de « Débuter ma demande » porte aussi le nom du site. Deux sites sont séparés par « ; », comme dans la base des AOT, et non plus par une virgule : certains noms en contiennent une (« Golfe du Morbihan, côte ouest de Rhuys »).
- Hors site, ou service muet : aucun nom envoyé. Si un seul des deux zonages (habitats, oiseaux) répond, seuls les noms trouvés partent. L'usager peut corriger.
- Inchangé : l'affichage de la carte, y compris la ligne à copier « Nom de la zone Natura 2000 », qui garde la virgule entre deux sites.
- Technique : clé `naturaSite` de `DN_PREREMPLISSAGE`, relue le 17/12/2026 sur la page publique de préremplissage.
- Tests : §23.9 de `TESTS_FONCTIONNELS.md`.

### v2.82 — 17 décembre 2026
**« Mouillages voisins : rayon d'évitage à vérifier » en bas du bandeau, avec un triangle d'attention**
- Demande de Nicolas (17/12/2026), validée après démonstration (« Oui, livre »). L'étiquette blanche coupait la lecture entre la réponse et les liens.
- Ce qui change : voir le bloc « v2.82 » du §4.0 C5. « Risque de collision » suit la même place et le même triangle, sur fond rouge.
- Alternative écartée : garder l'étiquette blanche en bas, avec le triangle elle ressemble à un bouton.
- Tests : `test_mouillages_voisins_chromium.js` contrôle la place et le triangle, avant et après la saisie de la longueur.

### v2.81 — 17 décembre 2026
**Lien vers la Première demande : herbier et maërl ajoutés à la « Nature du fond »**
- Constat de Nicolas (17/12/2026, essai réel de la v2.80 au 47.76827, -4.00691) : la question herbier / maërl s'ouvre bien sur « Oui », mais « Nature du fond » reste vide. À ce point, le Shom dit « Sables et graviers » (rien d'envoyé) et l'OFB « Mosaïque d'habitats avec le maërl ». Les deux réponses ne se tenaient pas.
- Ce qui change (validé par Nicolas le même jour, **modifie l'arbitrage du 17/11/2026** « jamais herbier ni maërl ») : un herbier ou du maërl connu de l'OFB **au point exact** coche l'option correspondante, en plus de la réponse du Shom quand il y en a une.
- Inchangé : connu à moins de 50 m seulement → « Oui » à la question, mais rien de plus dans la nature du fond. Jamais la matte morte. Affichage de la carte identique, aucune requête de plus.
- Limite : les secteurs d'herbier de l'OFB sont plus larges que l'herbier réel ; « Herbier » peut être coché à tort. L'usager peut corriger. Même donnée que le bandeau orange.
- Côté base : la Poursuite, préremplie par Grist, garde l'ancienne règle (à aligner dans l'autre dépôt si Nicolas le souhaite).
- Tests : §23.8 de `TESTS_FONCTIONNELS.md`.

### v2.80 — 17 décembre 2026
**Lien vers la Première demande : « Oui » prérempli quand un herbier ou du maërl est connu à moins de 50 m**
- Besoin validé par Nicolas (17/12/2026) : en site Natura 2000, le formulaire demande si le mouillage est sur un herbier ou un fond de maërl, ou à moins de 50 m. La carte peut souvent le savoir (inventaires de l'OFB) mais ne le transmettait pas.
- Ce qui change : le lien de « Débuter ma demande » porte `Oui` quand l'OFB en connaît un à moins de 50 m. Sinon (rien de connu, service muet), rien n'est envoyé et la question reste vide. Jamais « Non ». L'usager peut corriger la réponse.
- Inchangé : l'affichage de la carte. Un herbier situé à 30 m préremplit « Oui » sans ajouter de point de vigilance, calculé au point exact.
- Technique : `herbierOuMaerlProche` (deux requêtes de plus vers l'OFB, en parallèle des autres, même délai maximal), clé `herbier50m` de `DN_PREREMPLISSAGE`, relue le 17/12/2026 sur la page publique de préremplissage (options « Oui », « Non », « Je ne sais pas »). Piège de distance du service : `data/SOURCES.md` §4.
- Conséquence : toutes les valeurs de la couche maërl comptent (rhodolithes, mosaïques, Peyssonnelia), comme au clic depuis la v2.39.
- Tests : §23.8 de `TESTS_FONCTIONNELS.md`. Ouverture d'un vrai lien dans DN : faite par Nicolas le 17/12/2026, « Oui » bien prérempli.

### v2.79 — 17 décembre 2026
**Bandeau orange « habitat sensible » : invitation à déplacer le mouillage**
- Demande de Nicolas (17/12/2026) : sur un herbier ou du maërl, il faut absolument inviter le pétitionnaire à déplacer son mouillage hors des habitats sensibles. Constat : le bandeau restait vert, le conseil était deux clics plus bas (lien « Zone sensible », puis « Voir ce que ça implique »).
- Ce qui change : voir le bloc « v2.79 » du §4.0 C5. Bandeau orange, titre « Habitat sensible : nous vous invitons à déplacer votre mouillage », ligne nommant l'habitat, lien « Afficher les herbiers sur la carte », paragraphes du bandeau vert gardés, conseil de la ligne « Zone sensible » déplié d'office, repère orange.
- Arbitrages de Nicolas pendant la démonstration : le coralligène est inclus ; le ton est une invitation (ce n'est pas interdit) ; les paragraphes « Pour effectuer votre demande » restent dans le bandeau ; la ligne ne dit pas « Ce n'est pas interdit, mais… ».
- Alternative écartée : bandeau rouge « demande impossible » — faux, l'inventaire de l'OFB est indicatif et rien n'interdit le dépôt.
- Complément demandé par Nicolas (17/12/2026) : bandeau orange aussi quand le département n'est pas trouvé. Constaté sur la carte en ligne, en rade de Brest (48.36270, -4.44715, banc de maërl) : le rattachement départemental n'avait pas répondu et aucun bandeau ne s'affichait.
- Tests : `test_bandeaux_chromium.js` passe à 41 contrôles (onze nouveaux, inventaires OFB simulés) ; quatre harnais qui simulent un herbier adaptés au bandeau orange. Voir `TESTS_FONCTIONNELS.md` §36.

### v2.78 — 16 décembre 2026
**Bandeaux de réponse réécrits : la réponse, puis où aller ; coordonnées redonnées pour la poursuite**
- Demande de Nicolas (16/12/2026) : rendre les bandeaux vert et rouge plus clairs. En rouge, dire à l'usager de chercher ailleurs et où ; en vert, lui faire comprendre qu'il peut déposer une demande mais qu'il doit lire les points d'attention. Principe de lecture qu'il a fixé : le bloc de couleur est lu en premier ; en rouge le reste est facultatif sauf les zones autorisées ; en vert, repérer zone sensible et mouillages voisins ; pas de redite.
- Méthode : trois séries d'avis d'experts **simulés** (droit du domaine public, rédaction administrative claire, ergonomie, plaisanciers novice et titulaire), puis cinq démonstrations sur la carte en ligne, corrigées par Nicolas à chaque fois. Validation finale : « Oui, livre » (16/12/2026).
- Ce qui change : voir le bloc « v2.78 » du §4.0 C5, qui fait foi. En bref : bandeau vert « Sous réserve de validation de la DDTM. » + « Avant votre demande, vérifiez : » + « Pour effectuer votre demande : » ; bandeaux rouges avec une ligne de raison, « Pour une nouvelle demande, consultez : » et « Vous avez déjà une autorisation ici ? » ; ligne « Zones autorisées par la DDTM du … » sans « Emplacement rattaché à », zones les plus proches d'office hors zone ; « Environnement » → « Zone sensible » ; en rouge, le reste derrière « Autres informations sur cet emplacement » ; rubrique du bas « Pour effectuer votre demande » en deux parties.
- Décisions de Nicolas du 16/12/2026 : (1) les titres des bandeaux ne changent pas — on demande une autorisation, pas un mouillage ; (2) **les coordonnées GPS sont redonnées hors zone, pour la poursuite d'occupation** : la règle de la v2.33 est renversée, la règle locale ne retient plus que la nouvelle demande (bouton « Débuter ma demande »).
- Données : `data/ddtm-messages.json`, millésime 2026-12-16. `message_titre` devient « Aucune zone ouverte aux nouvelles demandes dans ce département » (22) et « Une nouvelle demande n'est possible que dans une zone autorisée » (56, 83) ; `message_titre_zone` devient « Cet emplacement est dans une zone autorisée » (56, 83). Textes de détail, liens et `message_hors_zone` inchangés (ce dernier n'est plus affiché).
- Écarts par rapport à la dernière démonstration, signalés à Nicolas : en vert la phrase est « Cet emplacement est dans une zone autorisée (Riantec — Stervins) » et non « dans la zone Riantec — Stervins. » (le nom reste ajouté par le code, pour toutes les zones) ; en Côtes-d'Armor le texte de la DDTM et le lien d'inscription sont affichés d'office sous la ligne (le lien du bandeau y mène) ; « ZMEL et ports sur la carte » n'est un lien que si une des deux couches est décochée ; les cartouches des mouillages voisins sont gardés.
- Alertes des experts non traitées : jargon (DDTM, ZMEL, ZNIEFF, évaluation des incidences) ; « positions simulées » fait douter un novice ; à vérifier avec une DDTM : « évaluation des incidences Natura 2000 » plutôt qu'« étude d'incidence », une ZNIEFF seule n'impose rien, tout arrêté de biotope n'interdit pas les corps-morts, la liste d'attente ne donne pas de priorité.
- Tests : nouveau `test_bandeaux_chromium.js` (§36) ; harnais existants adaptés aux nouveaux textes. Voir `TESTS_FONCTIONNELS.md` §36.

### v2.77 — 15 décembre 2026
**Panneau flottant collé au bas de l'écran (largeurs de 701 à 999 px)**
- Constat de Nicolas (15/12/2026, capture à l'appui) : une bande de carte de 40 px restait visible sous le panneau flottant. Ces 40 px laissaient la place à la bande grise des sources, repliée derrière le bouton « i » depuis la v2.76 : la bande ne servait plus à rien (trop étroite pour lire la carte ou y cliquer). Solution proposée et validée par Nicolas le même jour (« Oui, colle-le »).
- Ce qui change, entre 701 et 999 px de large seulement : le panneau ouvert et la barre réduite touchent le bas de l'écran (`bottom:0`), coins arrondis en haut seulement ; le panneau gagne 40 px de hauteur utile (`limiterHauteurPanneau` ne retranche plus les 40 px). Il reste à 66 px du bord gauche : le bouton des territoires, en bas à gauche, n'est pas recouvert. Le bouton « i » et l'échelle, en bas à droite, ne bougent pas.
- Inchangé : l'accueil (carte flottante accrochée sous la recherche, à la hauteur de son texte, même position qu'avant) ; le panneau permanent à partir de 1 000 px (v2.68) ; le volet du téléphone (v2.71), déjà collé au bas.
- Alternative écartée : étendre le panneau permanent de gauche aux largeurs intermédiaires — il ne resterait que 280 px de carte à 700 px de large.
- Tests : `test_panneau_epure_chromium.js` passe à 24 contrôles (trois nouveaux à 850 px). Voir `TESTS_FONCTIONNELS.md` §35.

### v2.76 — 15 décembre 2026
**Panneau épuré façon maquette ; sources de la carte repliées derrière le bouton « i »**
- Besoin (Nicolas, 15/12/2026, captures de la maquette à l'appui) : la carte en ligne avait repris le contenu et l'ordre de la maquette, pas sa présentation — blocs encadrés, étiquettes, compteurs, « Non vérifié ici » replié. Et la bande grise des sources prenait deux lignes en bas de la carte.
- Solution validée par Nicolas le 15/12/2026 après démonstration sur la carte en ligne (« parfait », puis « oui, les deux »). Détail au §4.0, cas C5, bloc v2.76 : « Non vérifié ici » ouvert avec la réserve sur les mouillages voisins simulés ; titre « Ce que la carte a vérifié » ; une ligne par sujet avec un signe (✓ ! ✕ ? ≈) ; plus d'encadrés ; liens « Voir… » sous leur phrase.
- **Sources de la carte** : repliées derrière le bouton « i » sur **tous les écrans** (elles l'étaient sur téléphone depuis la v2.71) ; un clic les affiche. La clause du Shom « **Ne pas utiliser pour la navigation** », qui doit rester affichée (`data/SOURCES.md`, trait terre-mer), est écrite en permanence à côté du bouton tant que les sources sont repliées — y compris sur téléphone, où elle n'était plus visible depuis la v2.71. Constat du 15/12/2026 : cartes.gouv.fr n'affiche aucune ligne de sources sur sa carte.
- **Décisions renversées** : « Non vérifié ici » replié (écart gardé en v2.61) ; lien « Voir les règles locales » dans le bandeau (v2.41, v2.62) ; cartes encadrées et colorées de la règle locale (v2.22), de l'environnement et de la précision (v2.40) ; étiquette en pastille à droite (v2.55 : le libellé « Zone sensible » est gardé, placé devant le nom).
- Écarts par rapport à la démonstration, signalés à Nicolas : un seul lien sous « Zone autorisée » (les deux ouvraient le même détail) ; « Emplacement rattaché à » et « À compléter » gardés ; l'étiquette (« Zone sensible », « Habitat fragile »…) gardée en texte devant le nom plutôt que masquée ; chaque réserve garde son lien « Que faire ici ».
- Non fait : réglage « affichage simple / détaillé ».
- Tests : TESTS_FONCTIONNELS.md §35 ; nouveau harnais `test_panneau_epure_chromium.js` ; harnais adaptés listés au §35.

### v2.75 — 15 décembre 2026
**Retrait de la vue « mouillage existant »**
- Besoin : depuis la refonte, l'accueil unique s'adresse déjà à celui qui demande, à celui qui poursuit son occupation et à l'instructeur ; garder une seconde adresse avec ses propres règles n'apporte plus rien.
- Décision de Nicolas du 15/12/2026 (option A) : la vue n'est pas gardée. **Décision renversée** : « deux portes d'entrée, une seule carte » (v2.26).
- Ce qui change avec l'adresse `?vue=existant` : elle ouvre la carte normale (paramètre ignoré, aucun lien cassé) ; plus d'accueil « Visualiser votre mouillage actuel » ; le bouton « Débuter ma demande » y suit la règle commune ; **hors zone autorisée, là où une règle locale retient les coordonnées, elles sont retenues comme pour tout le monde** (avant : toujours affichées dans cette vue). Accepté : le titulaire a ses coordonnées dans son arrêté et vient vérifier son environnement.
- Retirés du code : `vueExistant`, la variante d'accueil, le style `.accueil-liste`.
- Impact hors carte, à traiter côté démarches : le formulaire de poursuite pointe vers `?vue=existant` ; le lien reste valide, le paramètre peut être retiré à l'occasion.
- Non fait : le réglage « affichage simple / détaillé » de la maquette.
- Tests : TESTS_FONCTIONNELS.md §30.4, §17.3, §23.5 ; `test_accueil_chromium.js`, `test_regles_locales.js`, `test_preremplissage_dn_chromium.js` adaptés.

### v2.74 — 15 décembre 2026
**Liseré blanc sous le contour des ZMEL et des zones portuaires**
- Besoin : sur la photo aérienne, le contour jaune des ZMEL et le contour vert foncé des zones portuaires restaient peu lisibles sur la mer sombre, comme l'ancien orange des zones autorisées (traité en v2.67).
- Solution validée par Nicolas le 15/12/2026 : même recette — liseré blanc opaque de 5 px sous le contour, porté à 2 px (drapeau `lisere`, déjà existant). Couleurs, hachures des ZMEL et aplat des ports inchangés. Le liseré suit la case de la couche.
- **Non traité : les cultures marines.** Cette couche arrive en images depuis les serveurs des DDTM ; la carte ne peut pas lui ajouter de liseré. Il faudrait changer de mode d'affichage : autre sujet, non ouvert.
- Tests : TESTS_FONCTIONNELS.md §25 ; trois contrôles ajoutés à `test_accessibilite_couches_chromium.js`.

### v2.73 — 15 décembre 2026
**Bouton « Débuter ma demande » branché sur la démarche de première demande (en test)**
- Besoin : quand la carte répond « demande possible ici », ouvrir le formulaire de première demande déjà rempli, au lieu de faire recopier les valeurs à la main. Le bouton existait depuis la v2.45 mais restait caché, faute de clés.
- Ce qui change :
  - les clés du formulaire sont renseignées (`DN_PREREMPLISSAGE`), relevées le 14/12/2026 sur la page publique de préremplissage de la démarche : coordonnées GPS, commune, lieu-dit, Natura 2000 (oui / non), rayon d'évitage, nature du fond. **Pas de champ** « département » ni « nom du site Natura 2000 » dans le formulaire : ces deux valeurs ne sont plus envoyées ;
  - la **nature du fond** est un choix multiple côté formulaire : elle part en tableau d'un élément (`champ_…[]=Sable ou vase`) ;
  - libellé « **Débuter ma demande** » (au lieu de « Commencer une première demande pour cet emplacement »), placé **avant** les valeurs à recopier.
- **Démarche en test — arbitrages de Nicolas du 15/12/2026.** La page de la démarche demande de ne pas communiquer son lien aux usagers tant qu'elle est en test. Donc (`reserveAuTest: true`) :
  - sur la carte publique, le bouton est **visible mais inactif** : grisé, sans lien (`aria-disabled`), avec la note « Bientôt disponible : le formulaire en ligne est en cours de test. » ;
  - avec **`?test=1`** dans l'adresse de la carte, il est actif et porte la note « Formulaire en cours de test : un dossier déposé ici ne sera pas instruit. … ».
  - Option écartée : bouton actif pour tous avec « (version de test) » dans le libellé.
- **À faire à la publication de la démarche** : remplacer `demarche` par le nom définitif, revérifier chaque clé sur la page de préremplissage, passer `reserveAuTest` à `false`, retirer les deux notes de test.
- Vérifié en lecture le 15/12/2026 : l'adresse `/commencer/<identifiant>` répond ; les options « Sable ou vase » et « Roche » existent. **Non vérifié** : le formulaire réellement prérempli (ouvrir le lien crée un brouillon de dossier : à faire par Nicolas).
- Tests : TESTS_FONCTIONNELS.md §23 (39 contrôles).

### v2.72 — 15 décembre 2026
**Nouveau texte d'accueil, en deux paragraphes**
- Besoin (Nicolas) : que chacun se reconnaisse dès l'ouverture — celui qui cherche un emplacement, le titulaire qui poursuit, l'instructeur.
- Solution validée par Nicolas le 15/12/2026 : un titre de bienvenue, une phrase qui dit à quoi sert la carte, puis **deux paragraphes ouverts par une question**, « Nouvelle demande ? » (avec l'encadré ports et ZMEL) et « Poursuite d'occupation ou instruction ? ». Textes exacts au §3, étape 0.
- Choix de rédaction : « si une **demande** y est possible », jamais « si le mouillage est autorisé » (la carte ne décide rien) ; la question de l'encadré n'est pas en gras, pour ne pas ressembler à un troisième titre.
- Les deux questions sont de vrais sous-titres (`h3`), en Bleu France, séparés par un filet.
- Entre 701 et 999 px, l'accueil plus long recouvrait la liste des territoires une fois ouverte : elle passe désormais **au-dessus du volet**. Défaut vu aux tests.
- Sur téléphone, l'accueil atteint son plafond de 60 % de l'écran : la fin du second paragraphe se lit en faisant défiler le volet.
- La vue `?vue=existant` ne change pas.
- Tests : TESTS_FONCTIONNELS.md §30.

### v2.71 — 15 décembre 2026
**Volet téléphone collé en bas, position haute sur tout l'écran**
- Constat de Nicolas sur son téléphone (15/12/2026), le lendemain de la v2.70 : un bloc dépassait sous le volet (les sources des fonds de carte, dépliées) ; le volet flottait à 40 px du bas ; la position haute s'arrêtait au milieu de l'écran (plafond de 60 % et arrêt sous les boutons de droite).
- Solution validée par Nicolas le 15/12/2026, sur le modèle qu'il a montré (volet d'une application de cartographie grand public). **Ce bloc fait foi pour les écrans de 700 px au plus** et remplace, dans la v2.70, « position haute : 60 % de l'écran au plus » :
  - le volet est **collé au bas et aux deux bords** de l'écran, coins arrondis en haut seulement ;
  - la **position haute** va du bas du bandeau « Prototype de travail » au bas de l'écran : elle **recouvre la recherche et les boutons** de la carte ; la position basse les rend d'un geste ;
  - l'**accueil** garde la hauteur de son texte (60 % de l'écran au plus), pour laisser voir la carte à l'ouverture ;
  - les **sources des fonds de carte** sont repliées en bouton « i » à l'ouverture (mode compact de l'outil de carte) ; ce bouton et l'échelle se posent **au-dessus du volet** (`--volet-h`, `suivreVolet`) ; ils sont masqués quand le volet est en position haute ou prend plus de 45 % de la carte.
- **Décisions renversées, sur téléphone seulement** : plafond de 60 % (piste D) pour une réponse ; « le volet s'arrête sous la colonne de boutons de droite » (v2.52).
- Écart avec ce qui avait été annoncé : le bouton « i » reste en bas **à droite** (sa place d'origine), pas à gauche.
- En position haute, la carte ne se décale plus pour « dégager » le repère (`degagerPointSousPopup`) : le volet la recouvre entièrement. Défaut vu au contrôle en ligne le 15/12/2026 (le repère sortait de l'écran), corrigé dans la foulée.
- Rien ne change au-dessus de 700 px.
- Tests : TESTS_FONCTIONNELS.md §34 (23 contrôles).

### v2.70 — 14 décembre 2026
**Volet à deux positions sur téléphone**
- Besoin : sur téléphone, la réponse occupait jusqu'à 60 % de l'écran et cachait la carte et le repère ; réduite, elle n'était plus qu'une ligne de résumé.
- Solution validée par Nicolas le 14/12/2026 (« Position basse »). **Ce bloc fait foi pour les écrans de 700 px au plus** :
  - une **poignée** en haut du volet (`#coords-poignee`, un vrai bouton : `aria-expanded`, nom « Afficher le détail » / « Réduire le détail ») remplace le bouton « Réduire » et la barre d'une ligne ; on la touche, on l'active au clavier, ou on la fait glisser d'au moins 24 px (vers le haut : détail ; vers le bas : réduit) ;
  - **position basse** (classe `reduit`) : la poignée, « Effacer le point » et le **bandeau entier** de la réponse (titre, sous-titre, cartouches « zone sensible » et « risque de collision ») ; le lien du bandeau est masqué ;
  - **position haute** : tout le détail, 60 % de l'écran au plus (inchangé) ;
  - **une réponse arrive en position basse** (choix de Nicolas) : le repère et la carte restent visibles ; les redéploiements d'office (`deplierSiReduit`) sont sans objet sur téléphone ;
  - l'**accueil** s'ouvre en position haute ; « Effacer le point » y ramène. Sans bandeau (accueil réduit, vérification en cours), la position basse garde la ligne de résumé.
- Rien ne change au-dessus de 700 px.
- **Décision renversée, sur téléphone seulement** : la barre réduite d'une ligne et son résumé (v2.27) ; « le volet se rouvre quand un verdict arrive ».
- Option écartée : volet à trois crans ou à hauteur libre.
- Tests : TESTS_FONCTIONNELS.md §34 ; nouveau harnais `test_volet_telephone_chromium.js` (19 contrôles).

### v2.69 — 14 décembre 2026
**Pastilles de couche à droite du nom**
- Demande de Nicolas du 14/12/2026 (capture à l'appui) : dans la section « Environnement », la pastille était à gauche du nom (« Site Natura 2000 »), ce qui décalait cette ligne par rapport aux lignes sans pastille (« ZNIEFF »).
- La pastille suit désormais le nom, à sa droite, sur la même ligne — comme dans les titres de section. Même règle pour les cartes « Mouillage interdit » (arrêté de biotope, cultures marines). Le lien « Afficher sur la carte » reste sous le nom.
- Tests : un contrôle ajouté à `test_pastilles_couches_chromium.js` (§31.1).

### v2.68 — 14 décembre 2026
**Panneau permanent à gauche sur grand écran**
- Besoin : la structure de la maquette n'était pas en ligne — la réponse restait dans un volet flottant posé sur la carte, qu'il fallait réduire ou contourner. Demande de Nicolas du 14/12/2026 (« ça, on peut y aller »), qui lève la réserve « attendre un test utilisateur » de la v2.64.
- **Ce bloc fait foi pour les écrans d'au moins 1 000 px de large** :
  - le volet devient une **colonne fixe de 420 px**, collée au bord gauche, du haut de la carte au bas de l'écran ; son contenu défile à l'intérieur ;
  - **la zone de carte commence à sa droite** (`#map-wrap` décalé de 420 px) : le panneau ne recouvre plus rien, ni le repère, ni le sélecteur de territoires ; `degagerPointSousPopup` n'a plus rien à faire à cette largeur ;
  - **pas de bouton « Réduire » ni de barre réduite** ; un volet resté réduit est déplié d'office quand l'écran repasse au-dessus de 1 000 px (`placerPanneauFixe`) ;
  - la recherche, le « ? » et les boutons de carte restent **sur la carte** (décision du 14/12/2026), le champ de recherche se rétrécit pour tenir ;
  - contenu inchangé : accueil, bandeau, « Non vérifié ici », quatre sections.
- **En dessous de 1 000 px, rien ne change** : volet flottant de 701 à 999 px, volet du bas sur téléphone. Seuil choisi pour laisser au moins 580 px à la carte.
- **Décisions renversées, sur grand écran seulement** : volet calé en bas à gauche de la carte (v2.21) et hauteur bornée sous la recherche (v2.42, v2.49) ; réduction en barre d'une ligne (v2.27).
- Corrigé au passage : la pastille hachurée « Zone autorisée » du volet (v2.67) restait vide, son motif étant défini dans le panneau Couches masqué — chaque vignette hachurée a désormais son propre motif. Défaut trouvé par les tests avant publication : le sélecteur de territoires s'ouvrait sous le panneau (d'où le décalage de toute la zone de carte, et pas du seul fond).
- Non fait : volet à deux positions sur téléphone ; « Débuter ma demande ».
- Tests : TESTS_FONCTIONNELS.md §33 ; nouveau harnais `test_panneau_permanent_chromium.js` (15 contrôles) ; `test_accueil_chromium.js` et `test_interdit_chromium.js` adaptés (la réduction se teste à 900 px).

### v2.67 — 14 décembre 2026
**Zones de mouillage autorisées en hachures Bleu France**
- Besoin : ces zones étaient en aplat orange, couleur de « l'attention » dans la règle « un sens par couleur », et partagée avec plusieurs couches de protection ; sur la photo aérienne, l'orange seul restait sous le contraste de 3:1.
- Solution validée par Nicolas le 14/12/2026, après démonstration sur la carte en ligne : **hachures Bleu France `#000091` sur fond blanc translucide**, contour Bleu France de 2 px, liseré blanc opaque de 5 px (avant : 3,5 px à 80 %). Zones réservées aux professionnels : mêmes hachures en gris `#6a6a6a`. Le motif est dessiné dans la page (`hachureFond`, deux images `hachure-zones_aot` et `hachure-zones_aot-pro`), sans fichier image. La vignette de la légende et la pastille « Zone autorisée » du volet suivent.
- Pourquoi le bleu : les zones sont fixées par la DDTM (« le bleu porte la parole de l'État ») et la carte « La DDTM … délivre » du volet est déjà encadrée de bleu. Vert écarté : trop proche des zones portuaires et des herbiers.
- **Décision renversée** : « zones autorisées en aplat orange, l'orange des règles locales » (v2.23, v2.33) ; le contrôle « les zones AOT restent en aplat » de la v2.53 est inversé.
- Contrastes calculés (couleurs de mer **estimées**, non mesurées) : Bleu France 9,3:1 sur la mer du plan, 1,2:1 sur la mer sombre de la photo — d'où le liseré et le fond blancs (blanc : 12,8:1 sur la mer sombre ; bleu sur blanc : 14,9:1).
- Inchangé : fond de carte par défaut (photo), ZMEL, cultures marines, zones portuaires.
- Tests : TESTS_FONCTIONNELS.md §25 (contrôles modifiés et ajoutés), `test_accessibilite_couches_chromium.js`.

### v2.66 — 14 décembre 2026
**Le repère prend la couleur de la réponse**
- Besoin : le repère était toujours rouge (`#e53935`), même sous un bandeau vert « Demande d'autorisation possible », alors que la règle « un sens par couleur » réserve le rouge à « vous ne pouvez pas demander ici ».
- Solution validée par Nicolas le 14/12/2026 (sixième livraison de la refonte, réduite au repère) : le repère suit le bandeau du volet (`teinterRepere`, appelée à chaque mise à jour du volet) — **gris** `#6a6a6a` tant que la réponse n'est pas connue, **vert** `#18753c` si la demande est possible, **rouge** `#ce0500` si elle est impossible ou le mouillage interdit, **gris foncé** `#3a3a3a` pour le bandeau réservé aux professionnels. Forme, taille et position inchangées. La couleur ne porte pas seule l'information : le bandeau la dit en toutes lettres.
- Inchangé : pas de repère sur un port, une ZMEL ni à terre (constaté dans le code : la réponse est rendue avant la pose du repère) — donc pas de repère bleu.
- Options écartées : le « repère à signe » de la maquette (coche, croix), qui demande un repère dessiné maison. **Laissés à arbitrer** : zones autorisées en hachures Bleu France au lieu de l'aplat orange (conflit avec « le bleu porte la parole de l'État ») ; plan par défaut au lieu de la photo aérienne (décision du 27/11/2026, v2.51, à ne revoir qu'après test utilisateur).
- Tests : TESTS_FONCTIONNELS.md §32 ; nouveau harnais `test_repere_couleur_chromium.js`.

### v2.65 — 14 décembre 2026
**Pastilles de couche dans le volet et lien « Afficher sur la carte »**
- Besoin : rien ne reliait une ligne de la réponse (« Herbier de posidonie », « Site Natura 2000 », « Mouillages voisins »…) à ce qui est dessiné sur la carte ; certaines couches étant décochées par défaut, le volet annonçait un herbier invisible sur la carte.
- Solution validée par Nicolas le 14/12/2026 (cinquième livraison de la refonte, revue) : à côté de chaque élément de la réponse qui a une couche, la **pastille** de cette couche — le même pictogramme que dans le panneau Couches (`pictosCouches`, qui réutilise `picto`) — et, **tant que la couche est décochée**, un lien « **Afficher sur la carte** » qui coche la case du panneau Couches (`lienAfficherCouches`, `majLiensCouches`). Le lien disparaît une fois la couche affichée et revient si on la décoche.
- Où : titre « Zone autorisée » (zones autorisées, quand la règle locale en dessine), lignes de la section « Environnement » (site Natura 2000 : deux pastilles, habitats et oiseaux, la source ne disant pas lequel ; herbier de posidonie ou de zostères ; maërl ; coralligène ; parcelle de cultures marines proche), cartes « Mouillage interdit » (arrêté de biotope, cultures marines), titre « Mouillages voisins », réponses port et ZMEL (ligne « Sur la carte : Zones portuaires / ZMEL »).
- Sans pastille, faute de couche correspondante : ZNIEFF hors mer, faune (oiseaux, phoques), profondeur et fond, herbier d'espèce non précisée.
- **Le panneau Couches, son bouton et son contenu ne changent pas** (décision du 14/12/2026 de garder les boutons de carte). Option écartée : la « légende de la réponse » de la maquette, qui remplaçait le panneau Couches et ne pouvait pas savoir ce qui est visible pour les couches reçues en images.
- Tests : TESTS_FONCTIONNELS.md §31 ; nouveau harnais `test_pastilles_couches_chromium.js` ; un contrôle ajouté à `test_zmel_chromium.js` et à `test_zones_portuaires_chromium.js`.

### v2.64 — 14 décembre 2026
**L'accueil entre dans le volet : plus de fenêtre au chargement**
- Besoin : la fenêtre « Choisir un emplacement de mouillage en 4 étapes » couvrait la carte à l'arrivée ; c'était la dernière fenêtre du parcours.
- Solution validée par Nicolas le 14/12/2026 (version courte, textes validés) : le volet s'ouvre sur « Où puis-je demander un mouillage ? », une consigne, l'encadré ports et ZMEL, une note pour titulaires et instructeurs. Détail au §3, étape 0.
- « Effacer le point », Échap et « ? » ramènent à l'accueil ; le volet ne disparaît plus.
- Sur ordinateur, le volet d'accueil a la hauteur de son texte (défaut vu aux tests : en pleine hauteur, il recouvrait le sélecteur de territoires).
- Vue `?vue=existant` : accueil « Visualiser votre mouillage actuel » avec ses trois consignes.
- Retirés : fenêtre `#guide`, étapes cochées (`majEtapes`, `copieFaite`). Option écartée : liste des départements dans l'accueil (maquette).
- Non fait, en attente d'un test utilisateur : le panneau permanent à gauche.
- À relire côté démarches : le texte d'aide du formulaire de première demande, qui décrit l'ancien écran.
- Tests : TESTS_FONCTIONNELS.md §30 ; nouveau harnais `test_accueil_chromium.js` (22 contrôles) ; `test_outils_carte_chromium.js`, `test_terre_chromium.js`, `test_detail_deplie_chromium.js` adaptés.

### v2.63 — 14 décembre 2026
**Zone portuaire, ZMEL et clic à terre répondent dans le volet**
- Besoin : la carte répondait de trois façons (volet en mer, fenêtre au milieu de l'écran pour un port ou une ZMEL, simple ligne de texte à terre). L'usager et l'instructeur doivent trouver la réponse au même endroit, sous la même forme.
- Solution validée par Nicolas le 14/12/2026, en **version simple** : bandeau + texte + note, sans les quatre sections (option « avec les quatre lignes » de la maquette écartée : dans un port ou une ZMEL la demande ne relève pas de la DDTM, et la carte n'y vérifie rien).
- Zone portuaire et ZMEL : bandeau bleu, sous-titres nouveaux « Ici, la demande se fait auprès du gestionnaire du port. » / « … du gestionnaire de la zone. » ; textes d'explication et notes de source inchangés. Ni repère, ni coordonnées. Le point précédent est effacé, le volet réduit se redéplie.
- Clic à terre : même phrase, en bandeau rouge.
- Biotope et cultures marines : déjà dans le volet depuis la v2.48, inchangés.
- Code : `modaleZonePort` / `modaleZmel` deviennent `infosZonePort` / `infosZmel` (titre, sous-titre, texte, note) ; `repondreZone` les affiche. La fenêtre ne sert plus qu'au pictogramme ZMEL de la légende.
- Décision renversée : « fenêtre au clic » (v2.58, 08/12/2026, et ZMEL depuis l'origine). Repères de couleur de la maquette (flèche bleue, croix rouge) : non faits, renvoyés à la livraison sur les styles de carte.
- Tests : TESTS_FONCTIONNELS.md §26, §27 et §29 ; harnais `test_zones_portuaires_chromium.js` (32), `test_zmel_chromium.js` (9), `test_terre_chromium.js` (14).

### v2.62 — 14 décembre 2026
**Les détails se déplient sous leur ligne : la vue détail disparaît**
- Deuxième livraison de la refonte, validée par Nicolas le 14/12/2026 (maquette « Refonte carte AMIDOMAR » : « le mettre à la ligne comme Voir les règles locales », lien visuel avec la ligne, « Masquer… » pour replier, même fonctionnement pour le lien du bandeau).
- « Voir les zones », « Voir ce que ça implique » (ex « Ce que ça implique »), « Voir le détail » déplient le détail dans leur carte et deviennent « Masquer… ». Chevron ▾ / ▴ et filet à gauche du détail, à la couleur de la carte.
- Le lien du bandeau (« Voir les règles locales », « Voir le détail de la zone ») déplie la carte visée, l'amène à l'écran, et devient « Masquer… ».
- Retirés du code : `ouvrirVue`, `fermerVue`, `glisserVue`, les styles `.en-vue` / `.env-vue-*` et les animations de glissement. Ajoutés : `basculerDetail`, `carteDuBandeau`, `libelleMasquer`.
- Décision renversée : v2.44 (vue détail avec retour) et son complément v2.49 (glissement sur téléphone). Le panneau de hauteur fixe de la v2.49 est conservé.
- Aucune donnée ni texte de règle modifié. Détail au §4.0, cas C5, bloc v2.62.
- Tests : TESTS_FONCTIONNELS.md §22 réécrit ; harnais `test_vue_detail_chromium.js` renommé `test_detail_deplie_chromium.js` (23 contrôles) ; `test_interdit_chromium.js` adapté (16 contrôles).

### v2.61 — 14 décembre 2026
**Panneau du point : quatre sections fixes, « Non vérifié ici » sous le bandeau, cartouches « zone sensible » et « risque de collision »**
- Besoin (Nicolas, 10/12/2026) : une lecture la plus simple possible pour l'instructeur comme pour le plaisancier — la zone est-elle autorisée, y a-t-il un risque environnemental, la pression autour du mouillage est-elle adaptée ; et un risque de collision doit remonter dans le bandeau, en cartouche rouge, comme la zone sensible.
- Solution validée le 14/12/2026 (première livraison de la refonte, maquette « Refonte carte AMIDOMAR ») : rien ne change de place à l'écran en dehors du panneau du point. Détail au §4.0, cas C5, bloc v2.61.
- Sections renommées : « Règles locales » → « Zone autorisée », « Points de vigilance » → « Environnement », « Précision sur la zone » → « Profondeur et fond ». Toujours présentes, dans un ordre fixe, chacune dit son état même quand il n'y a rien.
- « Non vérifié ici » remonte sous le bandeau, replié, sources nommées sur sa ligne.
- Cartouches du bandeau : « Zone sensible : étude d'incidence » (Natura 2000), « Zone sensible » (ZNIEFF seule), « Mouillages voisins : rayon d'évitage à vérifier », « Risque de collision : à lire ci-dessous » (rouge). Le titre du bandeau ne change pas.
- « Mouillages voisins » toujours affichée, avec le nombre de voisins à moins de 100 m et la distance du plus proche ; mention permanente « positions simulées ».
- Décisions renversées, listées au §4.0 C5 : v2.19 (rien trouvé, rien affiché), seuil de 100 m muet, v2.55 (étude d'incidence seulement dans le détail), v2.34 (ordre des blocs), v2.28 (place de « Non vérifié ici »).
- Écart assumé par rapport à la maquette : « Non vérifié ici » reste replié (déplié, il chassait les sections de l'écran quand plusieurs services manquent). Les liens « Voir… » dépliés sous leur ligne sont reportés à la livraison suivante ; la vue détail (v2.44) est inchangée.
- Correctif du même jour, trouvé à la vérification en ligne : si le fichier des positions simulées n'est pas encore chargé au moment du clic, la section affirmait « Aucun à moins de 100 m. ». Elle affiche maintenant « **Vérification en cours…** » puis se met à jour seule à la fin du chargement (`majVoisins`, `aotChargees`), formulaire et cartouche compris.
- Dépôt transféré à `MTES-MCT` le 11/12/2026 : adresses de la carte et du dépôt mises à jour dans la doc.
- Tests : TESTS_FONCTIONNELS.md §15 et §21.5 ; harnais `test_mouillages_voisins_chromium.js` (30 contrôles, dont le cas sans voisin), `test_preremplissage_dn_chromium.js` (cartouche zone sensible), `test_regles_locales_chromium.js` (paragraphe de masquage atteint en faisant défiler).

### v2.60 — 9 décembre 2026
**Arrivée sur un point GPS : échelle « 1 km » au minimum**
- Demande de Nicolas : en saisissant des coordonnées GPS, le cadrage d'arrivée (zoom 14, échelle « 300 m ») reste trop serré ; il veut arriver par défaut sur une échelle « 1 km », pas moins.
- Correction : le plancher `14` de `allerAuPointGps` devient `zoomEchelleUnKm(lat)`, zoom où l'échelle affiche « 1 km » (≈ 12,2 à 12,3), calculé selon la latitude du point (un zoom fixe donnerait « 500 m » vers 48,8° N).
- Arbitré avec Nicolas : on garde un **plancher** (option A) — qui était déjà plus près garde son zoom ; l'option B (toujours exactement 1 km) est écartée.
- Aucune couche n'a de `minzoom` : le clic rejoué trouve les mêmes entités (port, ZMEL).
- Tests : TESTS_FONCTIONNELS.md §10.4bis mis à jour ; harnais `tests/test_recherche_gps.js` (zoom calculé : 1 km = 90 px du Var à la Manche) ; `tests/test_interface_chromium.js` §10.8 compare désormais les coordonnées à un pixel près (à ce zoom un pixel vaut ~11 m, le vrai clic tombe sur un pixel entier) ; échelle lue dans le navigateur.

### v2.59 — 8 décembre 2026
**Zones portuaires : symboles du Shom décochés, nom tiré de « Limite du port de X »**
- Retour de Nicolas sur la v2.58 (capture de Concarneau) : les symboles de poisson et d'ancre restaient affichés, et la fenêtre n'affichait pas le nom du port. Solution validée le 08/12/2026.
- (a) La couche « Informations portuaires » (image de symboles du Shom) est **décochée par défaut** ; elle reste disponible dans le panneau des couches.
- (b) À Concarneau, le Shom ne remplit aucun champ de nom : le nom n'est que dans la note « Limite du port de Concarneau ». Quand le nom manque et que la note a cette forme, le titre devient « Zone portuaire : Port de X » et la note n'est plus répétée. Concerne Concarneau et Larvor ; les 55 autres zones sans nom gardent « Zone portuaire » (un nom par la commune demanderait une nouvelle source, non engagée).
- Tests : `test_zones_portuaires_chromium.js` (TESTS_FONCTIONNELS.md §29), 3 contrôles ajoutés.

### v2.58 — 8 décembre 2026
**Zones portuaires du Shom ; ZMEL et ports reconnus couche décochée ; ports fictifs retirés**
- Demande de Nicolas (08/12/2026) : utiliser le flux WFS du Shom pour les zones portuaires (couche `INFORMATIONS_PORTUAIRES_BDD_WFS:hrbare_polygon`), avec le même fonctionnement que les ZMEL. Solution validée le 08/12/2026 après trois ajustements.
- Nouvelle couche « Zones portuaires » (Usages de la mer), lue en direct sur le WFS ; un clic dans une zone ouvre la fenêtre C1 réécrite (§4.0). Texte : phrase sur l'équipement fixe et l'ancre retirée à la demande de Nicolas.
- **Règle changée** : une ZMEL ou une zone portuaire est reconnue au clic même quand sa couche est décochée (§4.1.a). ZMEL prioritaire.
- **Retrait des ports de plaisance fictifs** (demande de Nicolas, 08/12/2026) : 6 pastilles vertes, fenêtre « Port de plaisance », `data/ports-plaisance.geojson`, `SECOURS.ports`, clic du pictogramme « Informations portuaires ». Conséquence documentée en C1 : Saint-Tropez, Hyères, Cavalaire et Port-Haliguen n'ont pas de zone chez le Shom, un clic y place un point comme en mer.
- Couverture et limites du flux : §5 et `data/SOURCES.md`. Tests : nouveau harnais `test_zones_portuaires_chromium.js` (TESTS_FONCTIONNELS.md §29) ; `test_accessibilite_couches_chromium.js` et `test_donnees_aot.py` mis à jour.

### v2.57 — 4 décembre 2026
**Fenêtre ZMEL : plus de « Capacité d'accueil : Non renseigné navires »**
- Défaut constaté en v2.56, correction validée par Nicolas le 04/12/2026.
- Quand la source écrit « Non renseigné » ou « Non concerné » à la place du nombre de postes (128 contours sur 701), la phrase de capacité n'est plus affichée. Le reste de la fenêtre ne change pas.
- Non traité : 4 contours portent un texte libre (« 1 poste réservé aux navires professionnels », « 15 ELP »…), encore suivi du mot « navires ».

### v2.56 — 4 décembre 2026
**ZMEL : millésime 2026 de Géolittoral**
- Demande de Nicolas (04/12/2026) : prendre les ZMEL à jour publiées par Géolittoral. Remplacement validé le 04/12/2026 après présentation de l'écart.
- `data/zmel.geojson` : 647 → **701 contours** (686 en métropole, 15 aux Antilles), 256 → 288 noms, 187 → 211 communes, 18 → 19 départements (Loire-Atlantique). 640 contours retrouvés au même endroit, 60 nouveaux, 1 redessiné (Erquy, Ilot Saint-Michel).
- **Île-de-Bréhat** : les 7 zones sont regroupées en une seule fiche de 19 secteurs ; au clic, le nom de chaque secteur n'apparaît plus.
- La note de la légende et celle de la fenêtre au clic citent Cerema / Géolittoral, le millésime 2026 et la licence CC-BY. Affichage, hachures, clic et champs lus inchangés.
- Flux WMS écarté : bloqué par le navigateur depuis la carte (CORS), et il ne livre qu'une image. Voir `data/SOURCES.md` §8.

### v2.55 — 30 novembre 2026
**Point de vigilance Natura 2000 : étiquette « Zone sensible »**
- Demande de Nicolas (23/11/2026), solution validée le 30/11/2026 : dans les points de vigilance, l'étiquette à droite de « Site Natura 2000 » passe de « Étude d'incidence » à « Zone sensible », la même que pour la ZNIEFF.
- Le détail déplié (« Ce que ça implique ») ne change pas : « Une étude d'incidence sera réalisée pour toute demande d'autorisation de mouillage sur une zone Natura 2000. »
- Conséquence assumée par Nicolas : l'étude d'incidence ne se lit plus sur la ligne repliée, seulement dans le détail. Natura 2000 et ZNIEFF portent la même étiquette ; le nom du point les distingue.
- Aucune donnée modifiée, lien de préremplissage inchangé. Tests : deux contrôles ajoutés à `test_preremplissage_dn_chromium.js` (TESTS_FONCTIONNELS.md §23.2). Voir §4.0, tableau des points de vigilance.

### v2.54 — 27 novembre 2026
**Un clic à terre efface le point précédent**
- Constaté par Claude le 27/11/2026 sur la version publiée, en testant la v2.51 : après un clic à terre, le repère rouge du clic d'avant restait sur la carte, alors que C3 dit « pas de marqueur ». Même résultat sur les deux fonds : défaut ancien, sans lien avec le fond aérien. Correction validée par Nicolas le même jour.
- Ce qui restait aussi : la phrase « Coordonnées GPS non proposées… » du point d'avant (d'où l'impression d'un doublon sous « vous êtes à terre »), les coches « emplacement choisi » et « coordonnées copiées » du guide, et le cercle d'évitage. Les coordonnées et le bouton de première demande, eux, étaient déjà masqués : aucune ancienne coordonnée n'était copiable.
- Cause : dans `traiterPointCarte`, la branche « à terre » sortait **avant** la remise à zéro du point précédent. Cette remise à zéro est déplacée avant le test terre / mer (code existant, sans duplication), suivie d'un `recalculer()` qui vide le cercle et met le guide à jour. Ports et ZMEL inchangés (leur test vient avant). Estran reconnu par le Shom : inchangé, le clic se poursuit.
- Tests : nouveau `test_terre_chromium.js` (TESTS_FONCTIONNELS.md §26, 13 contrôles), qui échoue sur la version d'avant (5 échecs : repère, position, coche, phrase, repère) et passe sur la v2.54. Voir C3.

### v2.53 — 27 novembre 2026
**Couches plus lisibles sur la photo aérienne, y compris pour les daltoniens**
- Audit d'accessibilité indépendant (27/11/2026) ; 4 recommandations validées par Nicolas le même jour, sur maquette avant / après. Voir §5.0.
- Mouillages existants, ports et cercle du plaisancier dessinés au-dessus des zonages.
- Cercle du plaisancier : liseré blanc, et tirets quand il chevauche un autre mouillage.
- Zones de mouillage autorisées : liseré blanc sous le contour orange.
- ZMEL hachurées, sur la carte et dans la légende.
- Aucune donnée ni texte modifié. Nouveau harnais `test_accessibilite_couches_chromium.js` (§25 des tests).

### v2.52 — 27 novembre 2026
**Boutons de carte façon cartes.gouv.fr ; sélecteur de territoires**
- Décision de Nicolas (27/11/2026), sur une capture annotée de cartes.gouv.fr/explorer-les-cartes (points 1 à 5) ; feu vert confirmé le même jour. Mesures et pictos relevés sur le site.
- **1.** « ? » à gauche de la recherche, bouton de 48 px. **2.** Recherche : déjà au format cartes.gouv.fr (v2.36), elle ne réserve plus la place d'une colonne de droite. **3.** Le bandeau « Couches affichées » disparaît : boutons « Fond de carte » et « Couches » en haut à droite, chacun ouvrant un panneau à leur gauche ; pastille du nombre de couches. **4.** Plein écran au-dessus du zoom + / −, échelle à gauche ; « me localiser » et boussole retirés (précision de Nicolas). **5.** Sélecteur de territoires en bas à gauche, 8 territoires ; en outre-mer, message « 🚧 En construction : AMIDOMAR n'est pas encore disponible dans ce territoire. » (précision de Nicolas).
- Écart à la proposition, signalé : le panneau du point commence à 66 px du bord au lieu de 16 px (ordinateur), sans quoi il recouvrait le bouton des territoires — c'est aussi le comportement des panneaux de gauche de cartes.gouv.fr.
- Téléphone : une seule colonne de boutons à droite, le volet s'arrête dessous.
- Aucune donnée ni texte des panneaux modifié. Silhouettes : contours IGN Admin Express (Licence ouverte), embarqués. Voir §2, §4.7, §4.9, §4.10.
- Tests : `test_outils_carte_chromium.js` (§24) réécrit pour la nouvelle disposition (37 vérifications) ; `test_fond_recherche_chromium.js` (§18) adapté au panneau « Fond de carte ».

### v2.51 — 27 novembre 2026
**La carte s'ouvre sur la photo aérienne**
- Demande de Nicolas (27/11/2026) : fond **Aérienne** par défaut à l'ouverture, au lieu de Simple. Nouvelle constante `FOND_DEFAUT = 'aerial'` : style de départ de la carte et fond coché dans « Fond de carte ». Le bouton Simple reste disponible.
- Inchangé : détection terre / mer (carte fantôme toujours sur Simple), conservation des couches au changement de fond, alerte « Fond de carte indisponible » (qui surveille désormais les sources du fond aérien relevées au démarrage).
- Limite constatée : au large, hors emprise des prises de vue IGN, tuiles blanches. Voir §4.7.
- Audit d'accessibilité des couleurs de couches demandé en parallèle (agent indépendant, 27/11/2026) : recommandations soumises à Nicolas, **aucune appliquée** dans cette version.
- Tests : `test_fond_recherche_chromium.js` (§18) adapté — Aérienne cochée au chargement, bascule Aérienne → Simple → Aérienne.

### v2.50 — 20 novembre 2026
**Morbihan : 8 zones autorisées au lieu de 15, sur les réponses de la DDTM 56**
- Nicolas a transmis le 20/11/2026 les réponses de la DDTM 56 aux questions posées après l'import de la couche SIG (v2.38). 7 zones retirées de `data/zones-aot.geojson` : les 4 du Palais et celle de Sauzon (plus de mouillage individuel à Belle-Île, secteur du Palais passé en ZMEL), celle de Gâvres (plus d'AOT individuelle délivrée sur ce secteur), et la zone sans attribut de la ria d'Étel (ZMEL au 1er janvier 2027, retirée dès maintenant). Les retraits de Sauzon et de Gâvres sont déduits des réponses, validés par Nicolas.
- Restent 8 zones sur 4 communes (Lorient, Lanester, Riantec, Hœdic), 290 emplacements : les secteurs où la DDTM dit encore délivrer des AOT individuelles. Le fichier passe de 72 à 65 zones.
- Confirmé par la DDTM : les 10 zones à usage particulier ne sont pas pour les particuliers ; aucune zone à ajouter dans le golfe, en baie de Quiberon ni entre Quiberon et Carnac ; la longueur maximale de 10 m à Riantec est toujours d'actualité.
- Fiche 56 : mention « mouillage avant-arrière » retirée du détail affiché dans une zone (elle ne concernait que Port Jean et Port Fouquet). Table de préremplissage des communes : Le Palais, Sauzon et Gâvres retirés. Aucune logique modifiée. Voir §4.4ter.

### v2.49 — 20 novembre 2026
**Le panneau ne bouge plus quand on ouvre un détail ; boutons de carte en bas à droite**
- Retour de Nicolas (20/11/2026) : en cliquant sur « Voir le détail », le panneau se réduisait et l'œil perdait ce qu'il fallait lire. Cause : panneau ancré en bas, à la hauteur de son contenu. Quatre pistes présentées avec maquettes (Google Maps, Citymapper, portails à widgets) ; pistes A (ordinateur) et D (téléphone) validées.
- Panneau ouvert de hauteur fixe : toute la place libre sous la recherche sur ordinateur, au plus 60 % de l'écran sur téléphone. Glissement latéral du détail sur téléphone (désactivé si « réduire les animations »). Barre réduite inchangée.
- Boutons de carte (zoom, orientation, géolocalisation, « ? ») déplacés **en bas à droite** sur ordinateur, à la demande de Nicolas (20/11/2026) : le panneau pleine hauteur les recouvrait. Ils passent à gauche de la colonne « Couches affichées » quand elle descend jusqu'à eux. Sur téléphone, ils restent en haut à gauche et le volet s'arrête sous le « ? » (sans quoi il le recouvrait : défaut trouvé par le nouveau test). Voir §2.
- Aucune donnée ni texte modifié. Voir C5, « Panneau de hauteur fixe ». Tests : `test_vue_detail_chromium.js` §22.6 (bord haut et hauteur identiques à l'ouverture et au retour, ordinateur et 390 × 844) ; le test échoue sur la v2.48 (bord haut déplacé de 72 px à 309 px). Nouveau `test_outils_carte_chromium.js` (§24).

### v2.48 — 19 novembre 2026
**Un seul titre de bandeau quand la demande n'est pas possible ; l'interdiction au point passe sous le bandeau**
- Décisions de Nicolas (19/11/2026), après relecture de tous les bandeaux : titre commun « Nouvelle demande d'autorisation impossible dans cette zone » (« impossible » plutôt que « refusée », proposé par Claude et validé) pour les cas hors zone (56, 83), DDTM sans zone (22), zone professionnelle (83, reste grise) et interdiction au point.
- Phrases : 56 et 83 « Consultez les zones autorisées par la DDTM, ou les ZMEL et les ports sur la carte. » ; 22 « Inscrivez-vous sur la liste d'attente de la DDTM ou consultez les ZMEL et les ports sur la carte. » ; zone pro « Cette zone est réservée aux professionnels. » ; APB « Vous êtes dans une zone protégée par arrêté de biotope. » ; cultures marines « Vous êtes sur une parcelle de cultures marines. »
- La règle locale prime. APB et parcelle de cultures marines ne remplacent plus le panneau par un bloc rouge : bandeau commun, lien « Voir le détail de la zone » (vue détail), carte rouge dessous, y compris quand la règle locale interdit aussi. Le clic attend donc aussi le rattachement départemental dans ce cas. Toujours ni marqueur ni coordonnées.
- Barre réduite : « Nouvelle demande impossible ici » (avant : « Pas de nouvelle autorisation ici » / « Mouillage interdit ici »).
- Aucune donnée modifiée. Voir C4, C4 bis et C5. Tests : `test_regles_locales.js` (§21.1 adapté, §21.4 ajouté), `test_vue_detail_chromium.js` (rappel), nouveau `test_interdit_chromium.js` (§21.4). Cultures marines : même chemin de code, non simulées dans le harnais.

### v2.47 — 19 novembre 2026
**Textes du maërl et du coralligène au vouvoiement ; avertissement « inventaire » raccourci**
- Relecture de Nicolas (19/11/2026) : maërl « … Pour mouiller, évitez ces fonds. Ancrez-vous dans les zones sableuses. » ; coralligène « … Pour mouiller, évitez ces fonds rocheux. Ancrez-vous dans les zones sableuses. » (avant : « j'évite …, j'ancre … »). Les messages de l'OFB repris tels quels ne changent pas.
- Avertissement sous les habitats : la phrase « Un habitat peut exister hors des zones cartographiées » est retirée. Reste : « Inventaire de l'OFB, indicatif : il ne fait pas foi. Sur place, c'est ce que vous voyez qui compte. »
- Voir §4.3quater. Tests : `test_habitats_chromium.js` (§20.3, deux contrôles ajoutés).

### v2.46 — 19 novembre 2026
**« Emplacement » au lieu de « point » dans les textes**
- « point » → « emplacement » dans les textes que lit l'usager, pour suivre le vocabulaire retenu (« point » est un mot de la carte, pas de l'usager) : sous-titre « Les plus proches de votre emplacement » ; bandeau et carte de règle locale « Cet emplacement est à la limite de deux départements… » / « Cet emplacement est proche de la limite entre… » ; paragraphe de masquage 56 et 83 « Choisissez un emplacement dans l'une d'elles » (`data/ddtm-messages.json`).
- Tests : `test_regles_locales.js` adapté (§19.1.6).


### v2.45 — 19 novembre 2026
**Bouton « Commencer une première demande pour cet emplacement » (brouillon DN prérempli)**
- Évolution structurelle validée par Nicolas le 19/11/2026 (étude « Carte vers DN » du 17/11/2026, option A ; libellé, démarche 152356, ajout du département, de la commune et du lieu-dit, commune et lieu-dit « zones seulement »). Détail : §4.8.
- Bloc `DN_PREREMPLISSAGE` (§6), bouton Bleu France sous les valeurs à reporter, avec une ligne « Le formulaire s'ouvre déjà rempli avec ce que la carte sait de cet emplacement. À vérifier avant de déposer. » Boutons « Copier » conservés.
- Formats vérifiés dans le code source de DN (19/11/2026) : oui/non `true`/`false`, commune `[code postal, code INSEE]` (le code postal est obligatoire), nombre normalisé, liste = option exacte, département = code.
- **Livré caché** : les clés des champs de 152356 ne sont pas encore relevées (option « opendata » à activer, relevé sur `/preremplir/…` — écritures DN, environnement base de données). Le bouton apparaîtra quand `demarche` et `champs.gps` seront remplis.
- Tests : nouveau `tests/test_preremplissage_dn_chromium.js` (§23) 29/29, avec des clés fictives ; non-régression : intégrité OK, §10 Node 59/59, §17+§19+§21.1 72/72, données OK, §10 Chromium 22/22, §17.5 17/17, §15 13/13, §20 23/23, §19.2 9/9, §18 27/27.
### v2.44 — 19 novembre 2026
**Vue détail avec retour**
- Demande de Nicolas : limiter la hauteur du panneau quand on ouvre un détail. Quatre options comparées (vue détail, deuxième colonne, fenêtre modale, accordéon unique) ; option A maquettée dans l'artefact « Panneau du point AMIDOMAR » (version 4) et validée, libellé du retour choisi par Nicolas : « ← Retour à la synthèse de l'emplacement ». Deuxième colonne écartée : environ 1 100 px de panneaux sur un portable, impossible sur téléphone.
- `ouvrirVue` / `fermerVue` (voir §4.0 C5). Échap revient à la synthèse avant d'effacer le point. Détail des points de vigilance : étiquette reprise à côté de chaque nom.
- Publiée après la v2.43 d'une autre session (sites sensibles pour les oiseaux et les phoques), d'où le numéro v2.44 ; les deux évolutions coexistent (les sites faune sont des points de vigilance, donc visibles dans la vue « Points de vigilance »).
- Tests (sur la version fusionnée) : nouveau `test_vue_detail_chromium.js` (§22) 17/17 ; `test_faune_chromium.js` 19/19 ; §10 Chromium 22/22 (un premier passage à 20/22 sur l'aléa connu du déroulant), §15 13/13, §17.5 17/17, §18 27/27, §19.2 9/9 (le clic sur « Voir les zones » ouvre désormais la vue), §20 23/23, Node 72/72 et 59/59, intégrité et données OK.

### v2.43 — 19 novembre 2026
**Sites sensibles pour les oiseaux et les phoques (OFB, Nav&Co) au clic**
- Demande de Nicolas, après exploration des services de l'OFB (`amp.milieumarinfrance.fr/accueil-fr/donnees`) et croisement avec les zones autorisées. Nouveau point de vigilance « Site sensible pour les oiseaux / pour les phoques », étiquette « Période sensible », message de l'OFB repris tel quel (décision de Nicolas, 19/11/2026). Jamais bloquant. Voir §4.3quinquies.
- Écartés après croisement (arbitrage de Nicolas : pas de détail d'interdiction là où la DDTM n'autorise déjà pas le mouillage) : les règles de mouillage Nav&Co (aucune interdiction de mouillage dans une zone autorisée) et le signalement des réserves, cœurs de parc et arrêtés d'habitat naturel (aucune zone autorisée concernée).
- Code : `interrogerSitesFaune`, `messageOFBEnHTML`, `pointsVigilanceFaune` ; une requête de plus dans le peloton du clic, sans allonger l'attente.
- Tests : nouveau harnais `test_faune_chromium.js` 19/19 (oiseaux, phoques, rien, panne, HTML du message neutralisé) ; `test_habitats_chromium.js` 23/23 (répond vide à la nouvelle requête) ; §10 Chromium 22/22, §17.5 17/17, §15 13/13, §18 27/27, §19.2 9/9, §17 + §19 + §21.1 72/72, intégrité OK, §10 Node 59/59, données OK. Test réel en local avec le vrai service de l'OFB : Kersabu (56) affiche « Site sensible pour les oiseaux — PETITE MER DE GAVRE, période sensible : hiver », verdict vert inchangé ; Var, aucun point.

### v2.42 — 19 novembre 2026
**Textes des règles locales raccourcis ; lien « Voir les règles locales » pour toutes les DDTM ; texte Natura 2000 ; panneau sous la recherche**
- Demande de Nicolas : appliquer le lien du bandeau à l'ensemble des DDTM. `bandeauVerdict` l'affiche dès qu'une carte de règle locale existe (Var, Morbihan, Côtes-d'Armor ; cas « deux départements » si l'un a une fiche). Pas de lien sans fiche.
- Détail du point de vigilance Natura 2000, texte de Nicolas : « Une étude d'incidence sera réalisée pour toute demande d'autorisation de mouillage sur une zone Natura 2000. » Le nom de la zone reste proposé dans « À reporter ».
- **Textes des règles locales** (`data/ddtm-messages.json`, millésime 2026-11-19), raccourcis et homogènes à la demande de Nicolas — une phrase sur le modèle « La DDTM du … », plus de seconde ligne (le bouton dit l'action, le bandeau porte la réserve), bouton nommant l'action :

  | Cas | Titre | Bouton |
  |---|---|---|
  | 56, 83 hors zone | « La DDTM du Morbihan / du Var délivre de nouvelles AOT de mouillage individuel uniquement dans certaines zones autorisées » | Voir les zones |
  | 56, 83 en zone | « La DDTM … délivre de nouvelles AOT de mouillage individuel dans cette zone (nom de la zone) » | Voir les autres zones |
  | 83 zone réservée | « La DDTM du Var réserve cette zone aux professionnels (nom de la zone) » | Voir les zones ouvertes à tous |
  | 22 | « La DDTM des Côtes-d'Armor ne délivre plus de nouvelles AOT de mouillage individuel » (inchangé) | Voir la liste d'attente |

  Paragraphe affiché à la place des coordonnées : 56 et 83 « Coordonnées GPS non proposées : cet emplacement est hors des zones autorisées par la DDTM. Choisissez un emplacement dans l'une d'elles (« Voir les zones » ci-dessus). » ; 22 « Coordonnées GPS non proposées : la DDTM ne délivre plus de nouvelles AOT ici. Pour un port ou une ZMEL, cliquez dessus sur la carte. » Textes de détail inchangés. Code : le nom de la zone passe en `suffixe` de la carte (plus de tiret devant la parenthèse).
- **Panneau sous la recherche** : `limiterHauteurPanneau` borne la hauteur du panneau du point à la place libre sous le champ de recherche (mesurée au chargement et au redimensionnement, plancher 240 px) ; au-delà, le contenu défile *(v2.77 : le panneau flottant touche le bas de l'écran, la place libre va jusqu'au bord bas)*. La **liste des résultats de recherche** passe au-dessus du panneau (`z-index` 1001 ; elle est posée par carte-facile dans `#map`, hors du contrôle). Ferme le point ouvert des tests depuis la v2.38 : l'usager devait réduire le panneau pour chercher un autre lieu ou choisir un résultat.
- Tests : `test_regles_locales.js` 72/72 (§21.1.7 adapté, 2 nouveaux), `test_regles_locales_chromium.js` 17/17 (textes de masquage adaptés), **`test_interface_chromium.js` 22/22** (de nouveau complet, arrêté au §10.7 depuis la v2.38), §15 13/13, §18 27/27, §19.2 9/9, §20 23/23, intégrité OK, §10 Node 59/59, données OK. Rendu vérifié en local : Var en zone, Morbihan hors zone, Côtes-d'Armor ; panneau sous le champ de recherche dans les trois cas.

### v2.41 — 19 novembre 2026
**Bandeau de verdict : « Voir les règles locales » au lieu de « Information provisoire »**
- Remarque de Nicolas sur le Var : un bandeau rouge suivi de « Information provisoire » se contredit. Décision : le bandeau affiche le fonctionnement final, comme si la liste des zones était exhaustive.
- `bandeauVerdict` : pour une fiche en brouillon, le badge « Information provisoire » est remplacé par un lien « Voir les règles locales » (`.env-verdict-lien`), qui déplie le détail de la carte de la DDTM et l'amène à l'écran. La mention provisoire reste dans ce détail. Masquage des coordonnées inchangé (toujours inactif tant que la fiche est en brouillon).
- Tests : `test_regles_locales.js` 70/70 (§21.1.7 adapté), Chromium §15 13/13, §17.5 17/17, §18 27/27, §19.2 9/9, §20 23/23, intégrité OK, §10 Node 59/59, données OK. Clic du lien vérifié en local (détail ouvert, focus sur son bouton, 0 `pageerror`).

### v2.40 — 18 novembre 2026
**Repasse UX du panneau du point**
- Demande de Nicolas : distinguer clairement les contenus de la colonne de gauche et faciliter la lecture. Recommandations DSFR et maquettes avant/après en artefact, trois itérations ; version 3 validée le 18/11/2026 (règle locale en Bleu France, Natura 2000 et ZNIEFF dans les points de vigilance, bandeau de verdict, vigilance regroupée, « Précision sur la zone »).
- **Bandeau de verdict** en tête (`bandeauVerdict`, sept cas) ; **intitulés de section** 14 px gras avec pictogramme et filet ; **règle locale** en Bleu France ; **mouillages voisins** en carte neutre avec badge « À compléter » ; **points de vigilance** en un bloc orange replié (nom + étiquette, un bouton, avertissement unique) ; **précision sur la zone** en cartes neutres ; **« Non vérifié ici »** en ligne repliée. Voir §4.0 C5.
- Code : `cartesHabitatsSensibles` devient `pointsVigilanceHabitats` + `blocVigilance` ; la parcelle de cultures marines voisine devient un point de vigilance (`pointVigilanceCulturesMarines`) ; `majResumeReduit` compte les points de vigilance ; `placerBlocEvitage` s'ancre sur les nouveaux intitulés. Aucun texte DDTM ni message OFB modifié, aucune règle de blocage ni de masquage changée.
- Tests : `test_regles_locales.js` 70/70 (11 nouveaux, §21.1 bandeau), `test_habitats_chromium.js` 23/23 (adapté aux points de vigilance), `test_mouillages_voisins_chromium.js` 13/13 (nouveaux intitulés, badge), §17.5 17/17, §18 27/27, §19.2 9/9, intégrité OK, §10 Node 59/59, données OK. `test_interface_chromium.js` toujours arrêté au §10.7 (point ouvert, déjà le cas en v2.38 et v2.39). Rendu vérifié en local (Chromium, réseau ouvert) à Hyères, Saint-Tropez, golfe du Morbihan, rade de Brest, et à 390 px.

### v2.39 — 18 novembre 2026
**Habitats sensibles : herbiers, maërl et coralligène de l'OFB**
- Demande de Nicolas : compléter la donnée environnement avec les inventaires de l'OFB — zostères 2024, posidonies 2022, zostères + posidonies 2022, maërl 2024, coralligène. Proposition validée le 18/11/2026, avec deux arbitrages : **reprendre le message Nav&Co de l'OFB tel quel**, et **ne pas bloquer** le clic sur un herbier.
- **Légende** : la couche Ifremer « Herbiers de posidonie et de zostère » (Occitanie seulement) est remplacée par quatre cases — zostères (2024), posidonie (2022), maërl (2024), coralligène —, décochées au chargement. Le flux combiné 2022 n'est pas affiché (doublon, zostères plus anciennes). Voir §5.
- **Au clic** : nouvelle carte « Zone fragile : vigilance mouillage » (herbier, maërl, coralligène), et carte grise si l'OFB est injoignable. Interrogation en parallèle des zonages. Voir §4.3quater.
- **Clos le point ajourné du 15/10/2026** (`data/SOURCES.md` §4) : couche affichée (inventaires détaillés) et couche interrogée (Nav&Co) distinctes, message OFB repris, pas de blocage.
- Rappel de la carte « Nature du fond » reformulé : « La nature du fond ne dit rien des herbiers… » (l'ancien « Cette carte ne représente pas les herbiers » devenait faux).
- `testerSource` accepte une tuile de test propre à une couche (`tuileTest`) : la tuile par défaut, en Méditerranée, faisait afficher ✗ à tort aux zostères.
- Textes des cartes maërl et coralligène écrits par Claude, **à relire par Nicolas**.
- Tests : harnais d'intégrité OK, §10 Node 59/59, §17 + §19 Node 59/59, données AOT OK ; Chromium : nouveau `test_habitats_chromium.js` (§20) 22/22, §17.5 17/17 (inventaires OFB simulés vides dans ce harnais), §15 11/11, §18 27/27, §19.2 9/9. `test_interface_chromium.js` s'arrête au §10.7 (bouton « Réduire » qui intercepte le clic sur le champ de recherche) **à l'identique sur la v2.38** : point ouvert de `tests/README.md`, pas une régression. Vérifié en réel (Chromium, réseau ouvert) : 4 cases ✓, carte posidonie en rade d'Hyères, zostère marine dans le golfe du Morbihan, maërl en rade de Brest.

### v2.38 — 13 novembre 2026
**Zones de mouillage autorisées du Morbihan**
- Demande de Nicolas : la DDTM 56, comme la DDTM 83, n'accepte les mouillages individuels que dans des zones spécifiques ; couche SIG transmise (`N_ZONE_MOUILLAGE_INDIVID_S_056`, MapInfo, Lambert 93, 25 entités, tout le département). Une seule liste (pas de zones réservées aux professionnels).
- **`data/zones-aot.geojson`** : 15 zones ajoutées (`ddtm` = 56), reprojetées en WGS 84, sans relevé manuel. Écartées sur décision de Nicolas : 8 mouillages plongeurs du PNR, 1 zone vedettes à passagers, 1 zone club nautique. Zone sans attributs de la ria d'Étel intégrée, commune à confirmer. Propriétés propres : `gid_ddtm56`, `insee`, `unite_gestion`, `date_commission_nautique_locale`, `date_cdnps`, `date_maj_ddtm`, `remarques`.
- **`data/ddtm-messages.json`** : fiche 56 sur le modèle du 83, sans secteurs ni champs `*_zone_pro`, `brouillon: false` et `coordonnees_hors_zone: false` — liste complète, masquage des coordonnées **actif** hors zone dans le Morbihan.
- `index.html` : seules l'attribution et la note de la couche `zones_aot` changent (mention du Morbihan). Aucun code par département.
- Constat : les 4 zones du Palais sont entièrement dans la ZMEL « Anse de Le Palais et La Coulisse » ; la modale ZMEL y est prioritaire. Question à poser à la DDTM 56 (voir `data/SOURCES.md`).
- Tests : `test_regles_locales.js` 59/59 (11 nouveaux tests 56, dont MultiPolygon), `test_regles_locales_chromium.js` 17/17 (Morbihan hors zone et en zone ajoutés), harnais d'intégrité OK, §10 Node 59/59 et Chromium 22/22, données AOT OK.

### v2.37 — 10 novembre 2026
**Zones du Var rangées Secteur → Commune → Zone, zones proches en tête**
- Demande de Nicolas : organiser la liste des zones sous « Secteur Ouest Var » et « Secteur Est Var » pour simplifier la lecture. Maquette validée au préalable (canvas Design, trois écrans, commentaires de Nicolas intégrés : pas de tri selon la partie visible de la carte, secteurs repliés, nouveau titre DDTM).
- `blocReglesLocales` : la liste à plat est remplacée par `listeZonesGroupees` — section « Les plus proches de votre point » (`CONFIG.zonesProches` = 3, distance au bord du polygone), puis `<details>` Secteur → Commune repliés, avec comptes de zones et d'emplacements. Secteur déduit du numéro de carte DDTM (`numeroCarte`) et des plages `secteurs` de la fiche. Voir §4.4ter.
- `data/ddtm-messages.json` (83) : nouveau `message_titre`, champs `secteurs`, `libelle_toutes_zones` et `_note_secteurs` ajoutés, paragraphes « Zones connues à ce jour… » retirés de `message_detail` et `message_detail_zone`.
- « unités » → « emplacements » dans le détail de chaque zone.
- Le cas « usager sans mouillage qui explore » passe par le clic, comme les autres : décision de Nicolas, pas de panneau sans point.
- Tests : harnais Node §6 OK, §10 59/59, §16 OK, §17 + nouvelle §19 47/47 (trois comptes de §17.4 portent désormais sur la liste rangée, la section « proches » répétant 3 zones) ; Chromium §10 22/22, §15 11/11, §17.5 11/11, §18 27/27, nouveau `test_zones_secteurs_chromium.js` (§19.2) 9/9.

### v2.36 — 6 novembre 2026
**Champ de recherche façon cartes.gouv.fr ; fond de carte dans la colonne de droite**
- Demande de Nicolas (évolution UX-UI de la carte) : reprendre la taille et la couleur du champ de recherche de cartes.gouv.fr/explorer-les-cartes, placeholder « Lieu ou Coordonnées GPS » ; dans « Couches affichées », picto Cartes dans le bandeau bleu et fonds Simple / Aérienne tout en bas de la colonne.
- **Champ de recherche** : surcharge CSS de `CarteFacile.SearchControl` à partir des mesures relevées sur cartes.gouv.fr (48 px, `#EEEEEE`, trait `#000091`, bouton loupe carré bleu, 545 px réduits sur petit écran). Voir §4.6.
- **Colonne de droite** : picto pile de calques dans le bandeau ; bloc « Fond de carte » en bas du panneau (groupe radio, vignettes carte-facile). `CarteFacile.MapSelectorControl` retiré du coin bas gauche. Voir §2 et §4.7.
- **Défaut corrigé au passage** : l'ancien sélecteur effaçait toutes les couches AMIDOMAR au changement de fond (constaté sur la version publiée v2.35 : 23 couches et 17 sources perdues). `changerFond()` les reporte sur le nouveau fond via `transformStyle`.
- Tests : harnais Node (§6 intégrité et exécution réelle, §10 59/59, §17 27/27) ; Chromium §10 22/22 (un premier passage à 20/22 sur §10.7 inversion lat/lon, reproduit à l'identique sur la v2.35 : course de temporisation du harnais, pas de régression), §15 11/11, §17 rendu 11/11 ; nouveau harnais `test_fond_recherche_chromium.js` (§18 de TESTS_FONCTIONNELS) **27/27**. Vérifié ensuite sur la version publiée : bascule Simple ↔ Aérienne sans perte de couche.

### v2.35 — 3 novembre 2026
**L'ouest du Var rejoint la liste des zones autorisées : 57 zones, 16 communes**
- Nicolas a transmis 23 cartes PDF de la DDTM 83 / SML-BLO (n°1 à 22 et 26, octobre 2022) couvrant Bandol → Le Lavandou. Comme pour les cartes 31 à 52, aucune donnée géoréférencée : les 115 sommets ont été lus à la main sur les étiquettes, convertis des degrés-minutes au décimal, et contrôlés (aucune auto-intersection, 350 à 1 550 m² par unité). Le relevé est conservé dans `Amidomar/var ouest/zones_var_ouest_releve.py`.
- **29 zones ajoutées, 1 025 unités** : Casino (Bandol) ; Fabrégas, Mar Vivo, Baie du Lazaret M1 et M3 (La Seyne) ; Méjean (Toulon) ; Madrague de Giens A à D, Le Pradeau, La Badine, La Bergerie, La Capte, Les Cabanes du Gapeau, Pothuau (Hyères) ; Potez, L'Argentière (La Londe) ; Léoube, L'Estagnol, La Vignasse, Cabasson, Gaou Bénat 1 à 3 (Bormes) ; Calanque du Four, La Fossette, Aiguebelle, Pramousquier (Le Lavandou). Deux triangles (Lazaret M1, Madrague D) et un pentagone (Lazaret M3) : le test §17 accepte désormais 3 sommets.
- Cartes **non transmises** : n°23 à 25 et 27 à 30. La liste reste donc en `brouillon` (masquage des coordonnées inactif dans le Var), à activer quand la DDTM 83 aura validé.
- Aucun changement de code : note de la couche `zones_aot` et attribution mises à jour, paragraphe de couverture du message DDTM réécrit (16 communes, « quelques cartes manquent encore »).
- Tests : harnais Node (intégrité, §10 59/59, §16, §17 27/27) rejoués.

### v2.34 — 2 novembre 2026
**« Mouillages voisins » remonte avant « Contexte environnemental »**
- Demande de Nicolas : dans la colonne de gauche, le bloc « Mouillages voisins » passe **avant** « Contexte environnemental » (après « Règles locales », qui reste en tête). Ordre : Règles locales → Mouillages voisins → Contexte environnemental → Ce que la carte n'a pas pu vérifier → À reporter.
- `placerBlocEvitage()` s'ancre désormais sur `h2.popup-section--contexte` (classe ajoutée à l'intitulé « Contexte environnemental »), à défaut sur `h2.popup-section--incertain`, à défaut en fin de bloc. Le nœud est toujours déplacé, pas recréé : la saisie survit.
- Couleur : vérifié avec Nicolas que l'orange attendu tant que la longueur n'est pas saisie est bien l'état existant (`jaune-box`) — inchangé.
- Tests : harnais Node (syntaxe, exécution réelle, focus, `rayonEvitage`), §10 59/59 Node et 22/22 Chromium, §17 27/27 et rendu 11/11, données AOT OK ; nouveau harnais `test_mouillages_voisins_chromium.js` 11/11 (ordre avec et sans contexte, couleur orange à vide, 0 `pageerror`).

### v2.33 — 2 novembre 2026
**Les règles locales retiennent les coordonnées ; 23 zones de plus dans le Var ; zones réservées aux professionnels**
- Demande de Nicolas (30 octobre et 2 novembre) : dans le 22, pas de coordonnées GPS en dehors des ports et des ZMEL ; dans le 83, pas de coordonnées en dehors des zones autorisées, avec deux listes de zones (ouvertes à tous / réservées uniquement aux professionnels, dites « zones tampon ») ; et garder le fonctionnement le plus simple possible, piloté demain par une interface Grist par DDTM.
- **Une seule règle, dans les données** : champ `coordonnees_hors_zone` par fiche DDTM, propriété `public` par zone. Le 22 n'a pas de zone (ports et ZMEL ont leur modale) → jamais de coordonnées en mer ; le 83 les propose dans ses zones ouvertes à tous. Aucun `if` par département dans le code. Voir §4.4ter.
- Quatre garde-fous arbitrés avec Nicolas : `brouillon: true` désactive le masquage (le Var reste en brouillon tant que la liste est incomplète — masquage prêt mais **inactif** ; actif dans le 22) ; `?vue=existant` n'est pas concernée ; département inconnu → affichage ; deux départements → affichage avec les deux messages.
- Nouveau paragraphe `#report-masque` à la place du bloc « À reporter », texte `message_hors_zone` de la fiche. Barre réduite sans coordonnées dans ce cas.
- **Troisième état** de la carte de règle locale, `env-carte--ddtm-pro` (gris, cadre orange), textes `*_zone_pro` ; zones `professionnels` dessinées en gris (`couleurExpr` sur la couche, support générique ajouté au chargeur GeoJSON) et listées avec la mention. Libellé usager : « réservée uniquement aux professionnels ».
- **`data/zones-aot.geojson`** : 24 zones ajoutées (cartes n°31 à 52 de la DDTM 83, relevées sur PDF dans une session précédente, contrôlées : pas d'auto-intersection, 300 à 3 000 m² par unité ; carte n°38 avec étiquettes réattribuées, confirmé) et **zone 5 des Canebiers retirée** (suppression annoncée par la DDTM 83 ; les 13 AOT simulées qui y étaient posées en v2.32 restent en place, sans nom de zone dans `data/aot-existantes.geojson` : des AOT existantes dans une zone que la DDTM ferme, c'est un cas réel ; test §16 ajusté à 37/50). 28 zones, 9 communes, 740 unités. Propriété `public` posée sur toutes.
- **`data/ddtm-messages.json`** : drapeaux et textes du 22 et du 83, paragraphe de couverture du Var réécrit (9 communes, ouest absent).
- Correction en cours de session : le paragraphe de masquage avait été inséré *dans* le bloc « À reporter », donc masqué avec lui — détecté par le rendu Chromium (hauteur rendue nulle), pas par le harnais Node. Un contrôle de rendu réel est ajouté au test (TESTS_FONCTIONNELS.md §17).
- Tests : harnais Node (syntaxe, exécution réelle, zéro focus, `rayonEvitage`), nouveau harnais `test_regles_locales.js` 27/27, §10 rejoué 59/59 en Node et 22/22 en Chromium, rendu Chromium des trois cas (hors zone 83, en zone 83, 22) avec réseau Shom simulé : 0 `pageerror`.

### v2.32 — 30 octobre 2026
**Les mouillages simulés rentrent au rivage ; la colonne de droite s'efface au démarrage**
- Demande de Nicolas : rapprocher les AOT existantes de la côte (**moins de 200 m**) sur les départements **22, 29, 56 et 83**, et, dans le Var, les poser principalement dans les zones de mouillage autorisées. Les 249 anciennes positions sont supprimées, pas complétées.
- **248 nouvelles positions**, 62 par département, sur 8 sites (voir §5). Chacune est tirée le long du **trait terre-mer du Shom** (`LIMTM`, le même service que celui qui arbitre déjà le verdict terre/mer au clic), à une distance tirée dans la bande **100–200 m**, puis contrôlée : point hors des polygones terrestres, distance recalculée au segment le plus proche, espacement minimal de 130 m entre mouillages. Mesure finale sur le fichier livré : min 100 m, max 197 m, aucune exception.
- **Var** : 50 positions dans les 5 zones autorisées de Saint-Tropez, au prorata des capacités déclarées (9 / 8 / 8 / 12 / 13 pour 30 / 25 / 25 / 40 / 40 unités — aucune zone saturée), 12 en rade d'Hyères. Les 5 zones sont intégralement en mer et 61 à 82 % de leur surface tombe dans la bande 100–200 m : la contrainte de distance n'a donc rien coûté au remplissage.
- **Piège relevé** : une requête WFS par emprise renvoie aussi le grand polygone littoral du département, dont les anneaux débordent de plusieurs dizaines de kilomètres. Sans recadrage explicite des candidats sur l'emprise du site, les points partaient à 80 km de là. Consigné dans `data/SOURCES.md` §2.
- Le jeu `SECOURS` embarqué est régénéré en conséquence : 32 positions, 4 par site, toutes présentes dans le fichier réel.
- **Panneau « Couches affichées » replié au démarrage** (demande de Nicolas) : la colonne de droite n'occupe plus la moitié de la hauteur d'écran au premier affichage. Les couches restent chargées et affichées, c'est la liste qui est repliée.
- **Chevrons de repli redessinés**, à droite comme à gauche : pastille cadrée de 24 px dans le bandeau bleu, de 20 et 22 px dans la barre d'actions et la barre réduite du popup de gauche. Un caractère de 11 à 13 px, gris sur blanc ou blanc sur bleu foncé, ne se lisait pas comme une commande.
- **Conséquence d'accessibilité assumée** : le bandeau étant devenu le seul accès aux couches, il reçoit `role="button"`, `tabindex="0"`, un `aria-expanded` tenu à jour, la réponse à Entrée et Espace, et l'anneau de focus DSFR. Sans cela, replier par défaut aurait retiré la légende aux usagers au clavier (RGAA 7.3, WCAG 2.1.1).
- Tests : harnais Node (syntaxe, exécution réelle, zéro focus à l'initialisation, `rayonEvitage`) + 18 contrôles de données + rendu Chromium headless, 0 `pageerror` (TESTS_FONCTIONNELS.md §16), **et rejeu complet du §10** — recherche par coordonnées GPS, 59/59 en Node et 22/22 en Chromium : ni le nouveau jeu d'AOT ni le repli du panneau ne touchent au champ de recherche.

### v2.31 — 26 octobre 2026
**La virgule du champ de recherche n'est plus devinée**
- Demande de Nicolas : une saisie à virgule ne doit pas être acceptée quand elle est comprise comme des degrés-minutes décimales. En l'état, `43,16` était accepté en silence comme le couple 43 / 16 et le sous-titre en affichait l'équivalent `43°16.000'N`, pouvant poser un point à des centaines de kilomètres du mouillage.
- Arbitrage retenu : la virgule est acceptée **partout où sa lecture est certaine**, et **jamais devinée** quand elle ne l'est pas (voir §4.6, « Règle de lecture de la virgule »). Refuser toute virgule aurait pénalisé les usagers français, dont téléphone, Excel et Grist produisent tous des virgules.
- Nouvelles saisies acceptées : virgule décimale séparée par un espace (`43,267710 6,622611`, la copie de deux cellules voisines) ou par un `;`, et hémisphères en suffixe (`43,2677N 6,6226E`) — toutes refusées avant.
- Nouveau refus explicite : deux ou trois entiers séparés par des seules virgules, sans point (`43,16`, `44,1`, `-1,16`, `43, 6`). Le déroulant affiche les deux lectures possibles et le format qui lève le doute, au lieu de poser un point.
- `normaliserSaisieGps` rend `null` dans ce cas, `parserCoordonnees` le traduit en `{ ambigu:true }`, et `lecturesAmbigues` calcule les deux lectures affichées, sous leur forme déjà corrigée pour tenir dans les ~40 caractères du sous-titre (mesure faite au rendu, voir §4.6). Les noms de lieux à virgule (`Gruissan, Aude`) ne sont pas concernés : la détection exige des groupes d'entiers.

### v2.30 — 26 octobre 2026
**Le bloc d'évitage prend un titre et remonte d'un cran**
- Intitulé **« Mouillages voisins »** (demande de Nicolas). Écarté : « radar proximité AOT mouillage » — il n'y a pas de radar, et « AOT » est un sigle administratif que le popup évite devant un plaisancier, dont le bloc lui-même dit « D'autres mouillages sont enregistrés à proximité ».
- Le bloc passe **entre les deux groupes de cartes** : après ce que la carte a établi, avant ce qu'elle n'a pas pu vérifier.
- `placerBlocEvitage()` déplace le nœud plutôt que de le recréer : saisies et écouteurs survivent. Hors mode « cartes », le bloc reste à sa place sous `#env-block`, qui est alors une boîte colorée.

### v2.29 — 26 octobre 2026
**La profondeur au point s'affiche dans le popup**
- Une carte sable, première du contexte environnemental, avant « Nature du fond ». Elle s'affiche toujours.
- **Les deux bornes de la marée** et non la seule sonde : « Profondeur : 13,7 à 19,1 m selon la marée ». Remarque de Nicolas — la sonde est au zéro hydrographique, le champ d'évitage demande une colonne à marée haute ; côte à côte sans lien, ce sont deux nombres distants du marnage pour le même point.
- **Méditerranée** : ni fourchette ni mention de marée, la référence y étant le niveau moyen. Troisième cas distinct : aucun port de référence, où l'on ne promet pas de borne haute.
- **Millésime et technique de sondage, toujours affichés, sans seuil** (décision de Nicolas) : nouvelles couches WFS « Levés bathymétriques » du Shom, quatre périodes, jointes à la valeur EMODnet par `id_md`. L'identifiant de levé ne porte pas l'année — seuls `sursta`/`surend` font foi. La technique est normalisée depuis `tecsou` (vocabulaire contrôlé) vers un libellé court ; `instrument`, qui porte le modèle de l'appareil, est ignoré.
- **Une interrogation au lieu de deux** : la même promesse sert la carte et l'estimation de colonne d'eau. `chargerPortsRAM` sort de sa condition.
- Ajouts : `CONFIG.delaiLevesBathy`, `WFS_LEVES`, `COUCHES_LEVES`, `levesBathy()`, `leveRetenu()`, `portLePlusProche()`, `interrogerProfondeur()`, `carteProfondeur()`, `TECHNIQUES_SONDAGE`, `techniqueSondage()`. `profondeurEMODnet()` renvoie désormais `{ alt, identifiant }` et `estimerColonneEau()` accepte une profondeur déjà obtenue.
- Tests : harnais Node 33/33 (§6.1bis et §14 de TESTS_FONCTIONNELS.md).

### v2.28 — 26 octobre 2026
**Les cartes du contexte se rangent en deux groupes**
- Demande de Nicolas (15/10/2026) : n'afficher au clic que des résultats fiables, en **hiérarchisant plutôt qu'en masquant**. Une carte qui constate une absence de donnée portait jusqu'ici la couleur de son thème, donc se lisait comme un constat : « Nature du fond : à vérifier » avait le même poids visuel que « Nature du fond : sable ».
- `carteEnv` accepte un drapeau `incertain`, qui ajoute la classe `env-carte--incertain` (gris `#f6f6f6`, filet gauche pointillé `#929292`) sans retirer la teinte de type.
- Les cartes sont triées **sur cette classe** et affichées sous deux intitulés : « Contexte environnemental » puis « Ce que la carte n'a pas pu vérifier » (`popup-section--incertain`, en retrait). Un groupe vide n'affiche pas son intitulé.
- Quatre points d'appel marqués : `carteNatureFond` (absence de cartographie), `carteCulturesMarines` (non vérifiées / injoignable), et la carte d'échec des zonages de protection.
- Vérifié par le harnais Node du §6.1bis de `TESTS_FONCTIONNELS.md` : syntaxe, exécution réelle de la phase synchrone, puis contrôle que la classe est posée, que le type d'origine est conservé et que le tri sépare bien les deux groupes.

### v2.27 — 15 octobre 2026
**Réduire le popup de coordonnées, en plus de l'effacer**
- Demande de Nicolas (UX) : le popup n'avait qu'une seule issue, « Fermer » — et fermer **désélectionne le point**. L'usager qui veut simplement regarder la carte sous le panneau devait donc perdre son emplacement et tout refaire.
- « Réduire ▾ » sépare les deux intentions : masquer l'affichage sans toucher à l'état (marqueur, coordonnées, cercle d'évitage, saisies), contre effacer, qui continue de tout remettre à zéro.
- **La barre réduite n'est pas muette**, et c'est ce qui la rend utile : « 3 points à vérifier » (« 3 points de vigilance » depuis la v2.40) au-dessus des coordonnées, avec les libellés dédiés des états sans carte (« Mouillage interdit ici », « Vous êtes à terre », « Recoupement possible », « Vérification en cours… », « Emplacement sélectionné »).
- Un nouveau clic sur l'eau **laisse le panneau réduit** et met la barre à jour ; seuls un point à terre ou interdit le redéploient.

**Relecture UX / DSFR le même jour, et reprise de l'écriture initiale.** Une relecture indépendante (profil UX service public, DSFR v1.14 et RGAA vérifiés à la source) a validé le parti pris et relevé cinq défauts réels, tous corrigés avant commit :
- **Ordre de tabulation inversé** : la barre était après les actions dans le DOM et réordonnée par `order` en CSS. La tabulation suivant le DOM, la première touche Tab tombait dans l'état réduit sur l'action **destructrice** (WCAG 2.4.3 / 1.3.2). Corrigé par l'ordre du DOM, sans `order`.
- **`aria-label` qui masquait le contenu de la barre** : un lecteur d'écran n'entendait ni le compte, ni les coordonnées (WCAG 2.5.3, pilotage vocal cassé). Remplacé par un préfixe `.sr-only`.
- **État replié jamais annoncé** : `aria-expanded` n'était porté que par le bouton « Réduire », mis en `display:none` au moment même du repli. Porté désormais par les deux boutons, avec `aria-controls` vers un vrai conteneur `#coords-contenu`.
- **Avertissement de recoupement perdu** : `#coords-hint`/`.alerte` n'étant pas une carte, replier le panneau faisait disparaître l'alerte pendant que la barre annonçait « 2 points à vérifier ». L'alerte prime désormais sur le compte.
- **Recadrage parasite** : le redéploiement au clic appelait `degagerPointSousPopup()` alors que `position` contenait encore l'ancien point. Chemin carte désormais sans dégagement (`opts.degager`).
- **« Fermer » renommé « Effacer le point »** : le bouton détruit la sélection sans confirmation et était l'exact jumeau visuel de « Réduire ». Le DSFR applique la même règle dans ses alertes (« Masquer le message ») — le libellé nomme l'effet, pas le geste. Survol en teinte d'avertissement, `gap` porté de 2 à 8 px, cibles à 32 px (plancher `fr-btn--sm`).
- **« Recommandations » → « points à vérifier »** : le compte inclut une règle DDTM (obligation) et des constats d'absence de donnée. Promettre un conseil là où il y a une règle n'est pas tenable sur ce produit.
- **Redéploiement au clic abandonné** au profit du maintien de l'état réduit, avec signal visuel de mise à jour : l'usager qui réduit le fait souvent pour comparer plusieurs emplacements.
- Ajouts d'accessibilité : anneau `:focus-visible` DSFR sur les trois commandes, `type="button"`, `role="region"` sur le popup, bandeau d'actions dans le flux (il recouvrait la première carte à 200 % d'agrandissement de texte, RGAA 10.4), filet séparateur porté de 1,26:1 à 3,1:1 (WCAG 1.4.11).
- Écarts DSFR **antérieurs** relevés par la même relecture et laissés hors périmètre (voir l'encadré en fin de §4.2) : bouton « Copier » en bleu Google, tailles de texte sous 12 px, teintes « presque DSFR », pas de `aria-live`.
- Tests : harnais Node/jsdom — syntaxe, exécution réelle et absence de vol de focus OK, plus **22 tests dédiés** (TESTS_FONCTIONNELS.md §12), tous au vert. Vérification visuelle des deux états à 900 px et 420 px, et à 200 % d'agrandissement de texte (Chromium headless).
- Reste à vérifier en conditions réelles après déploiement : le maintien de l'état réduit au clic, le redéploiement sur verdict bloquant, et le comportement du dégagement du marqueur — le harnais ne peint pas de carte, donc ne distingue pas un clic sur l'eau d'un clic sur un port (même piège qu'en v2.25.2).

### v2.26 — 15 octobre 2026
**Seconde porte d'entrée : la vue « mouillage existant » (`?vue=existant`)**
- Demande de Nicolas : la modale d'accueil s'adresse exclusivement à quelqu'un qui **cherche** un emplacement. Un titulaire d'AOT qui vient vérifier le sien — notamment au moment d'une demande de poursuite d'occupation — y lit une marche à suivre qui ne le concerne pas, à commencer par l'étape « regardez d'abord si un port ou une ZMEL vous convient ».
- Choix retenu : **une seule page, deux URL**. `?vue=existant` remplace la modale d'accueil par « Visualiser votre mouillage actuel » (3 étapes : récupérer la coordonnée dans le formulaire de poursuite ou l'arrêté d'AOT → la coller dans le champ de recherche → vérifier les données contextuelles). Le reste de la carte est strictement identique. Un seul `index.html` à maintenir, et deux adresses distinctes à diffuser sans risque de les confondre.
- Forme de l'URL arbitrée avec Nicolas : paramètre de requête `?vue=existant` plutôt qu'une ancre `#` (invisible côté statistiques de fréquentation) ou un fichier séparé (duplication de code).
- Source des coordonnées formulée à sa demande comme « dans le formulaire de demande de poursuite ou dans votre arrêté d'AOT » : les deux documents circulent, et tous les arrêtés ne portent pas la coordonnée.
- Implémentation : `vueExistant` lit `?vue` une seule fois à l'initialisation ; le corps de la modale est construit dans l'une ou l'autre branche, et `majEtapes()` devient tolérante — elle ignore une étape absente du DOM et numérote la puce de `et-0` avec `guideDecalage` (2 dans la vue existant, 3 dans la vue par défaut) au lieu d'un 3 en dur. Toute valeur inconnue du paramètre retombe sur la vue par défaut.
- Point laissé ouvert, à trancher avec Nicolas : l'étape 1 suppose que l'usager dispose d'une coordonnée en **degrés décimaux**. Les arrêtés anciens n'en portent pas toujours, et certains sont en degrés-minutes-secondes — le champ de recherche n'accepte aujourd'hui que le décimal (§4.6). Une porte de sortie (« Pas de coordonnées sur votre arrêté ? Cliquez directement sur votre emplacement ») reste à arbitrer.
- Tests : harnais Node/jsdom rejoué sur les quatre formes d'URL (sans paramètre, `?vue=existant`, valeur inconnue, `?embed`) — exécution synchrone sans exception, aucun focus posé à l'initialisation, titre/bouton/puces/étapes conformes dans chaque cas, et `majEtapes()` exécutée dans les deux vues sans erreur ni renumérotation parasite. Voir TESTS_FONCTIONNELS.md §11.

### v2.25.3 — 14 octobre 2026
**Arrivée sur un point GPS trop zoomée**
- Signalé par Nicolas après essai sur la version publiée : la saisie fonctionne, mais la carte arrive trop près.
- Cause : le plancher était `Math.max(map.getZoom(), 16)`. En venant de la vue France (zoom 5, `CONFIG.zoom`), on atterrissait donc systématiquement à 16 — cadrage où il ne reste plus de littoral visible une fois le popup et le panneau de légende déduits.
- Le 16 venait d'une confusion : c'est le `maxZoom` du `fitBounds` qui recadre sur une zone AOT (§4.4ter), donc un **plafond** pour un recadrage automatique. Le reprendre comme **plancher** d'une arrivée n'avait pas de raison d'être.
- Correction : plancher à **14**, où le golfe entier reste lisible. Choix d'un plancher et non d'un zoom fixe, validé par Nicolas : qui était déjà plus près garde son échelle de travail — un instructeur qui vérifie plusieurs coordonnées à la suite n'est pas ramené en arrière à chaque saisie.
- Aucune couche n'a de `minzoom` : dézoomer ne masque ni les ports, ni les ZMEL, ni les AOT existantes, donc le clic rejoué trouve les mêmes entités qu'à 16.
- Tests : harnais Node 32/32 inchangé ; vérification visuelle en conditions réelles à 1440 px de large, à 16 puis à 14.

### v2.25.2 — 14 octobre 2026
**Une coordonnée saisie sur un port n'ouvrait pas la modale du port**
- Trouvé en vérifiant la v2.25 sur la version publiée, pas en harnais : saisir `47.4869, -3.0997` (Port-Haliguen) posait un marqueur et ouvrait le popup de coordonnées, alors qu'un **vrai clic au même endroit** ouvrait bien la modale du port. La promesse d'équivalence entre les deux gestes était donc fausse en production.
- Cause : `attendreCarteStable()` surveillait `isMoving()` et `areTilesLoaded()`. Or `jumpTo` est instantané — `isMoving()` est faux tout de suite — et `areTilesLoaded()` parle des tuiles du fond, pas des couches GeoJSON du projet. En arrivant de loin, le clic synthétique partait sur un cadrage pas encore peint, et `queryRenderedFeatures` ne trouvait aucune entité : ni port, ni ZMEL.
- Diagnostic confirmé par l'expérience inverse : la carte **déjà** positionnée sur le port, la même recherche ouvre bien la modale — le `jumpTo` ne bougeant alors rien, les entités étaient déjà peintes.
- Correction : `attendreCartePeinte()` attend l'événement `idle` de MapLibre, dont la définition est exactement la garantie recherchée, et vérifie que la carte fantôme a suivi. Plafond porté à 6 s. L'attente est sautée quand la caméra ne bouge pas, puisque aucun `idle` ne serait émis.
- **À retenir pour les prochaines évolutions** : un harnais headless sans réseau ne voit pas ce genre de défaut. Sans fond de carte, la détection terre/eau n'a rien à lire et les deux gestes partent en branche « à terre » **avant** d'atteindre `queryRenderedFeatures` — le test d'équivalence passait donc au vert pour une mauvaise raison. Tout ce qui dépend de ce que la carte a réellement peint se vérifie sur la version publiée.
- Tests : harnais Node 32/32 inchangé, plus deux vérifications en conditions réelles sur la version publiée (§10.10 et §10.12).

### v2.25.1 — 14 octobre 2026
**Les pages du site qui embarquent la carte s'ouvraient en plein milieu**
- Constat de Nicolas : sur amidomar.beta.gouv.fr, cliquer « Première demande » ou « Poursuite d'occupation » dans le menu ouvrait la page à la hauteur de la carte, pas en haut.
- **Ce n'était ni une ancre, ni l'URL renseignée dans le CMS** — piste suivie d'abord, et écartée par la mesure : au chargement, `location.hash` est vide et `window.scrollY` vaut la position de l'iframe à quelques dizaines de pixels près (19 771 px pour une iframe à 19 730 px sur « Première demande » ; 47 078 px pour 47 037 px sur « Poursuite d'occupation »). C'est la signature d'un défilement **vers** l'iframe.
- **Cause réelle, dans la carte** : `ouvrirGuide()`, appelée à l'initialisation pour afficher la marche à suivre, posait le focus sur `#guide-fermer`. Un focus posé dans une iframe fait défiler la page porteuse jusqu'à cette iframe — comportement normal du navigateur, et d'autant plus spectaculaire que les pages du site sont longues (47 000 px).
- **Correctif** : `ouvrirGuide(options)` accepte `{ sansFocus: true }`, passé au seul appel d'initialisation ; la marche à suivre s'affiche toujours, sans voler le focus. Les focus volontaires — réouverture par le bouton ❓, `ouvrirModale` — sont conservés pour la navigation au clavier, mais passent en `focus({ preventScroll: true })`, qui donne le focus sans faire défiler quoi que ce soit. L'écouteur du bouton ❓ devient `() => ouvrirGuide()` pour que l'objet `Event` du clic ne soit pas pris pour des options.
- Aucune ligne du CMS à changer : l'URL `…/?embed` déjà renseignée reste la bonne.
- Tests : harnais Node (syntaxe, exécution synchrone complète sans exception) plus deux vérifications ciblées — aucun focus posé pendant l'initialisation, et focus reposé avec `preventScroll` à la réouverture. Voir TESTS_FONCTIONNELS.md §6.1quinquies.

### v2.25 — 14 octobre 2026
**Le champ de recherche accepte les coordonnées GPS, pour les instructeurs**
- Demande de Nicolas : pouvoir saisir `43.267710, 6.622611` dans la carte pour pointer l'endroit et en faire apparaître les informations — besoin d'instructeur, qui part d'une coordonnée (Ad'hoc, arrêté, signalement) et veut savoir ce qu'il y a là. C'est le symétrique de l'étape 4, où le plaisancier *copie* ses coordonnées vers son formulaire.
- **Un seul champ, décidé sur le fond** : deux champs auraient obligé l'usager à classer sa saisie avant de taper, et se tromper de champ ne renvoie aucun résultat sans dire pourquoi. `43.267710, 6.622611` n'étant pas confondable avec un nom de commune, la machine tranche seule.
- **Aucune ligne de la librairie modifiée** : le champ est le `SearchControl` de carte-facile, qui accepte une liste de *providers*. Un provider `GpsGeocoder` est ajouté **avant** `GeopfGeocoder` — il arrive donc en tête du déroulant sans retirer de place aux résultats de communes, et `vendor/carte-facile.js` reste remplaçable par un `npm install`.
- Sept formats acceptés *(v2.31)*, dont deux qui comptent vraiment ici : la **virgule décimale française** (`43,267710, 6,622611`, ce que donne un copier-coller depuis Excel ou Grist) et les **degrés-minutes nautiques** (`43°16.063'N 6°37.357'E`, format des cartes marines, des arrêtés et des GPS de bord).
- **Garde-fou sur l'inversion latitude / longitude**, l'erreur la plus courante sur des coordonnées recopiées : si le couple saisi tombe hors de France mais que l'inverse y tombe, le point est corrigé et le résultat le dit.
- **Le clic carte est rejoué au point, plutôt qu'une seconde popup écrite pour l'occasion.** Le corps du gestionnaire de clic est extrait dans `traiterPointCarte(lngLat, point)`, appelée par `map.on('click', …)` comme par la recherche. Un seul chemin de code : terre/eau, cultures marines, APB, zones protégées, nature du fond, règles locales, mouillages voisins et coordonnées reportables sortent tous du même endroit, et aucune divergence ne peut s'installer entre les deux gestes.
- **Deux idées écartées après lecture de la librairie**, et c'est à retenir : le `fr-hint-text` du DSFR n'est pas applicable (le label du contrôle est masqué visuellement, et un contrôle flottant n'a pas de place pour un texte d'aide), et il n'y a pas de suggestions au focus (`minChars: 3` : rien ne s'ouvre champ vide). La découvrabilité passe donc par le placeholder (32 caractères au plus, au-delà le contrôle de 280 px tronque), l'étape 1 de la marche à suivre qui porte l'exemple chiffré, et une entrée d'aide au format dans le déroulant — affichée là où l'usager tâtonne. Cette entrée reprend la saisie comme libellé, parce que le contrôle recopie le libellé dans le champ : cliquer l'aide ne doit pas effacer ce qui a été tapé.
- **Régression évitée, du même genre que celles de v2.2 et v2.23** : le renommage `e.lngLat` → `lngLat` lors de l'extraction de la fonction a d'abord touché la ligne de délégation elle-même (`traiterPointCarte(lngLat, …)`, variable inexistante à cet endroit). Attrapée par un comptage d'occurrences avant / après, pas par le test de syntaxe — qui passait.
- Tests : **53/53** — 32 sur le harnais Node (parseur sur les 5 formats et leurs variantes, inversion, refus des libellés de lieu et des coordonnées hors bornes, contrat du provider) et 21 en Chromium headless (déroulant, épingle, sous-titres, aide au format, non-effacement de la saisie, absence de résultat parasite sur une commune), dont l'**équivalence démontrée entre le clic synthétique et un vrai clic** : même branche de la cascade, même message affiché.
- **Limite connue** : les tests en navigateur tournent réseau coupé, donc sans fond de carte. La détection terre/eau n'a alors rien à lire et le pipeline part en branche « à terre » — les deux gestes y partant identiquement, l'équivalence est prouvée, mais la chaîne complète au-dessus de l'eau (zones protégées, nature du fond, coordonnées reportables) reste à vérifier en conditions réelles. Voir TESTS_FONCTIONNELS.md §10.

### v2.24 — 14 octobre 2026
**Dans une zone autorisée, la règle locale passe au vert au lieu de s'accompagner d'un second bloc**
- Demande de Nicolas, sur capture d'écran : ne pas ajouter de bloc pour la règle locale, mais faire basculer le bloc orange en vert.
- Le motif est le bon : la v2.23 empilait « cet emplacement est autorisé » (vert) au-dessus de « la DDTM ne délivre plus d'AOT en dehors de certaines zones » (orange), et laissait l'usager faire la synthèse de deux messages qui se répondent. Ce n'est pas une information de plus, c'est la même règle dans un autre état.
- Nouvelle teinte `env-carte--ddtm-ok` (vert `#18753c`, bordure complète comme l'orange). Titre, complément, libellé de bouton et détail de l'état « en zone » lus dans `data/ddtm-messages.json` (champs `*_zone`), **pas codés en dur** : la phrase nomme un département, elle doit rester modifiable sans développeur. Repli sur une phrase neutre si les champs sont absents.
- La zone occupée sort de la liste dépliable, dont le bouton devient « Identifier les autres zones autorisées » — y laisser celle où l'on se trouve contredirait le libellé.
- Correction de rédaction : « les nouvelles AOT mouillages individuelles » devient « les nouvelles AOT de mouillage individuel ». L'AOT est l'autorisation, le mouillage individuel en est l'objet ; c'est la formulation des formulaires DN.
- Ajout : le détail de l'état « en zone » précise que la capacité affichée est le nombre d'emplacements de la zone et non le nombre de places libres. « Sous réserve de places » le laissait entendre sans le dire.

**Correction d'un faux positif : « Fond de carte indisponible »**
- Signalé par Nicolas : le message apparaissait puis disparaissait, alors que le fond IGN s'affichait parfaitement sur sa capture.
- Cause : le compteur additionnait **toutes** les erreurs de tuiles de la carte, sans distinguer leur source. Les couches de superposition (Natura 2000, APB, posidonie, aires marines, cultures marines) renvoient des 404 en routine hors de leur emprise — plus de vingt relevés dans la console sur un simple chargement. Six suffisaient à accuser l'IGN à tort.
- Correction : seuls comptent désormais les échecs d'une source **du style** (le fond de plan), relevées dans `demarrer()` avant que les couches du projet soient ajoutées. Tant que cette liste est inconnue, aucune conclusion n'est tirée.
- **Régression évitée au passage** : `sourcesFond` était d'abord déclarée près de son usage, alors que `demarrer()` l'affecte et peut s'exécuter beaucoup plus haut quand le style est déjà en cache. Zone morte temporelle, script entier bloqué. Invisible au test de syntaxe, levée par le test d'exécution réelle — le même mécanisme qu'en septembre 2026 (§11, v2.2).
- 6 tests ajoutés : gestionnaire enregistré, 12 échecs d'une couche de superposition sans alerte, échecs sans source identifiée sans alerte, seuil non atteint à 5, alerte au 6e échec du fond, contenu du message.

- Tests : **43/43** — 37 sur le bloc de règles locales (7 nouveaux sur l'état « en zone » : carte verte et absence de bloc séparé, carte DDTM unique, titre d'autorisation, réserve de places, nom de zone affiché, libellé du bouton, exclusion de la zone occupée ; et 2 sur l'état hors zone : carte orange, 5 zones listées) et 6 sur l'alerte de fond de carte.

### v2.23 — 14 octobre 2026
**La règle locale prend un cadre, et les cinq premières zones du Var remplacent les placeholders**
- Demande de Nicolas : encadrer entièrement la carte de règle locale plutôt que de lui donner un simple filet à gauche, « c'est une règle qui prime sur les autres ». Bordure de 2 px sur les quatre côtés, rayon porté à 4 px partout (un arrondi partiel n'a de sens qu'avec un filet sur un seul côté).
- Zones du Var reçues de la DDTM 83, par deux cartes PDF (n°41 Les Canebiers, n°42 La Bouillabaisse, octobre 2022) : **cinq zones, toutes à Saint-Tropez**, avec capacité, exposition, profondeur et les quatre sommets GPS de chacune.
- **Reformulation nécessaire, et pas cosmétique** : le texte annonçait « les zones dédiées au mouillage individuel dans le Var ». Cinq zones tropéziennes ne sont pas les zones du Var — un plaisancier cliquant au large de Bandol aurait lu une liste qui ne le concerne pas comme si elle était exhaustive. Le texte dit désormais « zones connues à ce jour », annonce que la couverture se limite à Saint-Tropez, et chaque entrée nomme sa commune. Le drapeau `brouillon` reste posé.
- **Les sommets GPS deviennent des polygones** : `data/zones-aot.geojson`, nouvelle couche `zones_aot` visible sur la carte, liste du popup générée depuis ce fichier (et non recopiée dans les messages), noms de zone cliquables qui recadrent la carte, et détection « vous êtes dans une zone autorisée » au clic. Voir §4.4ter.
- Contrôle de cohérence de la saisie : surface ÷ capacité = 863 à 1 065 m² par mouillage sur les cinq zones, soit ~18 m de rayon d'évitage. Convergence qui écarte la faute de frappe, sans valoir validation par la DDTM 83.
- **Régression évitée de justesse, à retenir** : une seconde fonction `pointDansAnneau` avait été ajoutée pour ce besoin. Les déclarations de fonction étant hissées, elle écrasait celle du cadastre conchylicole et cassait la détection des parcelles — fonctionnalité sans rapport. Le test de syntaxe passait ; c'est l'**exécution réelle** (§5.2 du skill) qui l'a attrapée. La fonction d'origine est désormais réutilisée, avec conversion de l'ordre des coordonnées.
- Tests : **25/25** (6 nouveaux : liste partielle, commune par entrée, 5 boutons cliquables, invite au clic, point dans une zone, point hors zone).

### v2.22 — 14 octobre 2026
**Le clic dit de quelle DDTM relève l'emplacement, et quelles règles y sont appliquées**
- Demande de Nicolas : savoir, au clic dans l'eau, à quelle DDTm la zone se rattache — pour afficher le message propre à certains départements.
- **Rien de nouveau à collecter** : la couche du trait terre-mer du Shom, déjà interrogée depuis la v2.14, porte un attribut `numdep` que le code demandait déjà (`propertyName=id,numdep`) et jetait. La V2 « interrogation des zonages » de la note cartographie n'avait pas vu que le département en faisait partie.
- **Limite documentée plutôt que masquée** : la couche décrit des surfaces terrestres, donc le département n'est **jamais** lu au point cliqué (qui est en mer par définition) mais sur la terre la plus proche. C'est une inférence. D'où la ligne « Emplacement rattaché à … », qui n'est pas un avertissement mais rend l'erreur repérable. Voir §4.4ter pour les trois configurations qui la mettent en défaut.
- Rayons progressifs 1 / 2 / 5 / 10 km, arrêt au premier qui répond : au-delà de 5 km le plafond de `count` peut masquer un second département. Relevé de calibrage (6 points, interrogation réelle du Shom le 14/10/2026) au §4.4ter.
- Deux départements au plus petit rayon → les deux messages sont affichés, sans arbitrage.
- Messages dans `data/ddtm-messages.json`, en **texte brut** échappé à l'affichage et liens filtrés sur `https://` : ce fichier viendra de Grist, rédigé par des agents DDTM. Noms de champs déjà alignés sur la future table DDTM.
- Renseignés : **22** (plus d'AOT, redirection vers la liste d'attente départementale) et **83** (zones dédiées). **Les zones du Var restent à compléter** — drapeau `brouillon` posé, mention « information provisoire » affichée.
- Bloc « Règles locales » placé **avant** « Contexte environnemental », teinte orange `env-carte--ddtm`.
- **Deuxième correctif, indépendant** : `degagerPointSousPopup` fait glisser la carte quand le marqueur tombe sous le popup — l'angle mort que la v2.21 avait explicitement assumé. Voir §4.4quater.
- Tests : **21/21** sur le nouveau bloc (`TESTS_FONCTIONNELS.md` §9), dont 4 d'injection HTML, plus exécution synchrone complète du script et non-régression `rayonEvitage` (16 / 21). Le glissement de carte n'est pas couvert par le harnais Node (il dépend de la géométrie réelle du rendu) : **à vérifier en navigateur** — checklist §9.20.

### v2.21 — 14 octobre 2026
**Une parcelle de cultures marines à moins de 40 m est signalée, sans bloquer**
- Déclencheur : un clic de Nicolas en baie du Mont-Saint-Michel, entre deux blocs de bouchots. La carte ne disait rien, alors que la parcelle la plus proche (12000944, Saint-Broladre, moules) est à **10 m** — vérifié sur le cadastre de la DDTM 35, et 18 parcelles dans un rayon de 200 m. Ne rien dire à cette distance est trompeur : le seul rayon d'évitage d'un voilier de 10 m la dépasse largement.
- **Erreur de mesure à ne pas refaire.** La première vérification manuelle annonçait 36 m : elle ne lisait que le **premier** `<gml:posList>` de chaque entité. Or ces parcelles sont des `MultiSurface` de 3 à 5 polygones — un parc à moules est fait de plusieurs rangées de pieux. Le code, lui, lit tous les anneaux et trouve 10 m : c'est la mesure à la main qui était fausse. Toute vérification manuelle du cadastre doit parcourir **tous** les `posList` d'une entité.
- Troisième voie retenue : signaler sans bloquer. Élargir le blocage aurait été refuser un emplacement qui n'est pas sur une parcelle concédée, ce que rien ne justifie juridiquement.
- Carte : « **Parcelle de cultures marines à {n} m** » / « votre rayon d'évitage peut l'atteindre », détail « Il serait préférable d'envisager un autre emplacement. » Seuil (40 m) et texte choisis par Nicolas.
- La requête passe d'un rayon de 5 m (25 m en linéaire) à **40 m pour toutes les couches**, et jusqu'à 20 entités : la carte lit désormais la géométrie renvoyée et **mesure** la distance au contour, au lieu de se contenter d'un oui/non. Blocage à 5 m ou à l'intérieur du polygone, information jusqu'à 40 m. Quand deux flux couvrent le point, la parcelle la plus proche l'emporte.
- **Vérification qui conditionnait tout le reste :** MapServer filtre bien sur la géométrie réelle et non sur le rectangle englobant (point à 53 m d'un bouchot diagonal, mais dans son rectangle englobant → aucune réponse). Les bouchots étant des bandes diagonales, un filtre par rectangle aurait signalé à tort tous les couloirs entre parcelles.
- Tests : **45/45**, dont 4 nouveaux sur la parcelle voisine (`TESTS_FONCTIONNELS.md` §8), rejoués sur la version incluant le correctif du rayon de couverture (commit `c3478b3`, mené en parallèle dans une autre session).

### 14 octobre 2026 — correctif du garde-fou de couverture terre/mer
**Correction de bug : faux « vous êtes à terre » sur les larges estrans**
- Signalé par Nicolas sur la baie du Mont-Saint-Michel : l'avertissement apparaissait sur un point d'estran, et disparaissait quelques mètres plus loin.
- Cause : le test de couverture ajouté en v2.17 (§4.4.2) utilisait un rayon de 5 km, calibré la veille sur des points de mer tous proches du rivage. Dans une baie très large à marée basse, le point est à plus de 5 km de toute terre cartographiée : le test concluait « hors couverture » et la fonction renvoyait `null`, que le gestionnaire de clic traite — prudemment — comme « à terre ». Mesuré : sur 24 points tirés au hasard dans la baie, le Shom répondait « mer » 24 fois, le test de couverture échouait 8 fois.
- Correction : `CONFIG.rayonCouvertureShom` porté de 5 à **20 km**. Aucun rayon ne sépare les deux cas (la mer en exige au moins 20, les villes de l'intérieur moins de 10) : le choix est fait sur la conséquence, bloquer un estran légitime étant bien plus coûteux que ne pas avertir un clic à Niort. Tableau de relevés et risque résiduel au §4.4.2.
- Vérification : 30 points tirés au hasard dans la baie → **0 faux « à terre »** (contre 8 sur 24 avant), et 23 scénarios de non-régression rejoués, 23/23. Voir `TESTS_FONCTIONNELS.md` §1, tests 28 et 30.

### v2.19 — 14 octobre 2026
**« Aucun zonage de protection détecté ici » ne s'affiche plus**
- Demande de Nicolas, sur une capture d'un clic au large de Flamanville : quand rien n'est détecté, ne rien afficher plutôt que d'annoncer l'absence. Une bonne nouvelle n'a pas besoin d'une ligne — l'absence de carte le dit déjà, et chaque ligne de moins rend les lignes restantes plus lisibles.
- La carte verte `env-carte--ok` est supprimée, ainsi que sa teinte : plus aucun emploi du vert dans le contexte environnemental.
- **Ce qui reste affiché, et pourquoi :** la carte « Zonages de protection : vérification impossible ». « On ne sait pas » n'est pas « il n'y a rien » : la taire reviendrait à faire passer une panne pour une absence de zonage.
- Si plus aucune carte n'a lieu d'être, le bloc entier disparaît — y compris le titre « Contexte environnemental », qui annoncerait un vide.
- Tests : 41/41 après mise à jour de l'assertion correspondante. Au passage, le harnais « nature du fond » lisait le popup trop tôt depuis que le cadastre conchylicole part en parallèle : attente portée de 2 800 à 3 600 ms (deux échecs intermittents observés avant correction, puis trois exécutions consécutives à 8/8).

### v2.18 — 13 octobre 2026
**Cultures marines : le polygone fictif cède la place au cadastre conchylicole des DDTM**
- Jusqu'ici, la seule règle bloquante « cultures marines » en production reposait sur **un polygone inventé** en rade d'Hyères (`data/cultures-marines.geojson`). Fichier supprimé du dépôt, entrée retirée de `SECOURS`.
- Recherche de source menée le 13/10/2026, tous les chiffres mesurés (voir §4.3ter) : le cadastre aquacole national du Cerema est bien la version harmonisée des fichiers DDTM — **37 612 parcelles**, soit 50 fois la couche « fermes marines » du Shom (747) — mais il n'a **aucun en-tête CORS**, ne renvoie aucune géométrie et n'expose ni WMS ni WFS : inappelable depuis une page web. Le flux WMS national de Géolittoral ne contient pas le cadastre.
- Source retenue : les **cadastres départementaux des DDTM sur GéoIDE**, en WFS 2.0.0 et WMS, avec les en-têtes CORS, en Licence ouverte 2.0. Quatre flux branchés : Finistère (1 406 parcelles, juin 2026), Ille-et-Vilaine (2 194, mars 2024), Charente-Maritime surfacique (13 391) et linéaire (1 254, février 2023).
- Interrogation au clic en `BBOX` (MapServer ne gère pas `CQL_FILTER`), **axes en latitude puis longitude**, tolérance de 5 m pour les surfaces et 25 m pour les linéaires. Menée **en parallèle de l'APB** : deux interdictions, un seul temps d'attente. Latences mesurées : 147 ms sans parcelle, 736 ms au premier appel sur une parcelle.
- Quatre issues distinctes plutôt que deux : parcelle trouvée (interdiction), absence confirmée (silence), secteur sans cadastre publié, flux injoignable. Un `ExceptionReport` de MapServer est traité comme une **panne**, jamais comme une absence de parcelle.
- Affichage : les quatre flux en WMS sous une seule case de légende. `COUCHES` accepte désormais une liste d'URL dans `tiles`, avec bascule groupée.
- Nouvelle teinte de carte `env-carte--usage` (#00838f, la couleur de la couche dans la légende) pour les cartes « non vérifiées ici » et « vérification impossible ».
- **Tests : 41/41.** 15 nouveaux tests (`TESTS_FONCTIONNELS.md` §8) et les 26 tests existants rejoués. Les trois harnais antérieurs ont dû être remis à jour sur le contrat de la v2.17 : ils simulaient l'eau par « aucun objet terrestre », ce qui vaut désormais « pas de preuve d'eau » — ils déclaraient donc tous les points à terre et ne protégeaient plus rien.
- **Reste à faire :** signaler le bug d'encodage à la DDTM 50 ; décider si Morbihan, Vendée, Loire-Atlantique et Gironde justifient d'héberger leurs fichiers dans `data/` faute de flux ; `README.md` (ligne 175) cite encore le fichier supprimé.

### v2.17 — 13 octobre 2026
**Correction de bug : la détection terre/mer laissait passer la plupart des points terrestres**
- Signalé par Nicolas sur deux captures (un champ au sud de Caen, `49.095841 / -0.022765` ; un point à l'intérieur des terres au cap Blanc-Nez, `50.930565 / 1.762662`) : le popup affichait coordonnées et contexte environnemental sans aucun avertissement « Vous êtes à terre », à tous les zooms testés.
- Cause : `estSurLEau` cherchait **la terre**, alors que la terre ordinaire n'est pas un objet du fond Plan IGN. Un champ, une plage, une dune ou un bourg sans bâti au pixel cliqué ne portent aucun objet et ne sont qu'un aplat `rgb(240,240,237)`. Le verdict retombait sur « indéterminé », lequel laisse passer le clic — et n'appelle jamais le trait terre-mer du Shom, qui répondait pourtant correctement sur les deux points.
- Correction : **inversion de la charge de la preuve**. C'est désormais l'eau qui doit être prouvée (objet `hydro_`, ou couleur exacte de la mer). Un objet terrestre reste prioritaire, pour que l'estran continue de partir à l'arbitrage du Shom. Sans preuve d'eau et avec les tuiles chargées, le point est terrestre.
- Corrigé dans le même mouvement : `return mapTerrain.areTilesLoaded() ? null : null;`, dont les deux branches étaient identiques.
- **Second verrou :** la couche du Shom ne couvrant que les départements littoraux, « zéro objet » pouvait aussi vouloir dire « hors couverture » — un clic en plein Paris ou en plein Lyon aurait été lu comme « en mer » une fois la détection locale corrigée. Ajout d'une seconde requête `DWITHIN` en parallèle, rayon `CONFIG.rayonCouvertureShom`, calibré sur relevés réels (§4.4.2). Zéro au point et zéro autour → hors couverture, repli prudent. *Rayon initialement fixé à 5 km, porté à 20 km le 14/10/2026 — voir l'entrée du 14 octobre.*
- Vérification : 20 scénarios rejoués sur la version publiée avec le code corrigé injecté — 20/20, latence Shom 28 à 124 ms. Voir `TESTS_FONCTIONNELS.md` §1, tests 24 à 29.

### v2.16 — 13 octobre 2026
**Popup réorganisée en deux parties : contexte environnemental, puis valeurs à reporter**
- Le contexte devient une carte repliable par information, toutes repliées au départ. Chaque ligne repliée porte la conséquence (« étude d'incidence à prévoir », « ne laissez pas votre chaîne racler le fond ») : c'est ce qui rend le repli tenable
- Les boutons nomment une action (« Ce que ça implique », « Comment mouiller ici ») plutôt qu'un contenu
- Deux couleurs porteuses de sens : bleu pour les zonages de protection quel que soit leur nombre, sable pour la nature du fond. **Pas de pictogramme d'alerte** : un fond de sable est une bonne nouvelle, et tout signaler comme une alerte userait le symbole avant les vrais cas (mouillage interdit, cultures marines)
- Nouveau bloc « À reporter dans le formulaire de demande » : le nom de la zone Natura 2000 sort du paragraphe pour devenir une valeur copiable, à côté des coordonnées, chacune avec son bouton. Seule la copie des coordonnées valide l'étape 4
- La ligne « nom de la zone » est masquée hors Natura 2000 : les ZNIEFF n'ont pas de nom dans la source
- Nouveau cas visible : « Aucun zonage de protection détecté ici » (vert) et « Zonages de protection : vérification impossible » (service injoignable) — trois issues distinctes là où deux se confondaient *(la carte verte a été retirée en v2.19)*
- Le rappel sur les herbiers est désormais présent aussi dans le cas « nature du fond à vérifier »
- **Retiré** : la mention « D'autres zonages […] vérifiez-les visuellement », et le mode « bloc environnement réduit à une ligne » de la v2.5, sans objet désormais
- Ajouts dans le code : `#report-block` et sa ligne `#zone-row`, `carteEnv()`, `carteNatureFond()`, `majLigneZone()`, `brancherCopie()`, écouteur délégué sur `#env-block`, styles `.popup-section`, `.report-*`, `.env-carte*`
- Maquettes comparées avec Nicolas avant implémentation (canvas « Popup carte AMIDOMAR — 3 réorganisations »)

### v2.15 — 12 octobre 2026
**Nature du fond et conseil d'ancrage au clic**
- Au clic sur un emplacement où le mouillage n'est pas interdit, le bloc environnement indique désormais la nature du fond (couche « Natures de fond au 1/50 000 » du Shom) et le conseil correspondant, repris de la page « Bien mouiller pour préserver les fonds marins »
- Les 24 libellés ont été établis par comparaison entre la légende officielle du service et la couleur réellement rendue au point : 23 correspondances exactes, 1 code déduit (`NFSFC`, un seul polygone en France)
- Le conseil est environnemental (écosystème à protéger, chaîne qui ne doit pas racler, emprise et ragage sur sol dur), jamais une appréciation de tenue d'ancre : le produit n'est pas certifié pour la navigation. Textes « sable » et « sol dur » rédigés par Nicolas ; le libellé du lien nomme le type de fond
- Rappel systématique que la carte sédimentaire **ne montre pas les herbiers**
- Là où la donnée manque — et c'est fréquent : 3 % de réponses seulement en Côtes-d'Armor, 27 % en Ille-et-Vilaine — le message « Nature du fond : à vérifier » est affiché explicitement, plutôt qu'un silence qui laisserait croire qu'il n'y a rien à signaler
- Service injoignable : aucun bloc affiché, aucun message d'erreur
- La couche est interrogée en parallèle des zonages (`Promise.all`) : aucune attente ajoutée. Ajouts : `CONFIG.delaiNatureFond`, `WFS_NDF`, `NATURES_FOND`, `CONSEIL_FOND`, `interrogerNatureFond()`, `blocNatureFond()`, style `.env-fond`, citation Shom 2025 dans l'attribution

### v2.14 — 12 octobre 2026
**L'estran est désormais considéré comme la mer (trait terre-mer du Shom)**
- La détection locale classait plages, dunes et marais comme de la terre — or l'estran relève du DPM et peut porter un mouillage. D'où les faux « vous êtes à terre » signalés par la DDTM des Côtes-d'Armor
- Le verdict « à terre » de la détection locale est maintenant soumis au trait terre-mer du Shom (couche WFS `LIMTM_2154_WFS:…_polygones`), qui matérialise la laisse des plus hautes mers astronomiques, soit la limite du DPM naturel, à 1-5 m de résolution. Un point côté mer lève l'avertissement
- Le service n'est interrogé que sur ce cas contesté : un clic en pleine eau n'attend rien de plus qu'avant
- Repli prudent assumé : service injoignable, lent, ou hors métropole → l'avertissement est maintenu, comme avant la v2.14
- Ajouts dans le code : `CONFIG.delaiTraitTerreMer`, `WFS_SHOM`, `interrogerTraitTerreMer()`, `jetonClic` (et garde de jeton après l'attente APB), citation Shom-IGN dans `attributionControl`
- La carte fantôme est **conservée** : elle fournit la réponse instantanée et le repli hors réseau. Sa suppression éventuelle est à décider après la phase de test auprès des DDTM pilotes
- Issu de l'exploitation des flux Shom transmis par Eric Le Guen le 2 octobre 2026 ; inventaire complet et couches restantes à intégrer dans `notes/AMIDOMAR_Flux_Shom_tests_et_integration.md`

### v2.13 — 5 octobre 2026
**Étapes 3 et 4 de la modale d'accueil : ✓ périmés corrigés**
- L'étape 4 restait cochée après un nouveau clic sur un autre emplacement (coordonnées non recopiées) : `copieFaite` n'était remis à `false` qu'à la fermeture du popup
- L'étape 3 restait cochée après un clic refusé (cultures marines, APB) alors que l'emplacement était effacé : ces branches ne rappelaient pas `majEtapes()`
- Correctif : `copieFaite = false; majEtapes();` dès que le clic efface l'emplacement précédent (branche cultures marines, et avant la vérification APB)
- Défauts antérieurs à la v2.12, repérés lors de la suite de tests complète du 5 octobre

### v2.12 — 5 octobre 2026
**Modale d'accueil simplifiée en 4 étapes**
- Nouveau titre : « Choisir un emplacement de mouillage en 4 étapes »
- Une phrase par étape, l'action en gras ; ajout de l'étape « Recherchez ou zoomez » ; le bloc port/ZMEL devient l'étape 2, en vert, raccourci à deux phrases (« fonds marins » remplace « écosystèmes marins »)
- L'étape « Renseigner votre navire » disparaît de la marche à suivre (le formulaire navire lui-même est inchangé) ; `majEtapes()` ne suit plus que deux états (emplacement choisi, coordonnées copiées)
- Ajout d'un bouton « Commencer » (`#guide-commencer`) qui ferme la modale

### v2.11 — 25 septembre 2026
**Correction d'une régression bloquante à l'initialisation (aucune couche ne se chargeait, sur réseau lent)**
- Découverte lors de la vérification demandée par Nicolas sur la version publiée (« c'est publié, tu peux tester ») de la v2.10 : sur plusieurs chargements de page dans le navigateur de test, la carte restait bloquée sur le seul fond IGN, sans aucune couche applicative (ni AOT, ni ZMEL, ni rien) — donc sans possibilité de tester le clic sur une ZMEL
- Cause identifiée précisément via la console : `demarrer()` s'appuyait sur trois déclencheurs (`styledata` + vérification `isStyleLoaded()`, `load`, et un filet de sécurité `setTimeout(demarrer, 8000)`). Ce dernier appelait `demarrer()` sans revérifier `isStyleLoaded()` : sur un réseau plus lent que 8 s (plausible pour l'usage visé — un plaisancier en mer avec un signal faible), `initialiser()` se lançait alors que le style n'était pas prêt, plantait dès son premier `map.addSource()` (`"Style is not done loading."`), et — la garde `demarre` étant déjà passée à `true` — l'application restait bloquée pour le reste du chargement de page, quelle que soit la durée d'attente ensuite
- Correctif : `demarrer()` revérifie désormais systématiquement `map.isStyleLoaded()` avant de se lancer ; si le style n'est pas prêt, il se reprogramme (toutes les 500 ms, jusqu'à 40 fois, soit ~20 s de plus) au lieu de forcer l'exécution. Le filet de sécurité à 8 s devient ainsi le début d'une fenêtre de retry plutôt qu'un déclenchement inconditionnel unique
- Bug pré-existant depuis la V1 (mécanisme `demarrer()`/`initialiser()` inchangé jusqu'ici), sans lien avec les évolutions ZMEL v2.7–v2.10 ; probablement resté invisible faute d'avoir testé un chargement de page « à froid » avec un style lent jusqu'ici
- Testé : harnais Node.js (exécution synchrone/asynchrone) ; test unitaire isolé de la logique de `demarrer()` reproduisant un style qui ne devient prêt qu'après 3 s (retry confirmé, `initialiser()` appelé une seule fois, avec succès) et un style qui ne devient jamais prêt (abandon propre après 40 tentatives, aucune boucle infinie, aucun plantage) ; suite de tests v2.8/v2.9/v2.10 rejouée sans régression (Chromium headless, harnais HTTP local). **Vérifié sur la version publiée** : rechargement à froid du site en direct (source servie confirmée par `fetch`, correspond bien au commit `671d2a5`), `map.isStyleLoaded()`/`demarre`/`tentativesDemarrage` observés en conditions réelles (un essai a mis plus de 8 s et retenté sans planter, comme prévu ; un autre a chargé du premier coup), carte volée jusqu'à la ZMEL « Baie de L'Île-Rousse », polygone bien affiché, clic réel déclenchant la modale avec le titre, le texte et la note attendus (18 navires, sans mailto), aucune erreur JS imputable à ce flux

### v2.10 — 25 septembre 2026
**Vraies données ZMEL branchées sur la carte (data/zmel.geojson remplacé)**
- Nicolas a demandé le branchement, après avoir constaté qu'aucune ZMEL ne s'affichait sur la carte (le fichier fictif à une seule zone, en Méditerranée, restait actif depuis v2.9) : « Comment brancher les 647 vraies ZMEL sur la carte ? » → remplacement pur et simple de `data/zmel.geojson` par le contenu de `data/zmel-reel.geojson` (647 ZMEL, France entière et Antilles), option retenue plutôt qu'une couche séparée à activer
- `data/zmel-reel.geojson` conservé tel quel (copie de référence/traçabilité de la conversion, voir v2.9)
- Note de la couche « ZMEL » (légende, `COUCHES`) et note de bas de modale ZMEL mises à jour : ne mentionnent plus de données fictives ni « aucune couche nationale identifiée » ; statut de la couche passé de `local` à `verifie`
- Jeu de secours hors-ligne (`SECOURS['data/zmel.geojson']`, utilisé seulement à l'ouverture du fichier par double-clic) remplacé par 3 vraies ZMEL (Étel, Anse du Croûton à Antibes, Baie de l'Île-Rousse) au lieu de l'exemple fictif — cohérent avec la note qui ne parle plus de données fictives
- Testé : harnais Node.js (exécution synchrone/asynchrone) ; Chromium headless **servi en HTTP réel** (`python -m http.server`, pas `file://`, pour que le `fetch('data/zmel.geojson')` aboutisse réellement plutôt que de retomber sur `SECOURS`) — 647 features confirmées côté fichier chargé, source et layer MapLibre `zmel`/`zmel-fill` bien créés, `modaleZmel()` appelée avec la première vraie feature du fichier chargé (titre, texte et note conformes), aucune `pageerror`. **Non vérifié sur la version publiée**

### v2.9 — 25 septembre 2026
**Vraies données ZMEL converties (non branchées) ; popup ZMEL reformulé**
- Nicolas a fourni un shapefile officiel (Cerema/CACEM, `ZMEL_18_09_2026`, 647 ZMEL, France entière + Antilles, projection RGF93/Lambert-93) : converti en GeoJSON WGS84, attributs d'origine conservés, dans le nouveau fichier `data/zmel-reel.geojson`. **Ce fichier n'est pas encore utilisé par la carte** : `data/zmel.geojson` (fictif) reste la source active de la couche ZMEL — le branchement est une étape ultérieure
- Tentative de récupération d'e-mails de contact par territoire abandonnée : le lien `url_v2` du jeu de données pointe vers `legicem.metier.e2.rie.gouv.fr`, un domaine du RIE (réseau interministériel de l'État) **injoignable depuis l'extérieur** (confirmé par un test réseau direct, échec de connexion au niveau du proxy/DNS, cohérent avec un `error=login_required` observé sur l'une des fiches) — donc inutilisable pour le public comme pour Claude
- Décision de Nicolas (25/09/2026) : le popup `modaleZmel()` est reformulé indépendamment du branchement des vraies données (préparation du terrain) :
  - Titre : « {nom_zmel} - {lieu_dit_s} - {commune} » (au lieu de « {nom_zmel} — Commune :{nom_commune} »)
  - Corps : ajout de « C'est un très bon projet. » ; « Capacité d'accueil : {n} navires. » remplace « Il reste {n} place(s) disponible(s) à… » ; « Faites votre demande directement auprès de la ZMEL : {mailto} » remplace « Faites votre demande auprès de… »
  - Champs lus : `nom_zmel`/`lieu_dit_s`/`commune`/`nb_postes_` (vraies données), avec repli sur `nom`/`nom_commune`/`nb_postes` (ancien schéma fictif) pour ne rien casser tant que `data/zmel.geojson` n'est pas remplacé
  - Sans `mailto` (cas de la quasi-totalité des vraies ZMEL) : message générique inchangé « Renseignez-vous… auprès de son gestionnaire ou de la DDTM de votre département. » (décision de Nicolas : pas de lien vers la fiche Légicem, inaccessible au public)
- Testé : harnais Node.js (exécution synchrone/asynchrone) ; Chromium headless, `modaleZmel()` appelée directement avec 4 jeux de données (vraie ZMEL sans mailto, lieu-dit proche du nom, ancien schéma fictif avec mailto, sans capacité ni contact) — titres et textes vérifiés caractère près, aucune `pageerror`. **Non vérifié sur la version publiée**

### v2.8 — 25 septembre 2026
**Repli automatique du bloc de proximité après une pause de frappe, et texte de collision reformulé**
- Décision de Nicolas (25/09/2026) : une fois le résultat affiché, le bloc « Détails » doit se refermer automatiquement (gagner en visibilité sur la carte dessous), sans attendre que l'usager clique ou tabule ailleurs comme en v2.7
- Mécanisme : un minuteur de 700 ms est armé dès que le calcul se complète, et **réarmé à chaque frappe** dans l'un des deux champs (`in-loa`/`in-depth`) — le repli ne se déclenche donc jamais en pleine saisie, seulement après une courte pause. Remplace le mécanisme v2.7 basé sur le `focusout` (repli seulement à la sortie du champ), désormais retiré
- Une réouverture manuelle des « Détails » désarme ce repli automatique pour la suite (comme en v2.7)
- Texte de collision reformulé : « Le rayon d'évitage de votre navire est estimé à **{r} m** avec un risque de collision. Modifier l'emplacement ou vérifier sur place. » (remplace le texte v2.7 plus long, « … risque une collision avec le rayon d'évitage des navires à proximité. Veuillez vérifier sur site ou modifier l'emplacement par précaution. »). Le texte du cas sans collision (vert) est inchangé
- Testé : harnais Node.js (exécution synchrone et asynchrone, sans erreur ni rejet non géré) ; Chromium headless avec frappe caractère par caractère (aucune perte de saisie, bloc resté ouvert pendant la frappe), repli automatique vérifié ~1,1 s après la dernière frappe sans clic ni tabulation, réouverture manuelle stable après ré-édition, nouveau texte de collision vérifié, scénario sans collision (vert) inchangé — aucune `pageerror`. **Non vérifié sur la version publiée**

### v2.7 — 25 septembre 2026
**Bloc de proximité replié une fois le calcul du rayon d'évitage fait**
- Décision de Nicolas (25/09/2026) : une fois les deux champs renseignés, le message « D'autres mouillages sont enregistrés à proximité… » est remplacé par le résultat (vert/rouge), et le formulaire se replie derrière un bouton « Détails ▾ » (comme le bloc environnement depuis v2.5)
- Correctif appliqué avant livraison : replier le formulaire dès que le calcul se complète aurait pu faire perdre le focus (et donc la fin de sa frappe) à l'usager en train de taper dans un champ juste avant que l'autre ne se remplisse — le repli est désormais différé jusqu'à ce que le focus quitte réellement les deux champs (`focusout`), jamais pendant la saisie
- Une réouverture manuelle des « Détails » ne se referme plus automatiquement au clic suivant ailleurs dans le popup
- Structure : `#boat-block` ne contient plus qu'un seul bloc `#proximite-block` (message + formulaire replié dedans), au lieu du bloc orange fixe et d'un `#out-conflict` séparé (v2.5–v2.6)
- Testé : harnais Node.js (exécution synchrone) ; Chromium headless avec frappe caractère par caractère dans les champs (pas de perte de saisie), repli au blur réel, non-repli après réouverture manuelle, et l'ensemble des scénarios v2.5/v2.6 (vert, Natura 2000, cas secondaire, clic loin) rejoués sans régression ni `pageerror`. **Non vérifié sur la version publiée**

### v2.6 — 25 septembre 2026
**Colonne d'eau à marée haute estimée automatiquement (profondeur + marée haute du port le plus proche)**
- Décisions de Nicolas (25/09/2026) : approche simple et approximative (profondeur + hauteur de marée fixe par port) ; valeur **pré-remplie et modifiable** ; marée haute de **vives-eaux** ; **port de référence le plus proche**
- Profondeur : API EMODnet Bathymetry (`depth_sample`), testée en réel depuis le site publié. Le Shom a été écarté pour la profondeur : WMS MNT non interrogeable au point, export `x-bil` incohérent (tests du 25/09/2026)
- Marée : nouveau fichier `data/ram-ports.json` (Shom, RAM, 214 ports, PMVE − PBMA ou PHMA − NM en Méditerranée), extrait du WFS du Shom et contrôlé par sommes de contrôle
- Note explicative sous le champ ; cas d'échec non bloquant ; saisie manuelle toujours possible ; `CONFIG.delaiProfondeur` et `CONFIG.colonneMin` ajoutés ; champ `in-depth` au pas de 0,1 m
- Testé : harnais Node.js (exécution synchrone complète, sans erreur) ; Chromium headless avec EMODnet simulé (réponse −12,35 m → 17,7 m avec Port-Haliguen 5,37 m ; échec réseau → message et saisie manuelle ; estran +1,2 m → 4,2 m) ; aucune `pageerror`. **Non vérifié sur la version publiée** (clic réel avec l'API EMODnet réelle)

### v2.5 — 25 septembre 2026
**Rayon d'évitage : formulaire et résultat ramenés dans la modale centrale, modale plus concise**
- Suppression du bloc « Calcul rayon d'évitage » de la colonne de droite (`#evitage-panel`, `#out-rayon`) et du repli/dépli automatique des blocs de droite au clic
- Bloc de proximité (orange) : « **D'autres mouillages sont enregistrés à proximité.** » en gras, puis « Vérifier que votre rayon d'évitage ne soit pas en collision avec un autre navire. », puis les champs « Longueur de mon navire (m) » et « Colonne d'eau à marée haute (m) », un par ligne ; résultat vert/rouge affiché dessous (textes inchangés). L'ancien message jaune renvoyant au formulaire de droite est supprimé
- Quand un mouillage est à moins de 100 m : bloc environnement réduit à une ligne avec un bouton « Détails ▾ » replié par défaut. Titre vert « Aucune zone bloquante détectée sur cet emplacement. » (décision de Nicolas, 25/09/2026, plutôt que « AOT mouillage autorisée sur cette zone », jugé trompeur) ; titres neutres « Emplacement situé en site Natura 2000. » / « … en ZNIEFF. » / « … en site Natura 2000 et en ZNIEFF. » (décision de Nicolas : réduire aussi ces cas). Hors proximité, bloc environnement inchangé
- `afficherEnvironnement(html, teinte, titreCompact)` : nouveau 3e paramètre optionnel
- Colonne d'eau à marée haute : récupération automatique depuis les données du SHOM demandée ; **reportée** à une vérification de faisabilité (décision de Nicolas, 25/09/2026). Champ saisi à la main en attendant
- Testé : harnais Node.js (exécution synchrone complète, sans erreur) ; Chromium headless (services distants coupés) en pilotant les fonctions du script — bloc réduit replié puis déplié, champs, résultat rouge 16 m pour 10 m / 4 m, bloc complet hors proximité, aucune `pageerror`. Pas de clic réel sur la carte (fond de plan injoignable depuis l'environnement de test). **Non vérifié sur la version publiée**

### v2.4 — 25 septembre 2026
**Ajustements de libellés et affichage par défaut de Natura 2000 oiseaux**
- Modale d'accueil, branche port/ZMEL : « c'est de loin l'option la moins dommageable pour les **écosystèmes marins** » (au lieu de « pour les herbiers »)
- Légende « Couches affichées » : « AOT existantes et leur évitage » devient « **AOT de mouillage existantes et leur évitage** »
- Popup Natura 2000 (C5.1) : « Cet emplacement se situe dans un site Natura 2000. Une étude d'incidence va être réalisée suite à votre demande. Nom de la zone à reporter dans le formulaire de demande : **{noms des sites}** » — remplace la mention d'évaluation environnementale
- Couche « Natura 2000 — oiseaux (ZPS) » désormais **cochée par défaut** (`visible:true`), comme la couche habitats. **Décision de Nicolas (25/09/2026) :** pas de regroupement des deux couches Natura 2000 en une seule entrée de légende — les tuiles IGN des deux couches ayant des couleurs différentes (jaune / vert) non modifiables, on garde deux légendes distinctes

### v2.3 — 23 septembre 2026
**Dissociation du message de proximité et du formulaire de calcul du rayon d'évitage**
- Nouveau bloc « Calcul rayon d'évitage » dans la colonne de droite (`#evitage-panel`), replié au chargement, avec les deux champs et le résultat « Rayon d'évitage = {r} m » (`#out-rayon`)
- Le popup central ne porte plus que le message : jaune (calcul pas fait), puis vert/rouge avec nouveaux libellés (« … ne semble pas être en collision… » / « … risque une collision… ») et sous-titre « Estimation indicative qui ne remplace pas une vérification sur place. »
- Cas d'origine (calcul pas fait) : au clic proche d'une AOT, « Couches affichées » se replie et « Calcul rayon d'évitage » s'ouvre ; cas secondaire (calcul fait) : aucune action sur la colonne de droite
- Calcul « fait » = les deux champs renseignés (`lireSaisieEvitage()`) ; plus de valeur pré-remplie pour la colonne d'eau (`CONFIG.profondeurDefaut` ne sert plus qu'aux AOT existantes)
- Valeurs conservées à la fermeture du popup (auparavant, la longueur était effacée)
- Message jaune reformulé pour renvoyer au bloc de droite : « D'autres mouillages sont enregistrés à proximité, vérifier en remplissant les champs du formulaire « Calcul rayon d'évitage » si les rayons d'évitage des navires ne se chevauchent pas. »
- **Documentation unique** : le document séparé `claude_AMIDOMAR_Spec_Reactions_Clic_v1.md` est abandonné ; les textes exacts de toutes les réactions au clic (C1 à C6) sont désormais dans le §4.0 de ce document, seule référence. Les renvois du code et de `TESTS_FONCTIONNELS.md` pointent vers ce §4.0
- Retirés : rappel « Activez le filtre AOT », invitation « Renseignez la longueur… », chapeau `.chapeau-evitage`, disclaimer sous le formulaire
- Formule inchangée (déjà `colonne d'eau × 1,5 + longueur` depuis v1.5) ; libellé de l'étape 2 de la marche à suivre ajusté (longueur **et** colonne d'eau)
- Testé : suite complète de `TESTS_FONCTIONNELS.md` (lecture du code automatisée, exécution Node.js, scénarios de clic dans Chromium headless avec services distants simulés, dont le scénario v2.3 complet) ; aucune erreur JavaScript. Sources cartographiques distantes injoignables depuis l'environnement de test (sans incidence sur ces scénarios). **Non vérifié sur la version publiée**

### v2.2 — 22 septembre 2026
**Allègement du contenu du formulaire d'évitage, dans le popup de coordonnées**
- Chapeau « D'autres mouillages sont enregistrés à proximité… » : n'est plus encadré (suppression de la classe `.jaune-box` à cet endroit, remplacée par `.chapeau-evitage`, texte simple)
- Rayon estimé et résultat du recoupement fusionnés en un seul bloc (`.evitage-resultat`, classes `.chevauche`/`.libre`) : « Le rayon d'évitage de votre navire, estimé à **{r} m**, chevauche… » (rouge) / « … ne semble pas chevaucher… » (vert) — remplace les deux blocs séparés `.result-box` et `.warn-box`/`.ok-box`
- Sous-titre disclaimer raccourci : « Estimation indicative : le rayon d'évitage ne remplace pas une vérification sur place. », à la place de l'énumération détaillée des trois limites (profondeur saisie, longueur supposée des autres navires, vent/courant/fond)
- Message au-dessus des coordonnées (`#coords-hint`) vidé pour ce cas (`messagePopup('', null)`) : il répétait le contenu désormais dans le bloc fusionné et le sous-titre
- Décision de Nicolas (22/09/2026) : simplification assumée du popup, jugé trop chargé (recouvrait la carte) — écart avec la description d'origine en trois temps de la spec `claude_AMIDOMAR_Spec_Reactions_Clic_v1.md` (cas C6), non mise à jour dans cette session
- **Correctif en cours de route :** la fusion a d'abord laissé une référence orpheline à `#out-radius` (élément supprimé du template), qui aurait provoqué une erreur JavaScript bloquante à l'exécution — détecté avant livraison par relecture du diff, pas par le test d'exécution générique (§6/1bis), qui ne déclenche pas `recalculer()` via un clic simulé. Corrigé avant tout commit.
- Testé : syntaxe + exécution réelle du script en Node.js (chargement complet, sans erreur) ; le rendu exact du bloc fusionné a été vérifié en isolant le gabarit du message (valeurs de test : r=38, chevauchement) plutôt que par un clic simulé de bout en bout. **Non vérifié en conditions réelles** (clic effectif sur la carte publiée), aucun navigateur disponible dans cette session

### v2.1 — 22 septembre 2026
**Fermeture explicite du popup de coordonnées, avec désélection complète du point**
- Nouveau bouton « Fermer » (croix + libellé, `aria-label="Fermer"`) en haut à droite de `#coords-popup`, jusqu'ici sans moyen de fermeture explicite
- Nouvelle fonction `fermerPopupCoordonnees()` : retire le marqueur, vide `position`, efface le cercle d'évitage (délégué à `recalculer()`), réinitialise le champ « Longueur de mon navire » et l'état du bouton « Copier »
- Fermeture également possible par la touche Échap (actif seulement quand le popup est visible)
- Décision de Nicolas (22/09/2026), après examen des pratiques UX usuelles (WAI-ARIA APG, NN/g) : **pas** de fermeture au clic en dehors du popup, à la différence de la modale ports/ZMEL — cette dernière a un overlay qui neutralise tout le reste de l'écran, alors que le popup de coordonnées n'en a pas ; un clic ailleurs sur la carte a déjà un sens (sélectionner un nouveau point), et le faire aussi fermer le popup créerait une ambiguïté
- Testé : exécution réelle du script en Node.js, sans erreur (voir `TESTS_FONCTIONNELS.md` §6/1bis et §5/14) ; **non vérifié en conditions réelles** (clic effectif sur la carte publiée), aucun navigateur disponible dans cette session

### v2.0 — 22 septembre 2026
**Vérification des arrêtés de protection de biotope (APB) au clic, traitée comme une interdiction bloquante**
- Nouvelle fonction `interrogerAPB` (WFS Géoplateforme, couche `patrinat_apb:apb`, délai 4 s, défaut non bloquant) — détail en §4.3bis
- Décision de Nicolas : l'APB étant une zone interdite au mouillage, elle prime sur Natura 2000/ZNIEFF, et son traitement s'aligne sur celui des cultures marines (popup rouge, pas de marqueur, pas de coordonnées) — plutôt qu'un message parmi d'autres dans le popup habituel
- Écart assumé avec Natura 2000/ZNIEFF : la vérification APB est **bloquante** (attendue avant tout affichage), alors que Natura 2000/ZNIEFF s'affichent après coup, en tâche de fond. Décision explicite de Nicolas après qu'une alternative non bloquante (afficher tout de suite, corriger ensuite) lui a été présentée
- Conséquence pour l'usager : chaque clic sur l'eau (hors ports/ZMEL/terre/cultures marines) affiche désormais un bref message « Vérification de la zone… » avant le marqueur et les coordonnées
- Testé le 22/09/2026 : 6 scénarios réseau simulés (zone trouvée, rien trouvé, panne HTTP, panne réseau, timeout à 4 s) tous conformes ; test réel (requête directe, hors clic sur la carte publiée) au centre de l'APB « Ile Dumet et ses abords » (Loire-Atlantique) : nom renvoyé correctement
- **Non vérifié :** aucun clic réel dans un APB sur la carte publiée (nécessite le déploiement de cette version)
- Retiré de `MENTION_NON_DETECTABLES` et des autres mentions génériques : l'APB n'est plus une couche « non détectable », elle a sa propre vérification

### v1.9 — 21 septembre 2026
**Repli sur le WFS de la Géoplateforme pour l'identification Natura 2000 / ZNIEFF au clic**
- `interrogerZonesProtegees` interroge désormais le WFS de la Géoplateforme (nouvelle fonction `interrogerWFS`) quand l'API Carto échoue, et pour les seules ZNIEFF marines quand elle ne renvoie rien (détail en §4.3). Le message affiché à l'usager et le déroulé du clic ne changent pas
- Motifs, constatés le 21 septembre 2026 : l'API Carto ne renvoie pas les ZNIEFF marines ; elle a dépassé 8 s sur 3 points de test sur 4 alors que le WFS a répondu ; le WFS renvoie quelques ko contre 200 à 360 ko
- CORS vérifié depuis le site publié. Test d'exécution avec réseau simulé (6 scénarios : API Carto seule, API Carto en panne, API Carto vide, tout en panne, API Carto vide + WFS en panne, repli partiel) et test réseau réel sur 4 points marins : voir `TESTS_FONCTIONNELS.md`, 5sexies
- **Écart avec l'intention de départ :** il était prévu de retenter le WFS dès que l'API Carto ne renvoie « rien ». Le test réel a montré qu'une couche terrestre du WFS peut mettre 10 s à répondre : le repli sur réponse vide est donc limité aux ZNIEFF marines. Natura 2000, dont l'API Carto couvre bien la mer, n'est retenté qu'en cas d'échec
- Non fait : réduire le délai de l'API Carto (8 s) ; à décider après quelques semaines d'observation

### v1.8 — 21 septembre 2026
**Couche APB séparée, légende scindée, notes de couverture corrigées**
- Remplacement de l'entrée « APB / zone de baignade / zone réglementaire » (« à venir ») par deux entrées : une couche **« Arrêtés de protection de biotope (APB) »** (WMTS `Patrinat_APB`, IGN / INPN, cochée par défaut, statut `verifie` après test du service le jour même, non identifiable au clic) et l'entrée « Zone de baignade / zone réglementaire », toujours « à venir »
- Couleur de légende de l'APB alignée sur celle des tuiles réelles (orange `#ff8000`) ; aucune note sous la ligne APB (la limite « non identifiable au clic » figure déjà dans la mention du popup)
- Notes de légende corrigées : herbiers (couverture réelle : presque uniquement l'Occitanie, zostère absente), informations portuaires (sans nom, gestionnaire ni limites), AOT (positions simulées, fictives)
- **Testé en réel le 21 septembre 2026** dans le navigateur intégré : `Patrinat_APB` figure dans le document de capacités WMTS de la Géoplateforme et renvoie des tuiles PNG au gabarit utilisé par la carte, avec contenu sur 6 des 7 sites essayés (Ajaccio, Arcachon, Brest, Camargue, Morbihan, Quiberon ; tuile vide à Hyères). Le rendu dans la carte elle-même n'a pas été vérifié à l'œil
- Le même contrôle confirme les noms WFS `patrinat_apb`, `patrinat_rnr`, `patrinat_znieff1_mer` et `patrinat_znieff2_mer`, ainsi que `Patrinat_ZNIEFF2_MER` en WMTS (aucune requête de données testée)
- Mise à jour du tableau `data/donnees_carte_amidomar.xlsx` : ligne « Natura 2000 au clic » passée en fonctionnelle (v1.7), ligne APB mise à jour, ligne « Zones de baignade et zones réglementaires » ajoutée

### v1.7 — 21 septembre 2026
**Rétablissement des codes API Carto `natura-habitat` / `natura-oiseaux` et du champ `sitename`**
- **Bug corrigé :** en v1.3, les endpoints `natura-habitat` et `natura-oiseaux` avaient été remplacés par `sic` et `zps` d'après une documentation (`docUser_moduleNature.pdf`), sans test réel. Testés le 21 septembre 2026 depuis un navigateur, `sic` et `zps` renvoient une erreur 404 sur tous les points essayés, alors que `natura-habitat` et `natura-oiseaux` répondent. Depuis v1.3, aucune zone Natura 2000 n'était donc identifiée au clic
- Le nom du site Natura 2000 est dans `properties.sitename` (et non `nom`) ; `znieff1` et `znieff2` restent en `nom`. Le champ lu est désormais porté par chaque requête (`champ`)
- **Vérifié en réel** avec la fonction modifiée : Port-Cros (6,40 / 43,00) → « Rade d'Hyères » et « Iles d'Hyères » (Natura 2000), « ÎLE DE PORT-CROS ET DE BAGAUD » (ZNIEFF) ; Lavezzi → « Iles Lavezzi, Bouches de Bonifacio » ; Golfe du Morbihan → deux sites ; Beauduc → « Camargue » et deux ZNIEFF ; pleine mer au large de Quiberon → aucun résultat, sans erreur
- **Délai d'attente porté de 4 à 8 secondes** (`AbortController`) : les réponses Natura 2000 volumineuses (200 à 360 ko) mettent jusqu'à 4,5 secondes et étaient parfois coupées à 4 secondes (Golfe du Morbihan, Lavezzi), ce qui faisait passer `echec` à `true`. Décision de Nicolas ; les coordonnées GPS restent affichées pendant l'attente
- Enseignement : ne plus corriger un identifiant de couche d'après une documentation seule ; le tester en réel avant de modifier le code

### v1.6 — 18 septembre 2026
**Correction de bug : faux négatif de la détection terre/eau sur marais et plages**

- Un point cliqué en zone de marais ou de plage/dune, à l'écart de tout bâti
  ou route, était signalé comme « eau » (coordonnées + bloc environnement
  Natura 2000/ZNIEFF) au lieu de déclencher l'alerte « vous êtes à terre » —
  signalé par Nicolas sur un point en marais au nord-est des Sables-d'Olonne
  (46.505134, -1.629184).
- **Cause :** `estSurLEau` ne testait comme « terre » que les couches IGN du
  style (`bati_`, `ocs_`, `routier_`, `ferre`, `oro_relief`), en ignorant le
  socle générique OpenMapTiles du même style (`landcover`, `landuse`,
  `building`, `aeroway`), qui porte notamment les marais et les plages. Faute
  de détection vectorielle, le contrôle retombait sur la confirmation par
  couleur de pixel, dont l'une des deux teintes de référence
  (`rgb(199,228,219)`) était quasi identique à la couleur réelle des
  marais/plages sur ce style (`rgb(192,229,219)`, à 7 près) : ces zones de
  terre étaient donc activement confirmées comme « eau », et pas seulement
  non détectées.
- **Correctif :** ajout de `landcover`/`landuse`/`building`/`aeroway` aux
  couches testées comme terre ; suppression de la teinte de référence en
  collision (ne reste que la couleur exacte de la couche `water` du style,
  `rgb(151,205,213)`) ; le cas où ni la terre ni la mer ne sont confirmées
  renvoie désormais l'indéterminé plutôt qu'une fausse confirmation « eau ».
- **Vérification :** syntaxe JS validée (`node --check`) ; logique de
  détection modifiée (regex + comparaison de couleurs) vérifiée par un test
  d'exécution isolé reproduisant le bug avec l'ancien code puis confirmant la
  correction avec le nouveau. La validation visuelle de bout en bout sur les
  tuiles réelles (`TESTS_FONCTIONNELS.md` §1.7) reste à faire dès qu'un
  navigateur avec accès réseau normal vers les serveurs IGN/OpenMapTiles est
  disponible — non effectuée dans cet environnement (réseau restreint).
- Voir §4.4 et `TESTS_FONCTIONNELS.md` §1.3, §1.4 et §1.7 (mis à jour).

### v1.5 — 17 septembre 2026
**Mise en conformité avec la spécification « Réactions au clic » (C1 à C6)**

Un document dédié, `claude_AMIDOMAR_Spec_Reactions_Clic_v1.md`, décrit désormais cas par cas ce que produit un clic sur la carte (zone déclenchante, contenu affiché, variables). *(Ce document séparé a été abandonné en v2.3 : son contenu, mis à jour, est intégré au §4.0.)* Changements appliqués :

- **C1 (port) :** titre devient « Port de plaisance : {nom} — Commune :{commune} » ; la phrase d'ouverture « Pas d'AOT individuel sur cette zone : » est supprimée ; la commune ne figure plus en doublon dans le corps du message
- **C2 (ZMEL) :** titre devient « Zone de mouillages et d'équipements légers : {nom} — Commune :{commune} » ; ouverture « Vous êtes sur une ZMEL qui… » ; le corps adopte la formulation des ports (« Il reste N place(s) disponible(s) à… » / « Faites votre demande auprès de… ») au lieu de « Capacité : N postes » / « Contactez la ZMEL à cette adresse »
- **Renommage des champs de données :** `nom` → `nom_port_de_plaisance` (ports) et `nom_zmel` (ZMEL), `commune` → `nom_commune`, dans `data/ports-plaisance.geojson`, `data/zmel.geojson` et les jeux de secours inline. **Le code lit les nouveaux noms avec repli sur les anciens**, pour ne pas casser un fichier territorial pas encore renommé
- **C4 (cultures marines) :** la phrase « Pas d'AOT individuel sur cette zone. » est supprimée ; « Vous êtes dans une zone de cultures marines — {nom}. » passe en gras
- **C5 (coordonnées) :** ajout du libellé « Coordonnées GPS en degrés décimaux (DD) : » au-dessus de la valeur. Le libellé est un **élément distinct** de la valeur : le bouton Copier ne copie que les coordonnées, sans quoi le collage dans le formulaire de la démarche serait inutilisable
- **C5.1 (Natura 2000) :** le nom du site passe de l'ouverture de la phrase à la phrase de report (« Le nom de la zone : {nom} est à reporter dans le formulaire de demande »)
- **C6 (proximité AOT) — le changement le plus structurant :**
  - la détection devient **silencieuse** : `formNavireRequis` ne dépend plus de `aotVisibles`, donc l'alerte fonctionne même si l'usager a décoché la couche pour alléger sa carte. La recherche de chevauchement est également toujours effectuée (la branche « Les AOT existantes sont masquées : aucune recherche n'est effectuée » est supprimée)
  - nouvelle cascade en trois temps : message de détection sur fond orange (classe `.jaune-box`), formulaire, puis résultat rouge ou vert. Le rappel « Activez le filtre AOT pour les voir » n'apparaît que si la couche est effectivement décochée
  - textes de résultat remplacés, orientés vers le contrôle sur place plutôt que vers le décompte
  - le compteur d'AOT au fichier disparaît du message vert
  - **nouvelle formule :** `rayon = colonne d'eau à marée haute × 1,5 + longueur du navire`, en remplacement de `√(ligne² − colonne d'eau²) + longueur du navire`. Les rayons obtenus sont sensiblement plus courts (navire de 10 m sur 4 m de colonne d'eau : 16 m contre 29,6 m), donc moins de chevauchements signalés — **choix assumé**
  - le champ « Longueur de la ligne de mouillage » (menu 3× / 5× / 7×) est **retiré du formulaire**, la formule ne s'en servant plus ; `CONFIG.ratioMouillage` et le paramètre `ratio` de `rayonEvitage` sont supprimés

### v1.4 — 17 septembre 2026
**Correction de la couleur de référence pour la confirmation eau/terre par pixel**
- La couleur unique précédemment codée (RVB 183, 225, 214) ne correspondait pas exactement au style réel. Deux couleurs distinctes ont été vérifiées et sont désormais prises en compte : **162, 203, 212** et **199, 228, 219** (probablement mer ouverte et zone littorale peu profonde, à confirmer)
- `EAU_SIMPLE` est passé d'un objet unique à un tableau de deux couleurs ; `estSurLEau` teste la couleur du pixel contre chacune (tolérance ±6 par canal, inchangée)
- Portée : c'est une correction de la donnée de référence, pas un changement de logique — le reste du mécanisme (carte fantôme cachée, fond Simple, indépendant du fond affiché à l'usager) est inchangé

### v1.3 — 17 septembre 2026
**Correction des codes de couche API Carto IGN, ajout de ZNIEFF2, messages Natura 2000/ZNIEFF distincts**
- **Bug corrigé :** les endpoints `apicarto.ign.fr/api/nature/natura-habitat` et `.../natura-oiseaux`, introduits en v1.2, n'existent pas côté serveur (les codes officiels de l'API Carto sont `sic` et `zps`) — ces deux requêtes échouaient donc silencieusement à chaque clic depuis leur mise en ligne, rattrapées par le `catch` comme un simple aléa réseau. Seule la couche `znieff1` fonctionnait réellement
- Le champ de lecture du nom de site, `sitename`, était également incorrect pour `sic`/`zps` : le champ documenté par l'IGN est `properties.nom` (confirmé via la documentation officielle du module nature, `docUser_moduleNature.pdf`)
- Ajout de la couche `znieff2`, absente jusqu'ici
- Le message affiché dans le popup distingue désormais **Natura 2000** (habitats et oiseaux réunis en un seul message, listant les noms de sites, précisant qu'une AOT reste possible sous réserve d'évaluation environnementale et que le nom de la zone est à reporter dans le formulaire de demande) et **ZNIEFF** (message générique et distinct, sans nom ni type de zone, invitant à des pratiques de mouillage durables) — les deux blocs peuvent s'afficher ensemble plutôt qu'un message unique combiné
- **Écart projet/dépôt constaté à cette occasion :** le fichier `prototype_index.html` joint aux connaissances du projet Claude (1115 lignes) ne contenait aucune trace de cette fonctionnalité, alors qu'elle existait déjà — avec le bug ci-dessus — sur le dépôt GitHub (`index.html`, 1367 lignes). Le travail a été fait sur la base du dépôt GitHub. Le fichier du projet Claude reste non resynchronisé (décision explicite de Nicolas) : à garder à l'esprit lors d'une prochaine intervention sur la carte
- **Point non vérifié :** la couverture mer/terre exacte des couches `znieff1`/`znieff2` de l'API Carto n'a pas pu être testée en conditions réelles dans cet environnement (accès réseau restreint côté serveur) — à confirmer par un test visuel avant déploiement (voir `TESTS_FONCTIONNELS.md`, §5.6)

### v1.2 — 16 septembre 2026
**Traitement unifié du clic sur la carte, intégration API Carto IGN, suppression du panneau « Mon mouillage »**
- Suppression du panneau latéral « Mon mouillage » : la saisie du navire n'apparaît plus en permanence, elle est intégrée conditionnellement dans le popup de coordonnées
- Nouveau traitement homogène du clic sur la carte (cascade unique) : ports/ZMEL (modale, inchangé) → terre (popup rouge, inchangé) → cultures marines (nouveau popup rouge d'interdiction) → eau (popup non bloquant avec résultat Natura 2000/ZNIEFF)
- Intégration de l'**API Carto de l'IGN** (module *nature*, endpoints `natura-habitat`, `natura-oiseaux`, `znieff1`) pour identifier automatiquement les zones Natura 2000/ZNIEFF au clic, avec timeout de 4 secondes et repli gracieux en cas d'échec ou de lenteur réseau
- Le formulaire navire/évitage n'apparaît désormais que si le point cliqué est à **moins de 100 m** d'une AOT existante ; au-delà, seules les coordonnées sont affichées
- **Retour en arrière** sur le marquage « À venir » des couches Parcs naturels marins, Aires marines protégées et Herbiers de posidonie et de zostère : ces trois couches redeviennent affichables/masquables normalement dans la légende (seule leur non-détectabilité au clic reste documentée) — le marquage « À venir » n'était pertinent que pour la logique de détection au clic, pas pour l'affichage
- Ajout d'une entrée combinée unique « APB / zone de baignade / zone réglementaire », grisée et non sélectionnable, mention « À venir »
- Modales Port et ZMEL reformulées (« Pas d'AOT individuel sur cette zone ») ; ZMEL enrichie de données placeholder (`nb_postes`, `gestionnaire`, `mailto`)

### v1.1 — 16 septembre 2026
**Évolutions produit et correction de bug de détection terre/eau**
- Bifurcation d'accueil reformulée : « Tout d'abord, regarder si un emplacement en port ou ZMEL est possible ? »
- Sélecteur de fond de carte limité aux fonds Simple et Aérien (retrait de Simple (OSM), Désaturée, et des surcouches Cadastre/Limites administratives/Courbes de niveau)
- Légende : « Herbiers de posidonie » renommé « Herbiers de posidonie et de zostère »
- Suppression de la couche « Réserves naturelles nationales »
- Panneau « Mon mouillage » : « Profondeur retenue » renommé « Colonne d'eau à marée haute (m) », « Longueur de chaîne filée » renommé « Longueur de la ligne de mouillage » (formule et valeurs du menu déroulant inchangées)
- **Correction de bug :** la détection terre/eau (`estSurLEau`) ne fonctionnait pas correctement sur le fond Aérien (aucune couche vectorielle d'occupation du sol/bâti sur ce fond, donc un clic sur la terre loin d'une route n'était jamais détecté). Ajout d'une carte fantôme, invisible, en permanence calée sur le fond Simple et synchronisée avec la carte visible, utilisée pour tous les tests terre/eau quel que soit le fond affiché. Ajout d'une confirmation positive par couleur de pixel (RVB 183,225,214 = mer sur le fond Simple)
- Couches « Parcs naturels marins », « Aires marines protégées » et « Herbiers de posidonie et de zostère » marquées « À venir » : case grisée et désactivée, aucun chargement de source, en attendant une source permettant d'identifier la zone au clic (l'API Carto IGN, module *nature*, a été testée et couvre Natura 2000 et ZNIEFF mais pas ces trois couches) — **revenu sur ce point en v1.2** : le marquage a été restreint à la seule logique de détection au clic, l'affichage normal de ces trois couches a été rétabli

### v1.0 — 4 septembre 2026
**Correction de régression:** Ports/ZMEL interactifs
- Ajout de try-catch autour des attachements d'événements
- Vérification que les couches existent avant d'attacher les handlers
- Protection contre l'accès à des arrays vides
- Logs console pour diagnostiquer les erreurs
- Suppression des doublons mouseenter/mouseleave

**Commit:** `"Fix: restore port/ZMEL click and hover interactions"`

---

## 12. Contact et support

**Repository GitHub:** https://github.com/MTES-MCT/carte-mouillage-amidomar/ *(transféré le 11/12/2026)*

**URL en production:** https://mtes-mct.github.io/carte-mouillage-amidomar/

**Responsable projet:** Nicolas Viennot

---

**Dernière mise à jour:** 28 décembre 2026