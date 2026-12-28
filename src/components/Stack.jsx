import { portfolioData } from '../data/portfolioData';
import { TechBadgeIcon } from './Icons';

export default function Stack() {
  const { stack } = portfolioData;

  return (
    <section id="stack" className="section section--bordered stack">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-header__left">
            <p className="eyebrow">{stack.eyebrow}</p>
            <h2 className="section-title">{stack.heading}</h2>
          </div>
          <p className="section-header__desc">{stack.description}</p>
        </div>

        <div className="stack__grid">
          {stack.categories.map((category, index) => (
            <div
              key={category.number}
              className="stack__cell"
              data-reveal
              style={{ transitionDelay: `${index * 70}ms` }}
            >
              <div className="stack__cell-header">
                <span className="stack__number">{category.number}</span>
                <span className="stack__category">{category.title}</span>
              </div>

              <ul className="stack__list">
                {category.skills.map((skill) => (
                  <li key={skill.name} className="stack__item">
                    <span className="stack__name-wrap">
                      <TechBadgeIcon name={skill.name} size="md" />
                      <span className="stack__name">{skill.name}</span>
                    </span>
                    <div
                      className="skill-bars"
                      aria-label={`${skill.name} proficiency ${skill.level} out of 5`}
                    >
                      {[1, 2, 3, 4, 5].map((segment) => (
                        <span
                          key={segment}
                          className={`skill-bars__segment ${
                            segment <= skill.level
                              ? 'skill-bars__segment--filled'
                              : ''
                          }`}
                        />
                      ))}
                    </div>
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
