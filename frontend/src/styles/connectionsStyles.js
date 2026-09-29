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
  header: { marginBottom: 36 },
  pageTitle: { fontSize: 36, fontWeight: 800, margin: "0 0 6px", letterSpacing: "-0.5px" },
  pageSub: { color: "#6b7280", fontSize: 15, margin: 0 },

  // ── Platform Cards Container ──
  platformGrid: { display: "flex", flexDirection: "column", gap: 16 },

  // ── Individual Platform Card ──
  platformCard: {
    background: "#111", border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20, padding: "28px 32px",
  },
  platformHeader: { display: "flex", alignItems: "center", gap: 16, marginBottom: 20 },
  platformIcon: {
    width: 48, height: 48, borderRadius: 14,
    background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, flexShrink: 0,
  },
  platformInfo: { flex: 1 },
  platformName: { fontSize: 18, fontWeight: 700, margin: "0 0 4px" },
  platformDesc: { fontSize: 13, color: "#6b7280", margin: 0 },
  connectedBadge: {
    background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.3)",
    color: "#34d399", padding: "4px 12px", borderRadius: 999, fontSize: 12, fontWeight: 600,
  },

  // ── Input Area ──
  inputWrap: {
    display: "flex", alignItems: "center",
    background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, padding: "0 16px", marginBottom: 12,
  },
  input: {
    flex: 1, background: "none", border: "none", outline: "none",
    color: "#fff", fontSize: 14, padding: "13px 0", fontFamily: "'Sora','DM Sans',sans-serif",
  },

  // ── Buttons ──
  connectBtn: {
    background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    border: "none", color: "#fff", fontSize: 14, fontWeight: 700,
    padding: "13px 24px", borderRadius: 12, cursor: "pointer", width: "100%",
  },
  disconnectBtn: {
    background: "transparent", border: "1px solid rgba(255,255,255,0.1)",
    color: "#6b7280", fontSize: 13, fontWeight: 500,
    padding: "8px 16px", borderRadius: 10, cursor: "pointer",
  },

  // ── Status messages ──
  successMsg: { color: "#34d399", fontSize: 13, marginTop: 8 },
  errorMsg: { color: "#f87171", fontSize: 13, marginTop: 8 },

  // ── How to get key link ──
  helpText: { fontSize: 12, color: "#4b5563", marginTop: 8 },
  helpLink: { color: "#7c3aed", cursor: "pointer", textDecoration: "underline" },
  userSection: {
    display: "flex", alignItems: "center", gap: 12,
    padding: "12px 8px", marginBottom: 24,
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    paddingBottom: 20,
  },

  avatar: {
    width: 38, height: 38, borderRadius: "50%",
    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0,
  },
  userName: { fontSize: 13, fontWeight: 600, color: "#fff", marginBottom: 2 },
  userEmail: { fontSize: 11, color: "#6b7280", },
};


export default styles;