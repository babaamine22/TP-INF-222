// Modèle Article - Requêtes de base de données
const { db } = require('./database');

// Récupérer tous les articles avec filtres optionnels
function getAllArticles(filters = {}) {
  let query = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (filters.categorie) {
    query += ' AND categorie = ?';
    params.push(filters.categorie);
  }

  if (filters.auteur) {
    query += ' AND auteur = ?';
    params.push(filters.auteur);
  }

  if (filters.date) {
    query += ' AND date = ?';
    params.push(filters.date);
  }

  query += ' ORDER BY id DESC';
  const stmt = db.prepare(query);
  const articles = stmt.all(...params);

  // Parser les tags JSON
  return articles.map(article => ({
    ...article,
    tags: JSON.parse(article.tags || '[]')
  }));
}

// Rechercher des articles par titre ou contenu
function searchArticles(query) {
  const stmt = db.prepare(`
    SELECT * FROM articles 
    WHERE titre LIKE ? OR contenu LIKE ?
    ORDER BY id DESC
  `);
  const searchTerm = `%${query}%`;
  const articles = stmt.all(searchTerm, searchTerm);

  return articles.map(article => ({
    ...article,
    tags: JSON.parse(article.tags || '[]')
  }));
}

// Récupérer un article par ID
function getArticleById(id) {
  const stmt = db.prepare('SELECT * FROM articles WHERE id = ?');
  const article = stmt.get(id);

  if (article) {
    article.tags = JSON.parse(article.tags || '[]');
  }

  return article;
}

// Créer un nouvel article
function createArticle(data) {
  const stmt = db.prepare(`
    INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(
    data.titre,
    data.contenu,
    data.auteur,
    data.date || new Date().toISOString().split('T')[0],
    data.categorie || 'Général',
    JSON.stringify(data.tags || [])
  );

  return getArticleById(result.lastInsertRowid);
}

// Mettre à jour un article
function updateArticle(id, data) {
  const article = getArticleById(id);
  if (!article) return null;

  const stmt = db.prepare(`
    UPDATE articles 
    SET titre = ?, contenu = ?, categorie = ?, tags = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `);

  stmt.run(
    data.titre !== undefined ? data.titre : article.titre,
    data.contenu !== undefined ? data.contenu : article.contenu,
    data.categorie !== undefined ? data.categorie : article.categorie,
    JSON.stringify(data.tags !== undefined ? data.tags : article.tags),
    id
  );

  return getArticleById(id);
}

// Supprimer un article
function deleteArticle(id) {
  const stmt = db.prepare('DELETE FROM articles WHERE id = ?');
  const result = stmt.run(id);
  return result.changes > 0;
}

module.exports = {
  getAllArticles,
  searchArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
