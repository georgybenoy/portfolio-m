import { skillCategories } from '../data/skills';

export default function Skills() {
  return (
    <section id="skills" className="section">
      <div className="container reveal">
        <div className="skills__header">
          <h2 className="section-heading">Technologies I work with.</h2>
          <p className="section-lead">
            A focused toolkit across frontend interfaces, backend APIs,
            databases, and everyday engineering utilities.
          </p>
        </div>

        <div className="skills__grid">
          {skillCategories.map((group) => (
            <div key={group.id} className="skill-card">
              <h3 className="skill-card__title">{group.category}</h3>
              <ul className="skill-card__list">
                {group.items.map((item) => (
                  <li key={item} className="skill-tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
