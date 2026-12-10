import { useAuth } from '../context/AuthContext';
import { LIBELLES_ROLES, libelleProvince } from '../libelles';

export default function TableauDeBord() {
  const { membre } = useAuth();

  return (
    <div className="conteneur section">
      <h1>Bonjour {membre.prenom} 👋</h1>
      <p>Bienvenue dans votre espace EMCASoft.</p>

      <div className="grille">
        <article className="carte">
          <h3>Mon profil</h3>
          <p><strong>{membre.prenom} {membre.nom}</strong></p>
          <p>{membre.email}</p>
        </article>
        <article className="carte">
          <h3>Mon rôle</h3>
          <p>{LIBELLES_ROLES[membre.role] || membre.role}</p>
        </article>
        <article className="carte">
          <h3>Mon Église</h3>
          <p>{membre.eglise ? libelleProvince(membre.eglise) : 'Non renseignée'}</p>
        </article>
      </div>
    </div>
  );
}