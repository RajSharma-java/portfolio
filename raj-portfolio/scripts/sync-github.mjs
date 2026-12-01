import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const SNAPSHOT_PATH = resolve(__dirname, '../src/data/githubSnapshot.json');

const ACCOUNTS = [
  { username: 'RajSharma-java', envKey: 'GITHUB_TOKEN_PERSONAL' },
  { username: 'rajsharmahexawarre', envKey: 'GITHUB_TOKEN_WORK' },
];

const LEVEL_MAP = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

const VIEWER_QUERY = `
  query {
    viewer {
      login
    }
  }
`;

const CALENDAR_QUERY = `
  query ($login: String!) {
    user(login: $login) {
      contributionsCollection {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

async function graphql(token, query, variables = {}) {
  const res = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      'User-Agent': 'raj-portfolio-sync',
    },
    body: JSON.stringify({ query, variables }),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`GitHub API ${res.status}: ${text}`);
  }

  const json = await res.json();
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join('; '));
  }
  return json.data;
}

function readExistingSnapshot() {
  try {
    const raw = readFileSync(SNAPSHOT_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : { syncedAt: null, accounts: {} };
  } catch {
    return { syncedAt: null, accounts: {} };
  }
}

async function main() {
  const defaultToken = process.env.GITHUB_TOKEN?.trim() || '';
  const hasAnyToken = Boolean(
    defaultToken || process.env.GITHUB_TOKEN_PERSONAL?.trim() || process.env.GITHUB_TOKEN_WORK?.trim()
  );

  if (!hasAnyToken) {
    console.error(
      [
        'Missing GitHub token. Run with a read-only token (scope: read:user):',
        '',
        '  PowerShell:',
        '    $env:GITHUB_TOKEN="ghp_your_token"; npm run sync:github',
        '',
        '  Or pass separate tokens for both accounts:',
        '    $env:GITHUB_TOKEN_WORK="ghp_hexawarre"; $env:GITHUB_TOKEN_PERSONAL="ghp_personal"; npm run sync:github',
      ].join('\n')
    );
    process.exit(1);
  }

  const existing = readExistingSnapshot();
  const nextAccounts = { ...(existing.accounts || {}) };

  const viewerByToken = new Map();
  async function getViewerLogin(token) {
    if (viewerByToken.has(token)) return viewerByToken.get(token);
    const data = await graphql(token, VIEWER_QUERY);
    const login = data?.viewer?.login?.toLowerCase() || '';
    viewerByToken.set(token, login);
    return login;
  }

  for (const account of ACCOUNTS) {
    const token = process.env[account.envKey]?.trim() || defaultToken;
    if (!token) {
      console.log(`Skipped @${account.username} (no token provided).`);
      continue;
    }

    const viewerLogin = await getViewerLogin(token);
    const includesPrivate = viewerLogin === account.username.toLowerCase();

    // Preserve a previously synced private snapshot if the current token belongs to the other account.
    const prev = nextAccounts[account.username];
    if (!includesPrivate && prev?.includesPrivate) {
      console.log(
        `Kept existing private snapshot for @${account.username} (${prev.total} contributions) — current token is @${viewerLogin}.`
      );
      continue;
    }

    const data = await graphql(token, CALENDAR_QUERY, { login: account.username });
    const calendar = data?.user?.contributionsCollection?.contributionCalendar;
    if (!calendar) {
      console.warn(`No calendar returned for @${account.username}.`);
      continue;
    }

    const contributions = [];
    for (const week of calendar.weeks || []) {
      for (const day of week.contributionDays || []) {
        contributions.push({
          date: day.date,
          count: day.contributionCount,
          level: LEVEL_MAP[day.contributionLevel] ?? 0,
        });
      }
    }

    nextAccounts[account.username] = {
      total: calendar.totalContributions,
      includesPrivate,
      contributions,
    };

    console.log(
      `Synced @${account.username}: ${calendar.totalContributions} contributions (${includesPrivate ? 'public + private' : 'public only'}).`
    );
  }

  const output = {
    syncedAt: new Date().toISOString(),
    accounts: nextAccounts,
  };

  writeFileSync(SNAPSHOT_PATH, `${JSON.stringify(output, null, 2)}\n`, 'utf8');
  console.log(`\nSaved anonymized contribution counts to src/data/githubSnapshot.json`);
}

main().catch((err) => {
  console.error('GitHub sync failed:', err.message);
  process.exit(1);
});
