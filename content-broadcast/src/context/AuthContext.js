import { createContext, useContext, useState } from "react";
import { login as loginService } from "../services/auth.service";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  const login = async (email, password) => {
    const res = await loginService(email, password);
    localStorage.setItem("token", res.token);
    localStorage.setItem("role", res.role);
    setUser(res);
    return res;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);