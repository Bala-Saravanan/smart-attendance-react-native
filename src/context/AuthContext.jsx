// // src/context/AuthContext.tsx
// import React, { createContext, useState, useEffect } from "react";
// import AsyncStorage from "@react-native-async-storage/async-storage";
// import { loginTeacher, logoutTeacher, registerTeacher } from "../api/authApi";

// export const AuthContext = createContext();

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [errMsg, setErrMsg] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadUser = async () => {
//       const storedUser = await AsyncStorage.getItem("user");
//       if (storedUser) setUser(JSON.parse(storedUser));
//       setLoading(false);
//     };
//     loadUser();
//   }, []);

//   const register = async (credentials) => {
//     try {
//       setErrMsg("");
//       setLoading(true);
//       const userData = await registerTeacher(credentials);
//       return userData;
//     } catch (error) {
//       setErrMsg("Registeration Failed! Check your network and try again!");
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };
//   const login = async (credentials) => {
//     setLoading(true);
//     try {
//       setErrMsg("");
//       const userData = await loginTeacher(credentials);
//       setUser(userData);
//       return userData;
//     } catch (error) {
//       setErrMsg(
//         error.message || "Login Failed! Check your network and try again!"
//       );
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const logout = async () => {
//     try {
//       const res = await logoutTeacher();
//       setUser(null);
//       return res.data;
//     } catch (error) {
//       console.log(error);
//       setErrMsg(
//         error.message || "Logout failed! Check your network and try again later"
//       );
//     }
//   };

//   return (
//     <AuthContext.Provider
//       value={{ user, login, logout, register, errMsg, loading }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// }

// src/context/AuthContext.tsx
import React, { createContext, useState, useEffect } from "react";
import { registerTeacher, loginTeacher, logoutTeacher } from "../api/authApi";
import AsyncStorage from "@react-native-async-storage/async-storage";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load user from AsyncStorage on app start
  useEffect(() => {
    const loadUser = async () => {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        // Optionally, fetch user info from backend
        setUser({ token });
      }
      setLoading(false);
    };
    loadUser();
  }, []);

  const register = async (credentials) => {
    const newUser = await registerTeacher(credentials);
    setUser(newUser);
    return newUser;
  };

  const login = async (credentials) => {
    console.log("credentials: ", credentials);
    const loggedInUser = await loginTeacher(credentials);
    // console.log("from context: ", loggedInUser);
    setUser(loggedInUser);
    return loggedInUser;
  };

  const logout = async () => {
    await logoutTeacher();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
