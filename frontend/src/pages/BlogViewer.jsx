import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axiosClient from "../utils/axios-client";
import styles from "../styles/blogViewerStyles";
import AppBackdrop from "../components/Alinea/AppBackdrop";



const getInitials = (name) => {
  if (!name) return "?";
  const words = name.trim().split(" ");
  if (words.length === 1) return words[0][0].toUpperCase();
  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

const Sidebar = ({ navigate, logout, user }) => {

  console.log("user from context:", user);

  const initials = getInitials(user || "");

  return (
    <div className="alinea-sidebar" style={styles.sidebar}>
      <div className="alinea-sidebar-logo" style={styles.sidebarLogo}
        onClick={() => navigate("/")}
        role="button"
        cursor="pointer"
      >
        <div className="alinea-logo-icon" style={styles.logoIcon}>🧠</div>
        <span style={styles.logoText}>Alinea AI</span>
      </div>
     
     <div className="alinea-user-section" style={styles.userSection}>
        <div className="alinea-avatar" style={styles.avatar}>{initials}</div>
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
          { icon: "📊", label: "Dashboard", path: "/dashboard" },
          { icon: "📝", label: "My Blogs", path: "/blogs", active: true },
          { icon: "🔗", label: "Connections", path: "/connections" },
        ].map((item) => (
          <div
            key={item.label}
            className={item.active ? "alinea-nav-active" : "alinea-nav-item"}
            style={item.active ? styles.navItemActive : styles.navItem}
            onClick={() => navigate(item.path)}
          >
            <span>{item.icon}</span>
            <span>{item.label}</span>
          </div>
        ))}
      </nav>
      <div className="alinea-logout" style={styles.sidebarLogout} onClick={logout}>
        <span>↩</span>
        <span>Logout</span>
      </div>
    </div>
  );
};

const BlogViewer = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState(null);
  const [publishing, setPublishing] = useState({});
  const [publishedUrls, setPublishedUrls] = useState({});
  const [publishForm, setPublishForm] = useState({});
  const [publishTitle, setPublishTitle] = useState({});
  const [publishTags, setPublishTags] = useState({});
  const [editContent, setEditContent] = useState({});
  const [publishDropdown, setPublishDropdown] = useState({});
  const [selectedPlatforms, setSelectedPlatforms] = useState({});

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
        const existingUrls = {};
        sorted.forEach((blog, idx) => {
          const urls = {};
          if (blog.devto_url) urls.devto = blog.devto_url;
          if (blog.linkedin_post_id) urls.linkedin = "published";
          if (Object.keys(urls).length > 0) {
            existingUrls[idx] = urls;
          }
        });
        setPublishedUrls(existingUrls);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleLogout = () => { logout(); navigate("/login"); };

  const handlePublishAll = (blogId, idx) => {
    const platforms = selectedPlatforms[idx] || [];
    if (platforms.length === 0) return;

    setPublishing(prev => ({ ...prev, [idx]: true }));
    setPublishDropdown(prev => ({ ...prev, [idx]: false }));
    setPublishForm(prev => ({ ...prev, [idx]: false }));

    const promises = [];

    if (platforms.includes("devto")) {
      promises.push(
        axiosClient.post("/publish/devto", {
          blog_id: blogId,
          title: publishTitle[idx] || "Blog from YouTube",
          tags: publishTags[idx] || "ai, blogging",
          content: editContent[idx] || null
        }).then(res => ({ platform: "devto", url: res.data.url }))
      );
    }

    if (platforms.includes("linkedin")) {
      promises.push(
        axiosClient.post("/publish/linkedin", {
          blog_id: blogId,
          title: publishTitle[idx] || "Blog from YouTube",
          content: editContent[idx] || null
        }).then(res => ({ platform: "linkedin", message: res.data.message }))
      );
    }

    Promise.allSettled(promises).then(results => {
      const urls = {};
      results.forEach(result => {
        if (result.status === "fulfilled") {
          if (result.value.platform === "devto") urls.devto = result.value.url;
          if (result.value.platform === "linkedin") urls.linkedin = "published";
        }
      });
      setPublishedUrls(prev => ({ ...prev, [idx]: urls }));
      setPublishing(prev => ({ ...prev, [idx]: false }));
      setSelectedPlatforms(prev => ({ ...prev, [idx]: [] }));
    });
  };


  const togglePlatform = (idx, platform) => {
    setSelectedPlatforms(prev => {
      const current = prev[idx] || [];
      const already = current.includes(platform);
      return {
        ...prev,
        [idx]: already
          ? current.filter(p => p !== platform)
          : [...current, platform]
      };
    });
  };

  const toggleSelectAll = (idx) => {
    const platforms = ["devto", "linkedin"];
    const current = selectedPlatforms[idx] || [];
    const allSelected = platforms.every(p => current.includes(p));
    setSelectedPlatforms(prev => ({
      ...prev,
      [idx]: allSelected ? [] : platforms
    }));
  };


  return (
    <div className="alinea-app-page" style={styles.page}>
      <AppBackdrop />
      <Sidebar navigate={navigate} logout={handleLogout} user={user}/>
      <main className="alinea-workspace" style={styles.main}>
        <div className="alinea-header" style={styles.header}>
          <div>
            <h1 style={styles.pageTitle}>My Blogs</h1>
            <p style={styles.pageSub}>{blogs.length} AI-generated posts</p>
          </div>
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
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
          <div className="alinea-panel" style={styles.emptyState}>
            <div style={styles.emptyIcon}>⏳</div>
            <p>Loading your blogs...</p>
          </div>
        ) : blogs.length === 0 ? (
          <div className="alinea-panel" style={styles.emptyState}>
            <div style={styles.emptyIcon}>📝</div>
            <h3 style={{ margin: "0 0 8px", fontWeight: 700 }}>No blogs yet</h3>
            <p style={{ color: "#6b7280", margin: "0 0 24px" }}>Generate your first AI blog post from a YouTube video</p>
            <button style={styles.newBtn} onClick={() => navigate("/dashboard")}>Start Building →</button>
          </div>
        ) : (
          <div style={styles.blogList}>
            {getSortedBlogs().map((blog, idx) => (
              <div className="alinea-panel" key={blog._id || idx} style={styles.blogCard}>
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

                  {/* Publish trigger button */}
                  <div style={{ position: "relative", marginLeft: 8 }}>
                    {publishedUrls[idx] ? (
                      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
                        {publishedUrls[idx].devto && (
                          <a href={publishedUrls[idx].devto} target="_blank" rel="noreferrer" style={styles.publishedLink}>
                            ✓ Dev.to
                          </a>
                        )}
                        {publishedUrls[idx].linkedin && (
                          <span style={{ ...styles.publishedLink, textDecoration: "none", cursor: "default" }}>
                            ✓ LinkedIn
                          </span>
                        )}
                      </div>
                    ) : (
                      <button
                        style={styles.publishTriggerBtn}
                        onClick={() => setPublishDropdown(prev => ({ ...prev, [idx]: !prev[idx] }))}
                        disabled={publishing[idx]}
                      >
                        {publishing[idx] ? "Publishing..." : "Publish ↓"}
                      </button>
                    )}

                    {/* Dropdown */}
                    {publishDropdown[idx] && !publishedUrls[idx] && (
                      <div style={styles.publishDropdown}>
                        <div style={styles.publishDropdownTitle}>PUBLISH TO</div>

                        {/* Dev.to option */}
                        <div style={styles.platformOption}
                          onClick={() => togglePlatform(idx, "devto")}>
                          <input
                            type="checkbox"
                            style={styles.platformCheckbox}
                            checked={(selectedPlatforms[idx] || []).includes("devto")}
                            onChange={(e) => e.stopPropagation()}
                          />
                          <span>dev</span>
                          <span>Dev.to</span>
                        </div>

                        {/* LinkedIn option */}
                        <div style={styles.platformOption}
                          onClick={() => togglePlatform(idx, "linkedin")}>
                          <input
                            type="checkbox"
                            style={styles.platformCheckbox}
                            checked={(selectedPlatforms[idx] || []).includes("linkedin")}
                            onChange={(e) => e.stopPropagation()}
                          />
                          <span style={{ color: "#0077b5", fontWeight: 700 }}>in</span>
                          <span>LinkedIn</span>
                        </div>

                        {/* Select All */}
                        <div style={styles.selectAllOption}
                          onClick={() => toggleSelectAll(idx)}>
                          <input
                            type="checkbox"
                            style={styles.platformCheckbox}
                            checked={["devto", "linkedin"].every(p => (selectedPlatforms[idx] || []).includes(p))}
                            onChange={(e) => e.stopPropagation()}
                          />
                          <span>Select All</span>
                        </div>

                        {/* Publish button → opens form */}
                        <button
                          style={{
                            ...styles.publishDropdownBtn,
                            opacity: (selectedPlatforms[idx] || []).length === 0 ? 0.4 : 1,
                            cursor: (selectedPlatforms[idx] || []).length === 0 ? "not-allowed" : "pointer"
                          }}
                          onClick={() => {
                            if ((selectedPlatforms[idx] || []).length === 0) return;
                            setPublishDropdown(prev => ({ ...prev, [idx]: false }));
                            setPublishForm(prev => ({ ...prev, [idx]: true }));
                          }}
                          disabled={(selectedPlatforms[idx] || []).length === 0}
                        >
                          Next →
                        </button>
                      </div>
                    )}
                  </div>

                </div>
                {publishForm[idx] && !publishedUrls[idx] && (
                  <div style={styles.publishForm}>
                    <label style={styles.publishFormLabel}>Title</label>
                    <input
                      style={styles.publishFormInput}
                      placeholder="Enter your blog title..."
                      value={publishTitle[idx] || ""}
                      onChange={(e) => setPublishTitle(prev => ({ ...prev, [idx]: e.target.value }))}
                    />
                    <label style={styles.publishFormLabel}>Tags (comma separated)</label>
                    <input
                      style={styles.publishFormInput}
                      placeholder="ai, blogging, youtube, technology"
                      value={publishTags[idx] || ""}
                      onChange={(e) => setPublishTags(prev => ({ ...prev, [idx]: e.target.value }))}
                    />
                    {/* Label and textarea OUTSIDE the flex row */}
                    <label style={styles.publishFormLabel}>
                      Preview & Edit Content
                    </label>
                    <textarea
                      style={styles.editTextarea}
                      value={editContent[idx] !== undefined ? editContent[idx] : blog.content}
                      onChange={(e) => setEditContent(prev => ({ ...prev, [idx]: e.target.value }))}
                    />

                    {/* Buttons stay in flex row */}
                    <div style={styles.publishFormActions}>
                      <button
                        style={styles.publishConfirmBtn}
                        onClick={() => handlePublishAll(blog._id, idx)}
                      >
                        Publish →
                      </button>
                      <button
                        style={styles.publishCancelBtn}
                        onClick={() => setPublishForm(prev => ({ ...prev, [idx]: false }))}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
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
