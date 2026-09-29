import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import AppBackdrop from "../components/Alinea/AppBackdrop";

export default function AuthCallback(){
    const navigate = useNavigate();
    const {loginWithGoogle} = useAuth();

    useEffect(() => {
        console.log("Full URL:", window.location.href);

        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");

        const user_name = params.get("user_name")
        const error = params.get("error");

        console.log("Token:", token);

        if (!token && !error) return;
        if (error){
            navigate("/login?error=" + error);
            return;
        }

        if (token){
            loginWithGoogle(token, user_name);

            window.history.replaceState({}, document.title, "/auth/callback");

            navigate("/dashboard");
        } 
    } , []);

    return(
        <div className="alinea-callback">
            <AppBackdrop compact />
            <p>Logging you in...</p>
        </div>
    )
}
