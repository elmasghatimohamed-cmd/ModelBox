# ModelBox

ModelBox est un catalogue de modèles d'IA : tu les filtres, tu ouvres leur fiche et tu en compares jusqu'à 3 côte à côte. Les prix sont en dollars US par million de tokens.

Projet réalisé pour apprendre les bases d'Angular.

## Lancer le projet

Il faut [Node.js](https://nodejs.org) 20.19, 22.12 ou 24 (ou plus récent) et npm.

```bash
git clone https://github.com/elmasghatimohamed-cmd/ModelBox.git
cd ModelBox
npm install
```

L'application a besoin de deux terminaux ouverts en même temps.

Terminal 1, l'API :

```bash
npx json-server db.json --port 3000
```

Terminal 2, l'application :

```bash
npm start
```

Ouvre ensuite <http://localhost:4200>.

Si la page affiche « Les modèles ne se chargent pas », l'API est arrêtée : relance le terminal 1, puis clique sur « Réessayer ».

## Pages

| Adresse     | Contenu                                               |
| ----------- | ----------------------------------------------------- |
| `/`         | Catalogue, avec filtre par fournisseur et recherche   |
| `/models/3` | Fiche d'un modèle : description, date, contexte, prix |
| `/compare`  | Comparateur des modèles sélectionnés                  |
| autre       | Page 404                                              |

La sélection est gardée en mémoire : elle se vide quand on recharge la page.

## API

json-server lit `db.json` et répond à ces adresses :

- `GET /models` : les 9 modèles
- `GET /models/3` : un seul modèle
- `GET /providers` : les 5 fournisseurs

## Organisation du code

```text
src/app/
  components/   éléments réutilisables (barre de navigation, filtres, ligne d'un modèle…)
  models/       interfaces TypeScript Model et Provider
  pages/        une page par route
  pipes/        mise en forme des valeurs affichées
  services/     appels HTTP et sélection partagée
```

## Notions Angular utilisées

- Composants standalone, avec `input()` et `output()`
- Signals et `computed()`
- `@if`, `@for` et `@switch`
- Routes avec paramètre (`/models/:id`)
- Services injectés avec `inject()`
- `HttpClient` et Observables

## Build

```bash
npm run build
```

Le résultat est dans `dist/`.
