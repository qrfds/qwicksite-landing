#!/usr/bin/env node
// goal-claim.mjs — claim, complete and archive goals in x-GOAL.md.
// Protocol: .claude/commands/goal.md
//
// x-GOAL.md format
//   ## YYYY-MM-DD — <batch title>
//   ### Goal N — <status> — <goal title>
//   **Depends on:** none | <id>[, <id>...]
//   **Closes:** L-0001, T-0003            (optional)
//   ...free text: objective, scope, acceptance...
//
// Goal id = <section date>#<N>; N is unique per date (a second section on the same
// date continues the numbering). Status is one of:
//   Outstanding
//   Claimed by <session> at <ISO time>
//   Done at <ISO time> by <session>
//   Declined at <ISO time> by <session>
// Never hand-edit a status: use this script.
//
// Usage (export GOAL_SESSION_ID="<name>" first for claim/precheck/complete/decline):
//   node scripts/goal-claim.mjs status [--all]
//   node scripts/goal-claim.mjs claim <id> [--force]     # --force takes over a claim idle > 6 h
//   node scripts/goal-claim.mjs precheck <id>
//   node scripts/goal-claim.mjs complete <id> [--sha <sha>]
//   node scripts/goal-claim.mjs decline <id> --note "<owner ruling>"
//   node scripts/goal-claim.mjs verify

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const GOAL = path.join(ROOT, 'x-GOAL.md');
const ARCHIVE = path.join(ROOT, 'x-GOAL-archive.md');
const TODO = path.join(ROOT, 'x-TODO.md');
const LEDGER_DIR = path.join(ROOT, 'x-ledger');
const LOCK = path.join(ROOT, '.goal-claim.lock');
const STALE_MS = 6 * 60 * 60 * 1000;
const SEP = ' — ';

let holdingLock = false;

function die(msg) {
  console.error(`goal-claim: ${msg}`);
  if (holdingLock) fs.rmSync(LOCK, { force: true });
  process.exit(1);
}

function parseArgs(argv) {
  const pos = [];
  const flags = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--')) {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) flags[a.slice(2)] = true;
      else {
        flags[a.slice(2)] = next;
        i++;
      }
    } else pos.push(a);
  }
  return { pos, flags };
}

// ---------- parsing ----------

function parseStatus(raw) {
  let m;
  if (raw === 'Outstanding') return { state: 'outstanding' };
  if ((m = raw.match(/^Claimed by (\S+) at (\S+)$/))) return { state: 'claimed', session: m[1], at: m[2] };
  if ((m = raw.match(/^Done at (\S+) by (\S+)$/))) return { state: 'done', at: m[1], session: m[2] };
  if ((m = raw.match(/^Declined at (\S+) by (\S+)$/))) return { state: 'declined', at: m[1], session: m[2] };
  return null;
}

function formatStatus(s) {
  if (s.state === 'outstanding') return 'Outstanding';
  if (s.state === 'claimed') return `Claimed by ${s.session} at ${s.at}`;
  if (s.state === 'done') return `Done at ${s.at} by ${s.session}`;
  if (s.state === 'declined') return `Declined at ${s.at} by ${s.session}`;
  throw new Error('bad status');
}

function parseIdList(text, date) {
  if (!text || /^none$/i.test(text.trim())) return [];
  return text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => (s.startsWith('#') ? `${date}${s}` : s));
}

// Returns { preamble: string[], sections: [{date, title, start, end, goals: [...]}], lines, errors }
function parseFile(file) {
  const text = fs.existsSync(file) ? fs.readFileSync(file, 'utf8') : '';
  const lines = text.split('\n');
  const sections = [];
  const errors = [];
  let sec = null;
  let goal = null;
  lines.forEach((line, i) => {
    if (/^## /.test(line)) {
      if (goal) goal.end = i;
      if (sec) sec.end = i;
      goal = null;
      const m = line.match(/^## (\d{4}-\d{2}-\d{2})(?: — (.+))?$/);
      if (!m) {
        // A non-batch level-2 heading (e.g. "## How to use this file") ends any open batch.
        sec = null;
        return;
      }
      sec = { date: m[1], title: m[2] || '', start: i, end: lines.length, goals: [] };
      sections.push(sec);
      return;
    }
    if (/^### Goal /.test(line)) {
      if (goal) goal.end = i;
      if (!sec) {
        errors.push(`line ${i + 1}: goal outside a dated "## YYYY-MM-DD — title" section`);
        goal = null;
        return;
      }
      const parts = line.split(SEP);
      const num = parts[0].match(/^### Goal (\d+)$/);
      const status = parts.length >= 3 ? parseStatus(parts[1]) : null;
      if (!num || !status) {
        errors.push(`line ${i + 1}: malformed goal heading: "${line}"`);
        goal = null;
        return;
      }
      goal = {
        n: Number(num[1]),
        id: `${sec.date}#${num[1]}`,
        title: parts.slice(2).join(SEP),
        status,
        line: i,
        end: lines.length,
        depends: null,
        closes: [],
        section: sec,
      };
      sec.goals.push(goal);
      return;
    }
    if (goal) {
      let m;
      if ((m = line.match(/^\*\*Depends on:\*\*\s*(.*)$/))) goal.depends = parseIdList(m[1], sec.date);
      if ((m = line.match(/^\*\*Closes:\*\*\s*(.*)$/))) goal.closes = parseIdList(m[1], sec.date);
    }
  });
  if (goal) goal.end = goal.end ?? lines.length;
  return { lines, sections, errors };
}

function allGoals(parsed) {
  return parsed.sections.flatMap((s) => s.goals);
}

// ---------- lock ----------

function withLock(fn) {
  for (let attempt = 0; attempt < 50; attempt++) {
    try {
      const fd = fs.openSync(LOCK, 'wx');
      fs.writeSync(fd, `${process.pid} ${new Date().toISOString()}\n`);
      fs.closeSync(fd);
      holdingLock = true;
      try {
        return fn();
      } finally {
        fs.rmSync(LOCK, { force: true });
        holdingLock = false;
      }
    } catch (e) {
      if (e.code !== 'EEXIST') throw e;
      const age = Date.now() - fs.statSync(LOCK).mtimeMs;
      if (age > 60_000) fs.rmSync(LOCK, { force: true });
      else Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 100);
    }
  }
  die('could not take .goal-claim.lock (another session is writing); retry');
}

// ---------- helpers ----------

function session() {
  const s = process.env.GOAL_SESSION_ID;
  if (!s || /\s/.test(s)) die('export GOAL_SESSION_ID="<name-without-spaces>" first');
  return s;
}

function nowIso() {
  return new Date().toISOString().replace(/\.\d{3}Z$/, 'Z');
}

function load() {
  const live = parseFile(GOAL);
  const archive = parseFile(ARCHIVE);
  const byId = new Map();
  for (const g of allGoals(archive)) byId.set(g.id, { ...g, archived: true });
  for (const g of allGoals(live)) byId.set(g.id, { ...g, archived: false });
  return { live, archive, byId };
}

function depState(byId, goal) {
  const blocking = [];
  for (const d of goal.depends || []) {
    const dep = byId.get(d);
    if (!dep) blocking.push(`${d} (missing)`);
    else if (dep.status.state === 'declined') blocking.push(`${d} (declined: needs an owner re-plan)`);
    else if (dep.status.state !== 'done') blocking.push(`${d} (${dep.status.state})`);
  }
  return blocking;
}

function findLive(live, id) {
  const g = allGoals(live).find((x) => x.id === id);
  if (!g) die(`no live goal ${id} in x-GOAL.md (archived goals cannot change)`);
  return g;
}

function setStatus(live, goal, status) {
  const lines = [...live.lines];
  lines[goal.line] = `### Goal ${goal.n}${SEP}${formatStatus(status)}${SEP}${goal.title}`;
  return lines;
}

function writeLive(lines) {
  fs.writeFileSync(GOAL, lines.join('\n'));
}

function ledgerOpenIds() {
  if (!fs.existsSync(LEDGER_DIR)) return { open: new Set(), all: new Set() };
  const all = new Set();
  const open = new Set();
  for (const f of fs.readdirSync(LEDGER_DIR).filter((f) => f.endsWith('.jsonl')).sort()) {
    for (const line of fs.readFileSync(path.join(LEDGER_DIR, f), 'utf8').split('\n')) {
      if (!line.trim()) continue;
      const e = JSON.parse(line);
      if (e.op === 'add') {
        all.add(e.id);
        open.add(e.id);
      } else if (e.op === 'close') open.delete(e.id);
      else if (e.op === 'reopen') open.add(e.id);
    }
  }
  return { open, all };
}

function todoItems() {
  const map = new Map();
  if (!fs.existsSync(TODO)) return map;
  for (const line of fs.readFileSync(TODO, 'utf8').split('\n')) {
    const m = line.match(/^\s*- \[(1|2|3|x| )\] (T-\d{4})\b/);
    if (m) map.set(m[2], m[1]);
  }
  return map;
}

function checklist(goal) {
  const out = [];
  const ledger = ledgerOpenIds();
  const todos = todoItems();
  for (const c of goal.closes) {
    if (/^L-\d{4}$/.test(c)) {
      const state = !ledger.all.has(c) ? 'MISSING' : ledger.open.has(c) ? 'open' : 'already closed';
      out.push(`  [ ] ledger ${c} (${state}) → node scripts/ledger.mjs close ${c} --fixed <sha>`);
    } else if (/^T-\d{4}$/.test(c)) {
      const state = todos.has(c) ? `[${todos.get(c)}]` : 'MISSING';
      out.push(`  [ ] TODO ${c} (${state}) → flip to [x] in x-TODO.md`);
    } else out.push(`  [ ] ${c} (unrecognized id)`);
  }
  out.push('  [ ] append a §N entry to the period log (x-log-YYYY-MM.md)');
  return out.join('\n');
}

function archiveIfFinished(liveLines, sectionDate, sectionStart) {
  const reparsed = parseFileFromLines(liveLines);
  const sec = reparsed.sections.find((s) => s.start === sectionStart && s.date === sectionDate);
  if (!sec) return liveLines;
  const finished = sec.goals.length && sec.goals.every((g) => ['done', 'declined'].includes(g.status.state));
  if (!finished) return liveLines;
  const block = liveLines.slice(sec.start, sec.end);
  while (block.length && !block[block.length - 1].trim()) block.pop();
  const archiveText = fs.existsSync(ARCHIVE) ? fs.readFileSync(ARCHIVE, 'utf8') : '# Goal archive\n\nAppend-only history of finished goal sections. Never edit.\n';
  fs.writeFileSync(ARCHIVE, archiveText.replace(/\n*$/, '\n\n') + block.join('\n') + '\n');
  const rest = [...liveLines.slice(0, sec.start), ...liveLines.slice(sec.end)];
  console.log(`section ${sec.date} — ${sec.title} finished: moved to x-GOAL-archive.md`);
  return rest;
}

function parseFileFromLines(lines) {
  const tmp = path.join(ROOT, '.goal-claim.tmp');
  fs.writeFileSync(tmp, lines.join('\n'));
  try {
    return parseFile(tmp);
  } finally {
    fs.rmSync(tmp, { force: true });
  }
}

// ---------- verify ----------

function verify({ quiet } = {}) {
  const { live, archive, byId } = load();
  const errors = [...live.errors.map((e) => `x-GOAL.md ${e}`), ...archive.errors.map((e) => `x-GOAL-archive.md ${e}`)];
  const seen = new Map();
  for (const [file, parsed] of [
    ['x-GOAL-archive.md', archive],
    ['x-GOAL.md', live],
  ]) {
    for (const g of allGoals(parsed)) {
      if (seen.has(g.id)) errors.push(`${file}: duplicate goal id ${g.id} (also in ${seen.get(g.id)}); a second section on a date continues the numbering`);
      seen.set(g.id, file);
      if (g.depends === null) errors.push(`${file}: ${g.id} has no **Depends on:** line`);
      for (const d of g.depends || []) {
        if (!byId.has(d)) errors.push(`${file}: ${g.id} depends on unknown ${d}`);
        if (d === g.id) errors.push(`${file}: ${g.id} depends on itself`);
      }
      for (const c of g.closes) if (!/^(L|T)-\d{4}$/.test(c)) errors.push(`${file}: ${g.id} Closes has unrecognized id ${c}`);
    }
  }
  for (const s of live.sections) if (!s.goals.length) errors.push(`x-GOAL.md: section ${s.date} — ${s.title} has no goals`);
  // cycle check
  const visiting = new Set();
  const done = new Set();
  const visit = (id, trail) => {
    if (done.has(id)) return;
    if (visiting.has(id)) {
      errors.push(`dependency cycle: ${[...trail, id].join(' → ')}`);
      return;
    }
    visiting.add(id);
    for (const d of byId.get(id)?.depends || []) if (byId.has(d)) visit(d, [...trail, id]);
    visiting.delete(id);
    done.add(id);
  };
  for (const id of byId.keys()) visit(id, []);
  // ledger / todo references for live goals
  const ledger = ledgerOpenIds();
  const todos = todoItems();
  for (const g of allGoals(live)) {
    if (['done', 'declined'].includes(g.status.state)) continue;
    for (const c of g.closes) {
      if (/^L-/.test(c) && !ledger.all.has(c)) errors.push(`x-GOAL.md: ${g.id} closes ledger ${c}, which does not exist`);
      if (/^T-/.test(c) && !todos.has(c)) errors.push(`x-GOAL.md: ${g.id} closes TODO ${c}, which is not in x-TODO.md`);
    }
  }
  if (errors.length) {
    for (const e of errors) console.error(`✗ ${e}`);
    process.exit(1);
  }
  if (!quiet) console.log(`goals ok: ${allGoals(live).length} live, ${allGoals(archive).length} archived`);
}

// ---------- commands ----------

const { pos, flags } = parseArgs(process.argv.slice(2));
const cmd = pos[0];
const id = pos[1];

switch (cmd) {
  case 'status': {
    const { live, byId } = load();
    const goals = allGoals(live);
    if (!goals.length) console.log('No live goals.');
    for (const sec of live.sections) {
      console.log(`\n## ${sec.date} — ${sec.title}`);
      for (const g of sec.goals) {
        if (!flags.all && ['done', 'declined'].includes(g.status.state)) continue;
        let note = '';
        if (g.status.state === 'outstanding') {
          const blocking = depState(byId, g);
          note = blocking.length ? `blocked by ${blocking.join(', ')}` : 'CLAIMABLE';
        } else if (g.status.state === 'claimed') {
          const idle = Date.now() - Date.parse(g.status.at);
          note = idle > STALE_MS ? `idle ${(idle / 3.6e6).toFixed(1)} h: can be taken over with --force` : '';
        }
        console.log(`  ${g.id.padEnd(14)} ${formatStatus(g.status).padEnd(48)} ${g.title}${note ? `  [${note}]` : ''}`);
      }
    }
    break;
  }
  case 'claim': {
    const me = session();
    withLock(() => {
      const { live, byId } = load();
      const g = findLive(live, id);
      if (g.status.state === 'claimed') {
        if (g.status.session === me) die(`${id} is already yours`);
        const idle = Date.now() - Date.parse(g.status.at);
        if (!flags.force) die(`${id} is claimed by ${g.status.session} since ${g.status.at}`);
        if (idle <= STALE_MS) die(`${id} claim by ${g.status.session} is only ${(idle / 3.6e6).toFixed(1)} h idle; --force needs > 6 h`);
        console.log(`TAKEOVER: ${id} from ${g.status.session} (idle ${(idle / 3.6e6).toFixed(1)} h). Log the takeover in the period log.`);
      } else if (g.status.state !== 'outstanding') die(`${id} is ${g.status.state}`);
      const blocking = depState(byId, g);
      if (blocking.length) die(`${id} is blocked by ${blocking.join(', ')}`);
      writeLive(setStatus(live, g, { state: 'claimed', session: me, at: nowIso() }));
      console.log(`claimed ${id} — ${g.title}`);
    });
    break;
  }
  case 'precheck': {
    const me = session();
    verify({ quiet: true });
    const { live, byId } = load();
    const g = findLive(live, id);
    if (g.status.state !== 'claimed' || g.status.session !== me)
      die(`${id} is not claimed by you (${formatStatus(g.status)}); re-read status, someone may have taken it over`);
    const blocking = depState(byId, g);
    if (blocking.length) die(`${id} dependencies are no longer done: ${blocking.join(', ')}`);
    console.log(`precheck ok for ${id}. Before merging, ship these in the same change:\n${checklist(g)}`);
    break;
  }
  case 'complete': {
    const me = session();
    withLock(() => {
      const { live } = load();
      const g = findLive(live, id);
      if (g.status.state !== 'claimed') die(`${id} is ${g.status.state}; claim it first`);
      if (g.status.session !== me && !flags.force) die(`${id} is claimed by ${g.status.session}, not you`);
      let lines = setStatus(live, g, { state: 'done', session: me, at: nowIso() });
      if (flags.sha && flags.sha !== true) lines.splice(g.line + 1, 0, `**Shipped:** \`${flags.sha}\``);
      console.log(`completed ${id} — ${g.title}\nCloses checklist:\n${checklist(g)}`);
      lines = archiveIfFinished(lines, g.section.date, g.section.start);
      writeLive(lines);
    });
    break;
  }
  case 'decline': {
    const me = session();
    if (!flags.note || flags.note === true) die('decline needs --note "<owner ruling>"');
    withLock(() => {
      const { live } = load();
      const g = findLive(live, id);
      if (['done', 'declined'].includes(g.status.state)) die(`${id} is already ${g.status.state}`);
      let lines = setStatus(live, g, { state: 'declined', session: me, at: nowIso() });
      lines.splice(g.line + 1, 0, `**Declined:** ${flags.note}`);
      console.log(`declined ${id} — ${g.title}`);
      lines = archiveIfFinished(lines, g.section.date, g.section.start);
      writeLive(lines);
    });
    break;
  }
  case 'verify':
    verify();
    break;
  default:
    console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 28).join('\n'));
    process.exit(cmd ? 1 : 0);
}
