# API Jeux Vidéo

## Installation dans VS Code
1. Installer Node.js LTS, Git, DB Browser for SQLite et Bruno.
2. Ouvrir ce dossier dans VS Code, puis Terminal > Nouveau terminal.
3. Exécuter `npm install` (génère aussi package-lock.json, à versionner).
4. Dans DB Browser, créer `src/database/game.db`, exécuter `schema.sql` puis `seed.sql` dans Exécuter le SQL et enregistrer. Ne lancer seed.sql qu’une fois. Vérifier avec `SELECT COUNT(*) FROM games;` (10).
5. Exécuter `npm run dev`. Ouvrir http://localhost:3000/api/games et http://localhost:3000/api/docs.
6. Dans Bruno, ouvrir la collection `docs/bruno`, choisir Local, lancer les requêtes dans l’ordre. Vérifier les réponses et les données dans DB Browser.
7. Arrêter le serveur (Ctrl+C), exécuter `npm run build` puis `npm start`.

## Architecture
Route → contrôleur → service (validation) → repository (SQL préparé) → SQLite. Le repository utilise un alias SQL pour releaseYear. Le service lève HttpError, traité dans app.ts. PUT remplace tous les champs modifiables.

## Git
Initialiser avec `git init`. Faire des commits réels au fil de la configuration, des vérifications et des corrections. Ajouter les fichiers avec `git add .`, vérifier `git status`, puis `git commit -m "Décrire le travail effectué"`. Créer un dépôt GitHub vide, puis suivre ses commandes pour ajouter origin et pousser la branche. Ne pas versionner game.db, node_modules ou dist.

## À vérifier
Les dépendances n’ont pas pu être installées dans l’environnement de génération : la compilation et les tests HTTP/Bruno restent à exécuter localement. Le schéma est également exécuté au démarrage pour créer la table si nécessaire, mais les données de démonstration sont à insérer manuellement comme demandé dans le TP.
