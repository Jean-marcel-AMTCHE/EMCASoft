import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { membre, deconnexion } = useAuth();
  const [ouvert, setOuvert] = useState(false);
  const navigate = useNavigate();

  const fermer = () => setOuvert(false);

  function quitter() {
    deconnexion();
    fermer();
    navigate('/');
  }

  return (
    <header className="barre">
      <div className="conteneur barre-interne">
        <Link to="/" className="logo" onClick={fermer}>
          EMCA<span>Soft</span>
        </Link>

        <button
          className="burger"
          aria-label="Ouvrir ou fermer le menu"
          aria-expanded={ouvert}
          onClick={() => setOuvert(!ouvert)}
        >
          {ouvert ? '✕' : '☰'}
        </button>

        <nav className={`menu ${ouvert ? 'ouvert' : ''}`}>
          <NavLink to="/" end onClick={fermer}>Accueil</NavLink>
          {membre ? (
            <>
              <NavLink to="/tableau-de-bord" onClick={fermer}>Mon espace</NavLink>
              <button type="button" onClick={quitter}>Déconnexion</button>
            </>
          ) : (
            <>
              <NavLink to="/connexion" onClick={fermer}>Connexion</NavLink>
              <NavLink to="/inscription" className="lien-or" onClick={fermer}>
                Inscription
              </NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}