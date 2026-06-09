import { motion } from "framer-motion";
import "../styles/home.css";

import aiStudent from "../assets/ai-student.jpg";
import aiCoach from "../assets/ai-coach.png";

import { Link, useNavigate } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">

      {/* Background Effects */}

      <div className="bg-grid"></div>

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      <Navbar />

      <Hero />

      <Benefits />

      <Features />

      <Timeline />

      <Stats />

      <CTA />

      <Footer />

    </div>
  );
}

/* ==========================
   NAVBAR
========================== */

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        Debate<span>AI</span>
      </div>

      {/* Links */}
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Actions */}
      <div className="nav-actions">
        <button
          className="login-btn"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button
          className="register-btn"
          onClick={() => navigate("/register")}
        >
          Register
        </button>
      </div>

    </nav>
  );
}

/* ==========================
   HERO
========================== */

function Hero() {
  return (
    <section className="hero">

      {/* Floating Objects */}

      <div className="floating-orb orb1"></div>
      <div className="floating-orb orb2"></div>
      <div className="floating-orb orb3"></div>

      <div className="particle p1"></div>
      <div className="particle p2"></div>
      <div className="particle p3"></div>
      <div className="particle p4"></div>

      <div className="hero-left">

        <motion.div
          className="hero-badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
        >
          🚀 AI-Powered Debate Training
        </motion.div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 50
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8
          }}
        >
          Become A Better
          <br />
          Thinker,
          <br />
          Speaker &
          <span> Debater</span>
        </motion.h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 30
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.3,
            duration: 0.8
          }}
        >
          Practice debates with AI, improve communication
          skills, sharpen critical thinking, prepare for
          interviews, and receive instant feedback from
          your personal AI debate coach — available 24/7.
        </motion.p>

        <div className="hero-buttons">

          <motion.button
            className="primary-btn"
            whileHover={{
              scale: 1.05
            }}
          >
            Start Debating
          </motion.button>

          <Link to="/about">
  <motion.button
    className="secondary-btn"
    whileHover={{ scale: 1.05 }}
  >
    About Us
  </motion.button>
</Link>

        </div>

        <div className="hero-trust">

          <div>
            ⭐ 4.9/5 Rating
          </div>

          <div>
            🎤 100+ Debate Topics
          </div>

          <div>
            ⚡ Instant Feedback
          </div>

        </div>

      </div>

      <div className="hero-right">

        <FloatingCards />

        <motion.img
          src={aiStudent}
          alt="AI Student"
          className="hero-image"
          animate={{
            y: [0, -15, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity
          }}
        />

      </div>

    </section>
  );
}

/* ==========================
   FLOATING CARDS
========================== */

function FloatingCards() {
  return (
    <>
      {/* NEWS CARD */}

      <motion.div
        className="news-card card1"
        animate={{
          y: [0, -18, 0]
        }}
        transition={{
          duration: 4,
          repeat: Infinity
        }}
      >
        <div className="card-tag blue">
          📰 BBC NEWS
        </div>

        <h4>
          Should AI Replace
          Traditional Education?
        </h4>

        <p>
          24 Arguments Found
        </p>
      </motion.div>

      {/* SCORE CARD */}

      <motion.div
        className="news-card card2"
        animate={{
          y: [0, -28, 0]
        }}
        transition={{
          duration: 5,
          repeat: Infinity
        }}
      >
        <div className="card-tag green">
          🤖 AI COACH
        </div>

        <h4>
          Argument Quality
        </h4>

        <p>
          87 / 100 Score
        </p>
      </motion.div>

      {/* TOPIC CARD */}

      <motion.div
        className="news-card card3"
        animate={{
          y: [0, -15, 0]
        }}
        transition={{
          duration: 3.5,
          repeat: Infinity
        }}
      >
        <div className="card-tag pink">
          🎯 TODAY'S DEBATE
        </div>

        <h4>
          Universal Basic Income
        </h4>

        <p>
          14 Supporting Claims
        </p>
      </motion.div>

      {/* EXTRA CARD */}

      
    </>
  );
}

/* ==========================
   BENEFITS
========================== */

function Benefits() {
  const benefits = [
    {
      title: "Communication Skills",
      text: "Express your thoughts clearly and confidently."
    },
    {
      title: "Critical Thinking",
      text: "Analyze evidence and evaluate arguments."
    },
    {
      title: "24/7 AI Debate Partner",
      text: "Practice debates anytime."
    },
    {
      title: "Interview Preparation",
      text: "Build confidence for placements and interviews."
    },
    {
      title: "Instant Feedback",
      text: "Receive real-time AI analysis."
    },
    {
      title: "Explore Both Sides",
      text: "Understand opposing perspectives."
    }
  ];

  return (
    <section className="benefits">

      <h2>
        How Debate AI Helps You
      </h2>

      <div className="benefit-grid">

        {benefits.map((item) => (
          <div
            key={item.title}
            className="benefit-card"
          >
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        ))}

      </div>

    </section>
  );
}

/* ==========================
   FEATURES
========================== */

function Features() {
  const features = [
    "🔍 Fact Checking",
    "🎯 Claim Detection",
    "📚 Evidence Search",
    "⚖️ Bias Analysis",
    "🧠 AI Rebuttals",
    "🎤 Speech Feedback",
    "💡 Critical Thinking",
    "🚀 Interview Practice",
  ];

  return (
    <section className="features">
      <h2>Meet Your AI Debate Coach</h2>

      <div className="features-layout">

        <div className="coach-container">
          <img
            src={aiCoach}
            alt="AI Coach"
            className="coach-image"
          />
        </div>

        <div className="bubble-container">
          {features.map((feature) => (
            <div className="feature-bubble" key={feature}>
              {feature}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

/* ==========================
   TIMELINE
========================== */

function Timeline() {
  return (
    <section className="timeline">

      <h2>
        How It Works
      </h2>

      <div className="timeline-row">

        <div>🎤 Speak</div>

        <div>→</div>

        <div>🧠 Analyze</div>

        <div>→</div>

        <div>📚 Fact Check</div>

        <div>→</div>

        <div>💡 Insights</div>

      </div>

    </section>
  );
}

/* ==========================
   STATS
========================== */

function Stats() {
  return (
    <section className="stats">

      <div className="stat">
        <h1>24/7</h1>
        <p>Available Anytime</p>
      </div>

      <div className="stat">
        <h1>100+</h1>
        <p>Debate Topics</p>
      </div>

      <div className="stat">
        <h1>Instant</h1>
        <p>AI Feedback</p>
      </div>

      <div className="stat">
        <h1>∞</h1>
        <p>Practice Sessions</p>
      </div>

    </section>
  );
}

/* ==========================
   CTA
========================== */

function CTA() {
  return (
    <section className="cta">

      <h2>
        Turn Every Conversation
        Into A Learning Opportunity
      </h2>

      <button className="cta-btn">
        Start Your First Debate
      </button>

    </section>
  );
}

/* ==========================
   FOOTER
========================== */

function Footer() {
  return (
    <footer className="footer">

      <h2>DebateAI</h2>

      <p>
        AI-powered debate training
        for students, professionals,
        and lifelong learners.
      </p>

    </footer>
  );
}