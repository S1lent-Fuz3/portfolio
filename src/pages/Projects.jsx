import { motion } from "framer-motion";

function Projects() {
  return (
    <motion.section
      id="projects"
      className="page"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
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
    </motion.section>
  );
}

export default Projects;
