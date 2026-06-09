import { motion } from "framer-motion";
import "../styles/contact.css";

export default function Contact() {
  return (
    <div className="contact-page">

      <div className="bg-grid"></div>

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* HERO */}

      <section className="contact-hero">

        <div className="contact-left">

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            Let's Build Better
            <span> Thinkers.</span>
          </motion.h1>

          <p>
            Whether you're a student, developer,
            educator or debate enthusiast,
            we'd love to connect and hear
            your ideas.
          </p>

          <div className="contact-buttons">
            <button>Email Us</button>
            <button className="outline-btn">
              Join Community
            </button>
          </div>

        </div>

        <div className="contact-right">

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000"
            alt="Team"
            className="contact-image"
          />

        </div>

      </section>

      {/* FLOATING WIDGETS */}

      <div className="floating-widget widget1">
        🧠 AI Coaching
      </div>

      <div className="floating-widget widget2">
        🎤 Live Debate
      </div>

      <div className="floating-widget widget4">
        ⚡ Rebuttal Engine
      </div>

      {/* CONTACT INFO */}

      <section className="contact-info-section">

        <h2>Get In Touch</h2>

        <div className="info-grid">

          <motion.div
            whileHover={{ y: -10 }}
            className="info-card"
          >
            <h3>📧 Email</h3>
            <p>hello@debateai.com</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="info-card"
          >
            <h3>📞 Phone</h3>
            <p>+91 98765 43210</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="info-card"
          >
            <h3>🌍 Location</h3>
            <p>India</p>
          </motion.div>

          <motion.div
            whileHover={{ y: -10 }}
            className="info-card"
          >
            <h3>💼 Partnerships</h3>
            <p>partner@debateai.com</p>
          </motion.div>

        </div>

      </section>

      {/* FAQ */}

      <section className="contact-faq">

        <h2>Frequently Asked Questions</h2>

        <div className="faq-grid">

          <div className="faq-card">
            <h3>How does DebateAI work?</h3>
            <p>
              DebateAI analyzes arguments,
              detects claims, checks facts
              and generates rebuttals.
            </p>
          </div>

          <div className="faq-card">
            <h3>Can I use voice debates?</h3>
            <p>
              Yes. Voice interaction is
              supported for real-time
              debate practice.
            </p>
          </div>

          <div className="faq-card">
            <h3>Is it useful for interviews?</h3>
            <p>
              Absolutely. It improves
              communication and critical
              thinking skills.
            </p>
          </div>

          <div className="faq-card">
            <h3>Is fact-checking included?</h3>
            <p>
              DebateAI validates claims
              using evidence and trusted
              sources.
            </p>
          </div>

        </div>

      </section>

      {/* CTA */}

      <section className="contact-cta">

        <h2>
          Ready To Become
          A Better Debater?
        </h2>

        <button>
          Start Debating
        </button>

      </section>

    </div>
  );
}