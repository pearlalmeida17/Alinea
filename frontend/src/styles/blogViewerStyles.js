const styles = {
  page: { display: "flex", minHeight: "100vh", backgroundColor: "#0a0a0a", fontFamily: "'Sora','DM Sans',sans-serif", color: "#fff" },
  sidebar: {
    width: 240, background: "#0d0d0d", borderRight: "1px solid rgba(255,255,255,0.07)",
    display: "flex", flexDirection: "column", padding: "24px 16px", flexShrink: 0,
  },
  sidebarLogo: { display: "flex", alignItems: "center", gap: 10, marginBottom: 40, padding: "0 8px" },
  logoIcon: {
    width: 34, height: 34, background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18,
  },
  logoText: { fontSize: 17, fontWeight: 700 },
  sidebarNav: { flex: 1, display: "flex", flexDirection: "column", gap: 4 },
  navItem: {
    display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
    borderRadius: 10, color: "#6b7280", cursor: "pointer", fontSize: 14, fontWeight: 500,
  },
  navItemActive: {
    display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
    borderRadius: 10, background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600,
  },
  sidebarLogout: {
    display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
    borderRadius: 10, color: "#6b7280", cursor: "pointer", fontSize: 14, fontWeight: 500,
  },
  main: { flex: 1, padding: "40px 48px", overflowY: "auto" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 36 },
  pageTitle: { fontSize: 36, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px" },
  pageSub: { color: "#6b7280", fontSize: 15, margin: 0 },
  newBtn: {
    background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    border: "none", color: "#fff", fontSize: 14, fontWeight: 700,
    padding: "12px 22px", borderRadius: 12, cursor: "pointer",
  },
  emptyState: {
    display: "flex", flexDirection: "column", alignItems: "center",
    justifyContent: "center", padding: "80px 24px", textAlign: "center",
    background: "#111", borderRadius: 20, border: "1px solid rgba(255,255,255,0.07)",
  },
  emptyIcon: { fontSize: 48, marginBottom: 16 },
  blogList: { display: "flex", flexDirection: "column", gap: 16 },
  blogCard: {
    background: "#111", border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16, padding: "24px",
  },
  blogCardHeader: { display: "flex", alignItems: "center", gap: 12, marginBottom: 12 },
  blogIndex: {
    width: 32, height: 32, background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 13, fontWeight: 700, flexShrink: 0,
  },
  blogMeta: { flex: 1 },
  blogTag: {
    background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)",
    color: "#a78bfa", padding: "3px 10px", borderRadius: 999, fontSize: 11, fontWeight: 600,
  },
  expandBtn: {
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    color: "#9ca3af", padding: "6px 14px", borderRadius: 8, cursor: "pointer", fontSize: 12,
  },
  blogPreview: { color: "#9ca3af", fontSize: 14, lineHeight: 1.7 },
  blogFull: {
    marginTop: 16, color: "#d1d5db", fontSize: 15, lineHeight: 1.8,
    borderTop: "1px solid rgba(255,255,255,0.07)", paddingTop: 16, whiteSpace: "pre-wrap",
  },
};

export default styles