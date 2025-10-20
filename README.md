# React Hooks Movie App (CRA) — Router Edition

> Application professionnelle en **React + Hooks + React Router** :
> **ajout de films**, **filtre** par **titre** et **note**, **page détails** avec **description** + **trailer YouTube embarqué**, et **navigation** aller/retour.

![Aperçu de l’application](./img.png)

## Objectifs pédagogiques

* Manipuler les **Hooks** (`useState`, `useMemo`, custom hook `useLocalStorage`).
* Structurer un projet React propre (composants réutilisables).
* Gérer un **formulaire contrôlé** pour l’ajout d’un film.
* Appliquer un **filtrage combiné** (titre **ET** note minimale).
* Persister les données via **localStorage**.
* Utiliser **React Router** pour créer des **routes** et une **page détails**.

---

##  Architecture & Méthodologie d’approche

### 1) Découpage fonctionnel

* **MovieCard** : carte d’un film (titre, description, poster, note) **→ clique = navigation** vers la page détails.
* **MovieList** : grille responsive de `MovieCard`.
* **Filter** : contrôles de filtrage (`title`, `rating`).
* **AddMovieModal** : formulaire d’ajout (titre, description, posterURL, rating, **trailerURL**).
* **RatingStars** : rendu visuel des étoiles.
* **MovieDetails (page)** : affiche **description** + **vidéo trailer** (YouTube embed) + **bouton retour**.
* **useLocalStorage** (custom hook) : persistance des films.
* **utils/video** : normalisation d’URL YouTube → `https://www.youtube.com/embed/<id>`.

### 2) Flux de données (top-down)

* `HomePage` (dans `App`) maintient l’**état source** : `movies`, `filters`, `isModalOpen`.
* `Filter` remonte les changements via `onChange`.
* `AddMovieModal` remonte le **nouveau film** via `onSubmit` (avec `trailerURL` normalisée).
* `MovieList` affiche la liste **filtrée** (calculée avec `useMemo`).
* `MovieDetails` lit l’`id` depuis l’URL (`/movie/:id`), récupère le film depuis `localStorage`.

### 3) Stratégie de filtrage

* **Titre** : recherche en **substring** (insensible à la casse).
* **Note** : filtre de **seuil minimal** (≥ rating sélectionné).

### 4) Persistance locale

* `useLocalStorage(key, initial)` stocke en JSON, résilient (try/catch) et synchronisé.

### 5) Accessibilité & UX

* Champs **labellisés** + `useId()` pour lier proprement `label`/`input`.
* Placeholder si `posterURL` invalide.
* **Vidéo responsive** (wrapper 16:9).
* **Lien retour** vers la **Home** depuis la page détails.

---

## Structure du projet

```
movie-app/
├─ img.png
├─ package.json
├─ README.md
├─ public/
│  └─ index.html
└─ src/
   ├─ App.js
   ├─ App.css
   ├─ index.js                 # BrowserRouter autour de <App/>
   ├─ index.css
   ├─ components/
   │  ├─ Header.jsx
   │  ├─ Filter.jsx
   │  ├─ MovieList.jsx
   │  ├─ MovieCard.jsx         # <Link to={`/movie/${id}`}/>
   │  ├─ RatingStars.jsx
   │  └─ AddMovieModal.jsx     # + champ trailerURL
   ├─ pages/
   │  └─ MovieDetails.jsx      # page détails + trailer <iframe/>
   ├─ data/
   │  └─ seed.js               # + trailerURL normalisé
   ├─ hooks/
   │  └─ useLocalStorage.js
   └─ utils/
      ├─ rating.js
      └─ video.js              # toEmbedUrl() -> URL YouTube embed
```

---

## 🧪 Modèle de donnée d’un film

```ts
type Movie = {
  id: string;           // uuid (crypto.randomUUID())
  title: string;        // min 2 char
  description: string;  // min 10 char
  posterURL: string;    // URL absolue http(s) (optionnel)
  rating: number;       // entier 0..5
  trailerURL: string;   // URL YouTube embeddable (https://www.youtube.com/embed/<id>)
};
```

---

## 🚀 Démarrage & scripts (CRA)

> Prérequis : Node.js LTS, npm

```bash
# Installation des dépendances de routing
npm i react-router-dom

# Lancer le projet
npm start

# Build de production
npm run build
```

---

## 🧭 Routes

* `/` — **Home** (liste + filtres + ajout)
* `/movie/:id` — **Détails** (description + **trailer** + bouton “← Back to Home”)

---