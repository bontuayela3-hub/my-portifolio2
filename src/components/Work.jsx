import { portfolioData } from '../data/portfolioData';
import { ArrowUpRightIcon, TechBadgeIcon } from './Icons';

export default function Work() {
  const { work, brand } = portfolioData;

  return (
    <section id="work" className="section section--bordered work">
      <div className="container">
        <div className="section-header section-header--work" data-reveal>
          <div className="section-header__left">
            <p className="eyebrow">{work.eyebrow}</p>
            <h2 className="section-title">{work.heading}</h2>
          </div>
          <a
            href={brand.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="work__all-link"
          >
            <span>{work.allReposLabel}</span>
            <ArrowUpRightIcon size={14} />
          </a>
        </div>

        <div className="work__list">
          {work.projects.map((project, index) => (
            <article
              key={project.number}
              className="project-row"
              data-reveal
              style={{ transitionDelay: `${index * 60}ms` }}
            >
              <div className="project-row__content">
                <div className="project-row__meta">
                  <span className="project-row__num">{project.number}</span>
                  <span className="project-row__line" aria-hidden="true" />
                  <span className="project-row__type">{project.meta}</span>
                </div>

                <h3 className="project-row__title">{project.title}</h3>
                <p className="project-row__desc">{project.description}</p>

                {project.features.length > 0 && (
                  <ul className="project-row__features">
                    {project.features.map((feature) => (
                      <li key={feature} className="project-row__feature">
                        <span className="feature-dot" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="tag-list project-row__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="tag tag--with-icon">
                      <TechBadgeIcon name={tag} size="sm" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline project-row__btn"
                  >
                    <span>VIEW ON GITHUB</span>
                    <ArrowUpRightIcon size={13} />
                  </a>
                ) : (
                  <p className="project-row__coming-soon">
                    {project.comingSoonLabel}
                  </p>
                )}
              </div>

              <div className="project-row__media">
                <div className="project-row__frame">
                  <img
                    src={project.image}
                    alt={project.imageAlt}
                    className="project-row__img"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
