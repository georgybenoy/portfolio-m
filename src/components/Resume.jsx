import { Download } from 'lucide-react';

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container reveal">
        <div className="resume-box">
          <div className="resume-box__content">
            <h2 className="section-heading">Want to know more?</h2>
            <p className="section-lead">
              Take a closer look at my experience, skills and projects.
            </p>
          </div>

          <a
            href="./resume.pdf"
            download="Georgy_Benoy_Resume.pdf"
            className="btn btn--primary"
          >
            <Download size={16} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}
