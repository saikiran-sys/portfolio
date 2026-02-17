import React, { useState, useEffect } from "react";
import "./App.css";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function App() {

  const [active, setActive] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((sec) => {
        const top = window.scrollY;
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");

        if (top >= offset && top < offset + height) {
          setActive(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="logo">Sai Kiran</div>
        <div className="nav-links">
          <a href="#about" className={active === "about" ? "active" : ""}>About</a>
          <a href="#projects" className={active === "projects" ? "active" : ""}>Projects</a>
          <a href="#skills" className={active === "skills" ? "active" : ""}>Skills</a>
          <a href="#github" className={active === "github" ? "active" : ""}>GitHub</a>
         
          <a href="#contact" className={active === "contact" ? "active" : ""}>Contact</a>
        <a href="#feedback" className={active === "feedback" ? "active" : ""}>
  Feedback
</a>

        
        </div>
      </nav>

      {/* HERO */}
     <section className="hero">

  <div className="hero-layout">

    <div className="hero-text">

  <h3 className="intro">Hi, I'm</h3>

  <h1 className="name">
    Vattepu Sai Kiran
  </h1>

  <h2 className="headline">
    Building scalable <span>full-stack systems</span>  
    & intelligent applications.
  </h2>

  <p>
    Computer Science Engineer focused on clean architecture,
    performance-driven systems, and modern web technologies.
  </p>

  <div className="hero-actions">
    <a href="#projects" className="primary-btn">View Work</a>

    <div className="socials">
      <a href="https://github.com/saikiran-sys">
        <FaGithub />
      </a>
      <a href="https://linkedin.com/in/saikiranvattepu">
        <FaLinkedin />
      </a>
    </div>
  </div>

</div>


    <div className="hero-image">
      <img src="/profile.jpeg" alt="Sai Kiran" />
    </div>

  </div>

</section>


      {/* ABOUT */}
      <motion.section
        id="about"
        className="section narrow"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>About</h2>
        <p>
          I’m a Computer Science Engineering student with strong foundations in 
          Data Structures, Machine Learning, and MERN stack development. 
          I focus on building scalable, maintainable, and performance-driven systems.
        </p>
      </motion.section>

      {/* PROJECTS */}
      <motion.section
        id="projects"
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Selected Work</h2>

        <div className="project-grid">

          <div className="project-card">
            <img src="/marketflow.png" alt="MarketFlow" />
            <h3>MarketFlow</h3>
            <p>
              AI-powered financial analytics dashboard built using MERN
              and time-series ML forecasting.
            </p>

            <div className="badges">
              <span>MERN</span>
              <span>Machine Learning</span>
              <span>MongoDB</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="project-card">
            <img src="/exam.png" alt="Exam System" />
            <h3>Online Examination System</h3>
            <p>
              Secure role-based examination platform with optimized
              backend architecture.
            </p>

            <div className="badges">
              <span>Node.js</span>
              <span>Express</span>
              <span>MongoDB</span>
              <span>Authentication</span>
            </div>
          </div>

        </div>
      </motion.section>

      {/* SKILLS */}
      <motion.section
        id="skills"
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Skills</h2>

        <div className="skills-engineer">
          <div>
            <h4>Languages</h4>
            <p>JavaScript • Python • Java • C</p>
          </div>

          <div>
            <h4>Frontend</h4>
            <p>React • HTML5 • CSS3</p>
          </div>

          <div>
            <h4>Backend</h4>
            <p>Node.js • Express • REST APIs</p>
          </div>

          <div>
            <h4>Databases</h4>
            <p>MongoDB • SQL</p>
          </div>

          <div>
            <h4>Core</h4>
            <p>Data Structures • OOPS • OS Basics</p>
          </div>
        </div>
      </motion.section>

      {/* GITHUB */}
      <motion.section
        id="github"
        className="section"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>GitHub</h2>

        <div className="github-container">
  

  <img
    src="https://github-readme-streak-stats.herokuapp.com/?user=saikiran-sys&theme=dark"
    alt="GitHub Streak"
  />
</div>

      </motion.section>

      {/* CONTACT */}
      <motion.section
        id="contact"
        className="section narrow"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2>Let’s build something impactful.</h2>
        <a href="mailto:saikiranvattepu@gmail.com" className="primary-btn">
          Get In Touch
        </a>
      </motion.section>




      {/* FEEDBACK */}
<motion.section
  id="feedback"
  className="section"
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}
  viewport={{ once: true }}
>
  <h2>Feedback</h2>

  <div className="feedback-grid">

    <div className="feedback-card">
      <p>
        “Sai Kiran demonstrated strong problem-solving ability and delivered
        a well-architected full-stack solution during our project.”
      </p>
      <div className="feedback-author">
        <span>Team Lead</span>
        <small>Smart India Hackathon</small>
      </div>
    </div>

    <div className="feedback-card">
      <p>
        “Highly consistent and detail-oriented. His backend optimization
        significantly improved system performance.”
      </p>
      <div className="feedback-author">
        <span>Project Mentor</span>
        <small>College Technical Review</small>
      </div>
    </div>

  </div>
</motion.section>


      <footer>
        © 2026 Sai Kiran
      </footer>

    </div>
  );
}

export default App;
