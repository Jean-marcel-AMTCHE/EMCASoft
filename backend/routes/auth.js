const express = require('express');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const Membre = require('../models/Membre');
const { verifierToken } = require('../middleware/auth');

const router = express.Router();

const SUBDIVISIONS = ['montreal', 'gatineau-ottawa', 'quebec'];
const emailValide = (e) =>
  typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

const limiteurConnexion = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop de tentatives. Réessayez dans 15 minutes.' }
});

const limiteurInscription = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Trop d’inscriptions. Réessayez plus tard.' }
});

router.post('/inscription', limiteurInscription, async (req, res) => {
  try {
    const { nom, prenom, email, motDePasse, subdivision, telephone } = req.body;

    if (typeof nom !== 'string' || !nom.trim() ||
        typeof prenom !== 'string' || !prenom.trim()) {
      return res.status(400).json({ message: 'Nom et prénom obligatoires.' });
    }
    if (!emailValide(email)) {
      return res.status(400).json({ message: 'Courriel invalide.' });
    }
    if (typeof motDePasse !== 'string' || motDePasse.length < 8) {
      return res.status(400).json({ message: 'Le mot de passe doit contenir au moins 8 caractères.' });
    }
    if (!SUBDIVISIONS.includes(subdivision)) {
      return res.status(400).json({ message: 'Subdivision invalide.' });
    }

    const existe = await Membre.findOne({ email: email.toLowerCase() });
    if (existe) {
      return res.status(409).json({ message: 'Cette adresse courriel est déjà utilisée.' });
    }

    // Seuls ces champs sont acceptés: rôle et statut sont imposés par le serveur
    await Membre.create({
      nom, prenom, email, motDePasse, subdivision,
      telephone: typeof telephone === 'string' ? telephone : undefined
    });

    res.status(201).json({
      message: 'Inscription reçue. Votre compte sera activé par un administrateur.'
    });
  } catch (err) {
    console.error('Erreur inscription :', err.message);
    res.status(500).json({ message: 'Erreur du serveur.' });
  }
});

router.post('/connexion', limiteurConnexion, async (req, res) => {
  try {
    const { email, motDePasse } = req.body;
    if (!emailValide(email) || typeof motDePasse !== 'string') {
      return res.status(400).json({ message: 'Courriel et mot de passe requis.' });
    }

    const membre = await Membre.findOne({ email: email.toLowerCase() })
      .select('+motDePasse');
    const motDePasseOk = membre && await membre.verifierMotDePasse(motDePasse);

    if (!motDePasseOk) {
      return res.status(401).json({ message: 'Courriel ou mot de passe incorrect.' });
    }
    if (membre.statutCompte === 'en_attente') {
      return res.status(403).json({ message: 'Votre compte est en attente de validation par un administrateur.' });
    }
    if (membre.statutCompte === 'suspendu') {
      return res.status(403).json({ message: 'Votre compte est suspendu.' });
    }

    const token = jwt.sign(
      { id: membre._id, role: membre.role, subdivision: membre.subdivision },
      process.env.JWT_SECRET,
      { expiresIn: '8h' }
    );

    res.json({
      token,
      membre: {
        id: membre._id,
        nom: membre.nom,
        prenom: membre.prenom,
        email: membre.email,
        role: membre.role,
        subdivision: membre.subdivision
      }
    });
  } catch (err) {
    console.error('Erreur connexion :', err.message);
    res.status(500).json({ message: 'Erreur du serveur.' });
  }
});

router.get('/moi', verifierToken, (req, res) => {
  const m = req.membre;
  res.json({
    membre: {
      id: m._id,
      nom: m.nom,
      prenom: m.prenom,
      email: m.email,
      role: m.role,
      subdivision: m.subdivision,
      statutCompte: m.statutCompte
    }
  });
});

module.exports = router;