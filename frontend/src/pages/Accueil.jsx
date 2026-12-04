import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Accueil() {
  const { membre } = useAuth();

  return (
    <>
      <section className="hero">
        <div className="conteneur">
          <p className="surtitre">Église méthodiste du Canada</p>
          <h1>Bienvenue sur EMCASoft</h1>
          <p className="intro">
            La plateforme de gestion de la communauté : membres, familles,
            groupes et cotisations, réunis en un seul endroit sécurisé.
          </p>
          <div className="actions">
            {membre ? (
              <Link to="/tableau-de-bord" className="bouton bouton-or">
                Accéder à mon espace
              </Link>
            ) : (
              <>
                <Link to="/inscription" className="bouton bouton-or">
                  Créer mon compte
                </Link>
                <Link to="/connexion" className="bouton bouton-contour">
                  Se connecter
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      <section className="conteneur section">
        <h2>Trois subdivisions, une seule communauté</h2>
        <div className="grille">
          <article className="carte">
            <h3>Montréal</h3>
            <p>Les membres et les activités de la région de Montréal.</p>
          </article>
          <article className="carte">
            <h3>Gatineau-Ottawa</h3>
            <p>Les membres et les activités de la région de Gatineau-Ottawa.</p>
          </article>
          <article className="carte">
            <h3>Québec</h3>
            <p>Les membres et les activités de la région de Québec.</p>
          </article>
        </div>
      </section>

      <section className="conteneur section">
        <h2>Votre espace personnel</h2>
        <div className="grille">
          <article className="carte">
            <h3>Ma fiche</h3>
            <p>Vos informations et celles de votre famille, à jour.</p>
          </article>
          <article className="carte">
            <h3>Mes cotisations</h3>
            <p>Le suivi de votre situation financière auprès de l’Église.</p>
          </article>
          <article className="carte">
            <h3>Ma communauté</h3>
            <p>Les groupes, la chorale et les informations de l’Église.</p>
          </article>
        </div>
      </section>
    </>
  );
}