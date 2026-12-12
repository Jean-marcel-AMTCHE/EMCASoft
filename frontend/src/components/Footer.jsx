import { NOM_EGLISE } from '../config';

export default function Footer() {
  return (
    <footer className="pied-simple">
      <p>© {new Date().getFullYear()} {NOM_EGLISE} - Tous droits réservés</p>
    </footer>
  );
}