// Contrôleur des articles - Logique métier
const Article = require('../models/article');

// Récupérer tous les articles avec filtres
const getAllArticles = (req, res) => {
  try {
    const filters = {
      categorie: req.query.categorie,
      auteur: req.query.auteur,
      date: req.query.date
    };

    // Supprimer les filtres non définis
    Object.keys(filters).forEach(key => 
      filters[key] === undefined && delete filters[key]
    );

    const articles = Article.getAllArticles(filters);
    res.status(200).json(articles);
  } catch (error) {
    console.error('Erreur lors de la récupération des articles:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la récupération des articles'
    });
  }
};

// Rechercher des articles
const searchArticles = (req, res) => {
  try {
    const query = req.query.query;

    if (!query || typeof query !== 'string' || query.trim() === '') {
      return res.status(400).json({
        erreur: 'Le paramètre query est obligatoire et doit être non-vide'
      });
    }

    const articles = Article.searchArticles(query);
    res.status(200).json(articles);
  } catch (error) {
    console.error('Erreur lors de la recherche:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la recherche'
    });
  }
};

// Récupérer un article par ID
const getArticleById = (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        erreur: 'L\'ID doit être un nombre valide'
      });
    }

    const article = Article.getArticleById(parseInt(id));

    if (!article) {
      return res.status(404).json({
        erreur: 'Article non trouvé'
      });
    }

    res.status(200).json(article);
  } catch (error) {
    console.error('Erreur lors de la récupération de l\'article:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la récupération de l\'article'
    });
  }
};

// Créer un nouvel article
const createArticle = (req, res) => {
  try {
    const article = Article.createArticle(req.body);

    res.status(201).json({
      message: 'Article créé avec succès',
      article
    });
  } catch (error) {
    console.error('Erreur lors de la création de l\'article:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la création de l\'article'
    });
  }
};

// Mettre à jour un article
const updateArticle = (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        erreur: 'L\'ID doit être un nombre valide'
      });
    }

    const existingArticle = Article.getArticleById(parseInt(id));

    if (!existingArticle) {
      return res.status(404).json({
        erreur: 'Article non trouvé'
      });
    }

    const article = Article.updateArticle(parseInt(id), req.body);

    res.status(200).json({
      message: 'Article mis à jour avec succès',
      article
    });
  } catch (error) {
    console.error('Erreur lors de la mise à jour de l\'article:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la mise à jour de l\'article'
    });
  }
};

// Supprimer un article
const deleteArticle = (req, res) => {
  try {
    const { id } = req.params;

    if (!id || isNaN(id)) {
      return res.status(400).json({
        erreur: 'L\'ID doit être un nombre valide'
      });
    }

    const existingArticle = Article.getArticleById(parseInt(id));

    if (!existingArticle) {
      return res.status(404).json({
        erreur: 'Article non trouvé'
      });
    }

    Article.deleteArticle(parseInt(id));

    res.status(200).json({
      message: 'Article supprimé avec succès',
      id: parseInt(id)
    });
  } catch (error) {
    console.error('Erreur lors de la suppression de l\'article:', error);
    res.status(500).json({
      erreur: 'Erreur serveur lors de la suppression de l\'article'
    });
  }
};

module.exports = {
  getAllArticles,
  searchArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
