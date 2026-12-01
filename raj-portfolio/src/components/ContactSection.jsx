import { useEffect, useRef, useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { copyText } from '../utils/clipboard';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

export function ContactSection({ reduceMotion, showToast }) {
  const [emailCopied, setEmailCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState('');
  const [draftText, setDraftText] = useState('');
  const [showCopyMessage, setShowCopyMessage] = useState(false);

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const messageRef = useRef(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    return () => clearTimeout(copyTimerRef.current);
  }, []);

  const handleCopyEmail = async () => {
    const ok = await copyText(PROFILE.email);
    if (ok) {
      showToast('Email address copied');
      setEmailCopied(true);
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setEmailCopied(false), 1800);
    } else {
      showToast(`Copy failed — email: ${PROFILE.email}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormStatus('');
    setShowCopyMessage(false);

    const nextErrors = {
      name:
        name.trim().length >= 2
          ? ''
          : 'Please enter your name (at least 2 characters).',
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
        ? ''
        : 'Please enter a valid email address.',
      message:
        message.trim().length >= 10
          ? ''
          : 'Please add a little more context (at least 10 characters).',
    };

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const draft = `Hi Rajkumar,\n\n${trimmedMessage}\n\n— ${trimmedName}\n${trimmedEmail}`;
    const subject = `Portfolio inquiry from ${trimmedName}`;
    const mailto = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;

    setDraftText(draft);
    window.location.href = mailto;
    setFormStatus(
      `Your mail app should open with the draft. If it doesn’t, copy the message and send it to ${PROFILE.email}.`
    );
    setShowCopyMessage(true);
  };

  const handleCopyMessage = async () => {
    const ok = await copyText(draftText || message);
    showToast(
      ok
        ? 'Message copied — paste it into your email app'
        : 'Copy failed — please copy the message manually'
    );
  };

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="container">
        <Reveal className="contact-panel" reduceMotion={reduceMotion}>
          <div className="contact-copy">
            <p className="section-kicker">
              <span>05</span> Contact
            </p>
            <h2 id="contact-title">
              Have a complex problem?<br />
              <span className="accent-text">Let’s make it work.</span>
            </h2>
            <p>
              I’m open to backend roles and interesting engineering conversations. Tell me what you’re building, what’s breaking, or what you want to scale.
            </p>
            <div className="contact-direct">
              <a className="contact-email" href={`mailto:${PROFILE.email}`}>
                <Icon name="mail" />
                {PROFILE.email}
              </a>
              <button
                className="icon-btn"
                id="copy-email"
                type="button"
                aria-label="Copy email address"
                title="Copy email"
                onClick={handleCopyEmail}
              >
                <Icon name={emailCopied ? 'check' : 'copy'} />
              </button>
            </div>
            <div className="contact-socials">
              <a className="social-link" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                <Icon name="github" />GitHub
              </a>
              <a className="social-link" href={PROFILE.githubWork} target="_blank" rel="noopener noreferrer">
                <Icon name="github" />GitHub (Work)
              </a>
              <a className="social-link" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                <Icon name="linkedin" />LinkedIn
              </a>
              <a className="social-link" href={PROFILE.resumeUrl} download>
                <Icon name="download" />Résumé
              </a>
            </div>
          </div>

          <form className="contact-form" id="contact-form" noValidate onSubmit={handleSubmit}>
            <div className="form-head">
              <Icon name="send" />
              <div>
                <strong>Start a conversation</strong>
                <span>Drafts an email in your own mail app. Nothing is sent from this page.</span>
              </div>
            </div>

            <div className="field">
              <label htmlFor="contact-name">Your name</label>
              <input
                ref={nameRef}
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Ada Lovelace"
                value={name}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'name-error' : undefined}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
                }}
              />
              <p className="field-error" id="name-error">{errors.name}</p>
            </div>

            <div className="field">
              <label htmlFor="contact-email">Your email</label>
              <input
                ref={emailRef}
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="ada@company.com"
                value={email}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'email-error' : undefined}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                }}
              />
              <p className="field-error" id="email-error">{errors.email}</p>
            </div>

            <div className="field">
              <label htmlFor="contact-message">What are you working on?</label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={4}
                required
                placeholder="A little context about the role, project, or problem…"
                value={message}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'message-error' : undefined}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: '' }));
                }}
              />
              <p className="field-error" id="message-error">{errors.message}</p>
            </div>

            <button className="btn btn-primary btn-block" type="submit">
              Draft an email <Icon name="arrow-up-right" />
            </button>
            <p className="form-status" id="form-status" role="status">{formStatus}</p>
            <button
              className="text-link form-copy"
              id="copy-message"
              type="button"
              hidden={!showCopyMessage}
              onClick={handleCopyMessage}
            >
              <Icon name="copy" />Copy message instead
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
