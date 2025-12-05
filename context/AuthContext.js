import { createContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
  const [userToken, setUserToken] = useState("");
  const [userId, setUserId] = useState("");

  const login = async (id, token) => {
    setUserId(id);
    setUserToken(token);
    await AsyncStorage.setItem("userId", id);
    await AsyncStorage.setItem("userToken", token);
  };

  const logout = async () => {
    setUserId("");
    setUserToken("");
    await AsyncStorage.removeItem("userId");
    await AsyncStorage.removeItem("userToken");
  };

  useEffect(() => {
    const getAsyncData = async () => {
      try {
        const token = await AsyncStorage.getItem("userToken");
        const id = await AsyncStorage.getItem("userId");

        if (token && id) {
          setUserId(id);
          setUserToken(token);
        }
      } catch (error) {
        console.log("error in getAsyncData", error);
      }
    };

    getAsyncData();
  }, []);

  return (
    <AuthContext.Provider value={{ userToken, userId, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
