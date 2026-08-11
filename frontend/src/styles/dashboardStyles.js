const styles = {
  page: { display: "flex", minHeight: "100vh", backgroundColor: "#0a0a0a", fontFamily: "'Sora', 'DM Sans', sans-serif", color: "#fff" },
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
  generateCard: {
    background: "#111", border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 20, padding: "36px", marginBottom: 32,
  },
  cardTitle: { fontSize: 22, fontWeight: 700, margin: "0 0 6px" },
  cardSub: { color: "#6b7280", fontSize: 14, marginBottom: 32 },
  formGrid: { display: "flex", flexDirection: "column", gap: 0 },
  formGroup: { marginBottom: 20 },
  formRow: { display: "flex", gap: 16, marginBottom: 20 },
  label: { display: "block", color: "#d1d5db", fontSize: 13, fontWeight: 600, marginBottom: 8 },
  inputWrap: {
    display: "flex", alignItems: "center",
    background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, padding: "0 14px",
  },
  inputIcon: { fontSize: 15, marginRight: 10, opacity: 0.5 },
  input: {
    flex: 1, background: "none", border: "none", outline: "none",
    color: "#fff", fontSize: 14, padding: "13px 0",
  },
  error: { color: "#f87171", fontSize: 13, marginBottom: 16 },
  generateBtn: {
    background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    border: "none", color: "#fff", fontSize: 15, fontWeight: 700,
    padding: "14px 32px", borderRadius: 12, cursor: "pointer",
  },
  infoCards: { display: "flex", gap: 16 },
  infoCard: {
    flex: 1, background: "#111", border: "1px solid rgba(255,255,255,0.07)",
    borderRadius: 16, padding: "24px", display: "flex", alignItems: "center", gap: 16,
  },
  infoIcon: {
    width: 48, height: 48, background: "linear-gradient(135deg,#7c3aed,#6d28d9)",
    borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, flexShrink: 0,
  },
  infoVal: { fontSize: 18, fontWeight: 700, marginBottom: 2 },
  infoLabel: { fontSize: 12, color: "#6b7280", fontWeight: 500 },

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