import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LOGO, LIEN_DIRECT } from '../config';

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
  {
    libelle: 'Nos programmes',
    sous: [
      { libelle: 'Activités', chemin: '/programmes/activites' },
      { libelle: 'Enseignements', chemin: '/programmes/enseignements' }
    ]
  },
  {
    libelle: 'Don & legs',
    sous: [
      { libelle: 'Faire un don', chemin: '/faire-un-don' },
      { libelle: 'Faire un legs', chemin: '/faire-un-legs' }
    ]
  },
  { libelle: 'Besoins de l’église', chemin: '/besoins' },
  { libelle: 'Nous joindre', chemin: '/nous-joindre' }
];

function BoutonDirect({ onClick }) {
  const contenu = (
    <>
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <rect x="2" y="6" width="13" height="12" rx="2" fill="currentColor" />
        <path d="M17 10l5-3v10l-5-3z" fill="currentColor" />
      </svg>
      <span>En direct</span>
    </>
  );

  if (LIEN_DIRECT) {
    return (
      <a href={LIEN_DIRECT} className="bouton-direct" target="_blank" rel="noopener noreferrer">
        {contenu}
      </a>
    );
  }
  return (
    <Link to="/en-direct" className="bouton-direct" onClick={onClick}>
      {contenu}
    </Link>
  );
}

export default function Navbar() {
  const { membre, deconnexion } = useAuth();
  const navigate = useNavigate();
  const [menuOuvert, setMenuOuvert] = useState(false);
  const [sousOuvert, setSousOuvert] = useState(null);
  const [utilisateurOuvert, setUtilisateurOuvert] = useState(false);
  const [logoOk, setLogoOk] = useState(true);
  const refEntete = useRef(null);
    const [compact, setCompact] = useState(false);

  useEffect(() => {
    function surDefilement() {
      const y = window.scrollY;
      // Deux seuils différents pour éviter que l'en-tête clignote
      setCompact((actuel) => (actuel ? y > 20 : y > 80));
    }
    window.addEventListener('scroll', surDefilement, { passive: true });
    return () => window.removeEventListener('scroll', surDefilement);
  }, []);

  useEffect(() => {
    function clicExterieur(e) {
      if (refEntete.current && !refEntete.current.contains(e.target)) {
        setSousOuvert(null);
        setUtilisateurOuvert(false);
      }
    }
    document.addEventListener('click', clicExterieur);
    return () => document.removeEventListener('click', clicExterieur);
  }, []);

  function fermerTout() {
    setMenuOuvert(false);
    setSousOuvert(null);
    setUtilisateurOuvert(false);
  }

  function quitter() {
    deconnexion();
    fermerTout();
    navigate('/');
  }

  return (
    <header className={`entete${compact ? ' compact' : ''}`} ref={refEntete}>
      <div className="conteneur-large entete-grille">
        <Link to="/" className="marque" onClick={fermerTout} aria-label="Accueil">
          {logoOk ? (
            <img
              src={LOGO}
              alt="Logo de l’Église méthodiste du Canada"
              className="logo-img"
              onError={() => setLogoOk(false)}
            />
          ) : (
            <span className="marque-texte">EMCA<span>Soft</span></span>
          )}
        </Link>

        <nav className={`menu ${menuOuvert ? 'ouvert' : ''}`} aria-label="Menu principal">
          {MENU.map((item) =>
            item.sous ? (
              <div
                key={item.libelle}
                className={`avec-sous ${sousOuvert === item.libelle ? 'ouvert' : ''}`}
              >
                <button
                  type="button"
                  className="lien-menu"
                  aria-expanded={sousOuvert === item.libelle}
                  onClick={() => {
                    setSousOuvert(sousOuvert === item.libelle ? null : item.libelle);
                    setUtilisateurOuvert(false);
                  }}
                >
                  {item.libelle}
                  <span className="fleche" aria-hidden="true" />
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

        <div className="actions-entete">
          <BoutonDirect onClick={fermerTout} />

          <button
            type="button"
            className="icone-utilisateur"
            aria-label="Mon compte"
            aria-expanded={utilisateurOuvert}
            onClick={() => {
              setUtilisateurOuvert(!utilisateurOuvert);
              setSousOuvert(null);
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
                        {menuOuvert ? (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}