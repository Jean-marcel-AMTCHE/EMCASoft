const jwt = require('jsonwebtoken');
const Membre = require('../models/Membre');

async function verifierToken(req, res, next) {
  try {
    const [type, token] = (req.headers.authorization || '').split(' ');
    if (type !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Connexion requise.' });
    }
    const donnees = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });
    const membre = await Membre.findById(donnees.id);
    if (!membre || membre.statutCompte !== 'actif') {
      return res.status(401).json({ message: 'Session invalide. Reconnectez-vous.' });
    }
    req.membre = membre;
    next();
  } catch {
    return res.status(401).json({ message: 'Session expirée. Reconnectez-vous.' });
  }
}

function exigerRole(...roles) {
  return (req, res, next) => {
    if (!req.membre || !roles.includes(req.membre.role)) {
      return res.status(403).json({ message: 'Accès refusé.' });
    }
    next();
  };
}

module.exports = { verifierToken, exigerRole };