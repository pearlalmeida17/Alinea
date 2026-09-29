import { motion } from "framer-motion";

export default function AppBackdrop({ compact = false }) {
  return (
    <div className={`alinea-app-backdrop ${compact ? "is-compact" : ""}`} aria-hidden="true">
      <div className="backdrop-grid" />
      <motion.div
        className="backdrop-orb orb-left"
        animate={{ y: [0, -22, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="backdrop-orb orb-right"
        animate={{ y: [0, 18, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="backdrop-ring ring-one" />
      <div className="backdrop-ring ring-two" />
    </div>
  );
}
