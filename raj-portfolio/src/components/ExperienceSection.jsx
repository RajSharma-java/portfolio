import { EXPERIENCE } from '../data/portfolioData';
import { Reveal } from './Reveal';

export function ExperienceSection({ reduceMotion, onSpotlightMove }) {
  return (
    <section className="section experience-section" id="experience" aria-labelledby="experience-title">
      <div className="container">
        <Reveal className="section-head" reduceMotion={reduceMotion}>
          <div>
            <p className="section-kicker">
              <span>03</span> Experience
            </p>
            <h2 id="experience-title">Where I’ve been building.</h2>
          </div>
          <p className="section-intro">
            Three teams, one constant: backend work that has to hold up in production.
          </p>
        </Reveal>

        <ol className="timeline">
          {EXPERIENCE.map((item) => (
            <Reveal
              key={item.company}
              as="li"
              className={`timeline-item${item.current ? ' is-current' : ''}`}
              reduceMotion={reduceMotion}
            >
              <div className="timeline-marker" aria-hidden="true">
                <span />
              </div>
              <div className="timeline-card spotlight" onPointerMove={onSpotlightMove}>
                <div className="timeline-top">
                  <div>
                    <h3>
                      {item.company}
                      {item.alias && (
                        <>
                          {' '}
                          <span className="company-alias">{item.alias}</span>
                        </>
                      )}
                    </h3>
                    <p className="timeline-role">{item.role}</p>
                  </div>
                  <div className="timeline-when">
                    {item.current && <span className="current-badge">Current</span>}
                    <time>{item.period}</time>
                    <span>{item.location}</span>
                  </div>
                </div>
                <ul className="timeline-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
