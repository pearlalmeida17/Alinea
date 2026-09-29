import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/loginStyles";
import AppBackdrop from "../components/Alinea/AppBackdrop";

const Login = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const params = new URLSearchParams(window.location.search);
  const oauthError = params.get("error");

  const handleSubmit = () => {
    login({ user_name: username, password });
    navigate("/dashboard");
  };

  return (
    <div className="alinea-auth-page" style={styles.page}>
      <AppBackdrop compact />
      <div className="alinea-auth-card" style={styles.card}>
        <div style={styles.logoRow}>
          <div className="alinea-auth-logo" style={styles.logoIcon}>🧠</div>
          <span style={styles.logoText}>Alinea AI</span>
        </div>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.sub}>Sign in to access your dashboard</p>

        <label style={styles.label}>Username</label>
        <div style={styles.inputWrap}>
          <span style={styles.inputIcon}>👤</span>
          <input
            style={styles.input}
            placeholder="your_username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <label style={styles.label}>Password</label>
        <div style={styles.inputWrap}>
          <span style={styles.inputIcon}>🔒</span>
          <input
            style={styles.input}
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button className="alinea-auth-button" style={styles.btn} onClick={handleSubmit}>Sign In</button>
        
        {/* Divider */}
          <div style={styles.divider}>
            <div style={styles.dividerLine} />
            <span style={styles.dividerText}>or</span>
            <div style={styles.dividerLine} />
          </div>

          {/* Google Button */}
          <button
            style={styles.googleBtn}
            onClick={() => window.location.href = "http://localhost:5000/login"}
          >
            <svg width="20" height="20" viewBox="0 0 48 48">
              <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
              <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
              <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
              <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.18 1.48-4.97 2.31-8.16 2.31-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
            </svg>
            Continue with Google  {/* Change to "Sign up with Google" in Signup.jsx */}
          </button>

          
            {oauthError && (
              <p style={{ color: "#f87171", fontSize: 13, textAlign: "center", marginBottom: 12 }}>
                {oauthError === "state_mismatch" && "Security check failed. Please try logging in again."}
                {oauthError === "token_failed" && "Google login failed. Please try again."}
                {oauthError === "oauth_failed" && "Something went wrong. Please try again."}
              </p>
            )}
        <p style={styles.switchText}>
          Don't have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/signup")}>Sign up</span>
        </p>
        <p style={styles.backLink} onClick={() => navigate("/")}>← Back to Home</p>
      </div>
    </div>
  );
};



export default Login;
