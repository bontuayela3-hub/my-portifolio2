import { portfolioData } from '../data/portfolioData';
import { MailIcon, MapPinIcon } from './Icons';

export default function About() {
  const { about, brand } = portfolioData;

  return (
    <section id="about" className="section about">
      <div className="container about__inner">
        <div className="about__accent-line" aria-hidden="true" />
        <p className="eyebrow about__eyebrow" data-reveal>
          {about.eyebrow}
        </p>

        <h2 className="about__heading" data-reveal>
          {about.heading}
        </h2>

        <div className="about__blocks">
          {about.blocks.map((block, index) => (
            <div
              key={block.title}
              className="about__block"
              data-reveal
              style={{ transitionDelay: `${index * 80}ms` }}
            >
              <h3 className="about__block-title">
                <span className="about__emoji" aria-hidden="true">
                  {block.emoji}
                </span>
                {block.title}
              </h3>
              <p className="about__block-body">{block.body}</p>
            </div>
          ))}
        </div>

        <div className="about__facts" data-reveal>
          {about.facts.map((fact) => (
            <div key={fact.label} className="about__fact">
              <span className="about__fact-label">{fact.label}</span>
              <span className="about__fact-value">{fact.value}</span>
            </div>
          ))}
        </div>

        <div className="about__footer-meta" data-reveal>
          <a href={`mailto:${brand.email}`} className="about__meta-item">
            <MailIcon size={14} />
            <span>{brand.email.toUpperCase()}</span>
          </a>
          <span className="about__meta-item">
            <MapPinIcon size={14} />
            <span>{brand.status}</span>
          </span>
        </div>
      </div>
    </section>
  );
}
