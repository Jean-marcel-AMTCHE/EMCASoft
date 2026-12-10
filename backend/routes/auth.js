const express = require('express');
const jwt = require('jsonwebtoken');
const rateLimit = require('express-rate-limit');
const Membre = require('../models/Membre');
const { PROVINCES } = require('../config/provinces');
const { verifierToken } = require('../middleware/auth');

const router = express.Router();

const CP_CANADA = /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ] ?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/;
const CP_USA = /^\d{5}(-\d{4})?$/;

const texte = (v, max) =>
  typeof v === 'string' && v.trim().length > 0 && v.trim().length <= max;
const emailValide = (e) =>
  typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

function normaliserCodePostal(province, valeur) {
  if (typeof valeur !== 'string') return null;
  const cp = valeur.trim().toUpperCase();
  if (province === 'etats-unis') return CP_USA.test(cp) ? cp : null;
  if (!CP_CANADA.test(cp)) return null;
  return cp.replace(/\s/g, '').replace(/^(.{3})(.{3})$/, '$1 $2');
}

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
    const { prenom, nom, email, telephone, motDePasse, eglise, adresse } = req.body;
    const a = adresse && typeof adresse === 'object' ? adresse : {};
    const erreur = (message) => res.status(400).json({ message });

    if (!texte(prenom, 150) || !texte(nom, 100)) {
      return erreur('Prénoms et nom obligatoires.');
    }
    if (!emailValide(email)) return erreur('Courriel invalide.');
    if (typeof motDePasse !== 'string' || motDePasse.length < 8 || motDePasse.length > 72) {
      return erreur('Le mot de passe doit contenir entre 8 et 72 caractères.');
    }
    if (!PROVINCES.includes(eglise)) return erreur('Église invalide.');
    if (telephone && (typeof telephone !== 'string' || !/^[0-9+()\-.\s]{7,25}$/.test(telephone))) {
      return erreur('Numéro de téléphone invalide.');
    }
    if (!texte(a.ligne1, 120)) return erreur('Adresse obligatoire.');
    if (a.ligne2 && !texte(a.ligne2, 60)) return erreur('Appartement ou unité invalide.');
    if (!texte(a.ville, 80)) return erreur('Ville obligatoire.');
    if (!PROVINCES.includes(a.province)) return erreur('Province ou territoire invalide.');
    const codePostal = normaliserCodePostal(a.province, a.codePostal);
    if (!codePostal) return erreur('Code postal invalide.');

    if (await Membre.findOne({ email: email.toLowerCase() })) {
      return res.status(409).json({ message: 'Cette adresse courriel est déjà utilisée.' });
    }

    // Rôle et statut sont imposés par le serveur: jamais lus depuis la requête
    await Membre.create({
      prenom: prenom.trim(),
      nom: nom.trim(),
      email,
      motDePasse,
      eglise,
      telephone: telephone ? telephone.trim() : undefined,
      adresse: {
        ligne1: a.ligne1.trim(),
        ligne2: a.ligne2 ? a.ligne2.trim() : undefined,
        ville: a.ville.trim(),
        province: a.province,
        codePostal
      }
    });

    res.status(201).json({
      message: 'Inscription reçue. Votre compte sera activé par un administrateur.'
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Cette adresse courriel est déjà utilisée.' });
    }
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
      { id: membre._id, role: membre.role },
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
        eglise: membre.eglise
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
      eglise: m.eglise,
      statutCompte: m.statutCompte
    }
  });
});

module.exports = router;