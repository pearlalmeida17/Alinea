import { useEffect, useState, useContext, createContext } from "react";
import axiosClient from "../utils/axios-client";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(null);

    useEffect(()=> {

        const savedToken = localStorage.getItem("token")
        const savedUser = localStorage.getItem("user")

        if (savedToken && savedUser && savedUser !== "undefined"){
            setToken(savedToken)
            setUser(JSON.parse(savedUser))
        }


    }, [])

    const login = (userData) => {
        axiosClient
        .post("/login2", userData)
        .then((response) => {

            const token = response.data.token
            const user_name = response.data.user_name

            localStorage.setItem("token", token)
            localStorage.setItem("user",JSON.stringify(user_name))

            setToken(token)
            setUser(user_name)

            console.log("User logged in:", response.data.data);
            
        })
        .catch((error) => {
            console.error("Error logging in:", error);
        });
    };
    const loginWithGoogle = (token, user_name) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user_name));
        setToken(token);
        setUser(user_name);

    };
    
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setToken(null)
        setUser(null)

    };


    return (
        <AuthContext.Provider
            value={{ user, token, login, logout, loginWithGoogle }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    return useContext(AuthContext);
};