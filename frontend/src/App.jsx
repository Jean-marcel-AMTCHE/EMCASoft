import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import RouteProtegee from './components/RouteProtegee';
import Accueil from './pages/Accueil';
import Connexion from './pages/Connexion';
import Inscription from './pages/Inscription';
import TableauDeBord from './pages/TableauDeBord';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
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