import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

import AlineaHero from "../components/Alinea/AlineaHero";
import FloatingNav from "../components/Alinea/FloatingNav";
import { motion } from "framer-motion";

const steps = [
  { number: "01", title: "Bring the source", text: "Paste a YouTube link and let Alinea extract the transcript and structure the signal." },
  { number: "02", title: "Shape the voice", text: "Choose length, audience, and editorial direction before the first draft is generated." },
  { number: "03", title: "Distribute the idea", text: "Review clean Markdown, sort your drafts, and publish to the channels that matter." },
];

const features = [
  ["Transcript intelligence", "Captures the actual story before the writing begins."],
  ["Editorial controls", "Tune length, prompts, and audience without losing your voice."],
  ["Publishing flow", "Move from draft to Dev.to or LinkedIn with less context switching."],
];

export default function Home() {
  const { token } = useAuth();
  const navigate = useNavigate();

  return (
    <main className="alinea-home">
      <FloatingNav token={token} />

      <AlineaHero token={token} />

      <section className="alinea-proof-band">
        <p>FROM LONG-FORM INPUT TO PUBLISH-READY OUTPUT</p>
        <div className="alinea-proof-band-grid">
          <span>YOUTUBE TRANSCRIPTS</span><span>STRUCTURED MARKDOWN</span><span>DEV.TO + LINKEDIN</span>
        </div>
      </section>

      <section className="alinea-section alinea-process-section">
        <div className="alinea-section-heading">
          <p className="alinea-eyebrow">THE ALINEA LOOP</p>
          <h2>Make the distance<br /><em>between ideas smaller.</em></h2>
          <p>Every screen is designed around the same simple movement: source, shape, distribute.</p>
        </div>
        <div className="alinea-step-grid">
          {steps.map((step, index) => (
            <motion.article className="alinea-step-card" key={step.number} whileHover={{ y: -8, rotateX: 3, rotateY: index === 1 ? -2 : 2 }}>
              <span className="step-number">{step.number}</span>
              <div className="step-line" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <span className="step-arrow">↗</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="alinea-section alinea-feature-section">
        <div className="alinea-feature-visual">
          <div className="feature-window">
            <div className="window-top"><span>ALINEA / WORKSPACE</span><span>● READY</span></div>
            <div className="window-body">
              <span className="window-label">CURRENT SOURCE</span>
              <strong>How to build a life around meaningful work</strong>
              <div className="window-progress"><i /></div>
              <div className="window-tags"><span>LONG-FORM</span><span>EDITORIAL</span><span>3 OUTPUTS</span></div>
            </div>
          </div>
        </div>
        <div className="alinea-feature-copy">
          <p className="alinea-eyebrow">A QUIETER KIND OF AUTOMATION</p>
          <h2>Your workflow,<br /><em>with a point of view.</em></h2>
          {features.map(([title, text]) => <div className="alinea-feature-row" key={title}><span>+</span><div><h3>{title}</h3><p>{text}</p></div></div>)}
        </div>
      </section>

      <section className="alinea-final-cta">
        <div><p className="alinea-eyebrow">READY WHEN YOU ARE</p><h2>Give the next idea<br /><em>somewhere to go.</em></h2></div>
        <motion.button whileHover={{ y: -4 }} whileTap={{ scale: 0.97 }} onClick={() => navigate(token ? "/dashboard" : "/login")}>{token ? "OPEN WORKSPACE →" : "START CREATING →"}</motion.button>
      </section>

    </main>
  );
}
