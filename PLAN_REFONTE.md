# Plan de refonte — portfolio & CV

Mise à jour : 2 décembre 2026. Branche : `arena/f51bc367-portfolio-gervais`.

## Objectif

Transformer un portfolio déjà soigné en un parcours plus court et plus démonstratif : **problème → contribution personnelle → choix technique → preuve ou livrable**. Le positionnement reprend le titre LinkedIn sans reprendre sa longueur : *Applied AI Engineer · Systèmes multi-agents & GraphRAG*.

## Implémentation réalisée

- [x] **Source éditoriale clarifiée** : `translations.js` pour le portfolio, `profile.json` pour les CV. Le résumé ne présente plus le Master comme terminé.
- [x] **Positionnement harmonisé** : Applied AI Engineer, GraphRAG, multi-agents, Python, IA souveraine Local-First et fondateur d’Archi Cam AI.
- [x] **Preuves visibles** : chaque projet principal expose trois faits vérifiables ou livrables, la contribution personnelle et un choix technique.
- [x] **Avertissements condensés** : une limite courte par fiche projet ; suppression des répétitions sur la page principale.
- [x] **Accueil raccourci** : explorations sur une ligne, podcasts déplacés vers `archives.html`, articles conservés.
- [x] **Parcours M2 intégré** : M2 marqué « en cours », UE M1/M2 accessibles dans un bloc dépliant, sans allonger le premier écran.
- [x] **Archives audio autonomes** : aucun fichier audio n’est demandé avant un clic explicite sur « Écouter la piste ».
- [x] **CV HTML amélioré** : titre long mieux réparti sur mobile, sous-titre visible, résumé accentué et hiérarchie des projets conservée.
- [x] **CV PDF/DOCX régénérés** : FR/EN, présentation et candidature, une page A4 par PDF ; le PDF de présentation reprend aussi le sous-titre.
- [x] **SEO et partage** : titres, JSON-LD, carte Open Graph et sitemap alignés ; ajout des URL d’archives.
- [x] **Opportunité rendue explicite** : missions freelance & collaborations, disponible immédiatement, Cameroun (Douala / Ngaoundéré) ou télétravail — phrase de contact, badge hero et OG card (FR/EN).
- [x] **Niveau du Master précisé (corrigé)** : le CV indique **deuxième année de M2 en cours** et **titulaire d’un Master 1 professionnel en intelligence artificielle**, département de mathématiques et informatique (FR/EN) — correction du 2 décembre soir, après retour utilisateur signalant que la mention « première année de M2 » était fausse.
- [x] **CV Web reconstruit (design editorial)** : polices locales Manrope (variable) + Newsreader italique, masthead navy dégradé façon « blueprint » avec règle teal, nom en gradient typographique, numéros de projets en compteur CSS, contextes en serif italique, `.stack` en monospace, sections avec filet teal + ligne estompée, sidebar en carte, étoile dorée (distinction), toolbar flottante sticky, animations d’entrée (désactivées en reduced-motion). Aucune dépendance externe.
- [x] **CV PDF présentation renforcé** : ruban teal sous le bandeau masthead + halo teal translucide, tiret teal au-dessus du titre, tick teal devant chaque heading, numéros « 01/02/03 » en teal devant les titres de projets, étoile dorée devant la distinction. Variante candidature (ATS, texte linéaire sans formes) volontairement inchangée.
- [x] **OG card resynchronisée** : pastille « Disponible maintenant · Freelance & collaborations » incrustée dans `assets/images/og-card.png` (voir note technique plus bas).

## Fichiers à modifier ensuite

| Besoin | Source |
| --- | --- |
| Textes, projets, UE M1/M2 du portfolio | `translations.js` |
| Titre, résumé, expériences et UE condensées du CV | `profile.json` |
| Mise en page des preuves et blocs dépliants | `renderers.js`, `style.css` |
| CV Web | `cv.js`, `cv.css` |
| PDF et DOCX | `build_cv.py` |
| Archives audio | `archives.html`, `archives.js` |

Ne pas modifier directement `profile.js` : il est généré depuis `profile.json`.

## Commandes de régénération

```bash
node scripts/sync_static.mjs
python -B -X utf8 build_cv.py
```

Sous Windows, utiliser l’interpréteur Python disposant de ReportLab, python-docx et pypdf. Le générateur utilise Arial si disponible, sinon DejaVu Sans. Il échoue plutôt que de produire un CV de plusieurs pages ou de réduire silencieusement la police.

## Recette

- FR/EN : mêmes rubriques, mêmes projets, mêmes UE et mêmes liens.
- Accueil : trois preuves par projet principal, trois explorations compactes, aucune balise audio.
- Archives : `preload="none"`, aucune source audio initiale, chargement uniquement au clic.
- CV : « M2 en cours » cohérent partout, absence de « titulaire d’un Master ».
- PDF : A4, une page, texte sélectionnable, liens cliquables, portrait uniquement dans la version présentation.
- Mobile : absence de débordement horizontal et titre long lisible.
- Sans JavaScript : contenu français principal et liens CV toujours disponibles.

## Choix confirmés (2 décembre 2026)

L’utilisateur a arrêté les paramètres suivants ; portfolio et mentions OG les appliquent :

- **Opportunité prioritaire** : missions freelance, conseil, collaboration de projet.
- **Disponibilité** : immédiate, en parallèle du M2 (1re année de M2).
- **Localisation** : basé au Cameroun (Douala / Ngaoundéré), télétravail possible.
- **Positionnement** : « Applied AI Engineer · Multi-agents & GraphRAG » (confirmé ; le titre LinkedIn complet n’est pas repris tel quel).
- **Titre du CV Web** : corrections du méta-tag de français « Ingénieur IA & Architecte Data » → « Applied AI Engineer · Multi-agents & GraphRAG ».

La phrase de contact indique « mission freelance, conseil ou collaboration de projet » et « Disponible maintenant » ; le badge du hero et l’OG card suivent le même message. Les liens GitHub/dépôts restent à réactiver uniquement après vérification de leur visibilité.

## Validation restante sur poste (navigateur)

Impossible de rendre le CV dans un navigateur sur ce poste Linux (pas d’Edge/Chrome, Chromium sans libs système). Sur ta machine :

1. Ouvrir `cv.html` → vérifier 390px (titre lisible, photo, colonne unique), 768px, 1440px.
2. Bouton **Imprimer** → doit tenir sur une page A4, masthead et sidebar imprimés avec la couleur (option « graphiques d’arrière-plan » activée), aucun élément d’interface (toolbar/signoff) visible.
3. Si le contenu déborde d’une page en impression : réduire à `zoom: 96%` dans `@media print` plutôt que de toucher la typographie.

## Note technique — og-card.png

`scripts/build_og_card.mjs` exige Edge/Chrome Windows. Sur ce poste Linux, le texte du badge « Disponible maintenant · Freelance & collaborations » a été incrusté directement dans le PNG via une reconstitution locale (couverture de l’ancienne pastille + redessin avec le vrai Manrope instancié en SemiBold), en respectant la géométrie d’origine. Pour un rendu identique à `scripts/og-card.html`, relancer `node scripts/build_og_card.mjs` sous Windows/Edge ; le HTML source est déjà à jour.
