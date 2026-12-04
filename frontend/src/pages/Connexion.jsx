import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Connexion() {
  const { membre, connexion } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');
  const [envoi, setEnvoi] = useState(false);

  if (membre) return <Navigate to="/tableau-de-bord" replace />;

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');
    setEnvoi(true);
    try {
      await connexion(email, motDePasse);
      navigate('/tableau-de-bord');
    } catch (err) {
      setErreur(err.message);
    } finally {
      setEnvoi(false);
    }
  }

  return (
    <div className="conteneur page-formulaire">
      <form className="carte formulaire" onSubmit={soumettre}>
        <h1>Connexion</h1>

        {erreur && <p className="alerte erreur" role="alert">{erreur}</p>}

        <label>Courriel
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            autoComplete="email" inputMode="email" required />
        </label>

        <label>Mot de passe
          <input type="password" value={motDePasse}
            onChange={(e) => setMotDePasse(e.target.value)}
            autoComplete="current-password" required />
        </label>

        <button className="bouton bouton-plein" disabled={envoi}>
          {envoi ? 'Veuillez patienter…' : 'Se connecter'}
        </button>
        {envoi && (
          <small className="note">
            Le premier chargement peut prendre jusqu’à une minute.
          </small>
        )}

        <p className="centre">
          Pas encore de compte ? <Link to="/inscription">S’inscrire</Link>
        </p>
      </form>
    </div>
  );
}