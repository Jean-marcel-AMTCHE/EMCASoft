import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Apparition from '../components/Apparition';
import Photo from '../components/Photo';
import { IMAGES, IMAGE_AFFICHE, TITRE_AFFICHE, TEXTE_AFFICHE, SIGNALEMENT, SIGNALEMENT_ACTIF
} from '../config';
// Section sombre sous l'affiche (textes fixes, sans animation ni survol)
const NUIT = [
  {
    titre: 'Témoignages',
    texte: 'Découvrez les histoires de ceux dont la vie a été transformée par la foi.',
    lien: '/temoignages'
  },
  {
    titre: 'Nos formations',
    texte: 'Des parcours pour approfondir votre foi et grandir à votre rythme.',
    lien: '/programmes/enseignements'
  },
  {
    titre: 'Nos classes méthodistes',
    texte: 'Des petits groupes pour partager, prier et vous soutenir tout au long de l’année.',
    lien: '/programmes/activites'
  },
  {
    titre: 'Nos services',
    texte: 'Des équipes et des ressources pour prendre soin de vous et vous accompagner.',
    lien: '/nous-joindre'
  }
];

const PUBLICS = [
  { repli: '👩', titre: 'Pour les femmes', image: IMAGES.femmes },
  { repli: '👨', titre: 'Pour les hommes', image: IMAGES.hommes },
  { repli: '🧑', titre: 'Pour les jeunes', image: IMAGES.jeunes },
  { repli: '🧒', titre: 'Pour les enfants', image: IMAGES.enfants }
];

const SOUTIEN = [
  { repli: '💝', titre: 'Faire un don', image: IMAGES.don, lien: '/faire-un-don' },
  { repli: '🕊️', titre: 'Faire un legs', image: IMAGES.legs, lien: '/faire-un-legs' },
  { repli: '🛠️', titre: 'Besoins de l’église', image: IMAGES.besoins, lien: '/besoins' }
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

      {/* 2. Section sombre: titre et texte (sans icône, sans animation) */}
      <section className="section-nuit">
        <div className="conteneur">
          <div className="nuit-grille">
            {NUIT.map((e) => (
              <Link to={e.lien} className="nuit-bloc" key={e.titre}>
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

      {/* 4. Mot du pasteur: texte à gauche, photo à droite */}
      <section className="pasteur">
        <div className="conteneur pasteur-grille">
          <Apparition id="pasteur-texte" className="pasteur-texte">
            <h2>[Nom du pasteur]</h2>
            <p>
              [Présentation du pasteur et de son parcours. Ce texte sera remplacé
              par vos informations.]
            </p>
            <Link to="/qui-sommes-nous" className="bouton bouton-contour-sombre">
              En savoir plus
            </Link>
          </Apparition>
          <Apparition id="pasteur-photo" delai={150} className="pasteur-photo">
            <Photo
              src={IMAGES.pasteur}
              alt="Le pasteur"
              classe="pasteur-img"
              classeRepli="pasteur-vide"
              repli="✝"
            />
          </Apparition>
        </div>
      </section>

      {/* 5. Enseignements: image de fond, titre, texte, bouton */}
      <section className="messages" style={{ '--image-fond': `url(${IMAGES.enseignements})` }}>
        <div className="conteneur">
          <Apparition as="h2" id="ens-titre">
            Des enseignements pour grandir dans la foi
          </Apparition>
          <Apparition as="p" id="ens-texte" delai={120}>
            [Présentation de vos enseignements et de vos messages. Texte à remplacer.]
          </Apparition>
          <Apparition id="ens-bouton" delai={240}>
            <Link to="/programmes/enseignements" className="bouton bouton-contour">Découvrir</Link>
          </Apparition>
        </div>
      </section>

      {/* 6. Activités: 4 photos rondes */}
      <section className="plateformes plateformes-gris">
        <div className="conteneur">
          <Apparition as="h2" id="pub-titre" className="titre-plat">
            Des activités pour toute la famille
          </Apparition>
          <div className="plateformes-grille quatre">
            {PUBLICS.map((p, i) => (
              <Apparition key={p.titre} id={`pub-${i}`} delai={i * 120}>
                <Link to="/programmes/activites" className="plateforme">
                  <div className="cercle">
                    <Photo
                      src={p.image}
                      alt={p.titre}
                      classe="cercle-img"
                      classeRepli="cercle-repli"
                      repli={p.repli}
                    />
                  </div>
                  <span className="plateforme-nom">{p.titre}</span>
                </Link>
              </Apparition>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Soutenir l'Église: 3 grandes photos rondes */}
      <section className="plateformes">
        <div className="conteneur">
          <Apparition as="h2" id="soutien-titre" className="titre-plat">
            Soutenir l’Église
          </Apparition>
          <div className="plateformes-grille trois">
            {SOUTIEN.map((s, i) => (
              <Apparition key={s.titre} id={`soutien-${i}`} delai={i * 120}>
                <Link to={s.lien} className="plateforme">
                  <div className="cercle">
                    <Photo
                      src={s.image}
                      alt={s.titre}
                      classe="cercle-img"
                      classeRepli="cercle-repli"
                      repli={s.repli}
                    />
                  </div>
                  <span className="plateforme-nom">{s.titre}</span>
                </Link>
              </Apparition>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Rejoindre la communauté: bande dégradée */}
      <section className="communaute">
        <div className="conteneur">
          <Apparition as="h2" id="rejoindre-titre">Rejoignez la communauté</Apparition>
          <Apparition as="p" id="rejoindre-texte" delai={120}>
            Créez votre compte pour suivre votre fiche, votre famille et les informations
            de votre Église.
          </Apparition>
          <Apparition id="rejoindre-bouton" delai={240}>
            {membre ? (
              <Link to="/tableau-de-bord" className="bouton bouton-contour">Accéder à mon espace</Link>
            ) : (
              <Link to="/inscription" className="bouton bouton-contour">Créer mon compte</Link>
            )}
          </Apparition>
        </div>
      </section>

            {/* 9. Signalement des abus */}
      {SIGNALEMENT_ACTIF && (
        <section className="signalement">
          <div className="conteneur">
            <Apparition id="signal-image" className="signalement-image">
              <Photo
                src={SIGNALEMENT.image}
                alt=""
                classe="signalement-img"
                classeRepli="signalement-repli"
                repli={
                  <svg viewBox="0 0 160 160" width="150" height="150" aria-hidden="true">
                    <path
                      d="M30 24h100a22 22 0 0 1 22 22v50a22 22 0 0 1-22 22H88l-30 26v-26H30a22 22 0 0 1-22-22V46a22 22 0 0 1 22-22z"
                      fill="#fff"
                    />
                    <path
                      d="M80 44v52M54 68h52"
                      stroke="#d4a62a"
                      strokeWidth="12"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </svg>
                }
              />
            </Apparition>

            <h2 className="signalement-titre">
              <Apparition as="span" id="signal-t1" delai={100} className="signalement-mot">
                Signalons
              </Apparition>
              <Apparition as="span" id="signal-t2" delai={250}>
                les abus
              </Apparition>
            </h2>

            <Apparition as="p" id="signal-liste" delai={400} className="signalement-liste">
              Physique · Émotionnel · Psychologique · Financier · Spirituel · Discrimination
            </Apparition>

            <Apparition id="signal-boutons" delai={550} className="signalement-boutons">
              <Link to="/signaler-un-abus" className="bouton-pastille">
                Je suis victime d’un abus
              </Link>
              <Link to="/signaler-un-abus" className="bouton-pastille">
                Je suis témoin d’un abus
              </Link>
            </Apparition>
          </div>
        </section>
      )}
    </>
  );
}