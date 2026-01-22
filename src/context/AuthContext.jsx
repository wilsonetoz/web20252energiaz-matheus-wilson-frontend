import { createContext, useState } from "react";
import { loginUser, registerUser } from "../api/authApi";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token"));

  async function login(username, password) {
    const data = await loginUser(username, password);

    localStorage.setItem("token", data.access_token);
    setToken(data.access_token);

    return data;
  }

  async function register(username, email, password) {
    const data = await registerUser({ username, email, password });

    localStorage.setItem("token", data.access_token);
    setToken(data.access_token);

    return data;
  }

  function logout() {
    localStorage.removeItem("token");
    setToken(null);
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        login,
        register,
        logout,
        isAuthenticated: !!token,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
