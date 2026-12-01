import { ArrowUp, Github, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__meta">
          &copy; {new Date().getFullYear()} Georgy Benoy. All rights reserved.
        </p>

        <div className="footer__actions">
          <a
            href="https://github.com/georgybenoy"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Github size={16} aria-hidden="true" />
            <span>GitHub</span>
          </a>
          <a
            href="https://www.linkedin.com/in/georgy-benoy"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__link"
          >
            <Linkedin size={16} aria-hidden="true" />
            <span>LinkedIn</span>
          </a>
          <a href="#home" className="footer__link">
            <span>Back to top</span>
            <ArrowUp size={15} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
