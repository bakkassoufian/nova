# NovaMarketing — Site Vitrine

Site vitrine moderne et responsive pour une agence marocaine de marketing digital, développé en **HTML5**, **CSS3** et **JavaScript vanilla** (sans framework).

## Aperçu

Un site vitrine d'une seule page (*one-page*) avec :

- Hero animé avec formes fluides (blobs) et cartes flottantes
- Barre de navigation fixe avec effet au scroll
- Compteurs animés
- Sections Services, À propos, Projets, Équipe
- Slider de témoignages (autoplay + tactile)
- Formulaire de contact avec validation
- Menu burger mobile
- Animations d'apparition au scroll (IntersectionObserver)
- Bouton « retour en haut »
- Design 100% responsive (mobile / tablette / desktop)
- Respect des préférences d'accessibilité (`prefers-reduced-motion`)

## Structure des fichiers

```
testsSEO/
├── index.html          # Page principale
├── css/
│   └── style.css       # Styles (variables CSS, responsive, animations)
├── js/
│   └── script.js       # JavaScript (menu, slider, animations, formulaire)
└── README.md
```

## Lancement en local

Aucune compilation ni dépendance nécessaire. Deux options :

### Option 1 — Ouvrir directement dans le navigateur
Double-cliquez sur `index.html`.

### Option 2 — Via un serveur local (recommandé)
```bash
# Avec Python
python -m http.server 8000

# Avec Node (si installé)
npx serve .

# Avec l'extension VS Code "Live Server" → clic droit sur index.html → Open with Live Server
```
Puis ouvrez `http://localhost:8000` dans votre navigateur.

## Personnalisation rapide

### Changer le nom de l'agence
Remplacez `NovaMarketing` dans `index.html` (balise `<title>`, logos, footer).

### Changer les couleurs
Modifiez les variables CSS au début de `css/style.css` :

```css
:root {
    --color-primary: #ff3b6b;    /* rose/rouge principal */
    --color-secondary: #ffb347;  /* orange dégradé */
    --color-accent: #6b5bff;     /* violet accent */
    --color-dark: #0f0e17;       /* fond sombre footer */
}
```

### Ajouter de vraies images
Les visuels actuels sont des SVG inline et des dégradés CSS. Pour intégrer de vraies photos :
1. Créez un dossier `assets/images/`
2. Remplacez les `.project-card__image` par un `<img src="...">`
3. Remplacez les `.team-card__photo` par un `<img>`

### Connecter le formulaire de contact
Actuellement le formulaire simule l'envoi (console). Pour le brancher à un vrai backend :
- **Formspree** : `<form action="https://formspree.io/f/VOTRE_ID" method="POST">`
- **EmailJS**, **Netlify Forms**, ou votre propre API REST

## Sections incluses

| # | Section       | Description |
|---|---------------|-------------|
| 1 | **Hero**      | Accroche + CTA + stats animées |
| 2 | **Partenaires** | Logos clients (texte stylisé) |
| 3 | **Services**  | 6 services marketing (SEO, SMM, Branding, etc.) |
| 4 | **À propos**  | Présentation de l'agence + points forts |
| 5 | **Projets**   | Grille de 6 réalisations |
| 6 | **Équipe**    | 4 membres fictifs |
| 7 | **Témoignages** | Slider autoplay avec 3 avis clients |
| 8 | **Contact**   | Infos + formulaire validé |
| 9 | **Footer**    | Liens, newsletter, mentions |

## Navigateurs supportés

Chrome / Edge / Firefox / Safari (versions récentes — dernières 2 années).

## Licence

Projet libre — adaptez-le comme bon vous semble pour votre client.
