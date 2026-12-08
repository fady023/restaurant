import {
  useEffect,
  useState,
  useContext,
  createContext,
} from "react";
import api from "../api/axios";

const AuthContext = createContext(null);
export const UseAuth = () => useContext(AuthContext);

export function AuthProvider({ Children }) {
    
  const [user, setuser] = useState(null);
  const [loading, setloading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("token")) {
      setloading(false);
      return;
    }

    api
      .get("/profile")
      .then((res) => setuser(res.data))
      .catch(() => localStorage.removeItem("token"))
      .finally(() => setloading(false));
  }, []);

  const saveSession = ({ token, user }) => {
    localStorage.setItem("token", token);
    setuser(user);
    return user;
  };

  const login = async (form) =>
    saveSession((await api.post("/login", form)).data);
  const register = async (form) =>
    saveSession((await api.post("/register", form)).data);

  const logout = async () => {
    try {
      await api.post("/logout");
    } finally {
      localStorage.removeItem("token");
      setuser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setuser,
        loading,
        login,
        register,
        logout,
        isAdmin: user?.role === "admin",
      }}
    >
      {Children}
    </AuthContext.Provider>
  );
}
