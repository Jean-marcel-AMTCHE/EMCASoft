require('dotenv').config();
const readline = require('readline');
const mongoose = require('mongoose');
const Membre = require('../models/Membre');

function poser(question) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    rl.question(question, (reponse) => {
      rl.close();
      resolve(reponse.trim());
    });
  });
}

async function main() {
  await mongoose.connect(process.env.MONGO_URI);

  const email = (await poser('Courriel du compte : ')).toLowerCase();
  const membre = await Membre.findOne({ email });
  if (!membre) throw new Error('Aucun compte avec ce courriel.');

  console.log(`Compte : ${membre.prenom} ${membre.nom} | rôle : ${membre.role} | statut : ${membre.statutCompte}`);
  console.log('1 = Valider (compte actif)');
  console.log('2 = Valider et nommer administrateur');
  console.log('3 = Suspendre');
  const choix = await poser('Votre choix (1, 2 ou 3) : ');

  let modifs;
  if (choix === '1') modifs = { statutCompte: 'actif' };
    else if (choix === '2') {
    const nbAdmins = await Membre.countDocuments({ role: 'admin' });
    if (membre.role !== 'admin' && nbAdmins >= 2) {
      throw new Error('Il y a déjà deux administrateurs principaux.');
    }
    modifs = { statutCompte: 'actif', role: 'admin' };
  }
  else if (choix === '3') modifs = { statutCompte: 'suspendu' };
  else throw new Error('Choix invalide.');

  await Membre.updateOne({ email }, { $set: modifs });
  console.log('Compte mis à jour.');
}

main()
  .catch((err) => console.error('Erreur :', err.message))
  .finally(() => mongoose.disconnect());