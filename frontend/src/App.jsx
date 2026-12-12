import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import RouteProtegee from './components/RouteProtegee';
import PageSimple from './components/PageSimple';
import Accueil from './pages/Accueil';
import SignalerAbus from './pages/SignalerAbus';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import TableauDeBord from './pages/TableauDeBord';
import LieuxDeCulte from './pages/LieuxDeCulte';
import { ANNONCE } from './config';

export default function App() {
  return (
    <>
      <Navbar />
      {ANNONCE && <div className="annonce">{ANNONCE}</div>}
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/qui-sommes-nous" element={<PageSimple titre="Qui sommes-nous ?" />} />

          <Route path="/lieux-de-culte" element={<LieuxDeCulte />} />
          <Route path="/lieux-de-culte/montreal" element={<PageSimple titre="Montréal" />} />
          <Route path="/lieux-de-culte/quebec" element={<PageSimple titre="Québec" />} />
          <Route path="/lieux-de-culte/ottawa-gatineau" element={<PageSimple titre="Ottawa - Gatineau" />} />

          <Route path="/programmes" element={<Navigate to="/programmes/activites" replace />} />
          <Route path="/programmes/activites" element={<PageSimple titre="Activités" />} />
          <Route path="/programmes/enseignements" element={<PageSimple titre="Enseignements" />} />
          <Route path="/enseignements" element={<Navigate to="/programmes/enseignements" replace />} />

          <Route path="/signaler-un-abus" element={<SignalerAbus />} />

          <Route path="/faire-un-don" element={<PageSimple titre="Faire un don" />} />
          <Route path="/faire-un-legs" element={<PageSimple titre="Faire un legs" />} />
          <Route path="/besoins" element={<PageSimple titre="Besoins de l’église" />} />
          <Route path="/nous-joindre" element={<PageSimple titre="Nous joindre" />} />
          <Route path="/temoignages" element={<PageSimple titre="Témoignages" />} />
          <Route
            path="/en-direct"
            element={<PageSimple titre="En direct" texte="La diffusion en direct des cultes sera disponible ici prochainement." />}
          />

          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route
            path="/tableau-de-bord"
            element={<RouteProtegee><TableauDeBord /></RouteProtegee>}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}