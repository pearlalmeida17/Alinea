import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import styles from "../../styles/AlineaStyles";

export default function AlineaHero({ token }) {
  const navigate = useNavigate();

  return (
    <section className="alinea-hero" style={styles.hero}>
      <div className="alinea-grid" aria-hidden="true" />
      <div className="alinea-orbit orbit-one" aria-hidden="true" />
      <div className="alinea-orbit orbit-two" aria-hidden="true" />

      <div style={styles.heroCopy}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <p style={styles.kicker}>AI CONTENT OPERATING SYSTEM <span>● LIVE</span></p>
          <h1 style={styles.title}>Turn one story<br /><em>into momentum.</em></h1>
          <p style={styles.subtitle}>Alinea turns long-form video into clear, publish-ready writing. One transcript becomes a whole constellation of ideas.</p>
          <div style={styles.heroActions}>
            <motion.button style={styles.button} whileHover={{ y: -3 }} whileTap={{ scale: 0.97 }} onClick={() => navigate(token ? "/dashboard" : "/login")}>
              {token ? "OPEN WORKSPACE →" : "START CREATING →"}
            </motion.button>
            <span style={styles.microcopy}>TRANSCRIPT → DRAFT → DISTRIBUTE</span>
          </div>
          <div className="alinea-proof-row">
            <span><strong>1–5</strong> drafts per source</span>
            <span><strong>Gemini</strong> guided writing</span>
            <span><strong>2</strong> publishing channels</span>
          </div>
        </motion.div>
      </div>

      <motion.div className="alinea-visual" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }}>
        <div className="alinea-sphere"><div className="sphere-core" /><div className="sphere-shine" /></div>
        <div className="visual-card card-transcript"><span>01 / SOURCE</span><strong>youtube.com/watch</strong><small>captions detected · 42:18</small></div>
        <div className="visual-card card-output"><span>02 / OUTPUT</span><strong>3 publish-ready drafts</strong><small>SEO structure · 1,842 words</small></div>
        <div className="visual-card card-signal"><span>03 / SIGNAL</span><strong>voice + intent matched</strong><small>editorial profile aligned</small></div>
        <div className="visual-label">ALINEA / 01</div>
      </motion.div>
    </section>
  );
}
