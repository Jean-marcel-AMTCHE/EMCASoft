import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Apparition from '../components/Apparition';
import IconeLigne from '../components/IconeLigne';
import { IMAGE_AFFICHE, TITRE_AFFICHE, TEXTE_AFFICHE } from '../config';

// Section sombre sous l'affiche (textes fixes, sans animation).
// Pour remplacer une icône par ton image: ajoute  image: '/images/ton-image.png'
const NUIT = [
  {
    icone: 'temoignage',
    titre: 'Témoignages',
    texte: 'Découvrez les histoires de ceux dont la vie a été transformée par la foi.',
    lien: '/temoignages'
  },
  {
    icone: 'formation',
    titre: 'Nos formations',
    texte: 'Des parcours pour approfondir votre foi et grandir à votre rythme.',
    lien: '/programmes/enseignements'
  },
  {
    icone: 'famille',
    titre: 'Nos familles',
    texte: 'Chaque semaine, des moments de partage, de prière et de communion fraternelle.',
    lien: '/programmes/activites'
  },
  {
    icone: 'service',
    titre: 'Nos services',
    texte: 'Des équipes et des ressources pour prendre soin de vous et vous accompagner.',
    lien: '/nous-joindre'
  }
];



const PUBLICS = [
  { icone: '👩', titre: 'Pour les femmes' },
  { icone: '👨', titre: 'Pour les hommes' },
  { icone: '🧑', titre: 'Pour les jeunes' },
  { icone: '🧒', titre: 'Pour les enfants' }
];

const SOUTIEN = [
  { icone: '💝', titre: 'Faire un don', texte: 'Soutenez la mission et les projets de l’Église.', lien: '/faire-un-don' },
  { icone: '🕊️', titre: 'Faire un legs', texte: 'Transmettez votre foi et vos valeurs aux générations futures.', lien: '/faire-un-legs' },
  { icone: '🛠️', titre: 'Besoins de l’église', texte: 'Découvrez comment aider concrètement l’Église.', lien: '/besoins' }
];

export default function Accueil() {
  const { membre } = useAuth();
  const delaiTexte = TITRE_AFFICHE.length * 150 + 100;

  return (
    <>
      {/* 1. Grande affiche */}
      <section className="affiche" style={{ '--image-hero': `url(${IMAGE_AFFICHE})` }}>
        <div className="affiche-contenu">
          <h1 className="affiche-titre">
            {TITRE_AFFICHE.map((ligne, i) => (
              <Apparition as="span" key={ligne} id={`affiche-titre-${i}`} delai={i * 150}>
                {ligne}
              </Apparition>
            ))}
          </h1>
          <Apparition as="p" id="affiche-texte" delai={delaiTexte} className="affiche-texte">
            {TEXTE_AFFICHE}
          </Apparition>
        </div>
      </section>

      {/* 2. Section sombre: icône, titre, texte (sans animation) */}
      <section className="section-nuit">
        <div className="conteneur">
          <div className="nuit-grille">
            {NUIT.map((e) => (
              <Link to={e.lien} className="nuit-bloc" key={e.titre}>
                {e.image ? (
                  <img src={e.image} alt="" className="nuit-icone nuit-image" />
                ) : (
                  <IconeLigne nom={e.icone} />
                )}
                <h2 className="nuit-titre">{e.titre}</h2>
                <p className="nuit-texte">{e.texte}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

            {/* 3. Une Église, plusieurs lieux de culte */}
      <section className="adresses">
        <div className="conteneur">
          <Apparition as="h2" id="adresses-titre" className="adresses-titre">
            Une Église, plusieurs lieux de culte
          </Apparition>
          <Apparition as="p" id="adresses-texte" delai={150} className="adresses-texte">
            À Montréal, à Québec ou dans la région d’Ottawa - Gatineau, une communauté
            vous accueille pour prier, grandir dans la foi, partager et servir ensemble.
          </Apparition>
          <Apparition id="adresses-boutons" delai={300} className="adresses-boutons">
            <Link to="/lieux-de-culte" className="bouton-large bouton-large-or">
              Découvrez nos lieux de culte
            </Link>
            <Link to="/programmes/activites" className="bouton-large bouton-large-blanc">
              Nos activités
            </Link>
          </Apparition>
        </div>
      </section>

      {/* 4. Mot du pasteur */}
      <section className="section-claire">
        <div className="conteneur section deux-blocs">
          <Apparition id="pasteur-photo">
            <div className="photo-pasteur" aria-hidden="true">✝</div>
          </Apparition>
          <Apparition id="pasteur-texte" delai={150}>
            <p className="surtitre-sombre">Le mot du pasteur</p>
            <h2>[Nom du pasteur]</h2>
            <p>
              [Présentation du pasteur et de son parcours. Ce texte sera remplacé
              par vos informations.]
            </p>
            <Link to="/qui-sommes-nous" className="bouton bouton-principal">En savoir plus</Link>
          </Apparition>
        </div>
      </section>

      {/* 5. Enseignements */}
      <section className="bande-sombre">
        <div className="conteneur">
          <Apparition as="h2" id="ens-titre">
            Des enseignements pour grandir dans la foi
          </Apparition>
          <Apparition as="p" id="ens-texte" delai={120} className="sous-titre-section sous-titre-clair">
            [Présentation de vos enseignements et de vos messages. Texte à remplacer.]
          </Apparition>
          <Apparition id="ens-bouton" delai={240}>
            <Link to="/programmes/enseignements" className="bouton bouton-or">Découvrir</Link>
          </Apparition>
        </div>
      </section>

      {/* 6. Activités pour tous */}
      <section className="conteneur section">
        <Apparition as="h2" id="pub-titre" className="titre-section">
          Des activités pour toute la famille
        </Apparition>
        <Apparition as="p" id="pub-texte" delai={120} className="sous-titre-section">
          [Présentation des groupes et des activités de l’Église. Texte à remplacer.]
        </Apparition>
        <div className="grille-4">
          {PUBLICS.map((p, i) => (
            <Apparition key={p.titre} id={`pub-${i}`} delai={i * 120}>
              <Link to="/programmes/activites" className="carte-lien">
                <span className="pastille" aria-hidden="true">{p.icone}</span>
                <h3>{p.titre}</h3>
              </Link>
            </Apparition>
          ))}
        </div>
      </section>

      {/* 7. Soutenir l'Église */}
      <section className="section-claire">
        <div className="conteneur section">
          <Apparition as="h2" id="soutien-titre" className="titre-section">
            Soutenir l’Église
          </Apparition>
          <div className="grille">
            {SOUTIEN.map((s, i) => (
              <Apparition key={s.titre} id={`soutien-${i}`} delai={i * 120}>
                <Link to={s.lien} className="carte-lien">
                  <span className="pastille" aria-hidden="true">{s.icone}</span>
                  <h3>{s.titre}</h3>
                  <p>{s.texte}</p>
                </Link>
              </Apparition>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Rejoindre la communauté */}
      <section className="bande-or">
        <div className="conteneur deux-blocs bande-contenu">
          <Apparition id="rejoindre-texte">
            <h2>Rejoignez la communauté</h2>
            <p>
              Créez votre compte pour suivre votre fiche, votre famille et les informations
              de votre Église.
            </p>
          </Apparition>
          <Apparition id="rejoindre-bouton" delai={150}>
            {membre ? (
              <Link to="/tableau-de-bord" className="bouton bouton-principal">Accéder à mon espace</Link>
            ) : (
              <Link to="/inscription" className="bouton bouton-principal">Créer mon compte</Link>
            )}
          </Apparition>
        </div>
      </section>

      {/* 9. Bandeau final */}
      <section className="bande-rouge">
        <div className="conteneur">
          <Apparition as="h2" id="final-titre">Une question ? Une demande de prière ?</Apparition>
          <Apparition as="p" id="final-texte" delai={120}>Notre équipe est à votre écoute.</Apparition>
          <Apparition id="final-bouton" delai={240}>
            <Link to="/nous-joindre" className="bouton bouton-blanc">Nous joindre</Link>
          </Apparition>
        </div>
      </section>
    </>
  );
}