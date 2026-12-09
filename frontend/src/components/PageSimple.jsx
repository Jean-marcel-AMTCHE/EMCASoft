export default function PageSimple({ titre, texte }) {
  return (
    <>
      <section className="bandeau-page">
        <div className="conteneur">
          <h1>{titre}</h1>
        </div>
      </section>
      <section className="conteneur section">
        <div className="carte">
          <p>{texte || 'Cette page est en programmation.'}</p>
        </div>
      </section>
    </>
  );
}