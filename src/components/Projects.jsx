import { ExternalLink, Github } from 'lucide-react';
import { projects } from '../data/projects';

export default function Projects() {
  return (
    <section id="projects" className="section section--alt">
      <div className="container reveal">
        <div className="projects__header">
          <h2 className="section-heading">Selected work.</h2>
          <p className="section-lead">
            Projects spanning interactive web platforms, AI-assisted workflows,
            and privacy-preserving computer vision.
          </p>
        </div>

        <div className="projects__grid">
          {projects.map((project) => {
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);

            return (
              <article key={project.id} className="project-card">
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">
                  {project.description}
                </p>

                <div className="project-card__footer">
                  <ul
                    className="project-card__tags"
                    aria-label={`${project.title} technologies`}
                  >
                    {project.technologies.map((tech) => (
                      <li key={tech} className="project-card__tag">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {hasLinks && (
                    <div className="project-card__links">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link"
                        >
                          <Github size={16} aria-hidden="true" />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link project-card__link--accent"
                        >
                          <ExternalLink size={16} aria-hidden="true" />
                          <span>Live Demo</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
