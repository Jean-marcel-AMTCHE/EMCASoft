import { createContext, useContext, useEffect, useState } from 'react';
import { api, getToken, setToken } from '../api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [membre, setMembre] = useState(null);
  const [chargement, setChargement] = useState(true);

  useEffect(() => {
    let annule = false;
    async function charger() {
      if (!getToken()) {
        setChargement(false);
        return;
      }
      try {
        const data = await api('/api/auth/moi');
        if (!annule) setMembre(data.membre);
      } catch {
        setToken(null);
      } finally {
        if (!annule) setChargement(false);
      }
    }
    charger();
    return () => { annule = true; };
  }, []);

  async function connexion(email, motDePasse) {
    const data = await api('/api/auth/connexion', {
      methode: 'POST',
      corps: { email, motDePasse }
    });
    setToken(data.token);
    setMembre(data.membre);
  }

  function deconnexion() {
    setToken(null);
    setMembre(null);
  }

  return (
    <AuthContext.Provider value={{ membre, chargement, connexion, deconnexion }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);