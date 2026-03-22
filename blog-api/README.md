# Blog API - INF222 TAF1

Une API REST complète pour un système de gestion de blog construit avec Node.js et Express.

## 🛠️ Technologies

- **Node.js** - Runtime JavaScript côté serveur
- **Express.js** - Framework web minimaliste
- **SQLite** (better-sqlite3) - Base de données légère
- **Swagger UI Express** - Documentation interactive de l'API
- **YAMLJS** - Parsing des fichiers YAML
- **CORS** - Gestion des requêtes cross-origin

## 📦 Installation

### Prérequis
- Node.js (v14 ou supérieur)
- npm

### Étapes d'installation

```bash
# Cloner ou entrer dans le répertoire du projet
cd blog-api

# Installer les dépendances
npm install

# Démarrer le serveur
npm start

# Ou démarrer en mode développement avec hot-reload
npm run dev
```

Le serveur démarre sur `http://localhost:3000`.

## 📚 Documentation de l'API

La documentation interactive est disponible à : **http://localhost:3000/api-docs**

## 🏗️ Structure du projet

```
blog-api/
├── src/
│   ├── app.js                          # Application Express principale
│   ├── routes/
│   │   └── articles.js                 # Routes des articles
│   ├── controllers/
│   │   └── articleController.js        # Logique métier des articles
│   ├── models/
│   │   ├── database.js                 # Initialisation de la BD
│   │   └── article.js                  # Modèle et requêtes Article
│   └── middleware/
│       └── validation.js               # Middleware de validation
├── docs/
│   └── swagger.yaml                    # Documentation OpenAPI 3.0
├── package.json                        # Configuration npm
└── README.md                           # Ce fichier
```

## 📋 Endpoints disponibles

### GET /api/articles
Récupère tous les articles avec filtres optionnels.

**Paramètres de requête :**
- `categorie` (optionnel) - Filtrer par catégorie
- `auteur` (optionnel) - Filtrer par auteur
- `date` (optionnel) - Filtrer par date (YYYY-MM-DD)

**Exemple :**
```bash
curl "http://localhost:3000/api/articles?categorie=Tech&auteur=John"
```

### GET /api/articles/search?query=
Recherche des articles par titre ou contenu.

**Paramètres de requête :**
- `query` (requis) - Terme de recherche

**Exemple :**
```bash
curl "http://localhost:3000/api/articles/search?query=Node.js"
```

### GET /api/articles/:id
Récupère un article spécifique par son ID.

**Exemple :**
```bash
curl "http://localhost:3000/api/articles/1"
```

### POST /api/articles
Crée un nouvel article.

**Champs obligatoires :**
- `titre` - Titre de l'article
- `contenu` - Contenu de l'article
- `auteur` - Auteur de l'article

**Champs optionnels :**
- `date` - Date de l'article (par défaut : date du jour)
- `categorie` - Catégorie (par défaut : "Général")
- `tags` - Tableau de tags

**Exemple :**
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Introduction à Node.js",
    "contenu": "Node.js est un runtime...",
    "auteur": "Jean Dupont",
    "categorie": "Tech",
    "tags": ["javascript", "backend"]
  }'
```

### PUT /api/articles/:id
Met à jour un article existant.

**Champs modifiables :**
- `titre` - Nouveau titre
- `contenu` - Nouveau contenu
- `categorie` - Nouvelle catégorie
- `tags` - Nouveaux tags

**Exemple :**
```bash
curl -X PUT http://localhost:3000/api/articles/1 \
  -H "Content-Type: application/json" \
  -d '{
    "titre": "Titre mis à jour",
    "categorie": "Tutoriel"
  }'
```

### DELETE /api/articles/:id
Supprime un article.

**Exemple :**
```bash
curl -X DELETE http://localhost:3000/api/articles/1
```

## 🔒 Codes HTTP utilisés

- **200 OK** - Requête réussie
- **201 Created** - Ressource créée avec succès
- **400 Bad Request** - Données invalides ou paramètres manquants
- **404 Not Found** - Ressource non trouvée
- **500 Internal Server Error** - Erreur serveur

## 📝 Modèle Article

```javascript
{
  id: number,                    // Auto-généré
  titre: string (requis),        // Titre de l'article
  contenu: string (requis),      // Contenu de l'article
  auteur: string (requis),       // Auteur de l'article
  date: string (YYYY-MM-DD),     // Par défaut : date du jour
  categorie: string,             // Par défaut : "Général"
  tags: string[],                // Tableau de tags
  created_at: string (ISO 8601), // Horodatage de création
  updated_at: string (ISO 8601)  // Horodatage de mise à jour
}
```

## 🎯 Patterns utilisés

- **MVC (Model-View-Controller)** - Séparation des préoccupations
- **RESTful API** - Conventions d'API REST
- **Middleware** - Validation centralisée des entrées
- **CORS** - Gestion des requêtes cross-origin

## 📄 Licence

MIT

## 👨‍💻 Auteur

INF222 TAF1 Project

---

**Note :** La base de données SQLite est créée automatiquement au premier lancement du serveur dans le fichier `blog.db`.
