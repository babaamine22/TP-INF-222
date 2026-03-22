// Routes des articles
const express = require('express');
const router = express.Router();
const articleController = require('../controllers/articleController');
const { validateCreateArticle, validateUpdateArticle } = require('../middleware/validation');

// GET /api/articles - Récupérer tous les articles avec filtres optionnels
router.get('/', articleController.getAllArticles);

// GET /api/articles/search?query= - Rechercher des articles
// IMPORTANT: Cette route DOIT être déclarée AVANT la route /:id
router.get('/search', articleController.searchArticles);

// GET /api/articles/:id - Récupérer un article par ID
router.get('/:id', articleController.getArticleById);

// POST /api/articles - Créer un nouvel article
router.post('/', validateCreateArticle, articleController.createArticle);

// PUT /api/articles/:id - Mettre à jour un article
router.put('/:id', validateUpdateArticle, articleController.updateArticle);

// DELETE /api/articles/:id - Supprimer un article
router.delete('/:id', articleController.deleteArticle);

module.exports = router;
