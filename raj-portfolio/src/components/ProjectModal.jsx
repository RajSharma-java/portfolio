import { Fragment, useRef } from 'react';
import { PROFILE, PROJECT_DETAILS } from '../data/portfolioData';
import { useModalDialog } from '../hooks/usePortfolioHooks';
import { Icon } from './Icon';

export function ProjectModal({ projectId, onClose }) {
  const project = projectId ? PROJECT_DETAILS[projectId] : null;
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const closeBtnRef = useRef(null);

  useModalDialog(Boolean(project), dialogRef, closeBtnRef, onClose, bodyRef);

  if (!project) {
    return <div className="modal-backdrop" id="project-modal" hidden />;
  }

  return (
    <div
      className="modal-backdrop"
      id="project-modal"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        className="modal-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <div className="modal-head">
          <div>
            <p className="modal-kicker" id="modal-kicker">{project.kicker}</p>
            <h2 id="modal-title">{project.title}</h2>
          </div>
          <button
            ref={closeBtnRef}
            className="icon-btn modal-close"
            type="button"
            aria-label="Close case study"
            onClick={onClose}
          >
            <Icon name="x" />
          </button>
        </div>

        <div className="modal-body" id="modal-body" ref={bodyRef}>
          <section className="modal-section">
            <h3>Overview</h3>
            <p>{project.overview}</p>
          </section>
          <section className="modal-section">
            <h3>What I built</h3>
            <ul>
              {project.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section className="modal-section">
            <h3>Simplified flow</h3>
            <div className="modal-arch">
              {project.architecture.map((step, i) => (
                <Fragment key={step}>
                  <span>{step}</span>
                  {i < project.architecture.length - 1 && <i aria-hidden="true">→</i>}
                </Fragment>
              ))}
            </div>
          </section>
          <section className="modal-section">
            <h3>Stack &amp; techniques</h3>
            <div className="modal-tags">
              {project.stack.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </section>
          <p className="modal-note">{project.note}</p>
        </div>

        <div className="modal-foot">
          <a
            className="btn btn-ghost btn-small"
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="github" />GitHub profile
          </a>
          <a
            className="btn btn-primary btn-small"
            id="modal-discuss"
            href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(`Question about ${project.title}`)}`}
          >
            Discuss this project <Icon name="arrow-up-right" />
          </a>
        </div>
      </div>
    </div>
  );
}
