// jshint esversion:6
import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("user");
    return storedUser ? JSON.parse(storedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  // const login = (userData) => {
  //   setUser(userData);
  //   localStorage.setItem("user", JSON.stringify(userData));
  // };
  const login = (token, userData) => {
  const userWithToken = { ...userData, token }; // ✅ inject token into user object
  setUser(userWithToken);
  localStorage.setItem("user", JSON.stringify(userWithToken));
};


  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
