const styles = {
  page: {
    display: "flex",
    minHeight: "100vh",
    backgroundColor: "#0a0a0a",
    fontFamily: "'Sora', 'DM Sans', sans-serif",
    color: "#fff",
  },

  sidebar: {
    width: 286,
    background: "#090d15",
    borderRight: "1px solid rgba(210,244,213,0.12)",
    display: "flex",
    flexDirection: "column",
    padding: "24px 16px",
    flexShrink: 0,
  },

  sidebarLogo: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    marginBottom: 40,
    padding: "0 8px",
  },

  logoIcon: {
    width: 34,
    height: 34,
    background: "linear-gradient(135deg,#d4f38a,#55b99b)",
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 18,
  },

  logoText: {
    fontSize: 17,
    fontWeight: 700,
  },

  sidebarNav: {
    flex: 1,
    display: "flex",
    flexDirection: "column",
    gap: 4,
  },

  navItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "11px 14px",
    borderRadius: 12,
    color: "#778094",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
  },

  navItemActive: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "11px 14px",
    borderRadius: 12,
    background:
      "linear-gradient(135deg,#d4f38a,#55b99b)",
    color: "#10150e",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 700,
  },

  sidebarLogout: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "11px 14px",
    borderRadius: 10,
    color: "#778094",
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
  },

  main: {
    flex: 1,
    padding: "34px 60px 60px",
    overflowY: "auto",
  },

  header: {
    marginBottom: 36,
  },

  pageTitle: {
    fontSize: 34,
    fontWeight: 800,
    margin: "0 0 6px",
    letterSpacing: "-1.4px",
  },

  pageSub: {
    color: "#778094",
    fontSize: 16,
    margin: 0,
  },

  generateCard: {
    background: "rgba(14,21,31,.86)",
    border: "1px solid rgba(210,244,213,0.15)",
    borderRadius: 24,
    padding: "44px",
    marginBottom: 40,
  },

  cardTitle: {
    fontSize: 23,
    fontWeight: 800,
    margin: "0 0 8px",
    letterSpacing: "-0.7px",
  },

  cardSub: {
    color: "#778094",
    fontSize: 16,
    marginBottom: 34,
  },

  formGrid: {
    display: "flex",
    flexDirection: "column",
    gap: 0,
  },

  formGroup: {
    marginBottom: 20,
  },

  formRow: {
    display: "flex",
    gap: 16,
    marginBottom: 20,
  },

  label: {
    display: "block",
    color: "#d5d8df",
    fontSize: 16,
    fontWeight: 700,
    marginBottom: 10,
  },

  inputWrap: {
    display: "flex",
    alignItems: "center",
    background: "#0d1015",
    border: "1px solid rgba(255,255,255,0.12)",
    borderRadius: 15,
    padding: "0 18px",
  },

  inputIcon: {
    fontSize: 16,
    marginRight: 12,
    opacity: 0.55,
  },

  input: {
    flex: 1,
    background: "none",
    border: "none",
    outline: "none",
    color: "#fff",
    fontSize: 16,
    padding: "15px 0",
  },

  error: {
    color: "#f87171",
    fontSize: 13,
    marginBottom: 16,
  },

  generateBtn: {
    background:
      "linear-gradient(135deg,#d4f38a,#55b99b)",
    border: "none",
    color: "#10150e",
    fontSize: 17,
    fontWeight: 800,
    padding: "16px 40px",
    borderRadius: 14,
    cursor: "pointer",
  },

  infoCards: {
    display: "flex",
    gap: 16,
  },

  infoCard: {
    flex: 1,
    background: "rgba(14,21,31,.86)",
    border: "1px solid rgba(210,244,213,0.14)",
    borderRadius: 18,
    padding: "25px 30px",
    display: "flex",
    alignItems: "center",
    gap: 18,
  },

  infoIcon: {
    width: 50,
    height: 50,
    background:
      "linear-gradient(135deg,#7628ed,#8b36e7)",
    borderRadius: 14,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 22,
    flexShrink: 0,
  },

  infoVal: {
    fontSize: 22,
    fontWeight: 800,
    marginBottom: 3,
  },

  infoLabel: {
    fontSize: 14,
    color: "#778094",
    fontWeight: 500,
  },

  userSection: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 8px",
    marginBottom: 24,
    borderBottom: "1px solid rgba(255,255,255,0.07)",
    paddingBottom: 20,
  },

  avatar: {
    width: 38,
    height: 38,
    borderRadius: "50%",
    background:
      "linear-gradient(135deg, #7c3aed, #6d28d9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 13,
    fontWeight: 700,
    color: "#fff",
    flexShrink: 0,
  },

  userName: {
    fontSize: 13,
    fontWeight: 600,
    color: "#fff",
    marginBottom: 2,
  },

  userEmail: {
    fontSize: 11,
    color: "#6b7280",
  },
};

export default styles;