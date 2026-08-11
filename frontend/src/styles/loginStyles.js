const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#0a0a0a",
    display: "flex", alignItems: "center", justifyContent: "center",
    background: "radial-gradient(ellipse 60% 50% at 30% 60%, rgba(124,58,237,0.12) 0%, transparent 70%), #0a0a0a",
    fontFamily: "'Sora', 'DM Sans', sans-serif",
  },
  card: {
    background: "#111", border: "1px solid rgba(255,255,255,0.08)",
    borderRadius: 20, padding: "48px 40px", width: "100%", maxWidth: 480,
  },
  logoRow: { display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 28 },
  logoIcon: {
    width: 40, height: 40, borderRadius: 12,
    background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
  },
  logoText: { color: "#fff", fontSize: 20, fontWeight: 700 },
  title: { textAlign: "center", fontSize: 30, fontWeight: 800, color: "#fff", margin: "0 0 8px", letterSpacing: "-0.5px" },
  sub: { textAlign: "center", color: "#6b7280", fontSize: 15, marginBottom: 32 },
  label: { display: "block", color: "#d1d5db", fontSize: 14, fontWeight: 600, marginBottom: 8 },
  inputWrap: {
    display: "flex", alignItems: "center",
    background: "#1a1a1a", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 12, marginBottom: 20, padding: "0 16px",
  },
  inputIcon: { fontSize: 16, marginRight: 10, opacity: 0.5 },
  input: {
    flex: 1, background: "none", border: "none", outline: "none",
    color: "#fff", fontSize: 15, padding: "14px 0",
  },
  btn: {
    width: "100%", background: "linear-gradient(135deg, #7c3aed, #6d28d9)",
    border: "none", color: "#fff", fontSize: 16, fontWeight: 700,
    padding: "15px", borderRadius: 12, cursor: "pointer", marginTop: 4, marginBottom: 20,
  },
  switchText: { textAlign: "center", color: "#6b7280", fontSize: 14, marginBottom: 12 },
  link: { color: "#7c3aed", cursor: "pointer", fontWeight: 600 },
  backLink: { textAlign: "center", color: "#4b5563", fontSize: 13, cursor: "pointer" },


divider: {
    display: "flex", alignItems: "center", gap: 12, margin: "4px 0 16px",
  },
  dividerLine: {
    flex: 1, height: 1, background: "rgba(255,255,255,0.08)",
  },
  dividerText: {
    color: "#4b5563", fontSize: 13,
  },

  // ── Google Button ──
  googleBtn: {
    width: "100%",
    display: "flex", alignItems: "center", justifyContent: "center", gap: 10,
    background: "#1a1a1a",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff", fontSize: 15, fontWeight: 600,
    padding: "14px", borderRadius: 12, cursor: "pointer",
    marginBottom: 24, transition: "border-color 0.2s",
  },

  switchText: { textAlign: "center", color: "#6b7280", fontSize: 14, marginBottom: 12 },
  link: { color: "#7c3aed", cursor: "pointer", fontWeight: 600 },
  backLink: { textAlign: "center", color: "#4b5563", fontSize: 13, cursor: "pointer" },
};

export default styles;