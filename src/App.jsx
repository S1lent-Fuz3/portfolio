import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";

import githubIcon from "./assets/gh2.png";
import linkedinIcon from "./assets/link.png";

function App() {
  return (
    <div>
      <nav id="devPortfolio">
        <div className="nav-links">
          <Link to="/" id="dP">
            devPortfolio
          </Link>
          <Link to="/about">About</Link>
          <Link to="/projects">Projects</Link>
          <Link to="/contact">Contact</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

      <footer>
        <p>© 2026 Joseph Portfolio</p>
        <p>Email: joseph@email.com</p>

        <div id="icons">
          <a
            href="https://github.com/S1lent-Fuz3"
            target="_blank"
            rel="noreferrer"
          >
            <img src={githubIcon} alt="GitHub" width="40px" />
          </a>

          <a
            href="https://www.linkedin.com/in/joseph-lentsch-540878267/"
            target="_blank"
            rel="noreferrer"
          >
            <img src={linkedinIcon} alt="LinkedIn" width="40px" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
