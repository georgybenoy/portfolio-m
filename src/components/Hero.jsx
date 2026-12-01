import { ArrowRight, Download, Github, Linkedin } from 'lucide-react';
import profilePhoto from '../assets/profile.jpg';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div>
          <div className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            <span>Open to software &amp; AI opportunities</span>
          </div>

          <p className="hero__intro">HELLO, I&apos;M</p>
          <h1 className="hero__title">Georgy Benoy.</h1>
          <p className="hero__subtitle">Software Developer</p>
          <p className="hero__description">
            I build thoughtful digital experiences by combining software
            development, modern web technologies and AI-powered solutions.
          </p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>View My Projects</span>
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <a
              href="./resume.pdf"
              download="Georgy_Benoy_Resume.pdf"
              className="btn btn--secondary"
            >
              <Download size={16} aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <div className="hero__socials" aria-label="Social links">
              <a
                href="https://github.com/georgybenoy"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label="Georgy Benoy on GitHub"
              >
                <Github size={18} aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/georgy-benoy"
                target="_blank"
                rel="noopener noreferrer"
                className="icon-link"
                aria-label="Georgy Benoy on LinkedIn"
              >
                <Linkedin size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__portrait-frame">
            <img
              src={profilePhoto}
              alt="Portrait of Georgy Benoy"
              className="hero__portrait"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
