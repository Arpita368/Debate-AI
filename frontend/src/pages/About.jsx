import "../styles/about.css";
import "../styles/Home.css";
import img1 from "../assets/about1.webp";
import img2 from "../assets/about2.jpg";
import img3 from "../assets/about3.webp";

export default function About() {
  return (
    <div className="about-page">

      <section className="about-header">
        <h1>About DebateAI</h1>
        <p>
          Building stronger thinkers, speakers and leaders through
          AI-powered debate practice.
        </p>
      </section>

      {/* SECTION 1 */}

      <section className="about-section">

        <div className="about-card left-card">
          <h2>The DebateAI Vision</h2>

          <h4>Why We Built It</h4>

          <p>
            Most students spend years studying information but rarely
            get opportunities to challenge ideas, defend positions,
            and improve reasoning skills.
          </p>

          <p>
            DebateAI was created to provide a safe and engaging
            environment where anyone can practice communication,
            critical thinking and structured argumentation.
          </p>
        </div>

        <div className="about-image-box">
          <img src={img1} alt="Vision" />
        </div>

      </section>

      {/* SECTION 2 */}

      <section className="about-section reverse">

        <div className="about-image-box">
          <img src={img2} alt="Method" />
        </div>

        <div className="about-card right-card">

          <div className="about-badge">
            AI
          </div>

          <h2>Our Method</h2>

          <h4>How It Works</h4>

          <p>
            DebateAI listens to your arguments, identifies claims,
            searches for evidence, evaluates logic and provides
            intelligent counterarguments.
          </p>

          <p>
            Instead of memorizing answers, users learn how to think,
            reason and communicate effectively.
          </p>

        </div>

      </section>

      {/* SECTION 3 */}

      <section className="about-section">

        <div className="about-card left-card">

          <div className="star-badge">
            
          </div>

          <h2>Our Mission</h2>

          <h4>What Drives Us</h4>

          <p>
            We believe strong communication and critical thinking
            should be accessible to everyone.
          </p>

          <p>
            Our goal is to help students, professionals and lifelong
            learners become more confident speakers and better
            decision makers.
          </p>

        </div>

        <div className="about-image-box">
          <img src={img3} alt="Mission" />
        </div>

      </section>

      {/* STATS */}

      <section className="about-stats">

      </section>

    </div>
  );
}