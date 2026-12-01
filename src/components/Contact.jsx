import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react';

const CONTACT_LINKS = [
  {
    id: 'email',
    label: 'Email',
    value: 'georgyben05@gmail.com',
    href: 'mailto:georgyben05@gmail.com',
    icon: Mail,
    external: false,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/georgy-benoy',
    href: 'https://www.linkedin.com/in/georgy-benoy',
    icon: Linkedin,
    external: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/georgybenoy',
    href: 'https://github.com/georgybenoy',
    icon: Github,
    external: true,
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section section--alt">
      <div className="container contact__grid reveal">
        <div>
          <h2 className="section-heading">Let&apos;s work together.</h2>
          <p className="section-lead">
            Have an interesting idea or opportunity? I&apos;d love to hear from
            you.
          </p>
          <div className="contact__cta">
            <a
              href="mailto:georgyben05@gmail.com"
              className="btn btn--primary"
            >
              <Mail size={16} aria-hidden="true" />
              <span>Send an Email</span>
            </a>
          </div>
        </div>

        <ul className="contact__list" aria-label="Contact methods">
          {CONTACT_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className="contact-item"
                >
                  <div className="contact-item__left">
                    <span className="contact-item__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <div>
                      <div className="contact-item__label">{item.label}</div>
                      <div className="contact-item__value">{item.value}</div>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={18}
                    className="contact-item__arrow"
                    aria-hidden="true"
                  />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
