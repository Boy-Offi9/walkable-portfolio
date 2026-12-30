// Live GitHub activity for the wall screen. One unauthenticated call to the
// public events API (no token shipped in a public repo), aggregated into
// per-day counts plus a ticker of the latest events. Returns null on any
// failure so the world just keeps its procedural fallback.

const DAY = 86400000;

function label(ev) {
  const who = ev.actor?.login ?? 'someone';
  const repo = ev.repo?.name?.split('/')[1] ?? '';
  switch (ev.type) {
    case 'PushEvent':
      return `${who} pushed ${ev.payload?.size ?? 1} commit${(ev.payload?.size ?? 1) === 1 ? '' : 's'} to ${repo}`;
    case 'PullRequestEvent':
      return `${who} ${ev.payload?.action === 'closed' && ev.payload?.pull_request?.merged ? 'merged' : ev.payload?.action ?? 'updated'} a PR on ${repo}`;
    case 'CreateEvent':
      return `${who} created ${ev.payload?.ref_type ?? 'repo'} ${ev.payload?.ref ?? ''} in ${repo}`.trim();
    case 'IssuesEvent':
      return `${who} ${ev.payload?.action ?? 'touched'} an issue on ${repo}`;
    case 'IssueCommentEvent':
      return `${who} commented on ${repo}`;
    case 'WatchEvent':
      return `${who} starred ${repo}`;
    case 'ForkEvent':
      return `${who} forked ${repo}`;
    case 'ReleaseEvent':
      return `${who} released ${ev.payload?.release?.tag_name ?? ''} on ${repo}`.trim();
    default:
      return `${who} ${ev.type.replace(/Event$/, '').toLowerCase()}d ${repo}`;
  }
}

export async function fetchActivity(login, signal) {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(login)}/events/public?per_page=100`,
      { signal, headers: { Accept: 'application/vnd.github+json' } }
    );
    if (!res.ok) return null;
    const events = await res.json();

    const days = Array.from({ length: 14 }, (_, i) => {
      const d = new Date(Date.now() - (13 - i) * DAY);
      const key = d.toISOString().slice(0, 10);
      return { date: key, count: 0 };
    });
    const byKey = new Map(days.map((d) => [d.date, d]));
    for (const ev of events) {
      const d = byKey.get(String(ev.created_at).slice(0, 10));
      if (d) d.count++;
    }

    return {
      user: login,
      days,
      events: events.slice(0, 8).map(label),
    };
  } catch {
    return null;
  }
}
