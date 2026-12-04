export const SUBDIVISIONS = [
  { valeur: 'montreal', libelle: 'Montréal' },
  { valeur: 'gatineau-ottawa', libelle: 'Gatineau-Ottawa' },
  { valeur: 'quebec', libelle: 'Québec' }
];

export const libelleSubdivision = (v) =>
  SUBDIVISIONS.find((s) => s.valeur === v)?.libelle || v;

export const LIBELLES_ROLES = {
  membre: 'Membre',
  tresorier: 'Trésorier',
  pasteur: 'Pasteur',
  admin: 'Administrateur'
};