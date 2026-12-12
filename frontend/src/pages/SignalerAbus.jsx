import { SIGNALEMENT } from '../config';

export default function SignalerAbus() {
  return (
    <>
      <section className="bandeau-page">
        <div className="conteneur">
          <h1>Signaler un abus</h1>
        </div>
      </section>

      <section className="conteneur section">
        <p className="alerte erreur espace-bas" role="note">
          Danger immédiat ? Composez le 911.
        </p>

        <div className="grille deux-cartes espace-bas">
          <article className="carte" id="victime">
            <h2>Je suis victime d’un abus</h2>
            <p>
              [Expliquez ici ce que la personne peut faire, comment elle sera écoutée
              et accompagnée. Texte à remplacer.]
            </p>
          </article>
          <article className="carte" id="temoin">
            <h2>Je suis témoin d’un abus</h2>
            <p>
              [Expliquez ici comment signaler ce que l’on a vu ou entendu.
              Texte à remplacer.]
            </p>
          </article>
        </div>

        <div className="carte">
          <h2>Nous joindre</h2>
          <p>{SIGNALEMENT.courriel}</p>
          <p>{SIGNALEMENT.telephone}</p>
        </div>
      </section>
    </>
  );
}