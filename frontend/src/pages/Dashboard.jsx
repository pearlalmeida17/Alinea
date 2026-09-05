import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../utils/axios-client";
import styles from "../styles/dashboardStyles";

const getInitials = (name) =>{
  if(!name) return "?";
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}


const Sidebar = ({ navigate, logout, user}) => {

  console.log("user from context:", user);
  
  const initials = getInitials(user || "");
  
  return (
  <div style={styles.sidebar}>
    <div style={styles.sidebarLogo}>
      <div style={styles.logoIcon}>🧠</div>
      <span style={styles.logoText}>Alinea AI</span>
    </div>

    <div style={styles.userSection}>
      <div style={styles.avatar}>{initials}</div>
      <div>
        <div style={styles.userName}>
            {user || "User"}
        </div>
        <div style={styles.userEmail}>
          {user?.email || ""}
        </div>
      </div>

    </div>
    <nav style={styles.sidebarNav}>
      {[
        { icon: "📊", label: "Dashboard", path: "/dashboard", active: true },
        { icon: "📝", label: "My Blogs", path: "/blogs" },
        { icon:"🔗", label: "Connections", path: "/connections" }
      ].map((item) => (
        <div
          key={item.label}
          style={item.active ? styles.navItemActive : styles.navItem}
          onClick={() => navigate(item.path)}
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </div>
      ))}
    </nav>
    <div style={styles.sidebarLogout} onClick={logout}>
      <span>↩</span>
      <span>Logout</span>
    </div>
  </div>
);
};

const Dashboard = () => {
  const navigate = useNavigate();
  const { logout, user} = useAuth();

  

  const [video_url, setUrl] = useState("");
  const [num_posts, setNo_post] = useState("");
  const [length, setLength] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleGenerate = () => {
    if (!video_url) { setError("Please enter a YouTube URL"); return; }
    setError("");
    setLoading(true);
    axiosClient
      .post("/blogs", { video_url, num_posts, length })
      .then(() => navigate("/blogs"))
      .catch(() => { setError("Failed to generate. Please try again."); setLoading(false); });
  };

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div style={styles.page}>
      <Sidebar navigate={navigate} logout={handleLogout} user={user} />
      <main style={styles.main}>
        <div style={styles.header}>
          <h1 style={styles.pageTitle}>Dashboard</h1>
          <p style={styles.pageSub}>Generate AI blog posts from YouTube videos</p>
        </div>

        <div style={styles.generateCard}>
          <h2 style={styles.cardTitle}>✦ Generate Blog Post</h2>
          <p style={styles.cardSub}>Paste a YouTube URL and let AI do the writing</p>

          <div style={styles.formGrid}>
            <div style={styles.formGroup}>
              <label style={styles.label}>YouTube URL</label>
              <div style={styles.inputWrap}>
                <span style={styles.inputIcon}>🎬</span>
                <input
                  style={styles.input}
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={video_url}
                  onChange={(e) => setUrl(e.target.value)}
                />
              </div>
            </div>

            <div style={styles.formRow}>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Number of Posts</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>📄</span>
                  <input
                    style={styles.input}
                    placeholder="e.g. 3"
                    value={num_posts}
                    onChange={(e) => setNo_post(e.target.value)}
                  />
                </div>
              </div>
              <div style={{ flex: 1 }}>
                <label style={styles.label}>Length</label>
                <div style={styles.inputWrap}>
                  <span style={styles.inputIcon}>📏</span>
                  <input
                    style={styles.input}
                    placeholder="e.g. 500-800 words"
                    value={length}
                    onChange={(e) => setLength(e.target.value)}
                  />
                </div>
              </div>
            </div>
          </div>

          {error && <p style={styles.error}>{error}</p>}

          <button style={styles.generateBtn} onClick={handleGenerate} disabled={loading}>
            {loading ? "Generating..." : "Generate Blog Posts →"}
          </button>
        </div>

        {/* Info cards */}
        <div style={styles.infoCards}>
          {[
            { icon: "🧠", label: "Neural Processing", val: "Active" },
            { icon: "⚡", label: "Generation Speed", val: "Fast" },
            { icon: "✦", label: "AI Model", val: "Claude" },
          ].map((c) => (
            <div key={c.label} style={styles.infoCard}>
              <div style={styles.infoIcon}>{c.icon}</div>
              <div>
                <div style={styles.infoVal}>{c.val}</div>
                <div style={styles.infoLabel}>{c.label}</div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};



export default Dashboard;