const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const CLE = 'emca_token';

export const getToken = () => localStorage.getItem(CLE);
export const setToken = (t) =>
  t ? localStorage.setItem(CLE, t) : localStorage.removeItem(CLE);

export async function api(chemin, { methode = 'GET', corps } = {}) {
  const entetes = { 'Content-Type': 'application/json' };
  const token = getToken();
  if (token) entetes.Authorization = `Bearer ${token}`;

  let reponse;
  try {
    reponse = await fetch(`${BASE}${chemin}`, {
      method: methode,
      headers: entetes,
      body: corps ? JSON.stringify(corps) : undefined
    });
  } catch {
    throw new Error('Impossible de joindre le serveur. Réessayez dans un instant.');
  }

  const data = await reponse.json().catch(() => ({}));
  if (!reponse.ok) {
    const erreur = new Error(data.message || 'Une erreur est survenue.');
    erreur.status = reponse.status;
    throw erreur;
  }
  return data;
}