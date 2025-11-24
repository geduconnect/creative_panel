import { createContext, useEffect, useState } from "react";
import api from "../api";

export const AuthContext = createContext();

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    api.get("/api/auth/me", { withCredentials: true })
      .then(res => setUser(res.data))
      .catch(() => setUser(null))
      .finally(() => setLoaded(true));
  }, []);

  const logout = () => {
    api.post("/api/auth/logout", {}, { withCredentials: true })
      .finally(() => setUser(null));
  };

  return (
    <AuthContext.Provider value={{ user, setUser, loaded, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
