import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function RouteProtegee({ children }) {
  const { membre, chargement } = useAuth();
  if (chargement) return <p className="conteneur centre">Chargement…</p>;
  if (!membre) return <Navigate to="/connexion" replace />;
  return children;
}