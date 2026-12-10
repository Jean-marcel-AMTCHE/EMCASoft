import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import { PROVINCES, codePostalValide } from '../libelles';

const VIDE = {
  prenom: '', nom: '', email: '', telephone: '', eglise: '',
  ligne1: '', ligne2: '', ville: '', province: '', codePostal: '',
  motDePasse: '', confirmation: ''
};

export default function Inscription() {
  const [champs, setChamps] = useState(VIDE);
  const [erreur, setErreur] = useState('');
  const [succes, setSucces] = useState('');
  const [envoi, setEnvoi] = useState(false);

  const modifier = (e) => setChamps({ ...champs, [e.target.name]: e.target.value });
  const estUSA = champs.province === 'etats-unis';

  async function soumettre(e) {
    e.preventDefault();
    setErreur('');

    if (!champs.eglise) return setErreur('Veuillez choisir votre Église.');
    if (!champs.province) {
      return setErreur('Veuillez choisir la province ou le territoire de votre adresse.');
    }
    if (!codePostalValide(champs.province, champs.codePostal)) {
      return setErreur(
        estUSA ? 'Code ZIP invalide (exemple : 12345).' : 'Code postal invalide (exemple : H2X 1Y4).'
      );
    }
    if (champs.motDePasse.length < 8) {
      return setErreur('Le mot de passe doit contenir au moins 8 caractères.');
    }
    if (champs.motDePasse !== champs.confirmation) {
      return setErreur('Les deux mots de passe ne correspondent pas.');
    }

    setEnvoi(true);
    try {
      const { confirmation, ligne1, ligne2, ville, province, codePostal, ...reste } = champs;
      const data = await api('/api/auth/inscription', {
        methode: 'POST',
        corps: { ...reste, adresse: { ligne1, ligne2, ville, province, codePostal } }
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
      <form className="carte formulaire" onSubmit={soumettre}>
        <h1>Créer mon compte</h1>

        {erreur && <p className="alerte erreur" role="alert">{erreur}</p>}

        <div className="deux-colonnes">
          <label>Prénoms
            <input name="prenom" value={champs.prenom} onChange={modifier}
              autoComplete="given-name" maxLength={150} required />
            <small>Si vous avez plusieurs prénoms, indiquez-les tous.</small>
          </label>
          <label>Nom
            <input name="nom" value={champs.nom} onChange={modifier}
              autoComplete="family-name" maxLength={100} required />
          </label>
        </div>

        <label>Courriel
          <input type="email" name="email" value={champs.email} onChange={modifier}
            autoComplete="email" inputMode="email" required />
        </label>

        <label>Téléphone (facultatif)
          <input type="tel" name="telephone" value={champs.telephone}
            onChange={modifier} autoComplete="tel" inputMode="tel" maxLength={25} />
        </label>

        <label>Église
          <select name="eglise" value={champs.eglise} onChange={modifier} required>
            <option value="">Choisir…</option>
            {PROVINCES.map((p) => (
              <option key={p.valeur} value={p.valeur}>{p.libelle}</option>
            ))}
          </select>
        </label>

        <fieldset>
          <legend>Adresse</legend>

          <label>Adresse (numéro et rue)
            <input name="ligne1" value={champs.ligne1} onChange={modifier}
              autoComplete="address-line1" maxLength={120} required />
          </label>

          <label>Appartement, unité (facultatif)
            <input name="ligne2" value={champs.ligne2} onChange={modifier}
              autoComplete="address-line2" maxLength={60} />
          </label>

          <label>Ville
            <input name="ville" value={champs.ville} onChange={modifier}
              autoComplete="address-level2" maxLength={80} required />
          </label>

          <div className="deux-colonnes">
            <label>Province ou territoire
              <select name="province" value={champs.province} onChange={modifier}
                autoComplete="address-level1" required>
                <option value="">Choisir…</option>
                {PROVINCES.map((p) => (
                  <option key={p.valeur} value={p.valeur}>{p.libelle}</option>
                ))}
              </select>
            </label>

            <label>{estUSA ? 'Code ZIP' : 'Code postal'}
              <input name="codePostal" value={champs.codePostal} onChange={modifier}
                autoComplete="postal-code" autoCapitalize="characters" maxLength={10}
                placeholder={estUSA ? '12345' : 'H2X 1Y4'} required />
            </label>
          </div>
        </fieldset>

        <label>Mot de passe
          <input type="password" name="motDePasse" value={champs.motDePasse}
            onChange={modifier} autoComplete="new-password" maxLength={72} required />
          <small>8 caractères minimum. Préférez une phrase longue.</small>
        </label>

        <label>Confirmer le mot de passe
          <input type="password" name="confirmation" value={champs.confirmation}
            onChange={modifier} autoComplete="new-password" maxLength={72} required />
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