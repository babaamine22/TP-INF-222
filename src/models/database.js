// Gestion de la base de données SQLite
const Database = require('better-sqlite3');
const path = require('path');

// Initialiser la base de données
const dbPath = path.join(__dirname, '../../blog.db');
const db = new Database(dbPath);

// Activer les clés étrangères
db.pragma('foreign_keys = ON');

// Créer la table articles si elle n'existe pas
function initializeDatabase() {
  db.exec(`
    CREATE TABLE IF NOT EXISTS articles (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      titre TEXT NOT NULL,
      contenu TEXT NOT NULL,
      auteur TEXT NOT NULL,
      date TEXT DEFAULT CURRENT_DATE,
      categorie TEXT DEFAULT 'Général',
      tags TEXT DEFAULT '[]',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);
  console.log('✓ Base de données initialisée');
}

module.exports = {
  db,
  initializeDatabase
};
