export const PROVINCES = [
  { valeur: 'alberta', libelle: 'Alberta' },
  { valeur: 'colombie-britannique', libelle: 'Colombie-Britannique' },
  { valeur: 'etats-unis', libelle: 'États-Unis' },
  { valeur: 'ile-du-prince-edouard', libelle: 'Île-du-Prince-Édouard' },
  { valeur: 'manitoba', libelle: 'Manitoba' },
  { valeur: 'nouveau-brunswick', libelle: 'Nouveau-Brunswick' },
  { valeur: 'nouvelle-ecosse', libelle: 'Nouvelle-Écosse' },
  { valeur: 'nunavut', libelle: 'Nunavut' },
  { valeur: 'ontario', libelle: 'Ontario' },
  { valeur: 'quebec', libelle: 'Québec' },
  { valeur: 'saskatchewan', libelle: 'Saskatchewan' },
  { valeur: 'terre-neuve-et-labrador', libelle: 'Terre-Neuve-et-Labrador' },
  { valeur: 'territoires-du-nord-ouest', libelle: 'Territoires du Nord-Ouest' },
  { valeur: 'yukon', libelle: 'Yukon' }
];

export const libelleProvince = (v) =>
  PROVINCES.find((p) => p.valeur === v)?.libelle || v;

export const LIBELLES_ROLES = {
  membre: 'Membre',
  tresorier: 'Trésorier',
  pasteur: 'Pasteur',
  admin: 'Administrateur'
};

const CP_CANADA = /^[ABCEGHJKLMNPRSTVXY]\d[ABCEGHJKLMNPRSTVWXYZ] ?\d[ABCEGHJKLMNPRSTVWXYZ]\d$/i;
const CP_USA = /^\d{5}(-\d{4})?$/;

export function codePostalValide(province, valeur) {
  const cp = (valeur || '').trim();
  return province === 'etats-unis' ? CP_USA.test(cp) : CP_CANADA.test(cp);
}