import { test } from "node:test";
import assert from "node:assert/strict";
import { closePrevious, countEnds } from "../src/session-log";

function fakeStore(session?: unknown) {
  const m = new Map<string, string>();
  if (session !== undefined) m.set("best-number-card:session", JSON.stringify(session));
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v) };
}

test("a missing goodbye is a crash, a normal one a reload", () => {
  assert.equal(closePrevious(fakeStore({ start: 1, last: 5 }))[0].end, "crash");
  assert.equal(closePrevious(fakeStore({ start: 1, last: 5, hidden: true }))[0].end, "background");
  assert.equal(closePrevious(fakeStore({ start: 1, last: 5, hidden: true, closed: true }))[0].end, "reload");
  assert.deepEqual(closePrevious(fakeStore()), []);
});

test("broken storage content is ignored, the log is limited", () => {
  const s = fakeStore({ start: 1, last: 2 });
  s.m.set("best-number-card:session-log", "{oops");
  for (let i = 0; i < 80; i++) closePrevious(s);
  assert.equal(closePrevious(s).length, 50);
});

test("only recent sessions are counted", () => {
  const log = closePrevious(fakeStore({ start: 100, last: 200 }));
  assert.equal(countEnds(log, 150).crash, 1);
  assert.equal(countEnds(log, 201).crash, 0);
});
