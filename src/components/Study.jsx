import { portfolioData } from '../data/portfolioData';
import { GraduationCapIcon } from './Icons';

export default function Study() {
  const { study } = portfolioData;

  return (
    <section id="study" className="section section--bordered study">
      <div className="container study__grid">
        <div className="study__left" data-reveal>
          <p className="eyebrow">{study.eyebrow}</p>
          <h2 className="study__title">{study.heading}</h2>
          <p className="study__degree">{study.degree}</p>
          <p className="study__desc">{study.description}</p>

          <div className="study__meta">
            <span className="study__meta-item">
              <GraduationCapIcon size={15} />
              <span>{study.location}</span>
            </span>
            <span className="study__meta-item">
              <span className="status-dot" aria-hidden="true" />
              <span>{study.status}</span>
            </span>
          </div>
        </div>

        <div className="study__right" data-reveal>
          <p className="study__coursework-label">{study.courseworkLabel}</p>
          <ul className="study__courses">
            {study.courses.map((course) => (
              <li key={course.number} className="study__course">
                <span className="study__course-num">{course.number}</span>
                <span className="study__course-name">{course.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
