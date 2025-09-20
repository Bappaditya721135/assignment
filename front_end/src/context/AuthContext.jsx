import React, { createContext, useState, useEffect, useContext } from "react";
import { callApi } from "../utils/callApi";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [authToken, setAuthToken] = useState("");
  const [loading, setLoading] = useState(true);
  const [projectList, setProjectList] = useState(null);

  useEffect(() => {
    const authToken = localStorage.getItem("authToken");
    const fetchUser = async () => {
        try {
            const res = await callApi({
                api: "/user-details",
                method: 'GET'
            })
            if(res?.statusText == "OK") {
                setUser(res.data?.user);
            }
        } catch (error) {
            console.error(error?.message || "Something wenr wrong");
        }
    }
    if(authToken) {
        setAuthToken(authToken);
        fetchUser();
    }
    setLoading(false);
  }, []);


  const handleLogin = (resData) => {
    setAuthToken(resData?.authToken);
    setUser(resData.user);
    localStorage.setItem("authToken", JSON.stringify(resData?.authToken));
  };

  const handleLogout = () => {
    setUser(null);
    setAuthToken("");
    localStorage.removeItem("authToken");
  };

  return (
    <AuthContext.Provider value={{ user, handleLogin, handleLogout, loading, authToken, projectList, setProjectList }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
