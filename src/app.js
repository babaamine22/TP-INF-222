// Application Express principale
const express = require('express');
const cors = require('cors');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');
const path = require('path');

const { initializeDatabase } = require('./models/database');
const articlesRoutes = require('./routes/articles');

const app = express();
const PORT = process.env.PORT || 3000;

// Initialiser la base de données
initializeDatabase();

// Middleware
app.use(cors());
app.use(express.json());

// Charger la documentation Swagger
const swaggerPath = path.join(__dirname, '../docs/swagger.yaml');
const swaggerDocument = YAML.load(swaggerPath);

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Routes
app.use('/api/articles', articlesRoutes);

// Route de base
app.get('/', (req, res) => {
  res.json({
    message: 'Bienvenue sur l\'API Blog',
    version: '1.0.0',
    docs: 'http://localhost:3000/api-docs'
  });
});

// Gestion des erreurs 404
app.use((req, res) => {
  res.status(404).json({
    erreur: 'Endpoint non trouvé',
    path: req.path
  });
});

// Démarrer le serveur
app.listen(PORT, () => {
  console.log(`✓ Serveur démarré sur http://localhost:${PORT}`);
  console.log(`✓ Documentation Swagger: http://localhost:${PORT}/api-docs`);
});
