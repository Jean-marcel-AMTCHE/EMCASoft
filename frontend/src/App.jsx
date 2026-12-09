import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import RouteProtegee from './components/RouteProtegee';
import PageSimple from './components/PageSimple';
import Accueil from './pages/Accueil';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import TableauDeBord from './pages/TableauDeBord';
import LieuxDeCulte from './pages/LieuxDeCulte';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/qui-sommes-nous" element={<PageSimple titre="Qui sommes-nous ?" />} />
          <Route path="/lieux-de-culte" element={<LieuxDeCulte />} />
          <Route path="/lieux-de-culte/montreal" element={<PageSimple titre="Montréal" />} />
          <Route path="/lieux-de-culte/quebec" element={<PageSimple titre="Québec" />} />
          <Route path="/lieux-de-culte/ottawa-gatineau" element={<PageSimple titre="Ottawa - Gatineau" />} />
          <Route path="/programmes" element={<PageSimple titre="Nos programmes" />} />
          <Route path="/enseignements" element={<PageSimple titre="Enseignements" />} />
          <Route path="/faire-un-don" element={<PageSimple titre="Faire un don" />} />
          <Route path="/faire-un-legs" element={<PageSimple titre="Faire un legs" />} />
          <Route path="/besoins" element={<PageSimple titre="Besoins de l’église" />} />
          <Route path="/nous-joindre" element={<PageSimple titre="Nous joindre" />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route
            path="/tableau-de-bord"
            element={<RouteProtegee><TableauDeBord /></RouteProtegee>}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer className="pied">
        <div className="conteneur">
          © {new Date().getFullYear()} EMCASoft · Église méthodiste du Canada
        </div>
      </footer>
    </>
  );
}