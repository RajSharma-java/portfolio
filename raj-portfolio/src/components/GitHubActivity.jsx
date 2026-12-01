import { useEffect, useMemo, useRef, useState } from 'react';
import githubSnapshot from '../data/githubSnapshot.json';
import { GITHUB_ACCOUNTS } from '../data/portfolioData';
import { Icon } from './Icon';
import { Reveal } from './Reveal';

const DAYS_PER_WEEK = 7;
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Eaten dot kitni der baad wapas green hoga (milliseconds)
const RESPAWN_MS = 6000;

const RANGE_OPTIONS = [
  { id: '1y', label: '1 yr', weeks: 52 },
  { id: '28w', label: '28 wks', weeks: 28 },
];

const DIRECTIONS = [
  { dc: 1, dr: 0 },
  { dc: 0, dr: 1 },
  { dc: 0, dr: -1 },
  { dc: -1, dr: 0 },
];

function formatDateLabel(isoDate) {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return `${MONTH_NAMES[parsed.getMonth()]} ${parsed.getDate()}, ${parsed.getFullYear()}`;
}

function toIsoDate(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function levelFromCount(count, maxCount) {
  if (!count || count <= 0) return 0;
  if (maxCount <= 1) return 2;
  const ratio = count / maxCount;
  if (ratio >= 0.75) return 4;
  if (ratio >= 0.5) return 3;
  if (ratio >= 0.25) return 2;
  return 1;
}

// Deterministic fallback calendar aligned Sunday..Saturday for the requested week count.
function buildFallbackSeries(weekCount) {
  const today = new Date();
  const endDay = today.getDay();
  const totalDays = (weekCount - 1) * DAYS_PER_WEEK + endDay + 1;
  const start = new Date(today);
  start.setDate(today.getDate() - (totalDays - 1));

  const entries = [];
  for (let i = 0; i < totalDays; i += 1) {
    const date = new Date(start);
    date.setDate(start.getDate() + i);
    const col = Math.floor(i / DAYS_PER_WEEK);
    const row = date.getDay();

    const seed = (col * 37 + row * 17 + col * row * 13) % 100;
    const recentBoost = col >= weekCount - 6 ? 26 : col >= weekCount - 18 ? 14 : 0;
    const score = seed + recentBoost;

    let level = 0;
    let count = 0;
    if (score > 106) {
      level = 4;
      count = 6 + (seed % 4);
    } else if (score > 84) {
      level = 3;
      count = 4 + (seed % 3);
    } else if (score > 62) {
      level = 2;
      count = 2 + (seed % 2);
    } else if (score > 44) {
      level = 1;
      count = 1;
    }

    entries.push({ date: toIsoDate(date), count, level });
  }
  return entries;
}

function alignSeriesToCalendarGrid(series, weekCount) {
  if (!Array.isArray(series) || series.length === 0) {
    return { cells: [], months: [], colCount: 0, totalCount: 0 };
  }

  const maxDays = weekCount * DAYS_PER_WEEK;
  let sliced = series.slice(-maxDays);
  const firstSundayIdx = sliced.findIndex((entry) => new Date(`${entry.date}T00:00:00`).getDay() === 0);
  if (firstSundayIdx > 0) {
    sliced = sliced.slice(firstSundayIdx);
  }

  const maxCount = Math.max(1, ...sliced.map((entry) => entry.count || 0));
  const totalCount = sliced.reduce((sum, entry) => sum + (entry.count || 0), 0);

  const cells = [];
  const months = [];
  let prevMonth = -1;

  for (let i = 0; i < sliced.length; i += 1) {
    const entry = sliced[i];
    const parsed = new Date(`${entry.date}T00:00:00`);
    const row = Number.isNaN(parsed.getTime()) ? i % DAYS_PER_WEEK : parsed.getDay();
    const col = Math.floor(i / DAYS_PER_WEEK);

    if (row === 0 && !Number.isNaN(parsed.getTime())) {
      const m = parsed.getMonth();
      if (m !== prevMonth) {
        months.push({ col, label: MONTH_NAMES[m] });
        prevMonth = m;
      }
    }

    const count = entry.count || 0;
    const level =
      entry.level != null ? Math.min(4, Math.max(0, entry.level)) : levelFromCount(count, maxCount);

    cells.push({
      id: entry.date,
      col,
      row,
      date: entry.date,
      count,
      level,
      neutralShade: (col + row) % 2 === 0 ? 'a' : 'b',
      isSpacer: false,
    });
  }

  const colCount = Math.ceil(sliced.length / DAYS_PER_WEEK);
  const remainder = sliced.length % DAYS_PER_WEEK;
  if (remainder !== 0) {
    const lastCol = colCount - 1;
    for (let r = remainder; r < DAYS_PER_WEEK; r += 1) {
      cells.push({
        id: `spacer-${lastCol}-${r}`,
        col: lastCol,
        row: r,
        isSpacer: true,
      });
    }
  }

  return { cells, months, colCount, totalCount };
}

function mergeAccountSeries(seriesByUser) {
  const activeLists = Object.values(seriesByUser).filter((list) => Array.isArray(list) && list.length > 0);
  if (activeLists.length === 0) return null;

  const baseDates = activeLists[0].map((entry) => entry.date);
  const countMaps = activeLists.map((list) => {
    const map = new Map();
    for (const item of list) {
      map.set(item.date, (map.get(item.date) || 0) + (item.count || 0));
    }
    return map;
  });

  const merged = baseDates.map((date) => {
    const count = countMaps.reduce((sum, map) => sum + (map.get(date) || 0), 0);
    return { date, count };
  });

  const maxCount = Math.max(1, ...merged.map((m) => m.count));
  return merged.map((item) => ({
    date: item.date,
    count: item.count,
    level: levelFromCount(item.count, maxCount),
  }));
}

function getInitialSnapshotState() {
  const accounts = githubSnapshot?.accounts || {};
  const series = {};
  const privateFlags = {};

  for (const acc of GITHUB_ACCOUNTS) {
    const entry = accounts[acc.username];
    if (entry && Array.isArray(entry.contributions) && entry.contributions.length > 0) {
      series[acc.username] = entry.contributions;
      privateFlags[acc.username] = Boolean(entry.includesPrivate);
    }
  }
  return { series, privateFlags };
}

function coordKey(col, row) {
  return `${col},${row}`;
}

// BFS from snake head to the nearest uneaten green cell (falling back to body-tolerant BFS if boxed in).
function findNextPath(head, bodySet, validSet, targetSet) {
  const runBfs = (avoidBody) => {
    const queue = [head];
    const visited = new Set([coordKey(head.col, head.row)]);
    const parent = new Map();

    while (queue.length > 0) {
      const curr = queue.shift();
      const currKey = coordKey(curr.col, curr.row);

      if ((curr.col !== head.col || curr.row !== head.row) && targetSet.has(currKey)) {
        const path = [];
        let k = currKey;
        while (k && k !== coordKey(head.col, head.row)) {
          const [c, r] = k.split(',').map(Number);
          path.unshift({ col: c, row: r });
          k = parent.get(k);
        }
        return path;
      }

      for (const { dc, dr } of DIRECTIONS) {
        const nc = curr.col + dc;
        const nr = curr.row + dr;
        const nk = coordKey(nc, nr);
        if (!validSet.has(nk) || visited.has(nk)) continue;
        if (avoidBody && bodySet.has(nk)) continue;
        visited.add(nk);
        parent.set(nk, currKey);
        queue.push({ col: nc, row: nr });
      }
    }
    return null;
  };

  return runBfs(true) || runBfs(false) || [];
}

function createInitialSnake(validSet) {
  const candidates = [
    { col: 2, row: 3 },
    { col: 1, row: 3 },
    { col: 0, row: 3 },
  ].filter((pt) => validSet.has(coordKey(pt.col, pt.row)));

  if (candidates.length > 0) return candidates;
  return [{ col: 0, row: 0 }];
}

export function GitHubActivity({ reduceMotion, onSpotlightMove }) {
  const initialSnapshot = useMemo(() => getInitialSnapshotState(), []);
  const [selectedAccount, setSelectedAccount] = useState('combined');
  const [range, setRange] = useState('1y');
  const [seriesByUser, setSeriesByUser] = useState(initialSnapshot.series);
  const [privateByUser] = useState(initialSnapshot.privateFlags);
  const [hoveredCell, setHoveredCell] = useState(null);
  const [waveKey, setWaveKey] = useState(0);
  const [inView, setInView] = useState(false);
  const [snakeEnabled, setSnakeEnabled] = useState(() => !reduceMotion);
  const [snakeBody, setSnakeBody] = useState([]);
  const [snakeDir, setSnakeDir] = useState('right');
  const [eatenIds, setEatenIds] = useState(() => new Set());
  const cardRef = useRef(null);

  const activeRange = RANGE_OPTIONS.find((opt) => opt.id === range) || RANGE_OPTIONS[0];

  useEffect(() => {
    if (reduceMotion) setSnakeEnabled(false);
  }, [reduceMotion]);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return undefined;

    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reduceMotion]);

  useEffect(() => {
    const accountsToFetch = GITHUB_ACCOUNTS.filter((acc) => !privateByUser[acc.username]);
    if (accountsToFetch.length === 0) return undefined;

    const controller = new AbortController();

    Promise.allSettled(
      accountsToFetch.map(async (acc) => {
        const res = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${acc.username}?y=last`,
          { signal: controller.signal }
        );
        if (!res.ok) return { username: acc.username, contributions: null };
        const data = await res.json();
        return {
          username: acc.username,
          contributions: Array.isArray(data?.contributions) ? data.contributions : null,
        };
      })
    ).then((results) => {
      if (controller.signal.aborted) return;
      const next = {};
      for (const result of results) {
        if (result.status === 'fulfilled' && result.value.contributions) {
          next[result.value.username] = result.value.contributions;
        }
      }
      if (Object.keys(next).length > 0) {
        setSeriesByUser((prev) => ({ ...prev, ...next }));
      }
    });

    return () => controller.abort();
  }, [privateByUser]);

  const visibleAccounts =
    selectedAccount === 'combined'
      ? GITHUB_ACCOUNTS
      : GITHUB_ACCOUNTS.filter((acc) => acc.username === selectedAccount);

  const includesPrivate = visibleAccounts.some((acc) => privateByUser[acc.username]);

  const { cells, months, colCount, totalCount, isLive } = useMemo(() => {
    let sourceSeries = null;
    let live = false;

    if (selectedAccount === 'combined') {
      const merged = mergeAccountSeries(seriesByUser);
      if (merged) {
        sourceSeries = merged;
        live = true;
      }
    } else if (Array.isArray(seriesByUser[selectedAccount]) && seriesByUser[selectedAccount].length > 0) {
      sourceSeries = seriesByUser[selectedAccount];
      live = true;
    }

    if (!sourceSeries) {
      sourceSeries = buildFallbackSeries(activeRange.weeks);
    }

    const aligned = alignSeriesToCalendarGrid(sourceSeries, activeRange.weeks);
    return {
      ...aligned,
      isLive: live,
    };
  }, [activeRange.weeks, selectedAccount, seriesByUser]);

  const greenCellCount = useMemo(
    () => cells.filter((c) => !c.isSpacer && c.level > 0).length,
    [cells]
  );

  // Snake animation loop: slowly crawls across the calendar, eats active squares,
  // and eaten squares respawn after RESPAWN_MS so the loop is endless.
  useEffect(() => {
    if (!inView || !snakeEnabled || cells.length === 0) {
      setSnakeBody([]);
      setEatenIds(new Set());
      return undefined;
    }

    const validSet = new Set();
    const cellByCoord = new Map();
    const allTargets = new Set();

    for (const c of cells) {
      if (c.isSpacer) continue;
      const k = coordKey(c.col, c.row);
      validSet.add(k);
      cellByCoord.set(k, c);
      if (c.level > 0) allTargets.add(k);
    }

    let snake = createInitialSnake(validSet);
    let remaining = new Set(allTargets);
    let pathQueue = [];
    let growPending = 0;
    let resetPause = 0;
    let pendingRespawns = 0;
    const respawnTimers = [];

    const clearRespawnTimers = () => {
      respawnTimers.forEach(clearTimeout);
      respawnTimers.length = 0;
      pendingRespawns = 0;
    };

    setSnakeBody(snake);
    setSnakeDir('right');
    setEatenIds(new Set());

    const maxSnakeLen = range === '1y' ? 8 : 6;
    const tickMs = range === '1y' ? 170 : 230; // slow crawl
    let intervalId = null;

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        if (resetPause > 0) {
          resetPause -= 1;
          if (resetPause === 0) {
            clearRespawnTimers();
            snake = createInitialSnake(validSet);
            remaining = new Set(allTargets);
            pathQueue = [];
            growPending = 0;
            setEatenIds(new Set());
            setSnakeBody(snake);
            setSnakeDir('right');
          }
          return;
        }

        const head = snake[0];

        // Sab dots kha liye: agar koi respawn aane wala hai to wait karo,
        // warna board reset karke dobara shuru karo.
        if (remaining.size === 0 && allTargets.size > 0) {
          if (pendingRespawns > 0) return;
          resetPause = 14;
          return;
        }

        if (pathQueue.length === 0) {
          const targetPool = remaining.size > 0 ? remaining : validSet;
          const bodySet = new Set(snake.slice(0, -1).map((pt) => coordKey(pt.col, pt.row)));
          pathQueue = findNextPath(head, bodySet, validSet, targetPool);

          if (pathQueue.length === 0) {
            const options = DIRECTIONS.map((d) => ({
              col: head.col + d.dc,
              row: head.row + d.dr,
            })).filter((pt) => validSet.has(coordKey(pt.col, pt.row)));
            if (options.length > 0) {
              pathQueue = [options[Math.floor(Math.random() * options.length)]];
            }
          }
        }

        const nextStep = pathQueue.shift();
        if (!nextStep) return;

        const dc = nextStep.col - head.col;
        const dr = nextStep.row - head.row;
        const nextDir = dc > 0 ? 'right' : dc < 0 ? 'left' : dr > 0 ? 'down' : 'up';

        const nextSnake = [nextStep, ...snake];
        if (growPending > 0 && nextSnake.length <= maxSnakeLen) {
          growPending -= 1;
        } else {
          nextSnake.pop();
        }
        snake = nextSnake;

        const stepKey = coordKey(nextStep.col, nextStep.row);
        if (remaining.has(stepKey)) {
          remaining.delete(stepKey);
          if (snake.length < maxSnakeLen) growPending += 1;
          const eatenCell = cellByCoord.get(stepKey);
          if (eatenCell) {
            setEatenIds((prev) => {
              const copy = new Set(prev);
              copy.add(eatenCell.id);
              return copy;
            });

            // Respawn: kuch der baad dot wapas green ho jayega
            pendingRespawns += 1;
            const respawnId = setTimeout(() => {
              pendingRespawns = Math.max(0, pendingRespawns - 1);
              remaining.add(stepKey);
              setEatenIds((prev) => {
                const copy = new Set(prev);
                copy.delete(eatenCell.id);
                return copy;
              });
            }, RESPAWN_MS);
            respawnTimers.push(respawnId);
          }
        }

        setSnakeDir(nextDir);
        setSnakeBody([...snake]);
      }, tickMs);
    }, 650);

    return () => {
      clearTimeout(startTimeout);
      if (intervalId) clearInterval(intervalId);
      respawnTimers.forEach(clearTimeout);
    };
  }, [cells, inView, range, snakeEnabled, waveKey]);

  const handleSelectAccount = (key) => {
    if (key === selectedAccount) return;
    setSelectedAccount(key);
    setHoveredCell(null);
    setWaveKey((prev) => prev + 1);
  };

  const handleSelectRange = (nextRange) => {
    if (nextRange === range) return;
    setRange(nextRange);
    setHoveredCell(null);
    setWaveKey((prev) => prev + 1);
  };

  const replayWave = () => {
    setWaveKey((prev) => prev + 1);
  };

  const rangeLabel = range === '1y' ? 'last year' : 'last 28 wks';

  return (
    <Reveal
      className="github-card spotlight"
      delayClass="delay-1"
      reduceMotion={reduceMotion}
      onPointerMove={onSpotlightMove}
    >
      <div ref={cardRef}>
        <div className="github-head">
          <div className="github-handles">
            {visibleAccounts.map((acc) => (
              <a
                key={acc.username}
                className="github-handle"
                href={acc.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon name="github" />
                <span>@{acc.username}</span>
                <Icon name="arrow-up-right" className="small" />
              </a>
            ))}
          </div>

          <div className="github-meta">
            <div className="github-tabs" role="group" aria-label="Choose GitHub account">
              <button
                type="button"
                className={`github-tab${selectedAccount === 'combined' ? ' is-active' : ''}`}
                aria-pressed={selectedAccount === 'combined'}
                onClick={() => handleSelectAccount('combined')}
              >
                Combined
              </button>
              {GITHUB_ACCOUNTS.map((acc) => (
                <button
                  key={acc.username}
                  type="button"
                  className={`github-tab${selectedAccount === acc.username ? ' is-active' : ''}`}
                  aria-pressed={selectedAccount === acc.username}
                  onClick={() => handleSelectAccount(acc.username)}
                >
                  {acc.label}
                </button>
              ))}
            </div>

            <div className="github-tabs" role="group" aria-label="Choose contribution time range">
              {RANGE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  className={`github-tab${range === opt.id ? ' is-active' : ''}`}
                  aria-pressed={range === opt.id}
                  onClick={() => handleSelectRange(opt.id)}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <span className="github-status">
              <i className={`github-dot${isLive ? ' is-live' : ''}`} aria-hidden="true" />
              {isLive
                ? `${totalCount.toLocaleString()} ${includesPrivate ? 'contributions' : 'public contributions'} (${rangeLabel})`
                : `Activity preview (${rangeLabel})`}
            </span>

            <button
              type="button"
              className={`github-replay${snakeEnabled ? ' is-snake-on' : ''}`}
              aria-pressed={snakeEnabled}
              onClick={() => setSnakeEnabled((prev) => !prev)}
              title={snakeEnabled ? 'Pause contribution snake' : 'Start contribution snake'}
            >
              <span className="snake-badge-dot" aria-hidden="true" />
              <span>{snakeEnabled ? 'Snake on' : 'Snake off'}</span>
            </button>

            <button
              type="button"
              className="github-replay"
              onClick={replayWave}
              title="Replay wave and snake animation"
              aria-label="Replay contribution wave and snake animation"
            >
              <Icon name="reset" className="small" />
              <span>Replay</span>
            </button>
          </div>
        </div>

        <div
          key={`${selectedAccount}-${range}-${waveKey}`}
          className={`github-grid-wrap${inView ? ' is-animated' : ''}${range === '1y' ? ' is-compact' : ''}`}
          role="img"
          aria-label={`GitHub contribution heatmap for ${visibleAccounts.map((a) => `@${a.username}`).join(' and ')}`}
        >
          <div className="github-calendar" style={{ '--gh-cols': colCount || activeRange.weeks }}>
            <div className="github-months" aria-hidden="true">
              {months.map((m) => (
                <span key={`${m.col}-${m.label}`} style={{ gridColumnStart: m.col + 1 }}>
                  {m.label}
                </span>
              ))}
            </div>

            <div className="github-body">
              <div className="github-weekdays" aria-hidden="true">
                <span style={{ gridRowStart: 2 }}>Mon</span>
                <span style={{ gridRowStart: 4 }}>Wed</span>
                <span style={{ gridRowStart: 6 }}>Fri</span>
              </div>

              <div className="github-grid-stage">
                <div className="github-grid">
                  {cells.map((cell) => {
                    if (cell.isSpacer) {
                      return <span key={cell.id} className="github-spacer" aria-hidden="true" />;
                    }

                    const isEaten = eatenIds.has(cell.id);
                    const colStep = range === '1y' ? 14 : 24;
                    const enterDelay = reduceMotion ? 0 : cell.col * colStep + cell.row * 16;
                    const pulseDelay = reduceMotion ? 0 : cell.col * (range === '1y' ? 50 : 90) + cell.row * 35;
                    const effectiveLevel = isEaten ? 0 : cell.level;
                    const levelClass =
                      effectiveLevel === 0
                        ? `level-0-${cell.neutralShade}`
                        : `level-${effectiveLevel}`;

                    return (
                      <button
                        key={cell.id}
                        type="button"
                        className={`github-cell ${levelClass}${isEaten ? ' is-eaten' : ''}`}
                        style={{
                          '--enter-delay': `${enterDelay}ms`,
                          '--pulse-delay': `${pulseDelay}ms`,
                        }}
                        aria-label={`${cell.count} contributions on ${formatDateLabel(cell.date)}`}
                        onMouseEnter={() => setHoveredCell(cell)}
                        onMouseLeave={() => setHoveredCell(null)}
                        onFocus={() => setHoveredCell(cell)}
                        onBlur={() => setHoveredCell(null)}
                      />
                    );
                  })}
                </div>

                {snakeBody.length > 0 && (
                  <div className="github-snake-layer" aria-hidden="true">
                    {snakeBody.map((seg, idx) => {
                      const isHead = idx === 0;
                      const fade = Math.max(0.32, 1 - idx * 0.11);
                      const scaleVal = isHead ? 1.08 : Math.max(0.56, 0.94 - idx * 0.06);
                      return (
                        <span
                          key={`${idx}-${seg.col}-${seg.row}`}
                          className={`snake-seg${isHead ? ` is-head dir-${snakeDir}` : ''}`}
                          style={{
                            gridColumnStart: seg.col + 1,
                            gridRowStart: seg.row + 1,
                            opacity: fade,
                            transform: `scale(${scaleVal})`,
                          }}
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="github-foot">
          <span className="github-readout" aria-live="polite">
            {hoveredCell ? (
              <>
                <strong>
                  {hoveredCell.count}{' '}
                  {hoveredCell.count === 1 ? 'contribution' : 'contributions'}
                </strong>{' '}
                on {formatDateLabel(hoveredCell.date)}
              </>
            ) : snakeEnabled && greenCellCount > 0 ? (
              <>
                Snake eating contributions · <strong>{eatenIds.size}</strong> / {greenCellCount} active days
              </>
            ) : (
              'Hover any square to inspect daily activity'
            )}
          </span>

          <div className="github-legend" aria-hidden="true">
            <span>Less</span>
            <i className="github-swatch level-0-a" />
            <i className="github-swatch level-1" />
            <i className="github-swatch level-2" />
            <i className="github-swatch level-3" />
            <i className="github-swatch level-4" />
            <span>More</span>
          </div>
        </div>
      </div>
    </Reveal>
  );
}