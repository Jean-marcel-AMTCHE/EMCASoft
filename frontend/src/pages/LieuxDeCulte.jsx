import { Link } from 'react-router-dom';

const LIEUX = [
  { nom: 'Montréal', chemin: '/lieux-de-culte/montreal' },
  { nom: 'Québec', chemin: '/lieux-de-culte/quebec' },
  { nom: 'Ottawa - Gatineau', chemin: '/lieux-de-culte/ottawa-gatineau' }
];

export default function LieuxDeCulte() {
  return (
    <>
      <section className="bandeau-page">
        <div className="conteneur">
          <h1>Nos lieux de culte</h1>
        </div>
      </section>
      <section className="conteneur section">
        <div className="grille">
          {LIEUX.map((lieu) => (
            <article className="carte" key={lieu.chemin}>
              <h3>{lieu.nom}</h3>
              <p>Découvrez nos lieux de culte de cette région.</p>
              <Link to={lieu.chemin} className="bouton bouton-plein">Voir</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}