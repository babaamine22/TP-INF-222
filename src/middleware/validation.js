// Middleware de validation des entrées
const validateCreateArticle = (req, res, next) => {
  const { titre, contenu, auteur } = req.body;

  // Vérifier les champs obligatoires
  if (!titre || typeof titre !== 'string' || titre.trim() === '') {
    return res.status(400).json({
      erreur: 'Le titre est obligatoire et doit être non-vide'
    });
  }

  if (!contenu || typeof contenu !== 'string' || contenu.trim() === '') {
    return res.status(400).json({
      erreur: 'Le contenu est obligatoire et doit être non-vide'
    });
  }

  if (!auteur || typeof auteur !== 'string' || auteur.trim() === '') {
    return res.status(400).json({
      erreur: 'L\'auteur est obligatoire et doit être non-vide'
    });
  }

  // Valider les champs optionnels s'ils sont fournis
  if (req.body.date && typeof req.body.date !== 'string') {
    return res.status(400).json({
      erreur: 'La date doit être une chaîne de caractères'
    });
  }

  if (req.body.categorie && typeof req.body.categorie !== 'string') {
    return res.status(400).json({
      erreur: 'La catégorie doit être une chaîne de caractères'
    });
  }

  if (req.body.tags && !Array.isArray(req.body.tags)) {
    return res.status(400).json({
      erreur: 'Les tags doivent être un tableau'
    });
  }

  next();
};

const validateUpdateArticle = (req, res, next) => {
  const { titre, contenu, categorie, tags } = req.body;

  // Au moins un champ doit être fourni
  if (!titre && !contenu && !categorie && !tags) {
    return res.status(400).json({
      erreur: 'Au moins un champ à mettre à jour doit être fourni'
    });
  }

  // Valider les champs s'ils sont fournis
  if (titre !== undefined && (typeof titre !== 'string' || titre.trim() === '')) {
    return res.status(400).json({
      erreur: 'Le titre doit être une chaîne non-vide'
    });
  }

  if (contenu !== undefined && (typeof contenu !== 'string' || contenu.trim() === '')) {
    return res.status(400).json({
      erreur: 'Le contenu doit être une chaîne non-vide'
    });
  }

  if (categorie !== undefined && typeof categorie !== 'string') {
    return res.status(400).json({
      erreur: 'La catégorie doit être une chaîne de caractères'
    });
  }

  if (tags !== undefined && !Array.isArray(tags)) {
    return res.status(400).json({
      erreur: 'Les tags doivent être un tableau'
    });
  }

  next();
};

module.exports = {
  validateCreateArticle,
  validateUpdateArticle
};
