const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { PROVINCES } = require('../config/provinces');

const membreSchema = new mongoose.Schema({
  nom: { type: String, required: true, trim: true, maxlength: 100 },
  prenom: { type: String, required: true, trim: true, maxlength: 150 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  motDePasse: { type: String, required: true, minlength: 8, select: false },
  telephone: { type: String, trim: true, maxlength: 25 },
  dateNaissance: Date,
  sexe: { type: String, enum: ['homme', 'femme'] },

  eglise: { type: String, enum: PROVINCES },
  adresse: {
    ligne1: { type: String, trim: true, maxlength: 120 },
    ligne2: { type: String, trim: true, maxlength: 60 },
    ville: { type: String, trim: true, maxlength: 80 },
    province: { type: String, enum: PROVINCES },
    codePostal: { type: String, trim: true, uppercase: true, maxlength: 10 }
  },

  // Ancien champ, conservé pour les comptes existants
  subdivision: { type: String, enum: ['montreal', 'gatineau-ottawa', 'quebec'] },

  role: {
    type: String,
    enum: ['membre', 'tresorier', 'pasteur', 'admin'],
    default: 'membre'
  },
  groupes: [{
    type: String,
    enum: ['membre-simple', 'pasteur', 'predicateur', 'choriste', 'tresorier']
  }],
  baptise: { type: Boolean, default: false },
  dateBapteme: Date,
  statutCompte: {
    type: String,
    enum: ['en_attente', 'actif', 'suspendu'],
    default: 'en_attente'
  },
  parent: { type: mongoose.Schema.Types.ObjectId, ref: 'Membre' }
}, { timestamps: true });

membreSchema.pre('save', async function () {
  if (!this.isModified('motDePasse')) return;
  this.motDePasse = await bcrypt.hash(this.motDePasse, 12);
});

membreSchema.methods.verifierMotDePasse = function (motDePasseSaisi) {
  return bcrypt.compare(motDePasseSaisi, this.motDePasse);
};

module.exports = mongoose.model('Membre', membreSchema);