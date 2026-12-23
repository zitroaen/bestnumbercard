/**
 * Small log about page starts on this device, to tell crashes apart from normal reloads
 * (wall displays have no accessible browser console). Only active while a card with
 * `session_log: true` is shown; everything stays in the browser's localStorage.
 *
 * A heartbeat remembers how long the page ran. A page that is left normally says so in
 * `pagehide`; if that is missing at the next start, it was killed (crash, out of memory,
 * power loss).
 */

export type SessionEnd = "crash" | "background" | "reload";

export interface SessionEntry {
  start: number;
  /** last sign of life */
  last: number;
  end: SessionEnd;
}

interface Running {
  start: number;
  last: number;
  hidden?: boolean;
  closed?: boolean;
}

type Store = Pick<Storage, "getItem" | "setItem">;

const CURRENT = "best-number-card:session";
const LOG = "best-number-card:session-log";
const MAX_ENTRIES = 50;
const HEARTBEAT_MS = 30_000;

function read<T>(store: Store, key: string): T | undefined {
  try {
    const raw = store.getItem(key);
    return raw ? (JSON.parse(raw) as T) : undefined;
  } catch {
    return undefined;
  }
}

function write(store: Store, key: string, value: unknown): void {
  try {
    store.setItem(key, JSON.stringify(value));
  } catch {
    /* blocked or full storage – the log is not important */
  }
}

/** Turns the previous session into a log entry; returns the log, newest first. */
export function closePrevious(store: Store): SessionEntry[] {
  const saved = read<SessionEntry[]>(store, LOG);
  let log = Array.isArray(saved) ? saved : [];
  const prev = read<Running>(store, CURRENT);
  if (prev && Number.isFinite(prev.start) && Number.isFinite(prev.last)) {
    const end: SessionEnd = prev.closed ? "reload" : prev.hidden ? "background" : "crash";
    log = [{ start: prev.start, last: prev.last, end }, ...log].slice(0, MAX_ENTRIES);
    write(store, LOG, log);
  }
  return log;
}

export interface SessionInfo {
  start: number;
  /** ended sessions, newest first */
  log: SessionEntry[];
}

let info: SessionInfo | undefined;

/** Starts the log once per page and returns it. */
export function sessionInfo(): SessionInfo {
  if (info) return info;
  let store: Store;
  try {
    store = window.localStorage;
    store.getItem(CURRENT);
  } catch {
    return (info = { start: Date.now(), log: [] });
  }
  const start = Math.round(performance.timeOrigin || Date.now());
  info = { start, log: closePrevious(store) };
  let closed = false;
  const beat = () =>
    write(store, CURRENT, { start, last: Date.now(), hidden: document.visibilityState === "hidden", closed } satisfies Running);
  beat();
  window.setInterval(beat, HEARTBEAT_MS);
  document.addEventListener("visibilitychange", beat);
  window.addEventListener("pagehide", () => {
    closed = true;
    beat();
  });
  window.addEventListener("pageshow", () => {
    closed = false; // back from the browser's page cache
    beat();
  });
  return info;
}

/** Number of ends of each kind since `from`. */
export function countEnds(log: SessionEntry[], from: number): Record<SessionEnd, number> {
  const n: Record<SessionEnd, number> = { crash: 0, background: 0, reload: 0 };
  for (const e of log) if (e.last >= from && e.end in n) n[e.end]++;
  return n;
}
