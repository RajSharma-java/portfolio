import { Fragment, useState } from 'react';
import { FILTER_OPTIONS, PROJECT_CARDS } from '../data/portfolioData';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

function VynkCover({ project }) {
  return (
    <div className="project-cover cover-vynk" aria-hidden="true">
      <div className="cover-topline">
        <span className="cover-chip">{project.coverChip}</span>
        <span className="cover-index">{project.coverIndex}</span>
      </div>
      <div className="match-visual">
        <div className="profile-card profile-a">
          <span className="avatar avatar-a">A</span>
          <span className="profile-line" />
          <span className="profile-line short" />
        </div>
        <div className="match-center">
          <Icon name="zap" />
          <span>It’s a match</span>
        </div>
        <div className="profile-card profile-b">
          <span className="avatar avatar-b">B</span>
          <span className="profile-line" />
          <span className="profile-line short" />
        </div>
      </div>
      <div className="cover-flow">
        {project.coverFlow.map((step, i) => (
          <Fragment key={step}>
            <span>{step}</span>
            {i < project.coverFlow.length - 1 && <i />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

function AstrologyCover({ project }) {
  return (
    <div className="project-cover cover-astrology" aria-hidden="true">
      <div className="cover-topline">
        <span className="cover-chip">{project.coverChip}</span>
        <span className="cover-index">{project.coverIndex}</span>
      </div>
      <div className="astro-visual">
        <svg className="kundli" viewBox="0 0 180 180">
          <rect x="20" y="20" width="140" height="140" rx="4" />
          <path d="M20 20 160 160M160 20 20 160M90 20 160 90 90 160 20 90Z" />
          <circle cx="90" cy="90" r="26" />
          <text x="90" y="95">API</text>
        </svg>
        <div className="astro-side">
          <span className="mini-pill"><Icon name="wallet" />Wallet billing</span>
          <span className="mini-pill"><Icon name="message" />Chat · Voice · Video</span>
          <span className="mini-pill"><Icon name="calendar" />Pooja bookings</span>
        </div>
      </div>
      <div className="cover-flow">
        {project.coverFlow.map((step, i) => (
          <Fragment key={step}>
            <span>{step}</span>
            {i < project.coverFlow.length - 1 && <i />}
          </Fragment>
        ))}
      </div>
    </div>
  );
}

export function WorkSection({ reduceMotion, onSpotlightMove, onOpenProject }) {
  const [filter, setFilter] = useState('all');

  const visibleCount = PROJECT_CARDS.filter(
    (card) => filter === 'all' || card.category === filter
  ).length;

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="container">
        <Reveal className="section-head" reduceMotion={reduceMotion}>
          <div>
            <p className="section-kicker">
              <span>01</span> Selected work
            </p>
            <h2 id="work-title">Systems with a job to do.</h2>
          </div>
          <p className="section-intro">
            A mix of consumer platforms and enterprise modules — each with real constraints, real users, and backend decisions that matter.
          </p>
        </Reveal>

        <Reveal className="work-toolbar" reduceMotion={reduceMotion}>
          <div className="filter-group" role="group" aria-label="Filter projects">
            {FILTER_OPTIONS.map((option) => {
              const active = filter === option.id;
              return (
                <button
                  key={option.id}
                  className={`filter-btn${active ? ' is-active' : ''}`}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(option.id)}
                >
                  {option.label} <span>{option.count}</span>
                </button>
              );
            })}
          </div>
          <p className="work-count" id="work-count" aria-live="polite">
            Showing {visibleCount} {visibleCount === 1 ? 'case study' : 'case studies'}
          </p>
        </Reveal>

        <div className="project-grid">
          {PROJECT_CARDS.map((project) => {
            const show = filter === 'all' || project.category === filter;
            const isLarge = project.variant === 'large';

            return (
              <Reveal
                key={project.id}
                as="article"
                className={`project-card ${isLarge ? 'project-large' : 'project-wide'} spotlight`}
                delayClass={project.delayClass}
                reduceMotion={reduceMotion}
                hidden={!show}
                onPointerMove={onSpotlightMove}
              >
                {isLarge ? (
                  <>
                    {project.coverType === 'vynk' ? (
                      <VynkCover project={project} />
                    ) : (
                      <AstrologyCover project={project} />
                    )}
                    <div className="project-body">
                      <div className="project-meta">
                        <span className="project-domain">{project.domain}</span>
                        <span className="project-role">{project.role}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                      <ul className="tag-list" aria-label="Technologies">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                      <button
                        className="text-link project-open"
                        type="button"
                        onClick={(e) => onOpenProject(project.id, e.currentTarget)}
                      >
                        {project.ctaLabel} <Icon name="arrow-up-right" />
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className={`project-wide-icon ${project.wideIconTone}`} aria-hidden="true">
                      <Icon name={project.wideIcon} />
                    </div>
                    <div className="project-wide-body">
                      <div className="project-meta">
                        <span className="project-domain">{project.domain}</span>
                        <span className="project-role">{project.role}</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.summary}</p>
                      <ul className="tag-list" aria-label="Technologies">
                        {project.tags.map((tag) => (
                          <li key={tag}>{tag}</li>
                        ))}
                      </ul>
                    </div>
                    <button
                      className="btn btn-ghost btn-small project-open"
                      type="button"
                      onClick={(e) => onOpenProject(project.id, e.currentTarget)}
                    >
                      {project.ctaLabel} <Icon name="arrow-up-right" />
                    </button>
                  </>
                )}
              </Reveal>
            );
          })}
        </div>

        <Reveal as="p" className="work-note" reduceMotion={reduceMotion}>
          Production work is summarized from my résumé. Private code and client details stay private — I’m happy to walk through architecture and decisions in a conversation.
        </Reveal>
      </div>
    </section>
  );
}
