import { Link } from 'react-router-dom';
import ImageLogo from './ImageLogo';
import { NOM_EGLISE, DEVISE, CONTACT } from '../config';

export default function Footer() {
  return (
    <footer className="pied">
      <div className="conteneur pied-grille">
        <div>
          <ImageLogo className="logo-pied" alt="" />
          <strong>{NOM_EGLISE}</strong>
          <p>{DEVISE}</p>
        </div>

        <div>
          <h4>Navigation</h4>
          <Link to="/">Accueil</Link>
          <Link to="/qui-sommes-nous">Qui sommes-nous ?</Link>
          <Link to="/programmes">Nos programmes</Link>
          <Link to="/enseignements">Enseignements</Link>
          <Link to="/besoins">Besoins de l’église</Link>
        </div>

        <div>
          <h4>Nos lieux de culte</h4>
          <Link to="/lieux-de-culte/montreal">Montréal</Link>
          <Link to="/lieux-de-culte/quebec">Québec</Link>
          <Link to="/lieux-de-culte/ottawa-gatineau">Ottawa - Gatineau</Link>
        </div>

        <div>
          <h4>Nous joindre</h4>
          <p>{CONTACT.adresse}</p>
          <p>{CONTACT.courriel}</p>
          <p>{CONTACT.telephone}</p>
          <Link to="/faire-un-don">Faire un don</Link>
        </div>
      </div>

      <div className="pied-bas">
        <div className="conteneur">
          © {new Date().getFullYear()} {NOM_EGLISE} · Tous droits réservés
        </div>
      </div>
    </footer>
  );
}