import { motion } from "framer-motion";

function About() {
  return (
    <motion.section
      id="about"
      className="page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div id="about-background">
        <h2>About</h2>
        <p>
          Hi, my name is Joseph. I am a student at the University of Central
          Florida focused on web and interactive media development, digital
          marketing, and digital media management.
        </p>
      </div>

      <div className="skills-container">
        <div id="skills-background">
          <h2>Skills</h2>
          <p>
            My skills include experience in HTML & CSS, PHP, JavaScript, React,
            React Native, Adobe Photoshop, Adobe Illustrator, Adobe Premiere
            Pro, Figma, communication, and problem solving.
          </p>
        </div>

        <div id="interests-background">
          <h2>Interests</h2>
          <p>
            My interests include web development, digital marketing, digital
            media management, photography, and entrepreneurship.
          </p>
        </div>
      </div>
    </motion.section>
  );
}

export default About;
