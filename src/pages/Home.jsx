import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import profilePic from "../assets/pfp2.png";

function Home() {
  return (
    <motion.section
      id="home"
      className="page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="hero-overlay">
        <div id="profile">
          <img id="pfp" src={profilePic} alt="Joseph Lentsch" width="120px" />

          <h2 id="JL">Joseph Lentsch</h2>

          <p id="JLP">
            Aspiring Digital Media Entrepreneur | Digital Media Freelance &
            Management | Student at University of Central Florida | Digital
            Media Major graduating in Spring 2027 | Minor in Media Production &
            Management.
          </p>
        </div>

        <div id="btnGroup">
          <button>
            <Link to="/about" className="hero-button">
              About Me
            </Link>
          </button>

          <button className="hero-button2">
            <Link to="/projects" className="hero-button">
              View My Projects
            </Link>
          </button>

          <button>
            <Link to="/contact" className="hero-button">
              Contact Me
            </Link>
          </button>
        </div>
      </div>
    </motion.section>
  );
}

export default Home;
