import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const MENU = [
  { libelle: 'Accueil', chemin: '/', exact: true },
  { libelle: 'Qui sommes-nous ?', chemin: '/qui-sommes-nous' },
  {
    libelle: 'Nos lieux de culte',
    sous: [
      { libelle: 'Montréal', chemin: '/lieux-de-culte/montreal' },
      { libelle: 'Québec', chemin: '/lieux-de-culte/quebec' },
      { libelle: 'Ottawa - Gatineau', chemin: '/lieux-de-culte/ottawa-gatineau' }
    ]
  },
  { libelle: 'Nos programmes', chemin: '/programmes' },
  { libelle: 'Enseignements', chemin: '/enseignements' },
  { libelle: 'Faire un don', chemin: '/faire-un-don' },
  { libelle: 'Faire un legs', chemin: '/faire-un-legs' },
  { libelle: 'Besoins de l’église', chemin: '/besoins' },
  { libelle: 'Nous joindre', chemin: '/nous-joindre' }
];

export default function Navbar() {
  const { membre, deconnexion } = useAuth();
  const navigate = useNavigate();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [sousOuvert, setSousOuvert] = useState(false);
  const [utilisateurOuvert, setUtilisateurOuvert] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const refEntete = useRef(null);

  useEffect(() => {
    function clicExterieur(e) {
      if (refEntete.current && !refEntete.current.contains(e.target)) {
        setSousOuvert(false);
        setUtilisateurOuvert(false);
      }
    }
    document.addEventListener('click', clicExterieur);
    return () => document.removeEventListener('click', clicExterieur);
  }, []);

  function fermerTout() {
    setMenuOuvert(false);
    setSousOuvert(false);
    setUtilisateurOuvert(false);
  }

  function quitter() {
    deconnexion();
    fermerTout();
    navigate('/');
  }

  return (
    <header className="entete" ref={refEntete}>
      <div className="conteneur entete-haut">
        <Link to="/" className="marque" onClick={fermerTout}>
          {logoOk && (
            <img
              src="/logo.png"
              alt="Logo de l’Église méthodiste du Canada"
              className="logo-img"
              onError={() => setLogoOk(false)}
            />
          )}
          <span className="marque-texte">EMCA<span>Soft</span></span>
        </Link>

        <div className="actions-entete">
          <button
            type="button"
            className="icone-utilisateur"
            aria-label="Mon compte"
            aria-expanded={utilisateurOuvert}
            onClick={() => {
              setUtilisateurOuvert(!utilisateurOuvert);
              setSousOuvert(false);
            }}
          >
            <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true">
              <circle cx="12" cy="8" r="4" fill="currentColor" />
              <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8z" fill="currentColor" />
            </svg>
          </button>

          <div className={`menu-utilisateur ${utilisateurOuvert ? 'ouvert' : ''}`}>
            {membre ? (
              <>
                <p className="salutation">Bonjour {membre.prenom}</p>
                <Link to="/tableau-de-bord" onClick={fermerTout}>Mon espace</Link>
                <button type="button" onClick={quitter}>Déconnexion</button>
              </>
            ) : (
              <>
                <Link to="/connexion" onClick={fermerTout}>Connexion</Link>
                <Link to="/inscription" onClick={fermerTout}>Inscription</Link>
              </>
            )}
          </div>

          <button
            type="button"
            className="burger"
            aria-label="Ouvrir ou fermer le menu"
            aria-expanded={menuOuvert}
            onClick={() => setMenuOuvert(!menuOuvert)}
          >
            {menuOuvert ? '✕' : '☰'}
          </button>
        </div>
      </div>

      <nav className={`menu ${menuOuvert ? 'ouvert' : ''}`} aria-label="Menu principal">
        {MENU.map((item) =>
          item.sous ? (
            <div key={item.libelle} className={`avec-sous ${sousOuvert ? 'ouvert' : ''}`}>
              <button
                type="button"
                className="lien-menu"
                aria-expanded={sousOuvert}
                onClick={() => {
                  setSousOuvert(!sousOuvert);
                  setUtilisateurOuvert(false);
                }}
              >
                {item.libelle} <span aria-hidden="true">▾</span>
              </button>
              <div className="sous-menu">
                {item.sous.map((s) => (
                  <NavLink key={s.chemin} to={s.chemin} onClick={fermerTout}>
                    {s.libelle}
                  </NavLink>
                ))}
              </div>
            </div>
          ) : (
            <NavLink
              key={item.chemin}
              to={item.chemin}
              end={item.exact}
              className="lien-menu"
              onClick={fermerTout}
            >
              {item.libelle}
            </NavLink>
          )
        )}
      </nav>
    </header>
  );
}