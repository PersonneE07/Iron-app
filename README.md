# IRON — Training App

Ton coach musculation dans la poche.

## Démarrage rapide

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer en local (http://localhost:5173)
npm run dev
```

## Déployer sur Vercel (recommandé — 2 minutes)

1. Crée un compte sur [vercel.com](https://vercel.com)
2. Installe Vercel CLI : `npm i -g vercel`
3. Dans le dossier du projet : `vercel`
4. Suis les instructions → URL publique générée

Ou directement depuis l'interface Vercel :
- Drag & drop le dossier sur [vercel.com/new](https://vercel.com/new)
- C'est tout.

## Déployer sur GitHub Pages

```bash
# Dans package.json, modifie "homepage" avec ton username GitHub :
# "homepage": "https://TON-USERNAME.github.io/iron-app"

# Et dans vite.config.js, décommente :
# base: '/iron-app/',

npm run deploy
```

→ App dispo sur `https://TON-USERNAME.github.io/iron-app`

## Déployer sur Netlify

```bash
npm run build
```
Puis drag & drop le dossier `dist/` sur [netlify.com](https://netlify.com).

## Installer comme PWA sur iPhone

1. Ouvre l'URL dans **Safari** (pas Chrome)
2. Bouton Partager → **"Sur l'écran d'accueil"**
3. Confirme → L'app apparaît comme une vraie app

## Stack

- React 18
- Vite 5
- Tailwind CSS (CDN)
- Recharts
- Lucide React
- PWA (manifest + service worker)
- localStorage pour la persistance

## Notes

- Les données sont stockées en **localStorage** (navigateur)
- Pense à exporter tes données régulièrement (Réglages → Sauvegarde)
- Chaque device a ses propres données indépendantes
