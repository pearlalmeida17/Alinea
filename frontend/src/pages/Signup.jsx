import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axiosClient from "../utils/axios-client";
import styles from "../styles/loginStyles";

const SignUp = () => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirm_password, setConfirm_password] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    axiosClient
      .post("/signup", { user_name: username, password, confirm_password })
      .then(() => navigate("/login"));
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logoRow}>
          <div style={styles.logoIcon}>🧠</div>
          <span style={styles.logoText}>Alinea AI</span>
        </div>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.sub}>Start building with AI today</p>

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
            placeholder="Create a strong password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <label style={styles.label}>Confirm Password</label>
        <div style={styles.inputWrap}>
          <span style={styles.inputIcon}>🔒</span>
          <input
            style={styles.input}
            type="password"
            placeholder="Repeat your password"
            value={confirm_password}
            onChange={(e) => setConfirm_password(e.target.value)}
          />
        </div>

        <button style={styles.btn} onClick={handleSubmit}>Create Account</button>

        <p style={styles.switchText}>
          Already have an account?{" "}
          <span style={styles.link} onClick={() => navigate("/login")}>Sign in</span>
        </p>
        <p style={styles.backLink} onClick={() => navigate("/")}>← Back to Home</p>
      </div>
    </div>
  );
};



export default SignUp;