import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../utils/axios-client";
import styles from "../styles/blogViewerStyles";

const Sidebar = ({ navigate, logout }) => (
  <div style={styles.sidebar}>
    <div style={styles.sidebarLogo}>
      <div style={styles.logoIcon}>🧠</div>
      <span style={styles.logoText}>Alinea AI</span>
    </div>
    <nav style={styles.sidebarNav}>
      {[
        { icon: "📊", label: "Dashboard", path: "/dashboard" },
        { icon: "📝", label: "My Blogs", path: "/blogs", active: true },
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

const BlogViewer = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);

 const [sortBy, setSortBy] = useState("latest"); // add this with other states

 const getSortedBlogs = () => {
    const sorted = [...blogs];
    if (sortBy === "latest") return sorted.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
    if (sortBy === "oldest") return sorted.sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
    if (sortBy === "az") return sorted.sort((a, b) => a.content.localeCompare(b.content));
    return sorted;
};

// add this to your state at the top
const [dropdownOpen, setDropdownOpen] = useState(false);

const sortOptions = [
    { value: "latest", label: "Latest First" },
    { value: "oldest", label: "Oldest First" },
    { value: "az", label: "A → Z" },
];

  useEffect(() => {
      axiosClient
        .get("/blogs")
        .then((res) => { 
          const data = res.data.blogs || [];
          // sort latest first by default
          const sorted = data.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
          setBlogs(sorted); 
          setLoading(false); 
        })
        .catch(() => setLoading(false));
  }, []);

  const handleLogout = () => { logout(); navigate("/login"); };

  return (
    <div style={styles.page}>
      <Sidebar navigate={navigate} logout={handleLogout} />
      <main style={styles.main}>
        <div style={styles.header}>
    <div>
        <h1 style={styles.pageTitle}>My Blogs</h1>
        <p style={styles.pageSub}>{blogs.length} AI-generated posts</p>
    </div>
    <div style={{display: "flex", gap: 12, alignItems: "center"}}>
        <div style={{ position: "relative" }}>
    {/* trigger button */}
    <div
        onClick={() => setDropdownOpen(!dropdownOpen)}
        style={{
            background: "#1a1a1a",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#fff",
            padding: "10px 16px",
            borderRadius: 10,
            fontSize: 14,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: 8,
            minWidth: 140,
            justifyContent: "space-between",
        }}
    >
        <span>{sortOptions.find(o => o.value === sortBy)?.label}</span>
        <span style={{ opacity: 0.5, fontSize: 10 }}>{dropdownOpen ? "▲" : "▼"}</span>
    </div>

    {/* dropdown menu */}
    {dropdownOpen && (
        <div style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            left: 0,
            right: 0,
            background: "#1a1a1a",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 10,
            overflow: "hidden",
            zIndex: 999,
        }}>
            {sortOptions.map((option) => (
                <div
                    key={option.value}
                    onClick={() => { setSortBy(option.value); setDropdownOpen(false); }}
                    style={{
                        padding: "10px 16px",
                        fontSize: 14,
                        cursor: "pointer",
                        color: sortBy === option.value ? "#a78bfa" : "#fff",
                        background: sortBy === option.value 
                            ? "rgba(124,58,237,0.15)" 
                            : "transparent",
                        borderBottom: "1px solid rgba(255,255,255,0.05)",
                    }}
                >
                    {option.label}
                </div>
            ))}
        </div>
    )}
</div>
        <button style={styles.newBtn} onClick={() => navigate("/dashboard")}>
            + Generate New
        </button>
    </div>
</div>

        {loading ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>⏳</div>
            <p>Loading your blogs...</p>
          </div>
        ) : blogs.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📝</div>
            <h3 style={{ margin: "0 0 8px", fontWeight: 700 }}>No blogs yet</h3>
            <p style={{ color: "#6b7280", margin: "0 0 24px" }}>Generate your first AI blog post from a YouTube video</p>
            <button style={styles.newBtn} onClick={() => navigate("/dashboard")}>Start Building →</button>
          </div>
        ) : (
          <div style={styles.blogList}>
            {getSortedBlogs().map((blog, idx) => (
              <div key={blog._id || idx} style={styles.blogCard}>
                <div style={styles.blogCardHeader}>
                  <div style={styles.blogIndex}>#{idx + 1}</div>
                  <div style={styles.blogMeta}>
                    <span style={styles.blogTag}>AI Generated</span>
                  </div>
                  <button
                    style={styles.expandBtn}
                    onClick={() => setExpanded(expanded === idx ? null : idx)}
                  >
                    {expanded === idx ? "▲ Collapse" : "▼ Read"}
                  </button>
                </div>
                <div style={styles.blogPreview}>
                  {blog.content?.slice(0, 160)}...
                </div>
                {expanded === idx && (
                  <div style={styles.blogFull}>
                    {blog.content}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};



export default BlogViewer;