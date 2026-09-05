import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../utils/axios-client";
import styles from "../styles/connectionsStyles";

const Sidebar = ({ navigate, logout }) => (
    <div style={styles.sidebar}>
        <div style={styles.sidebarLogo}>
            <div style={styles.logoIcon}>🧠</div>
            <span style={styles.logoText}>Alinea AI</span>
        </div>
        <nav style={styles.sidebarNav}>
            {[
                { icon: "📊", label: "Dashboard", path: "/dashboard" },
                { icon: "📝", label: "My Blogs", path: "/blogs" },
                { icon: "🔗", label: "Connections", path: "/connections", active: true },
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

const Connections = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();
    const handleLogout = () => { logout(); navigate("/login"); };

    // Dev.to state
    const [apiKey, setApiKey] = useState("");
    const [devtoLoading, setDevtoLoading] = useState(false);
    const [devtoConnected, setDevtoConnected] = useState(false);
    const [devtoUsername, setDevtoUsername] = useState("");
    const [devtoError, setDevtoError] = useState("");
    const [devtoSuccess, setDevtoSuccess] = useState("");

    // LinkedIn state
    const [linkedinConnected, setLinkedinConnected] = useState(false);
    const [linkedinName, setLinkedinName] = useState("");
    const [linkedinLoading, setLinkedinLoading] = useState(false);
    const [linkedinError, setLinkedinError] = useState("");

    // Check for LinkedIn callback on page load
    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        const linkedinDone = params.get("linkedin_connected");
        const name = params.get("linkedin_name");
        if (linkedinDone === "true" && name) {
            setLinkedinConnected(true);
            setLinkedinName(decodeURIComponent(name));
            window.history.replaceState({}, "", "/connections");
        }
    }, []);

    // Dev.to connect handler
    const handleConnectDevto = () => {
        if (!apiKey) { setDevtoError("Please enter your Dev.to API key"); return; }
        setDevtoError(""); setDevtoSuccess(""); setDevtoLoading(true);
        axiosClient
            .post("/platforms/devto", { api_key: apiKey })
            .then((res) => {
                setDevtoConnected(true);
                setDevtoUsername(res.data.message.replace("Connected as ", ""));
                setDevtoSuccess(res.data.message);
                setApiKey("");
                setDevtoLoading(false);
            })
            .catch((err) => {
                setDevtoError(err.response?.data?.error || "Failed to connect.");
                setDevtoLoading(false);
            });
    };

    // LinkedIn connect handler
    const handleConnectLinkedIn = () => {
        setLinkedinLoading(true);
        setLinkedinError("");
        axiosClient
            .post("/auth/linkedin/init")
            .then((res) => {
                const userId = res.data.user_id;
                window.location.href = `http://localhost:5000/auth/linkedin?user_id=${userId}`;
            })
            .catch(() => {
                setLinkedinError("Failed to start LinkedIn connection.");
                setLinkedinLoading(false);
            });
    };

    return (
        <div style={styles.page}>
            <Sidebar navigate={navigate} logout={handleLogout} />
            <main style={styles.main}>
                <div style={styles.header}>
                    <h1 style={styles.pageTitle}>Connections</h1>
                    <p style={styles.pageSub}>Connect your publishing platforms</p>
                </div>

                <div style={styles.platformGrid}>

                    {/* Dev.to Card */}
                    <div style={styles.platformCard}>
                        <div style={styles.platformHeader}>
                            <div style={styles.platformIcon}>dev</div>
                            <div style={styles.platformInfo}>
                                <p style={styles.platformName}>Dev.to</p>
                                <p style={styles.platformDesc}>Publish blogs directly to your Dev.to profile</p>
                            </div>
                            {devtoConnected && <span style={styles.connectedBadge}>✓ Connected</span>}
                        </div>
                        {devtoConnected ? (
                            <div>
                                <p style={styles.successMsg}>✓ Connected as {devtoUsername}</p>
                                <button style={{ ...styles.disconnectBtn, marginTop: 12 }}
                                    onClick={() => { setDevtoConnected(false); setDevtoUsername(""); setDevtoSuccess(""); }}>
                                    Disconnect
                                </button>
                            </div>
                        ) : (
                            <div>
                                <div style={styles.inputWrap}>
                                    <input
                                        style={styles.input}
                                        type="password"
                                        placeholder="Paste your Dev.to API key here"
                                        value={apiKey}
                                        onChange={(e) => setApiKey(e.target.value)}
                                    />
                                </div>
                                {devtoError && <p style={styles.errorMsg}>{devtoError}</p>}
                                {devtoSuccess && <p style={styles.successMsg}>{devtoSuccess}</p>}
                                <button style={styles.connectBtn} onClick={handleConnectDevto} disabled={devtoLoading}>
                                    {devtoLoading ? "Connecting..." : "Connect Dev.to"}
                                </button>
                                <p style={styles.helpText}>
                                    Don't have an API key?{" "}
                                    <span style={styles.helpLink}
                                        onClick={() => window.open("https://dev.to/settings/account", "_blank")}>
                                        Get it from Dev.to settings →
                                    </span>
                                </p>
                            </div>
                        )}
                    </div>

                    {/* LinkedIn Card */}
                    <div style={styles.platformCard}>
                        <div style={styles.platformHeader}>
                            <div style={{ ...styles.platformIcon, background: "#0077b5", fontSize: 18, fontWeight: 700 }}>in</div>
                            <div style={styles.platformInfo}>
                                <p style={styles.platformName}>LinkedIn</p>
                                <p style={styles.platformDesc}>Share your blogs to your LinkedIn network</p>
                            </div>
                            {linkedinConnected && <span style={styles.connectedBadge}>✓ Connected</span>}
                        </div>
                        {linkedinConnected ? (
                            <div>
                                <p style={styles.successMsg}>✓ Connected as {linkedinName}</p>
                                <button style={{ ...styles.disconnectBtn, marginTop: 12 }}
                                    onClick={() => { setLinkedinConnected(false); setLinkedinName(""); }}>
                                    Disconnect
                                </button>
                            </div>
                        ) : (
                            <div>
                                {linkedinError && <p style={styles.errorMsg}>{linkedinError}</p>}
                                <button style={styles.connectBtn} onClick={handleConnectLinkedIn} disabled={linkedinLoading}>
                                    {linkedinLoading ? "Connecting..." : "Connect LinkedIn"}
                                </button>
                                <p style={styles.helpText}>
                                    You'll be redirected to LinkedIn to authorize access.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Coming Soon */}
                    {[
                        { icon: "📰", name: "Medium", desc: "Publish to your Medium publication" },
                        { icon: "𝕏", name: "Twitter / X", desc: "Post blog summaries as threads" },
                    ].map((platform) => (
                        <div key={platform.name} style={{ ...styles.platformCard, opacity: 0.5 }}>
                            <div style={styles.platformHeader}>
                                <div style={styles.platformIcon}>{platform.icon}</div>
                                <div style={styles.platformInfo}>
                                    <p style={styles.platformName}>{platform.name}</p>
                                    <p style={styles.platformDesc}>{platform.desc}</p>
                                </div>
                                <span style={{
                                    background: "rgba(255,255,255,0.05)",
                                    border: "1px solid rgba(255,255,255,0.1)",
                                    color: "#6b7280", padding: "4px 12px",
                                    borderRadius: 999, fontSize: 12, fontWeight: 600,
                                }}>Coming Soon</span>
                            </div>
                        </div>
                    ))}

                </div>
            </main>
        </div>
    );
};

export default Connections;