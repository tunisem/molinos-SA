# Constructions Molinos SA — Site statique prêt pour GitHub + Vercel

## Contenu du pack

- Accueil
- Services
- Entreprise
- Réalisations
- Devis
- Contact
- Mentions légales
- Politique de confidentialité
- 404, robots.txt, sitemap.xml, favicon, OG image

## Mise en ligne rapide

1. Décompresser le dossier.
2. Envoyer tous les fichiers dans un dépôt GitHub.
3. Importer le dépôt dans Vercel.
4. Déployer.

## Fichiers à personnaliser avant publication finale

### 1) Coordonnées
Modifier `assets/js/site-config.js`

- `email`
- `phone`
- `domain`
- `address`
- `legal.vat`

### 2) SEO
Modifier si nécessaire :

- `index.html`
- `services/index.html`
- `entreprise/index.html`
- `realisations/index.html`
- `devis/index.html`
- `contact/index.html`
- `robots.txt`
- `sitemap.xml`

## Fonctionnement des formulaires

Les formulaires n’utilisent pas de backend :

- ils ouvrent le client mail de l’utilisateur avec un message prérempli ;
- l’adresse de réception provient de `assets/js/site-config.js`.

## Recommandations pour aller plus loin

- Ajouter les vraies photos de chantier dans la page Réalisations.
- Remplacer les coordonnées temporaires par les données officielles.
- Ajouter des témoignages clients vérifiés.
- Relier plus tard le formulaire à une vraie boîte mail ou à un service d’envoi.
- Connecter Google Business Profile et ajouter des avis intégrés.

## Structure

```text
/
├── index.html
├── 404.html
├── robots.txt
├── sitemap.xml
├── vercel.json
├── assets/
│   ├── css/styles.css
│   ├── js/main.js
│   ├── js/site-config.js
│   └── img/
├── services/
├── entreprise/
├── realisations/
├── devis/
├── contact/
├── mentions-legales/
└── politique-confidentialite/
```
