import { useEffect, useRef, useState } from 'react';
import { FLOW_KEYS, FLOWS, HERO_FACTS, PROFILE } from '../data/portfolioData';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const INITIAL_RESPONSE_TEXT = '{ "status": "ready", "message": "Run a simulated request" }';

export function Hero({ reduceMotion, onSpotlightMove }) {
  const [selectedFlow, setSelectedFlow] = useState('auth');
  const [status, setStatus] = useState('ready'); // 'ready' | 'running' | 'done'
  const [activeNode, setActiveNode] = useState(null);
  const [activePath, setActivePath] = useState(null);
  const [doneNodes, setDoneNodes] = useState([]);
  const [logs, setLogs] = useState([]);
  const [responseText, setResponseText] = useState(INITIAL_RESPONSE_TEXT);
  const [hasRunOnce, setHasRunOnce] = useState(false);

  const runTokenRef = useRef(0);
  const timerRef = useRef(null);
  const logRef = useRef(null);

  const flow = FLOWS[selectedFlow];

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [logs]);

  useEffect(() => {
    return () => {
      runTokenRef.current += 1;
      clearTimeout(timerRef.current);
    };
  }, []);

  const resetDemo = (nextFlow = selectedFlow) => {
    runTokenRef.current += 1;
    clearTimeout(timerRef.current);
    setSelectedFlow(nextFlow);
    setStatus('ready');
    setActiveNode(null);
    setActivePath(null);
    setDoneNodes([]);
    setLogs([]);
    setResponseText(INITIAL_RESPONSE_TEXT);
    setHasRunOnce(false);
  };

  const runDemo = async () => {
    const token = ++runTokenRef.current;
    const delay = reduceMotion ? 30 : 480;

    setStatus('running');
    setActiveNode(null);
    setActivePath(null);
    setDoneNodes([]);
    setLogs([]);
    setResponseText('// tracing request…');

    const wait = (ms) =>
      new Promise((resolve) => {
        timerRef.current = setTimeout(resolve, ms);
      });

    for (const step of flow.steps) {
      if (token !== runTokenRef.current) return;
      setActiveNode(step.node);
      setActivePath(step.path);
      setLogs((prev) => [...prev, { text: step.text, ok: false }]);
      await wait(delay);
      if (token !== runTokenRef.current) return;
      setActiveNode(null);
      setActivePath(null);
      setDoneNodes((prev) => (prev.includes(step.node) ? prev : [...prev, step.node]));
    }

    if (token !== runTokenRef.current) return;
    setLogs((prev) => [
      ...prev,
      { text: '200 OK · simulated response returned to client', ok: true },
    ]);
    setStatus('done');
    setHasRunOnce(true);
    setResponseText(JSON.stringify(flow.response, null, 2));
  };

  const nodeClass = (nodeId, isCore = false) => {
    const classes = ['map-node'];
    if (isCore) classes.push('node-core');
    if (activeNode === nodeId) classes.push('is-active');
    else if (doneNodes.includes(nodeId)) classes.push('is-done');
    return classes.join(' ');
  };

  const requestStateText =
    status === 'running' ? 'Running' : status === 'done' ? 'Done' : 'Ready';
  const requestStateClass =
    status === 'running'
      ? 'request-state is-running'
      : status === 'done'
        ? 'request-state is-done'
        : 'request-state';

  const runButtonText =
    status === 'running' ? 'Running…' : hasRunOnce ? 'Run again' : 'Run request';

  return (
    <section className="hero section" aria-labelledby="hero-title">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <Reveal className="hero-eyebrow" reduceMotion={reduceMotion}>
            <span className="status-dot" aria-hidden="true" />
            <span>{PROFILE.role}</span>
            <span className="eyebrow-divider" aria-hidden="true" />
            <span className="muted">{PROFILE.location}</span>
          </Reveal>
          <Reveal as="h1" id="hero-title" delayClass="delay-1" reduceMotion={reduceMotion}>
            <span className="hero-line">
              <span className="hero-line-inner">Hi, I’m</span>
            </span>
            <span className="hero-line">
              <span className="hero-line-inner">
                <span className="accent-text hero-accent-animated">{PROFILE.name}</span>
              </span>
            </span>
          </Reveal>
          <Reveal as="p" className="hero-lede" delayClass="delay-2" reduceMotion={reduceMotion}>
            I turn complex business rules into secure APIs, reliable data, and real-time experiences with Java and Spring Boot. From relational data modeling and role-based security to WebSockets, cloud storage, and payment workflows, I build backend systems meant to hold up in production.
          </Reveal>
          <Reveal className="hero-actions" delayClass="delay-3" reduceMotion={reduceMotion}>
            <a className="btn btn-primary" href="#work">
              Explore my work <Icon name="arrow-down" />
            </a>
            <a className="btn btn-ghost" href={PROFILE.resumeUrl} download>
              Download resume <Icon name="download" />
            </a>
          </Reveal>
          <Reveal as="dl" className="hero-facts" delayClass="delay-4" reduceMotion={reduceMotion}>
            {HERO_FACTS.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </Reveal>
        </div>

        <Reveal className="hero-visual" delayClass="delay-2" reduceMotion={reduceMotion}>
          <div className="console-card spotlight" id="system-console" onPointerMove={onSpotlightMove}>
            <div className="console-head">
              <div className="window-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <span className="console-title">raj@backend: ~/systems</span>
              <span className="demo-badge">Interactive demo</span>
            </div>
            <div className="console-body">
              <div className="console-label-row">
                <span className="mono-label">Request lifecycle</span>
                <span className="simulation-note">Local simulation · not a live service</span>
              </div>
              <div className="system-map" aria-label="Simplified backend request flow diagram">
                <svg viewBox="0 0 560 300" role="img" aria-labelledby="map-title map-desc">
                  <title id="map-title">Backend request flow</title>
                  <desc id="map-desc">
                    A client request passes through Spring Security into a Spring Boot service, which reads MySQL and calls integrations before returning a response.
                  </desc>
                  <defs>
                    <marker id="arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
                      <path d="M0,0 L6,3 L0,6" fill="none" stroke="currentColor" strokeWidth="1.2" />
                    </marker>
                  </defs>
                  <g className="map-links" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path
                      id="path-client"
                      className={activePath === 'path-client' ? 'is-active' : undefined}
                      d="M280 60 V116"
                      markerEnd="url(#arrowhead)"
                    />
                    <path
                      id="path-security"
                      className={activePath === 'path-security' ? 'is-active' : undefined}
                      d="M214 146 H156"
                      markerEnd="url(#arrowhead)"
                    />
                    <path
                      id="path-db"
                      className={activePath === 'path-db' ? 'is-active' : undefined}
                      d="M346 146 H404"
                      markerEnd="url(#arrowhead)"
                    />
                    <path
                      id="path-integrations"
                      className={activePath === 'path-integrations' ? 'is-active' : undefined}
                      d="M280 176 V226"
                      markerEnd="url(#arrowhead)"
                    />
                  </g>
                  <g className={nodeClass('client')} id="node-client" transform="translate(218 12)">
                    <rect width="124" height="48" rx="10" />
                    <circle cx="22" cy="24" r="4" className="node-dot" />
                    <text x="40" y="29">Client</text>
                  </g>
                  <g className={nodeClass('security')} id="node-security" transform="translate(22 118)">
                    <rect width="134" height="56" rx="10" />
                    <circle cx="22" cy="28" r="4" className="node-dot" />
                    <text x="40" y="25">Spring</text>
                    <text x="40" y="42">Security</text>
                  </g>
                  <g className={nodeClass('service', true)} id="node-service" transform="translate(214 118)">
                    <rect width="132" height="56" rx="10" />
                    <circle cx="22" cy="28" r="4" className="node-dot" />
                    <text x="40" y="25">Spring Boot</text>
                    <text x="40" y="42" className="node-sub">Service layer</text>
                  </g>
                  <g className={nodeClass('db')} id="node-db" transform="translate(404 118)">
                    <rect width="134" height="56" rx="10" />
                    <circle cx="22" cy="28" r="4" className="node-dot" />
                    <text x="40" y="33">MySQL</text>
                  </g>
                  <g className={nodeClass('integrations')} id="node-integrations" transform="translate(214 226)">
                    <rect width="132" height="56" rx="10" />
                    <circle cx="22" cy="28" r="4" className="node-dot" />
                    <text x="40" y="25">Integrations</text>
                    <text x="40" y="42" className="node-sub">S3 · FCM · APIs</text>
                  </g>
                </svg>
              </div>
              <div className="flow-controls">
                <div className="flow-tabs" role="group" aria-label="Choose a demo request flow">
                  {FLOW_KEYS.map((item) => {
                    const active = selectedFlow === item.key;
                    return (
                      <button
                        key={item.key}
                        className={`flow-tab${active ? ' is-active' : ''}`}
                        type="button"
                        aria-pressed={active}
                        disabled={status === 'running'}
                        onClick={() => {
                          if (status === 'running') return;
                          resetDemo(item.key);
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
                <div className="flow-buttons">
                  <button
                    className="btn btn-small btn-primary"
                    id="run-request"
                    type="button"
                    disabled={status === 'running'}
                    onClick={runDemo}
                  >
                    <Icon name="play" />
                    <span>{runButtonText}</span>
                  </button>
                  <button
                    className="icon-btn"
                    id="reset-request"
                    type="button"
                    aria-label="Reset demo"
                    title="Reset demo"
                    onClick={() => resetDemo(selectedFlow)}
                  >
                    <Icon name="reset" />
                  </button>
                </div>
              </div>
              <div className="request-line">
                <span className="method" id="request-method">{flow.method}</span>
                <code id="request-path">{flow.path}</code>
                <span className={requestStateClass} id="request-state">{requestStateText}</span>
              </div>
              <ol className="request-log" id="request-log" aria-live="polite" ref={logRef}>
                {logs.length === 0 ? (
                  <li className="log-idle">
                    Choose a flow, then run a request to trace it through the stack.
                  </li>
                ) : (
                  logs.map((entry, index) => (
                    <li key={index} className={entry.ok ? 'log-ok' : undefined}>
                      {entry.text}
                    </li>
                  ))
                )}
              </ol>
              <div className="response-panel">
                <div className="response-head">
                  <span>Response</span>
                  <span
                    className={`response-status${status === 'done' ? ' is-ok' : ''}`}
                    id="response-status"
                  >
                    {status === 'running' ? '…' : status === 'done' ? '200 OK (simulated)' : '—'}
                  </span>
                </div>
                <pre id="response-code" aria-live="polite">{responseText}</pre>
              </div>
            </div>
          </div>
          <p className="visual-caption">
            <Icon name="terminal" /> A small, honest look at what I do: requests in, reliable outcomes out.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
