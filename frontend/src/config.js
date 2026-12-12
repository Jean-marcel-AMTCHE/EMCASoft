export const LOGO = '/logo.PNG';
export const NOM_EGLISE = 'Église méthodiste du Canada';
export const DEVISE = 'Rassembler · Intégrer · Sanctifier';

// Laisse vide ('') pour masquer la barre d'annonce
export const ANNONCE = 'Bienvenue sur le nouveau site de l’Église méthodiste du Canada.';

// Adresse de la diffusion en direct (YouTube, Facebook…).
// Si elle est vide, le bouton ouvre la page /en-direct du site.
export const LIEN_DIRECT = '';

// Grande affiche de l'accueil
export const IMAGE_AFFICHE = '/images/affiche.jpeg';
export const TITRE_AFFICHE = ['Église', 'Méthodiste', 'du Canada'];
export const TEXTE_AFFICHE =
  'Rassembler, intégrer, sanctifier. [Votre phrase d’accueil sera placée ici.]';

// Images de la page d'accueil (dossier frontend/public/images/)
export const IMAGES = {
  pasteur: '/images/pasteur.png',
  enseignements: '/images/enseignements.jpg',
  femmes: '/images/femmes.jpg',
  hommes: '/images/hommes.jpg',
  jeunes: '/images/jeunes.jpg',
  enfants: '/images/enfants.jpg',
  don: '/images/don.jpg',
  legs: '/images/legs.jpg',
  besoins: '/images/besoins.jpg'
};

export const CONTACT = {
  adresse: '[Adresse de l’Église]',
  courriel: '[courriel@exemple.org]',
  telephone: '[Téléphone]'
};

// Section « Signalons les abus » (accueil) et page /signaler-un-abus
// Mets false pour masquer la section tant que le canal de signalement n'est pas prêt.
export const SIGNALEMENT_ACTIF = true;
export const SIGNALEMENT = {
  image: '/images/signalement.png',
  courriel: '[Courriel confidentiel de signalement]',
  telephone: '[Téléphone de signalement]'
};