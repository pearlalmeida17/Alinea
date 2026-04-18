import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import styles from "../styles/homeStyles";


const features = [
  {
    icon: "📝",
    title: "Multi-Post Generation",
    desc: "Generate multiple blog posts at different lengths and angles from a single video. Cover your full content calendar in minutes.",
  },
  {
    icon: "📱",
    title: "Social Adaptation",
    desc: "Auto-format your blog into Twitter threads, LinkedIn posts, and short-form snippets — each optimized for its platform.",
  },
  {
    icon: "🔌",
    title: "Platform Integrations",
    desc: "Connect Medium, Substack, LinkedIn, WordPress, and more. Manage all your publishing channels from a single dashboard.",
  },
  {
    icon: "⚡",
    title: "Lightning Fast",
    desc: "Real-time AI processing means your blog is ready in under 60 seconds. No waiting, no queues.",
  },
  {
    icon: "🎯",
    title: "SEO-Ready Output",
    desc: "Posts come with meta descriptions, keyword-rich headings, and structured formatting that search engines love.",
  },
  {
    icon: "🗂️",
    title: "Blog Library",
    desc: "All your AI-generated posts stored in one place. Edit, duplicate, or republish anytime from My Blogs.",
  },
];

const steps = [
  {
    num: "1",
    title: "Paste a YouTube URL",
    desc: "Drop any YouTube video link into the dashboard — a tutorial, podcast, keynote, anything.",
  },
  {
    num: "2",
    title: "AI Writes Your Blogs",
    desc: "Claude analyzes the video and generates SEO-ready blog posts at your chosen length and count.",
  },
  {
    num: "3",
    title: "Publish Everywhere",
    desc: "Connect your platforms once. Push to Medium, LinkedIn, Substack and more in a single click.",
  },
];

const stats = [
  { num: "60s", label: "Avg. generation time" },
  { num: "10k+", label: "Blogs generated" },
  { num: "5+", label: "Platform integrations" },
];

const platforms = ["Medium", "LinkedIn", "Twitter / X", "Substack", "WordPress", "Dev.to", "Hashnode", "Ghost"];

const Home = () => {
  const navigate = useNavigate();
  const { token } = useAuth();

  return (
    <div style={styles.page}>
      {/* Navbar */}
      <nav style={styles.nav}>
        <div style={styles.logo}>
          <div style={styles.logoIcon}>🧠</div>
          <span style={styles.logoText}>Alinea AI</span>
        </div>
        <div style={styles.navActions}>
          <button style={styles.navLogin} onClick={() => navigate("/login")}>Login</button>
          <button style={styles.navGetStarted} onClick={() => navigate("/signup")}>Get Started</button>
        </div>
      </nav>

      {/* Hero */}
      <section style={styles.hero}>
        <div style={styles.heroGlow} />
        <div style={styles.badge}>✦ Blog Generator — Now Live</div>
        <h1 style={styles.heroTitle}>
          Turn YouTube Videos Into{" "}
          <span style={styles.heroAccent}>Viral Content</span>
        </h1>
        <p style={styles.heroSub}>
          Paste a YouTube link. Our AI writes polished blog posts and adapts
          them for every platform — published in one click.
        </p>
        <div style={styles.heroBtns}>
          <button
            style={styles.btnPrimary}
            onClick={() => navigate(token ? "/dashboard" : "/signup")}
          >
            Start Building →
          </button>
          <button
            style={styles.btnSecondary}
            onClick={() => navigate(token ? "/dashboard" : "/login")}
          >
            View Dashboard
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section style={styles.howSection}>
        <div style={styles.container}>
          <p style={styles.eyebrow}>How it works</p>
          <h2 style={styles.sectionTitle}>Three steps. Zero friction.</h2>
          <p style={styles.sectionSub}>
            No writing skills needed. No manual reformatting. Just your video link and a click.
          </p>
          <div style={styles.stepsGrid}>
            {steps.map((s) => (
              <div key={s.num} style={styles.stepCard}>
                <div style={styles.stepNum}>{s.num}</div>
                <h4 style={styles.stepTitle}>{s.title}</h4>
                <p style={styles.stepDesc}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={styles.featuresSection}>
        <div style={styles.container}>
          <p style={styles.eyebrow}>Features</p>
          <h2 style={styles.sectionTitle}>Everything in one place</h2>
          <p style={styles.sectionSub}>
            No tab-switching. No copy-pasting across platforms. Your entire content pipeline, unified.
          </p>
          <div style={styles.featuresGrid}>
            {features.map((f) => (
              <div key={f.title} style={styles.featCard}>
                <div style={styles.featIcon}>{f.icon}</div>
                <h4 style={styles.featTitle}>{f.title}</h4>
                <p style={styles.featDesc}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div style={styles.statsRow}>
        {stats.map((s, i) => (
          <div
            key={s.num}
            style={{
              ...styles.stat,
              ...(i < stats.length - 1 ? styles.statBorder : {}),
            }}
          >
            <div style={styles.statNum}>{s.num}</div>
            <div style={styles.statLabel}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* Platforms */}
      <section style={{ ...styles.featuresSection, textAlign: "center" }}>
        <div style={styles.container}>
          <p style={styles.eyebrow}>Integrations</p>
          <h2 style={styles.sectionTitle}>Publish where your audience lives</h2>
          <p style={{ ...styles.sectionSub, margin: "0 auto 36px" }}>
            Connect once. Reach everywhere. More integrations added every month.
          </p>
          <div style={styles.platformPills}>
            {platforms.map((p) => (
              <div key={p} style={styles.pill}>{p}</div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={styles.ctaSection}>
        <div style={styles.ctaBox}>
          <div style={styles.ctaGlow} />
          <h2 style={styles.ctaTitle}>Ready to Build the Future?</h2>
          <p style={styles.ctaSub}>
            Join thousands of creators using Alinea AI to turn videos into content empires.
          </p>
          <button style={styles.btnPrimary} onClick={() => navigate("/signup")}>
            Get Started Free →
          </button>
        </div>
      </section>
    </div>
  );
};

export default Home;