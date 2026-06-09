import { motion } from "framer-motion";
import FloatingCards from "./FloatingCards";
import heroImage from "../assets/hero-ai.svg";

export default function Hero() {
  return (
    <section className="hero">

      <div className="hero-left">

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Debate Better.
          <br />
          Think Sharper.
          <br />
          <span>Speak Smarter.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Practice debates with AI, strengthen
          critical thinking, improve communication
          skills and receive instant feedback on
          every argument.
        </motion.p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Start Your First Debate
          </button>

          <button className="secondary-btn">
            Learn More
          </button>
        </div>

      </div>

      <div className="hero-right">

        <motion.img
          src={heroImage}
          alt="AI Debate"
          className="hero-image"
          animate={{
            y: [0, -15, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity
          }}
        />

        <FloatingCards />

      </div>

    </section>
  );
}