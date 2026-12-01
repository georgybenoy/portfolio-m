const INTERESTS = [
  {
    title: 'Web Engineering',
    description:
      'Designing responsive interfaces and structured frontend architectures with React and modern CSS.',
  },
  {
    title: 'Applied AI',
    description:
      'Building tool-using assistants and practical AI workflows that solve everyday problems.',
  },
  {
    title: 'Computer Vision',
    description:
      'Exploring local, privacy-preserving visual analysis with Python, OpenCV, and MediaPipe.',
  },
];

const QUICK_FACTS = [
  { value: 'B.Tech CSE', label: '2023 – 2027' },
  { value: '4 Projects', label: 'Web, AI & Vision' },
  { value: 'μLearn PRC', label: 'Campus Lead' },
];

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container about__grid reveal">
        <div>
          <h2 className="section-heading">A little about me.</h2>
          <div className="about__facts">
            {QUICK_FACTS.map((fact) => (
              <div key={fact.value} className="about__fact">
                <div className="about__fact-value">{fact.value}</div>
                <div className="about__fact-label">{fact.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="about__body">
          <p className="about__paragraph">
            I&apos;m a Computer Science and Engineering student interested in
            building practical software solutions and exploring the
            possibilities of modern web technologies and artificial
            intelligence.
          </p>
          <p className="about__paragraph">
            Whether crafting interactive browser experiences, integrating
            tool-driven AI assistants, or experimenting with local computer
            vision, I enjoy turning ideas into clean, reliable software.
          </p>

          <div className="about__interests">
            {INTERESTS.map((interest) => (
              <div key={interest.title} className="about__interest-item">
                <h3 className="about__interest-title">{interest.title}</h3>
                <p className="about__interest-desc">{interest.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
