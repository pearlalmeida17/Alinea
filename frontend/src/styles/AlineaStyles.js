const styles = {
  hero: {
    position: "relative",
    minHeight: "calc(100vh - 76px)",
    overflow: "hidden",
    display: "grid",
    gridTemplateColumns: "minmax(0, 1fr) minmax(420px, 0.95fr)",
    alignItems: "center",
    gap: "clamp(24px, 6vw, 110px)",
    padding: "clamp(110px, 13vh, 170px) clamp(28px, 7vw, 110px) 70px",
    background: "#080b12",
    color: "#f5f1e8",
  },
  heroCopy: { position: "relative", zIndex: 2, maxWidth: 640 },
  kicker: { margin: "0 0 28px", fontSize: 11, letterSpacing: "0.2em", color: "#89b8a2", fontWeight: 700 },
  title: { margin: 0, fontSize: "clamp(58px, 8vw, 124px)", lineHeight: 0.9, letterSpacing: "-0.07em", fontWeight: 500 },
  subtitle: { margin: "34px 0 0", color: "rgba(245,241,232,.62)", fontSize: 16, lineHeight: 1.7, maxWidth: 460 },
  heroActions: { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 22, marginTop: 44 },
  button: { padding: "16px 22px", border: "0", borderRadius: 999, background: "#d4f38a", color: "#10150e", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", cursor: "pointer", boxShadow: "0 12px 34px rgba(212,243,138,.17)" },
  microcopy: { fontSize: 10, letterSpacing: "0.14em", color: "rgba(245,241,232,.42)" },
};

export default styles;
