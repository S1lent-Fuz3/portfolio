import { useState } from "react";
// disable eslint for this file to allow for console.log statements
/* eslint-disable */
import { motion } from "framer-motion";


function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !message) {
      setError("Please fill in all fields.");
      setSuccess("");
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      setError("Please enter a valid email address.");
      setSuccess("");
      return;
    }
   setError("");
    setSuccess("Your message has been sent successfully!");

    setName("");
    setEmail("");
    setMessage("");
  };





  return (
    <div>
      <nav id="devPortfolio">
     
        <div className="nav-links">
          <a href="#home" id="dP">devPortfolio</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <motion.section
        id="home"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-overlay">
          <div id="profile">
          <img id="pfp" src="src/assets/pfp2.png" width="120px"></img>
          <h2 id="JL"> Joseph Lentsch</h2>
          <p id="JLP">
            Aspiring Digital Media Entrepreneur | Digital Media Freelance &
            Management | Student at University of Central Florida | Digital
            Media Major graduating in Spring 2027 | Minor in Media Production &
            Management.
          </p>
</div>
          <div id="btnGroup">
            <button>
              <a href="#about" className="hero-button">
                About Me
              </a>
            </button>

            <button className="hero-button2">
              <a href="#projects" className="hero-button">
                View My Projects
              </a>
            </button>

            <button>
              <a href="#contact" className="hero-button">
                Contact Me
              </a>
            </button>
          </div>
        </div>
      </motion.section>

      <section id="about">
        <div id="about-background">
          <h2>About</h2>
          <p>
            Hi, my name is Joseph. I am a student at the University of Central
            Florida focused on web and interactive media development, digital
            marketing, and digital media management.
          </p>
        </div>

        <div class="skills-container">
          <div id="skills-background">
            <h2>Skills</h2>
            <p>
              My skills include experience in: HTML & CSS, PHP, JavaScript
              (Basics), React (Beginner), React Native, Adobe Photoshop, Adobe
              Illustrator, Adobe Premiere Pro, Figma, Communication, and Problem
              Solving.
            </p>
          </div>

          <div id="interests-background">
            <h2>Interests</h2>
            <p>
              My interests in my field of study are Web Development, Digital
              Marketing, Digital Media Management, Photography, and
              Entrepreneurship.
            </p>
          </div>
        </div>
      </section>

      <section id="projects">
        <h2 id="projectTitle">Projects</h2>

        <div className="quiz">
          <h3>Quiz App</h3>
          <p>This project showcases my skills in using React.</p>
          <button id="quiz-button">
            <a
              href="https://github.com/S1lent-Fuz3/Quiz-App"
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </button>
        </div>

        <div className="mix">
          <h3>In The Mix</h3>
          <p>
            This project showcases my skills in using JavaScript, HTML, and CSS.
          </p>
          <button id="mix-button">
            <a
              href="https://github.com/protko-1103/In-The-Mix"
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </button>
        </div>

        <div className="navBuddy">
          <h3>navBuddy</h3>
          <p>This project demonstrates my skills in Figma.</p>
          <button id="navBuddy-button">
            <a
              href="https://www.figma.com/design/4LTVkvGbiW7nDHHi7VutGZ/navBuddy?node-id=18-8&p=f&t=f5Q9gl3DlSgzy9WX-0"
              target="_blank"
              rel="noreferrer"
            >
              View Project
            </a>
          </button>
        </div>
      </section>

      <section id="contact">
        <h2>Contact</h2>
        <form onSubmit={handleSubmit}>
          <div>
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <textarea
              placeholder="Your Message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            ></textarea>
          </div>

          <button type="submit">Send Message</button>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}
        </form>
      </section>

      <footer>
        <p>© 2026 Joseph Portfolio</p>
        <p>Email: joseph@email.com</p>
        <div id="icons">
          <a href="https://github.com/S1lent-Fuz3">
            <img src="src/assets/gh2.png" alt="GitHub" width="40px"></img>
          </a>

          <a href="https://www.linkedin.com/in/joseph-lentsch-540878267/">
            <img src="src/assets/link.png" alt="LinkedIn" width="40px"></img>
          </a>
        </div>
      </footer>
    </div>
  );
}





export default App;
