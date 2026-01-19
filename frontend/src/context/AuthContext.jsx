import { useEffect, useState, useContext, createContext } from "react";
import axiosClient from "../utils/axios-client";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    
    const [user, setUser] = useState(null);

    const login = (userData) => {
        axiosClient
        .post("/user", userData)
        .then((response) => {
            console.log("User logged in:", response.data.data);
            setUser(response.data.data);
        })
        .catch((error) => {
            console.error("Error logging in:", error);
        });
    };
    
    const logout = () => {
        setUser(null);
    };


    return (
        <AuthContext.Provider
            value={{ user, login, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};