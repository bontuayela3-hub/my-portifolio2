import { portfolioData } from '../data/portfolioData';
import {
  GlobeIcon,
  CodeIcon,
  ServerIcon,
  DatabaseIcon,
  LayersIcon,
  WrenchIcon,
  TechBadgeIcon,
} from './Icons';

const SERVICE_ICONS = [
  GlobeIcon,
  CodeIcon,
  ServerIcon,
  DatabaseIcon,
  LayersIcon,
  WrenchIcon,
];

export default function Services() {
  const { services } = portfolioData;

  return (
    <section id="services" className="section section--bordered services">
      <div className="container">
        <div className="section-header" data-reveal>
          <div className="section-header__left">
            <p className="eyebrow">{services.eyebrow}</p>
            <h2 className="section-title">{services.heading}</h2>
          </div>
          <p className="section-header__desc">{services.description}</p>
        </div>

        <div className="services__grid">
          {services.items.map((item, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <article
                key={item.number}
                className="service-card"
                data-reveal
                style={{ transitionDelay: `${(index % 3) * 80}ms` }}
              >
                <div className="service-card__top">
                  <span className="service-card__icon" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className="service-card__number">{item.number}</span>
                </div>
                <h3 className="service-card__title">{item.title}</h3>
                <p className="service-card__desc">{item.description}</p>
                {item.tags.length > 0 && (
                  <div className="tag-list">
                    {item.tags.map((tag) => (
                      <span key={tag} className="tag tag--with-icon">
                        <TechBadgeIcon name={tag} size="sm" />
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
