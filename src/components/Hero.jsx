import { portfolioData } from '../data/portfolioData';
import { ArrowUpRightIcon } from './Icons';

export default function Hero() {
  const { brand } = portfolioData;
  const nameParts = brand.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <section id="home" className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          src="/images/hero-portrait.jpg"
          alt="Bontu Ayele"
          className="hero__image"
          decoding="async"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      {/* Lightweight CSS-only floating accents */}
      <div className="hero__orb hero__orb--purple" aria-hidden="true" />
      <div className="hero__orb hero__orb--cyan" aria-hidden="true" />
      <div className="hero__ring" aria-hidden="true" />

      <div className="container hero__content">
        <div className="hero__text">
          <h1 className="hero__title">
            <span className="hero__hello">Hello.</span>
            <span className="hero__name">
              <span className="hero__first">{firstName}</span>{' '}
              <span className="hero__last">{lastName}</span>
            </span>
          </h1>

          <p className="hero__subtitle">{brand.roleLine}</p>

          <p className="hero__description">{brand.tagline}</p>

          <div className="hero__actions">
            <a href="#services" className="btn btn--primary">
              <span>WHAT I BUILD</span>
              <ArrowUpRightIcon size={14} />
            </a>
            <a href="#contact" className="btn btn--outline">
              START A PROJECT
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__status">
              <span className="status-dot" aria-hidden="true" />
              {brand.status}
            </span>
            <span className="hero__location">{brand.location}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
