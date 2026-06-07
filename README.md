# KRAFT Outillage — Site vitrine & boutique

Site web professionnel de **KRAFT Outillage SA**, spécialiste belge de l'outillage industriel depuis 1988.  
Projet réalisé en HTML / SCSS / JavaScript vanilla avec Bootstrap 5.

## Aperçu des pages

| Page | Fichier | Description |
|---|---|---|
| Accueil | `index.html` | Hero, slider partenaires, catégories, avantages, meilleures ventes, newsletter |
| Boutique | `boutique.html` | Catalogue complet en grille masonry avec modal aperçu rapide |
| Électroportatif | `electroportatif.html` | Catégorie outillage électrique (15 produits) |
| Maçonnerie | `maconnerie.html` | Catégorie outillage de maçon (15 produits) |
| Mesure & Traçage | `mesure-tracage.html` | Catégorie mesure et traçage (15 produits) |
| À propos | `a-propos.html` | Histoire, valeurs, chiffres clés, équipe, timeline |
| Services | `services.html` | Livraison, garantie, conseil, compte pro, location, formations, FAQ |
| Contact | `contact.html` | Formulaire de contact et carte |
| Panier | `panier.html` | Panier dynamique avec calcul TVA et simulation de commande |
| Mentions légales | `mentions.html` | Éditeur, hébergement, RGPD, cookies |

## Stack technique

| Outil | Rôle | Version |
|---|---|---|
| HTML5 | Structure des pages | — |
| SCSS | Styles personnalisés KRAFT | Compilé via `sass` |
| Bootstrap | Framework CSS / JS | **5.3.3** via CDN |
| Font Awesome | Icônes | **6.4.0** via CDN |
| JavaScript | Panier, galerie masonry, modal | Vanilla ES6+ |
| Node.js / npm | Compilation SCSS en local | — |

## Structure du projet

KRAFT-OUTILLAGE/
│
├── index.html                  ← Page d'accueil (point d'entrée)
├── boutique.html
├── electroportatif.html
├── maconnerie.html
├── mesure-tracage.html
├── a-propos.html
├── services.html
├── contact.html
├── panier.html
├── mentions.html
│
├── assets/
│   │
│   ├── css/
│   │   └── style.css           ← CSS compilé (ne pas modifier directement)
│   │
│   ├── scss/
│   │   ├── style.scss          ← Point d'entrée — importe tous les partials
│   │   ├── _variables.scss     ← Charte couleurs KRAFT ($kraft-orange, etc.)
│   │   ├── _navbar.scss        ← Barre de navigation et menu déroulant
│   │   ├── _accueil.scss       ← Hero, slider, catégories, avantages, produits vedettes
│   │   ├── _contact.scss       ← Page contact, formulaire, carte
│   │   ├── _footer.scss        ← Pied de page
│   │   ├── a-propos.scss       ← Page À propos
│   │   ├── panier.scss         ← Page panier, toasts de confirmation
│   │   └── gallery.scss        ← Grille masonry, cards produit, modal aperçu rapide
│   │
│   ├── js/
│   │   ├── main.js             ← Catalogue produits + logique panier (partagé partout)
│   │   ├── gallery.js          ← Rendu masonry + modal aperçu rapide produit
│   │   └── panier.js           ← Affichage panier, quantités, TVA, commande
│   │
│   └── img/
│       ├── hero/               ← Images bannière principale
│       ├── electroportatif/    ← Photos produits électroportatifs
│       ├── maconnerie/         ← Photos produits maçonnerie
│       ├── maison/             ← Photos produits mesure & traçage
│       ├── logos/              ← Logos partenaires (slider infini)
│       └── ...                 ← Autres visuels (équipe, ambiance, etc.)
│
├── node_modules/               ← Dépendances npm (non versionné)
├── package.json
└── README.md

## Installation & développement

### Prérequis

- [Node.js](https://nodejs.org/) ≥ 18

### 1. Installer les dépendances

```bash
npm install
```

### 2. Compiler le SCSS en mode watch

```bash
npm run sass
```

Le compilateur surveille tous les fichiers SCSS et régénère `assets/css/style.css` automatiquement à chaque modification.

### 3. Ouvrir le site

Ouvrir `index.html` dans un navigateur, ou utiliser l'extension **Live Server** (VS Code) pour le rechargement automatique à chaque sauvegarde.

> **Note :** Bootstrap et Font Awesome sont chargés via CDN. Une connexion internet est donc nécessaire en développement.


## Architecture JavaScript

### `main.js` — Données & panier (chargé sur toutes les pages)

Expose les données globales et la logique panier partagée entre toutes les pages :

electroportatif   → tableau des 15 produits électroportatifs
maconnerie        → tableau des 15 produits maçonnerie
mesureTracage     → tableau des 15 produits mesure & traçage
catalogue         → fusion des 3 tableaux (45 produits au total)

panier            → état en mémoire, synchronisé avec localStorage
mettreAJourCompteur()  → met à jour le badge panier dans toutes les navbars
ajouterArticle(id)     → ajoute un produit ou incrémente sa quantité
afficherToast(nom)     → affiche une notification de confirmation discrète

### `gallery.js` — Galerie masonry & modal (pages boutique et catégories)

afficherProduits(liste)  → génère les cartes produit en grille masonry CSS columns

- Clic sur l'image d'un produit → ouvre un **modal Bootstrap** avec :
  - Photo agrandie
  - Étoiles de notation, nombre d'avis
  - Prix TTC, garantie, livraison
  - Sélecteur de quantité (+ / −)
  - Bouton « Ajouter au panier » relié au système panier

### `panier.js` — Page panier (chargé uniquement sur `panier.html`)

afficherPanier()           → rendu du tableau d'articles et des totaux
ajusterQuantite(id, delta) → modifie la quantité d'un article (+ ou −)
supprimerArticle(id)       → retire un article du panier
viderPanier()              → vide entièrement le panier
sauvegarderEtActualiser()  → persiste dans localStorage et re-rend la page
simulerCommande()          → ouvre le modal de confirmation de commande
validerCommande()          → confirme, vide le panier, affiche le message de succès

## Charte graphique

| Variable SCSS | Valeur | Usage |
|---|---|---|
| `$kraft-orange` | `#F37022` | Couleur principale, boutons CTA, accents, bordures actives |
| `$kraft-anthracite` | `#333A40` | Fond navbar, fond footer, textes foncés |
| `$kraft-white` | `#FFFFFF` | Textes sur fonds sombres |

Bootstrap est configuré pour utiliser `$kraft-orange` comme couleur `$primary` (boutons, badges, liens colorés).

## Fonctionnalités principales

- **Grille masonry** — hauteurs de cartes variables et proportionnelles à la taille réelle de chaque image, via CSS `column-count` (aucune librairie externe)
- **Modal aperçu rapide** — clic sur une image produit → fiche détaillée sans quitter la page
- **Panier persistant** — contenu sauvegardé dans le `localStorage`, badge mis à jour automatiquement sur chaque page
- **Toast de confirmation** — notification discrète et animée à chaque ajout au panier
- **Slider partenaires** — défilement CSS infini avec pause au survol
- **Design responsive** — grille masonry : 4 colonnes → 3 → 2 → 1 selon la largeur d'écran ; navbar hamburger sur mobile
- **Page mentions légales** — éditeur, hébergement, droits RGPD, tableau des cookies, droit applicable belge

## Informations

> Ce site est un **projet fictif réalisé à des fins pédagogiques**.  
> KRAFT Outillage SA, les produits, prix, coordonnées et personnages sont entièrement inventés.

*Projet réalisé dans le cadre d'un cours de développement web front-end.*
