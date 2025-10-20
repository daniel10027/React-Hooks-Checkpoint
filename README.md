# React Hooks Movie App (CRA)

> Petite application professionnelle en **React + Hooks** permettant d’**ajouter** des films/séries et de **filtrer** par **titre** et **note**.

![Aperçu de l’application](./img.png)

## Objectifs pédagogiques

* Manipuler les **Hooks** (`useState`, `useMemo`, custom hook `useLocalStorage`).
* Structurer un projet React propre (composants réutilisables).
* Gérer un **formulaire contrôlé** pour l’ajout d’un film.
* Appliquer un **filtrage combiné** (titre **ET** note minimale).
* Persister les données localement via **localStorage**.

---

## Architecture & Méthodologie d’approche

### 1) Découpage fonctionnel

* **MovieCard** : carte d’un film (affiche titre, description, poster, note).
* **MovieList** : gride responsive de `MovieCard`.
* **Filter** : contrôles de filtrage (`title`, `rating`).
* **AddMovieModal** : formulaire d’ajout (titre, description, posterURL, rating).
* **RatingStars** : rendu visuel simple des étoiles.
* **useLocalStorage** (custom hook) : persistance des films.

### 2) Flux de données (top-down)

* `App` maintient l’**état source** : `movies`, `filters`, `isModalOpen`.
* `Filter` remonte les changements via `onChange`.
* `AddMovieModal` remonte le **nouveau film** via `onSubmit`.
* `MovieList` affiche la liste **filtrée** (calculée avec `useMemo`).

### 3) Stratégie de filtrage

* **Titre** : recherche en **substring** (insensible à la casse).
* **Note** : filtre de **seuil minimal** (≥ rating sélectionné).

### 4) Persistance locale

* `useLocalStorage(key, initial)` stocke en JSON, synchrone et résilient aux erreurs (try/catch).

### 5) Accessibilité & UX

* Champs **labellisés**, éléments interactifs accessibles.
* Placeholder visuel si `posterURL` est manquant/incorrect.
* `useId()` pour lier proprement `label`/`input`.

---

## Structure du projet

```
movie-app/
├─ img.png                  # Capture d’écran
├─ package.json
├─ README.md
├─ public/
│  └─ index.html
└─ src/
   ├─ App.js
   ├─ App.css
   ├─ index.js
   ├─ index.css
   ├─ components/
   │  ├─ Header.jsx
   │  ├─ Filter.jsx
   │  ├─ MovieList.jsx
   │  ├─ MovieCard.jsx
   │  ├─ RatingStars.jsx
   │  └─ AddMovieModal.jsx
   ├─ data/
   │  └─ seed.js
   ├─ hooks/
   │  └─ useLocalStorage.js
   └─ utils/
      └─ rating.js
```

---

## Modèle de donnée d’un film

```ts
type Movie = {
  id: string;           // uuid (crypto.randomUUID())
  title: string;        // min 2 char
  description: string;  // min 10 char
  posterURL: string;    // URL absolue http(s) (optionnel)
  rating: number;       // entier 0..5
};
```

---

## Démarrage

> Prérequis : Node.js LTS, npm

```bash
# 
cd movie-app

npm start
```# React-Hooks-Checkpoint
