import { createContext, useContext, useState } from "react";
import { exchangeCatalystIdentity } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("access_token"));

  const loginWithKgid = async (kgid) => {
    // In production the frontend first runs the Catalyst Web SDK sign-in
    // flow (email/password or org SSO, handled entirely by Catalyst), then
    // calls this exchange endpoint with the verified KGID. That SDK step is
    // intentionally left as a TODO wiring point - see README.
    const tokens = await exchangeCatalystIdentity(kgid);
    localStorage.setItem("access_token", tokens.access_token);
    localStorage.setItem("refresh_token", tokens.refresh_token);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.clear();
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, loginWithKgid, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
