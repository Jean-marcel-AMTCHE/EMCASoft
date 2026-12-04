import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { SUBDIVISIONS } from '../libelles';

const VIDE = {
  prenom: '', nom: '', email: '', telephone: '',
  subdivision: '', motDePasse: '', confirmation: ''
};

export default function Inscription() {
  const [champs, setChamps] = useState(VIDE);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const modifier = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    if (champs.motDePasse.length < 8) {
      return setErreur('Le mot de passe doit contenir au moins 8 caractères.');
    }
    if (champs.motDePasse !== champs.confirmation) {
      return setErreur('Les deux mots de passe ne correspondent pas.');
    }
    if (!champs.subdivision) {
      return setErreur('Veuillez choisir votre subdivision.');
    }
    setEnvoi(true);
    try {
      const { confirmation, ...donnees } = champs;
      const data = await api('/api/auth/inscription', {
        methode: 'POST',
        corps: donnees
      });
      setSucces(data.message);
      setChamps(VIDE);
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  if (succes) {
    return (
      <div className="conteneur page-formulaire">
        <div className="carte formulaire">
          <h1>Inscription reçue</h1>
          <p className="alerte succes">{succes}</p>
          <p>Vous pourrez vous connecter dès que votre compte sera validé.</p>
          <Link to="/" className="bouton bouton-plein">Retour à l’accueil</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="conteneur page-formulaire">
      <form className="carte formulaire" onSubmit={soumettre} noValidate>
        <h1>Créer mon compte</h1>

        {erreur && <p className="alerte erreur" role="alert">{erreur}</p>}

        <div className="deux-colonnes">
          <label>Prénom
            <input name="prenom" value={champs.prenom} onChange={modifier}
              autoComplete="given-name" required />
          </label>
          <label>Nom
            <input name="nom" value={champs.nom} onChange={modifier}
              autoComplete="family-name" required />
          </label>
        </div>

        <label>Courriel
          <input type="email" name="email" value={champs.email} onChange={modifier}
            autoComplete="email" inputMode="email" required />
        </label>

        <label>Téléphone (facultatif)
          <input type="tel" name="telephone" value={champs.telephone}
            onChange={modifier} autoComplete="tel" inputMode="tel" />
        </label>

        <label>Subdivision
          <select name="subdivision" value={champs.subdivision} onChange={modifier} required>
            <option value="">Choisir…</option>
            {SUBDIVISIONS.map((s) => (
              <option key={s.valeur} value={s.valeur}>{s.libelle}</option>
            ))}
          </select>
        </label>

        <label>Mot de passe
          <input type="password" name="motDePasse" value={champs.motDePasse}
            onChange={modifier} autoComplete="new-password" required />
          <small>8 caractères minimum. Préférez une phrase longue.</small>
        </label>

        <label>Confirmer le mot de passe
          <input type="password" name="confirmation" value={champs.confirmation}
            onChange={modifier} autoComplete="new-password" required />
        </label>

        <button className="bouton bouton-plein" disabled={envoi}>
          {envoi ? 'Veuillez patienter…' : 'Créer mon compte'}
        </button>
        {envoi && (
          <small className="note">
            Le premier chargement peut prendre jusqu’à une minute.
          </small>
        )}

        <p className="centre">
          Déjà inscrit ? <Link to="/connexion">Se connecter</Link>
        </p>
      </form>
    </div>
  );
}