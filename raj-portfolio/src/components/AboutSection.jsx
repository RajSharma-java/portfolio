import { PROFILE } from '../data/portfolioData';
import { GitHubActivity } from './GitHubActivity';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function AboutSection({ reduceMotion, onSpotlightMove }) {
  return (
    <section className="section about-section" id="about" aria-labelledby="about-title">
      <div className="container about-layout">
        <Reveal className="about-copy" reduceMotion={reduceMotion}>
          <p className="section-kicker">
            <span>02</span> About me
          </p>
          <h2 id="about-title">
            Not just endpoints.<br />End-to-end ownership.
          </h2>
          <p>
            I’m a Java developer with 2+ years of experience across ERP, dating, astrology, HRMS, salon management, and textile production systems. My comfort zone is the server side: shaping the data model, writing the business logic, securing the API, and keeping the integration honest.
          </p>
          <p>
            I like problems where the details matter — a match that must notify instantly, a consultation that must bill correctly, a report that must reflect what actually happened on the production floor.
          </p>
          <div className="about-links">
            <a className="social-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              <Icon name="github" />GitHub · Personal <Icon name="arrow-up-right" className="small" />
            </a>
            <a className="social-link" href={PROFILE.githubWork} target="_blank" rel="noopener noreferrer">
              <Icon name="github" />GitHub · Hexawarre <Icon name="arrow-up-right" className="small" />
            </a>
            <a className="social-link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              <Icon name="linkedin" />LinkedIn <Icon name="arrow-up-right" className="small" />
            </a>
          </div>
        </Reveal>

        <Reveal className="about-side" delayClass="delay-1" reduceMotion={reduceMotion}>
          <div className="config-card spotlight" onPointerMove={onSpotlightMove}>
            <div className="config-head">
              <Icon name="terminal" />
              <span>developer.config</span>
              <span className="config-lang">yaml</span>
            </div>
            <pre>
              <code>
                <span className="code-key">name</span>: {PROFILE.name}{'\n'}
                <span className="code-key">role</span>: {PROFILE.role}{'\n'}
                <span className="code-key">base</span>: {PROFILE.location}{'\n'}
                <span className="code-key">core</span>:{'\n'}
                {'  '}- Java{'\n'}
                {'  '}- Spring Boot{'\n'}
                {'  '}- Spring Security{'\n'}
                {'  '}- MySQL{'\n'}
                <span className="code-key">approach</span>:{'\n'}
                {'  '}- Understand the domain{'\n'}
                {'  '}- Design the data first{'\n'}
                {'  '}- Secure every boundary{'\n'}
                {'  '}- Own it through production{'\n'}
                <span className="code-key">currently</span>: Building at Hexawarre
              </code>
            </pre>
          </div>
          <div className="education-card">
            <Icon name="graduation" />
            <div>
              <strong>B.Tech, Computer Science &amp; Engineering</strong>
              <span>Goel Institute of Technology and Management · 2024</span>
              <span className="education-score">CGPA 8.18 · Lucknow, India</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="container github-section-wrap">
        <GitHubActivity reduceMotion={reduceMotion} onSpotlightMove={onSpotlightMove} />
      </div>
    </section>
  );
}
