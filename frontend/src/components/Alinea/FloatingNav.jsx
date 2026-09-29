import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function FloatingNav({ token }) {
  const navigate = useNavigate();

  return (
    <motion.nav
      className="alinea-floating-nav"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.8,
        ease: "easeOut",
      }}
      style={{ position: "fixed" }}
    >
      <div
        onClick={() => navigate("/")}
        className="alinea-nav-brand"
      >
        ALINEA
      </div>

      <motion.button
        whileHover={{
          scale: 1.04,
        }}
        whileTap={{
          scale: 0.96,
        }}
        onClick={() =>
          navigate(token ? "/dashboard" : "/login")
        }
        className="alinea-nav-cta"
      >
        {token ? "DASHBOARD →" : "LOGIN →"}
      </motion.button>
    </motion.nav>
  );
}
