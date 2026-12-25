import { createContext, useContext, useState } from "react";
import api from "./api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("access"));
  const [username, setUsername] = useState(localStorage.getItem("username"));

  const login = async (user, password) => {
    const { data } = await api.post("/token/", { username: user, password });
    localStorage.setItem("access", data.access);
    localStorage.setItem("username", user);
    setToken(data.access);
    setUsername(user);
  };

  const register = async (user, email, password) => {
    await api.post("/register/", { username: user, email, password });
    await login(user, password);
  };

  const logout = () => {
    localStorage.removeItem("access");
    localStorage.removeItem("username");
    setToken(null);
    setUsername(null);
  };

  return (
    <AuthContext.Provider value={{ token, username, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);