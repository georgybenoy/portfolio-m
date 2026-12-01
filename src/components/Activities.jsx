import { activities } from '../data/skills';

export default function Activities() {
  return (
    <section id="activities" className="section section--alt">
      <div className="container reveal">
        <div className="activities__header">
          <h2 className="section-heading">Activities &amp; involvement.</h2>
          <p className="section-lead">
            Contributing to student developer communities, campus innovation,
            and collaborative building.
          </p>
        </div>

        <div className="activities__grid">
          {activities.map((activity) => (
            <article key={activity.id} className="activity-card">
              <p className="activity-card__role">{activity.role}</p>
              <h3 className="activity-card__title">{activity.title}</h3>
              <p className="activity-card__description">
                {activity.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
