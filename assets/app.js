// ============================================================
// CONFIG — edit these to change data source or topics
// ============================================================
// Live copy of the sheet (needs "Anyone with the link: Viewer"): edits show up
// within seconds. The "Publish to web" copy is the automatic fallback; Google
// refreshes that one only every ~5 minutes.
const SHEET_LIVE_CSV_URL = "https://docs.google.com/spreadsheets/d/1M8z8EGcB6uo_P_IzucqIjjoEPRByeSBhByEI98ckxpQ/export?format=csv&gid=1277823553";
const SHEET_PUBLISHED_CSV_URL = "https://docs.google.com/spreadsheets/d/e/2PACX-1vRFvuUAIJ9sPxu4uKkmBmP3GMlyRKhnYbp_L6wu7FtvI9R5SQiPfQz-kOUMTCPxhD6nXdyvER9mfTsa/pub?gid=1277823553&single=true&output=csv";
const SHEET_CSV_URL = window.PS_SHEET_CSV_URL || SHEET_LIVE_CSV_URL;
const SHOW_TAGS = true; // custom tags from the sheet's "Tags" column
const SHOW_IMAGES = false; // set to true to bring images back
const SHOW_DONATION = true; // set to false to hide the "Support this project" card
const SHOW_PROGRESS = true; // set to false to hide "Mark solved" buttons and the solved counter
const SHOW_HOLIDAY_BANNER = true; // seasonal greeting above the header: set to false to take it down

const TOPICS = {
  "Number Theory": {
    key: "number-theory",
    label: "Number Theory",
    tagline: "Primes, divisibility, modular arithmetic.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 12h3.5V8.5h-7v7H19V5H5v14h14" opacity="0.32" stroke-width="1.2"/><circle cx="12" cy="12" r="0.9" fill="currentColor" stroke="none" opacity="0.45"/><g fill="currentColor" stroke="none"><circle cx="15.5" cy="12" r="1.45"/><circle cx="15.5" cy="8.5" r="1.45"/><circle cx="8.5" cy="8.5" r="1.45"/><circle cx="8.5" cy="15.5" r="1.45"/><circle cx="19" cy="12" r="1.45"/><circle cx="19" cy="5" r="1.45"/><circle cx="5" cy="5" r="1.45"/><circle cx="5" cy="12" r="1.45"/><circle cx="12" cy="19" r="1.45"/></g></svg>',
    accent: "var(--accent-nt)",
    accentBg: "rgba(108,143,255,0.1)"
  },
  "Trigonometry": {
    key: "trigonometry",
    label: "Trigonometry",
    tagline: "Identities, equations, angle relationships.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 19A16 16 0 0 0 4 3" opacity="0.35" stroke-width="1.3"/><path d="M4 19h16.5M4 19V2.5" opacity="0.3" stroke-width="1.2"/><path d="M4 19 16.26 8.72V19Z" fill="currentColor" fill-opacity="0.18"/><path d="M14 19v-2.3h2.26" stroke-width="1.2" opacity="0.7"/><path d="M8.6 19a4.6 4.6 0 0 0-1.07-2.95" stroke-width="1.3"/><circle cx="16.26" cy="8.72" r="1.75" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-trig)",
    accentBg: "rgba(255,138,92,0.1)"
  },
  "Calculus": {
    key: "calculus",
    label: "Calculus",
    tagline: "Limits, derivatives, integrals.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><defs><clipPath id="ps-calc-area"><path d="M4 18C9 18 10.5 6.5 15 6.5c2.4 0 3.8 1 5.5 2.5V20.5H4Z"/></clipPath></defs><g clip-path="url(#ps-calc-area)"><rect x="8" y="2" width="8.5" height="18.5" fill="currentColor" fill-opacity="0.22" stroke="none"/><path d="M8 2v18.5M16.5 2v18.5" opacity="0.6" stroke-width="1.2"/></g><path d="M3.5 3.5v17h17" opacity="0.4" stroke-width="1.3"/><path d="M4 18C9 18 10.5 6.5 15 6.5c2.4 0 3.8 1 5.5 2.5"/></svg>',
    accent: "var(--accent-calc)",
    accentBg: "rgba(126,224,140,0.1)"
  },
  "Combinatorics": {
    key: "combinatorics",
    label: "Combinatorics",
    tagline: "Counting, permutations, graph problems.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4.5 3 19.5M12 4.5 21 19.5M9 9.5 15 19.5M15 9.5 9 19.5M6 14.5h12M9 9.5h6" opacity="0.25" stroke-width="1.1"/><g fill="currentColor" stroke="none" opacity="0.4"><circle cx="15" cy="9.5" r="1.15"/><circle cx="6" cy="14.5" r="1.15"/><circle cx="18" cy="14.5" r="1.15"/><circle cx="3" cy="19.5" r="1.15"/><circle cx="9" cy="19.5" r="1.15"/><circle cx="21" cy="19.5" r="1.15"/></g><path d="M12 4.5 9 9.5l3 5 3 5" stroke-width="1.9"/><g fill="currentColor" stroke="none"><circle cx="12" cy="4.5" r="1.8"/><circle cx="9" cy="9.5" r="1.45"/><circle cx="12" cy="14.5" r="1.45"/><circle cx="15" cy="19.5" r="1.8"/></g></svg>',
    accent: "var(--accent-comb)",
    accentBg: "rgba(214,138,255,0.1)"
  },
  "Algebra": {
    key: "algebra",
    label: "Algebra",
    tagline: "Equations, inequalities, functions.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 6.5v12.5M8.5 19.5h7M4.5 7.5h15"/><circle cx="12" cy="5.2" r="1.5" fill="currentColor" stroke="none"/><path d="M5.5 7.5 3 13.5M5.5 7.5 8 13.5M18.5 7.5 16 13.5M18.5 7.5 21 13.5" opacity="0.4" stroke-width="1.1"/><path d="M2.5 13.5h6a3 3 0 0 1-6 0ZM15.5 13.5h6a3 3 0 0 1-6 0Z" fill="currentColor" fill-opacity="0.2"/><rect x="4.25" y="10.9" width="2.5" height="2.5" rx="0.5" fill="currentColor" stroke="none"/><circle cx="18.5" cy="12.1" r="1.3" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-alg)",
    accentBg: "rgba(255,209,102,0.1)"
  },
  // Coordinate Geometry: each sub-topic is its own "Topic" value in the sheet,
  // and the site groups them under one Coordinate Geometry section.
  "Straight Lines": {
    key: "coordinate-geometry/straight-lines",
    group: "coordinate-geometry",
    label: "Straight Lines",
    tagline: "Slopes, distances, angles and families of lines.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5h17M3.5 20.5V3.5" opacity="0.3" stroke-width="1.2"/><path d="M8 16.5h8V7.5Z" fill="currentColor" fill-opacity="0.18" stroke="none"/><path d="M8 16.5h8V7.5" stroke-width="1.2" opacity="0.6"/><path d="M4.4 20.55 20 3"/><circle cx="8" cy="16.5" r="1.55" fill="currentColor" stroke="none"/><circle cx="16" cy="7.5" r="1.55" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  },
  "Circles": {
    key: "coordinate-geometry/circles",
    group: "coordinate-geometry",
    label: "Circles",
    tagline: "Equations, tangents, chords and families of circles.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12h19M12 2.5v19" opacity="0.25" stroke-width="1.1"/><circle cx="12" cy="12" r="7.5" fill="currentColor" fill-opacity="0.16"/><path d="M12 12 17.3 6.7" stroke-width="1.3" opacity="0.75"/><circle cx="12" cy="12" r="1.35" fill="currentColor" stroke="none"/><circle cx="17.3" cy="6.7" r="1.6" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  },
  "Parabola": {
    key: "coordinate-geometry/parabola",
    group: "coordinate-geometry",
    label: "Parabola",
    tagline: "Focus, directrix, tangents and normals.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 3.5v17" stroke-dasharray="1.6 2.2" opacity="0.5" stroke-width="1.2"/><path d="M10 12h11" opacity="0.28" stroke-width="1.1"/><path d="M20.5 3.5Q-8 12 20.5 20.5Z" fill="currentColor" fill-opacity="0.16" stroke="none"/><path d="M20.5 3.5Q-8 12 20.5 20.5"/><circle cx="10" cy="12" r="1.6" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  },
  "Ellipse": {
    key: "coordinate-geometry/ellipse",
    group: "coordinate-geometry",
    label: "Ellipse",
    tagline: "Foci, eccentricity and the auxiliary circle.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="12" rx="9.5" ry="6" fill="currentColor" fill-opacity="0.16"/><path d="M4.63 12 16.75 6.8 19.37 12" stroke-width="1.2" opacity="0.7"/><circle cx="4.63" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="19.37" cy="12" r="1.3" fill="currentColor" stroke="none"/><circle cx="16.75" cy="6.8" r="1.6" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  },
  "Hyperbola": {
    key: "coordinate-geometry/hyperbola",
    group: "coordinate-geometry",
    label: "Hyperbola",
    tagline: "Asymptotes, foci and rectangular hyperbolas.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 2.56 20.5 21.44M20.5 2.56 3.5 21.44" stroke-dasharray="1.4 2.1" opacity="0.45" stroke-width="1.1"/><path d="M20.9 3.5 L20.5 4 L20.1 4.5 L19.7 5 L19.4 5.5 L19 6 L18.7 6.5 L18.4 7 L18.1 7.5 L17.8 8 L17.5 8.5 L17.2 9 L17 9.5 L16.8 10 L16.7 10.5 L16.6 11 L16.5 11.5 L16.5 12 L16.5 12.5 L16.6 13 L16.7 13.5 L16.8 14 L17 14.5 L17.2 15 L17.5 15.5 L17.8 16 L18.1 16.5 L18.4 17 L18.7 17.5 L19 18 L19.4 18.5 L19.7 19 L20.1 19.5 L20.5 20 L20.9 20.5"/><path d="M3.1 3.5 L3.5 4 L3.9 4.5 L4.3 5 L4.6 5.5 L5 6 L5.3 6.5 L5.6 7 L5.9 7.5 L6.2 8 L6.5 8.5 L6.8 9 L7 9.5 L7.2 10 L7.3 10.5 L7.4 11 L7.5 11.5 L7.5 12 L7.5 12.5 L7.4 13 L7.3 13.5 L7.2 14 L7 14.5 L6.8 15 L6.5 15.5 L6.2 16 L5.9 16.5 L5.6 17 L5.3 17.5 L5 18 L4.6 18.5 L4.3 19 L3.9 19.5 L3.5 20 L3.1 20.5"/><circle cx="18.73" cy="12" r="1.4" fill="currentColor" stroke="none"/><circle cx="5.27" cy="12" r="1.4" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  }
};

// Sections that group several topics (one card on the home page, a hub page
// listing its sub-topics, and one page per sub-topic at /<group>/<sub-topic>/).
const TOPIC_GROUPS = {
  "coordinate-geometry": {
    isGroup: true,
    key: "coordinate-geometry",
    label: "Coordinate Geometry",
    tagline: "Lines, circles and conic sections.",
    icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 20.5h17M3.5 20.5V3.5" opacity="0.35" stroke-width="1.2"/><path d="M15 20.5V9.5M3.5 9.5H15" stroke-dasharray="1.4 2.1" opacity="0.6" stroke-width="1.1"/><path d="M5.5 19C8 12.5 10.8 9.5 15 9.5c2.9 0 4.7 1.3 5.5 3"/><circle cx="15" cy="9.5" r="1.8" fill="currentColor" stroke="none"/></svg>',
    accent: "var(--accent-cg)",
    accentBg: "rgba(255,126,179,0.1)"
  }
};

// Sub-topics of a group, in sheet order.
function groupTopics(groupKey) {
  return Object.values(TOPICS).filter(t => t.group === groupKey);
}

// What the home page, menu and pager list: plain topics, with each group
// standing in for its sub-topics.
function homeEntries() {
  const out = [], seen = new Set();
  Object.values(TOPICS).forEach(t => {
    if (!t.group) out.push(t);
    else if (!seen.has(t.group)) { seen.add(t.group); out.push(TOPIC_GROUPS[t.group]); }
  });
  return out;
}

// A topic or a group, by its key (= its path on the site).
function findEntry(key) {
  return TOPIC_GROUPS[key] || Object.values(TOPICS).find(t => t.key === key) || null;
}

// The topic keys whose questions an entry shows.
function entryTopicKeys(entry) {
  return entry.isGroup ? groupTopics(entry.key).map(t => t.key) : [entry.key];
}

// All questions shown by an entry, each tagged with its own topic key (_tk).
function entryQuestions(entry, data) {
  return entryTopicKeys(entry).flatMap(k => (data[k] ? data[k].questions : []).map(q => Object.assign({}, q, { _tk: k })));
}

// Topic for the sheet's "Topic" value. Exact names first; then a forgiving
// match ("circle", "Coordinate Geometry - Parabolas", "straight line"…).
function topicByName(raw) {
  const name = String(raw || '').trim();
  if (TOPICS[name]) return TOPICS[name];
  const norm = s => s.toLowerCase().replace(/coordinate\s*geometry/g, ' ').replace(/[^a-z]+/g, ' ').trim()
    .split(' ').map(w => (w.length > 3 ? w.replace(/s$/, '') : w)).join(' ');
  const want = norm(name);
  if (!want) return null;
  return Object.values(TOPICS).find(t => norm(t.label) === want)
    || (/^lines?$/.test(want) ? TOPICS["Straight Lines"] : null);
}

// ============================================================
// DATA HELPERS
// ============================================================
function normalizeDifficulty(raw) {
  const d = (raw || "").trim().toLowerCase();
  if (["easy", "beginner", "basic"].includes(d)) return "easy";
  if (["hard", "advanced", "difficult"].includes(d)) return "hard";
  return "medium";
}

// Only plain web links are allowed from the sheet (no javascript:, data:, …).
function safeUrl(url) {
  const u = String(url || '').trim();
  return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? u : '';
}

function normalizeImageUrl(url) {
  url = safeUrl(url);
  if (!url) return null;
  const match = url.match(/[-\w]{25,}/);
  if (url.includes("drive.google.com") && match) {
    return `https://drive.google.com/thumbnail?id=${match[0]}&sz=w1000`;
  }
  return url;
}

function autoWrapLatex(text) {
  if (!text) return text;

  // Questions built from \text{...} blocks are always meant to be full display
  // math, even when they also contain nested $...$ fragments inside those blocks
  // (e.g. \text{such that $x=1$}). These must always get wrapped in $$...$$ —
  // otherwise anything outside the nested $...$ renders as raw literal text.
  const usesTextBlocks = /\\text\s*\{/.test(text);
  if (usesTextBlocks) return `$$${text}$$`;

  // Otherwise, a bare $ means the author hand-placed inline math markers in an
  // otherwise plain sentence (e.g. "Solve for $x$ below.") — leave it alone.
  if (text.includes("$")) return text;

  const looksLikeLatex = /\\[a-zA-Z]+|\^|_|\\frac|\\sin|\\cos|\\tan/.test(text);
  return looksLikeLatex ? `$$${text}$$` : text;
}

// Permanent question ID. Uses an "ID" column if the sheet has one; otherwise the
// Google Form timestamp ("dd/mm/yyyy hh:mm:ss" → "yymmdd-hhmmss"), which never
// changes when rows are reordered; otherwise a hash of the question text.
function questionId(row) {
  const own = String(row["ID"] || row["Id"] || row["id"] || '').trim();
  if (own) return own.toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/^-+|-+$/g, '') || own;
  const ts = String(row["Timestamp"] || '').trim();
  const m = ts.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})[ T]+(\d{1,2}):(\d{2})(?::(\d{2}))?/);
  const p2 = n => String(n).padStart(2, '0');
  if (m) return `${m[3].slice(2)}${p2(m[2])}${p2(m[1])}-${p2(m[4])}${m[5]}${p2(m[6] || 0)}`;
  if (ts) return 't' + ts.replace(/\D+/g, '');
  let h = 2166136261;
  for (const ch of String(row["Question"] || '')) { h ^= ch.codePointAt(0); h = Math.imul(h, 16777619) >>> 0; }
  return 'h' + h.toString(36);
}

// "Tags" cell → list. Separate tags with commas: "Telescopic Series, AM-GM".
function parseTags(raw) {
  const tags = new Map();
  String(raw || '').split(/[,;\n]+/).forEach(t => {
    const name = t.replace(/\s+/g, ' ').trim();
    const slug = tagSlug(name);
    if (slug && !tags.has(slug)) tags.set(slug, name);
  });
  return Array.from(tags.values());
}

function tagSlug(name) {
  return String(name).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-+|-+$/g, '');
}

function buildDataFromRows(rows) {
  const seen = new Set();
  const data = {};
  Object.values(TOPICS).forEach(t => {
    data[t.key] = { label: t.label, icon: t.icon, accent: t.accent, accentBg: t.accentBg, questions: [] };
  });

  rows.forEach(row => {
    const topic = topicByName(row["Topic"]);
    if (!topic || !row["Question"]) return;

    data[topic.key].questions.push({
      id: (() => { let id = questionId(row), k = 2; while (seen.has(id)) id = `${questionId(row)}-${k++}`; seen.add(id); return id; })(),
      pos: data[topic.key].questions.length, // position within the topic (for old ?q=<n> links)
      q: autoWrapLatex((row["Question"] || "").trim()),
      a: autoWrapLatex((row["Answer"] || "").trim()) || "No solution provided yet.",
      difficulty: normalizeDifficulty(row["Difficulty"]),
      img: normalizeImageUrl((row["Image"] || "").trim()),
      solutionLink: safeUrl(row["Solution Link"]),
      tags: parseTags(row["Tags"] || row["Tag"] || row["tags"])
    });
  });

  return data;
}

const CACHE_KEY = "problemset_cache_v2";   // v2: permanent string IDs

// Minimal RFC 4180 CSV parser (quoted fields, "" escapes, newlines inside
// quotes). Replaces PapaParse: one less download before questions can show.
// Returns row objects keyed by the header row; fully empty lines are skipped.
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', i = 0, inQuotes = false;
  const s = String(text || '').replace(/^﻿/, '');
  while (i < s.length) {
    const c = s[i];
    if (inQuotes) {
      if (c === '"') {
        if (s[i + 1] === '"') { field += '"'; i += 2; continue; }
        inQuotes = false; i++; continue;
      }
      field += c; i++; continue;
    }
    if (c === '"') { inQuotes = true; i++; continue; }
    if (c === ',') { row.push(field); field = ''; i++; continue; }
    if (c === '\r' || c === '\n') {
      row.push(field); field = '';
      rows.push(row); row = [];
      if (c === '\r' && s[i + 1] === '\n') i++;
      i++; continue;
    }
    field += c; i++;
  }
  if (field !== '' || row.length) { row.push(field); rows.push(row); }
  const nonEmpty = rows.filter(r => r.some(v => v !== ''));
  if (!nonEmpty.length) return [];
  const header = nonEmpty[0].map(h => h.trim());
  return nonEmpty.slice(1).map(r => {
    const o = {};
    header.forEach((h, k) => { o[h] = r[k] !== undefined ? r[k] : ''; });
    return o;
  });
}

// True if the text is our questions table (and not, say, a Google sign-in
// page returned because the sheet's sharing was switched off).
function looksLikeSheet(text) {
  const firstLine = String(text || '').replace(/^\uFEFF/, '').split(/\r?\n/, 1)[0];
  return /(^|,)"?Topic"?(,|$)/.test(firstLine) && /(^|,)"?Question"?(,|$)/.test(firstLine);
}

// Fetch the sheet with a time limit: the live copy first, then the
// published copy as a fallback.
async function fetchCsvWithRetry(timeoutMs = 8000) {
  const urls = [SHEET_CSV_URL, SHEET_PUBLISHED_CSV_URL].filter((u, i, a) => u && a.indexOf(u) === i);
  let lastErr;
  for (const url of urls) {
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(() => ctrl.abort(), timeoutMs) : null;
    try {
      const res = await fetch(url, { cache: "no-store", signal: ctrl ? ctrl.signal : undefined });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const text = await res.text();
      if (!looksLikeSheet(text)) throw new Error("Not the questions sheet");
      return text;
    } catch (err) {
      lastErr = err;
      console.warn(`Sheet fetch failed (${url === SHEET_PUBLISHED_CSV_URL ? 'published' : 'live'} copy):`, err);
    } finally {
      if (timer) clearTimeout(timer);
    }
  }
  throw lastErr;
}

function readCachedData() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch (e) { return null; }
}

// One live fetch per page, shared by the topic list and the global search.
// Uses the download started early in <head> (window.__psCsv) when present.
let _freshDataPromise = null;
function fetchFreshData() {
  if (!_freshDataPromise) {
    let textPromise = window.__psCsv;
    window.__psCsv = null;
    textPromise = textPromise
      ? textPromise.then(t => (looksLikeSheet(t) ? t : fetchCsvWithRetry()), () => fetchCsvWithRetry())
      : fetchCsvWithRetry();
    _freshDataPromise = textPromise.then(text => {
      const data = buildDataFromRows(parseCsv(text));
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
      return data;
    });
    _freshDataPromise.catch(() => { _freshDataPromise = null; });
  }
  return _freshDataPromise;
}

// Stale-while-revalidate: resolves immediately with the questions saved from
// the last visit (if any), while the live sheet downloads in the background.
// If the live copy differs, onUpdate(freshData) is called so the page can
// refresh in place. With no saved copy, it simply waits for the live sheet.
// Snapshot of the sheet written by the GitHub Action (assets/data/questions.json):
// lets a first-time visitor see questions without waiting for Google.
let _snapshotPromise = null;
function fetchSnapshot() {
  if (!_snapshotPromise) {
    _snapshotPromise = fetch('/assets/data/questions.json', { cache: 'no-cache' })
      .then(r => (r.ok ? r.json() : null))
      .then(j => (j && j.data ? j.data : null))
      .catch(() => null);
  }
  return _snapshotPromise;
}

function loadData(onUpdate) {
  const fresh = fetchFreshData();
  fresh.then(migrateProgress, () => {});
  const cached = readCachedData();
  const first = cached ? Promise.resolve(cached)
    : fetchSnapshot().then(snap => (snap ? Promise.race([fresh.catch(() => snap), new Promise(r => setTimeout(() => r(snap), 250))]) : fresh));
  return first.then(initial => {
    migrateProgress(initial);
    if (initial !== null && initial !== undefined) {
      const snapshot = JSON.stringify(initial);
      fresh.then(data => {
        if (onUpdate && data !== initial && JSON.stringify(data) !== snapshot) onUpdate(data);
      }).catch(err => console.warn("Live refresh failed, showing saved questions:", err));
    }
    return initial;
  });
}

// Run once the page's deferred libraries (KaTeX) have executed.
function waitForLibs(callback) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => callback(), { once: true });
  else callback();
}

// ============================================================
// DIFFICULTY INDICATOR (visual dots + subdued label)
// ============================================================
function difficultyIndicator(difficulty) {
  const d = ["easy", "medium", "hard"].includes(difficulty) ? difficulty : "medium";
  return `<span class="diff diff-${d}" title="Difficulty: ${d}">
    <span class="diff-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="diff-label">${d}</span>
  </span>`;
}

// ============================================================
// LIGHTWEIGHT TOAST (shared across features)
// ============================================================
let _psToastEl = null, _psToastTimer = null;
function problemsetToast(msg) {
  if (!_psToastEl) {
    _psToastEl = document.createElement('div');
    _psToastEl.className = 'app-toast';
    document.body.appendChild(_psToastEl);
  }
  _psToastEl.textContent = msg;
  void _psToastEl.offsetWidth; // restart transition if already showing
  _psToastEl.classList.add('show');
  clearTimeout(_psToastTimer);
  _psToastTimer = setTimeout(() => _psToastEl.classList.remove('show'), 2400);
}

// ============================================================
// COPY QUESTION AS IMAGE
// Renders a branded card (with live KaTeX) to a PNG entirely in
// the browser — no uploads. Lazy-loads html2canvas on first use.
// ============================================================
let _html2canvasPromise = null;
function ensureHtml2Canvas() {
  if (window.html2canvas) return Promise.resolve(window.html2canvas);
  if (_html2canvasPromise) return _html2canvasPromise;
  _html2canvasPromise = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js';
    // Integrity check: the browser refuses the file if the CDN copy was ever altered.
    s.integrity = 'sha384-ZZ1pncU3bQe8y31yfZdMFdSpttDoPmOZg2wguVK9almUodir1PghgT0eY7Mrty8H';
    s.crossOrigin = 'anonymous';
    s.onload = () => resolve(window.html2canvas);
    s.onerror = () => { _html2canvasPromise = null; reject(new Error('Could not load html2canvas')); };
    document.head.appendChild(s);
  });
  return _html2canvasPromise;
}

// foreignObjectRendering (used below) can silently produce a fully blank
// canvas without throwing — this checks the actual pixels rather than
// trusting "no exception" as proof the capture worked.
function isCanvasBlank(canvas) {
  try {
    const ctx = canvas.getContext('2d');
    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const r0 = data[0], g0 = data[1], b0 = data[2];
    // Sample sparsely across the buffer rather than every pixel, for speed.
    for (let i = 4; i < data.length; i += 4 * 97) {
      if (Math.abs(data[i] - r0) > 6 || Math.abs(data[i + 1] - g0) > 6 || Math.abs(data[i + 2] - b0) > 6) {
        return false; // found a pixel that differs from the background — content was drawn
      }
    }
    return true;
  } catch (e) {
    // Can't inspect (e.g. tainted canvas) — assume it's fine rather than
    // discard a possibly-good capture we have no way to verify.
    return false;
  }
}

// ============================================================
// SHARE-IMAGE QUESTION LAYOUT
// Questions are authored as one big display-math block ($$ \text{...} x^2 \\ ... $$).
// KaTeX never wraps display math, so a long line simply runs off the edge of
// the fixed-width share card. For the image we rebuild each line instead:
// \text{...} becomes real wrapping text, the math between it becomes inline
// (\displaystyle) KaTeX that can break after = + - etc., and the author's own
// \\ line breaks are kept as separate lines. Only a single formula that is
// genuinely too wide to break gets shrunk — on its own.
// ============================================================
function _escHtml(t) {
  return String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Read a LaTeX command starting at s[i] === '\\'. Returns the command text.
function _readCmd(s, i) {
  let j = i + 1;
  if (/[a-zA-Z]/.test(s[j] || '')) { while (j < s.length && /[a-zA-Z]/.test(s[j])) j++; }
  else j++;
  return s.slice(i, j);
}

// Walk a LaTeX string, tracking brace / \begin..\end / \left..\right depth, and
// call onTop(cmd, i) for every command that sits at the top level. If onTop
// returns a number, scanning resumes from that index.
function _scanLatex(s, onTop, onChar) {
  let i = 0, depth = 0, env = 0, lr = 0;
  while (i < s.length) {
    const c = s[i];
    if (c === '\\') {
      const cmd = _readCmd(s, i);
      if (depth === 0 && env === 0 && lr === 0) {
        const jump = onTop(cmd, i);
        if (typeof jump === 'number') { i = jump; continue; }
      }
      if (cmd === '\\begin') env++;
      else if (cmd === '\\end') env = Math.max(0, env - 1);
      else if (cmd === '\\left') lr++;
      else if (cmd === '\\right') lr = Math.max(0, lr - 1);
      onChar(cmd);
      i += cmd.length;
      continue;
    }
    if (c === '{') depth++;
    else if (c === '}') depth = Math.max(0, depth - 1);
    onChar(c);
    i++;
  }
}

// Index just past the brace group that opens at s[k] === '{'.
function _matchBrace(s, k) {
  let d = 0;
  for (let i = k; i < s.length; i++) {
    if (s[i] === '\\') { i++; continue; }
    if (s[i] === '{') d++;
    else if (s[i] === '}' && --d === 0) return i + 1;
  }
  return s.length;
}

function _katexInline(tex) {
  if (!tex.trim()) return '';
  // Display-only environments can't sit inline; their "-ed" forms can.
  const t = tex
    .replace(/\\(begin|end)\{(gather|align)\*?\}/g, '\\$1{$2ed}')
    .replace(/\\(begin|end)\{equation\*?\}/g, '')
    // KaTeX draws ≠ / ∉ as "=" / "∈" plus a zero-width overlaid slash, which
    // html2canvas drops (so "p ≠ 0" would read "p = 0"). Use the real glyphs.
    .replace(/\\neq?(?![a-zA-Z])|\\not\s*=/g, '\\mathrel{\\char"2260}')
    .replace(/\\notin(?![a-zA-Z])|\\not\s*\\in(?![a-zA-Z])/g, '\\mathrel{\\char"2209}');
  try {
    return '<span class="sc-math">' + katex.renderToString('\\displaystyle ' + t, { throwOnError: false, displayMode: false }) + '</span>';
  } catch (e) {
    return '<span class="sc-math">' + _escHtml(tex) + '</span>';
  }
}

// Plain text that may contain hand-placed $...$ inline math.
function _textWithDollars(t, cls) {
  return t.split(/(\$[^$]+\$)/g).map(part => {
    if (/^\$[^$]+\$$/.test(part)) return _katexInline(part.slice(1, -1));
    return part ? `<span class="${cls}">${_escHtml(part)}</span>` : '';
  }).join('');
}

function _renderShareLine(line) {
  let out = '', math = '';
  const flush = () => { out += _katexInline(math); math = ''; };
  _scanLatex(line, (cmd, i) => {
    if (cmd === '\\text' || cmd === '\\textrm' || cmd === '\\mbox' || cmd === '\\textbf' || cmd === '\\textit') {
      let k = i + cmd.length;
      while (line[k] === ' ') k++;
      if (line[k] !== '{') return;
      const end = _matchBrace(line, k);
      flush();
      const cls = 'sc-text' + (cmd === '\\textbf' ? ' sc-bold' : cmd === '\\textit' ? ' sc-italic' : '');
      out += _textWithDollars(line.slice(k + 1, end - 1).replace(/\\([%&#_$])/g, '$1'), cls);
      return end;
    }
    if (cmd === '\\quad' || cmd === '\\qquad') {
      flush();
      out += '<span class="sc-gap"></span> ';
      return i + cmd.length;
    }
  }, ch => { math += ch; });
  flush();
  return out;
}

// Turn a question's source into wrapping HTML for the share card.
function buildShareQuestionHTML(src) {
  const s = (src || '').trim();
  const isDisplay = s.length >= 4 && s.startsWith('$$') && s.endsWith('$$');
  if (!isDisplay) {
    // A normal sentence with optional $...$ — it already wraps on its own.
    return `<div class="sc-line">${_textWithDollars(s, 'sc-plain')}</div>`;
  }
  const body = s.slice(2, -2);
  const lines = [];
  let start = 0;
  _scanLatex(body, (cmd, i) => {
    if (cmd === '\\\\') { lines.push(body.slice(start, i)); start = i + 2; return start; }
  }, () => {});
  lines.push(body.slice(start));
  return lines
    .filter(l => l.trim())
    .map(l => `<div class="sc-line">${_renderShareLine(l)}</div>`)
    .join('');
}

// After the card is in the DOM: shrink any single formula whose smallest
// unbreakable piece is still wider than the card, so nothing is ever clipped.
function fitShareMath(qBox) {
  const available = qBox.clientWidth;
  if (!available) return;
  qBox.querySelectorAll('.sc-math').forEach(m => {
    let widest = 0;
    m.querySelectorAll('.katex-html > .base').forEach(b => {
      widest = Math.max(widest, b.getBoundingClientRect().width);
    });
    if (!widest) widest = m.getBoundingClientRect().width;
    if (widest > available) m.style.fontSize = ((available / widest) * 0.96) + 'em';
  });
}

// Tall \left( ... \right) delimiters are drawn as an SVG nested inside several
// KaTeX "vlist" boxes; html2canvas clips it to the wrong box, so only part of
// the bracket appears in the image. Right before capture, lift each piece out
// to an absolutely-positioned copy at the exact same spot on the card (layout
// is untouched — the original is just hidden).
function liftTallDelimiters(card) {
  const cardRect = card.getBoundingClientRect();
  const cs = getComputedStyle(card);
  const offX = cardRect.left + (parseFloat(cs.borderLeftWidth) || 0);
  const offY = cardRect.top + (parseFloat(cs.borderTopWidth) || 0);
  card.querySelectorAll('.share-card-q .delimsizing.mult').forEach(delim => {
    const color = getComputedStyle(delim).color;
    delim.querySelectorAll('svg, span').forEach(el => {
      const isSvg = el.tagName.toLowerCase() === 'svg';
      if (!isSvg && (el.children.length || !el.textContent.replace(/[\s\u200b]/g, '') || el.closest('svg'))) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      let copy;
      if (isSvg) {
        // html2canvas skips lifted inline <svg>, but paints <img> reliably.
        const svg = el.cloneNode(true);
        svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        svg.setAttribute('width', r.width);
        svg.setAttribute('height', r.height);
        svg.setAttribute('fill', color);
        svg.removeAttribute('style');
        copy = document.createElement('img');
        copy.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
      } else {
        copy = el.cloneNode(true);
      }
      Object.assign(copy.style, {
        position: 'absolute', margin: '0', padding: '0',
        left: (r.left - offX) + 'px', top: (r.top - offY) + 'px',
        width: r.width + 'px', height: r.height + 'px'
      });
      if (!isSvg) {
        const ecs = getComputedStyle(el);
        Object.assign(copy.style, {
          fontFamily: ecs.fontFamily, fontSize: ecs.fontSize, lineHeight: ecs.lineHeight,
          color: color, whiteSpace: 'nowrap'
        });
      }
      card.appendChild(copy);
      el.style.visibility = 'hidden';
    });
  });
}

// Phones and tablets (incl. iPads that report themselves as a Mac).
const IS_TOUCH_DEVICE = (() => {
  try {
    return window.matchMedia('(pointer: coarse)').matches ||
      /iPhone|iPad|iPod|Android/i.test(navigator.userAgent) ||
      (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  } catch (e) { return false; }
})();

function withTimeout(promise, ms, msg) {
  let t;
  return Promise.race([
    promise,
    new Promise((_, rej) => { t = setTimeout(() => rej(new Error(msg || 'timed out')), ms); })
  ]).finally(() => clearTimeout(t));
}

const SHARE_FILENAME = 'problemset-question.png';

function downloadBlob(blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = SHARE_FILENAME;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

// Fallback for phones/tablets when the clipboard write isn't allowed: show the
// finished image. Each button is a fresh tap, so Share / Copy / Save work here
// even when they wouldn't after the wait for the image.
function showSharePreview(blob) {
  const url = URL.createObjectURL(blob);
  const file = (typeof File === 'function') ? new File([blob], SHARE_FILENAME, { type: 'image/png' }) : null;
  const canShare = !!(file && navigator.share && navigator.canShare && navigator.canShare({ files: [file] }));
  const canCopy = !!(navigator.clipboard && navigator.clipboard.write && window.ClipboardItem);

  const overlay = document.createElement('div');
  overlay.className = 'share-preview';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Question image');
  overlay.innerHTML = `
    <div class="share-preview-box">
      <img class="share-preview-img" alt="Question as an image">
      <p class="share-preview-hint">Press and hold the image to copy or save it.</p>
      <div class="share-preview-actions">
        ${canShare ? '<button type="button" data-act="share">Share</button>' : ''}
        ${canCopy ? '<button type="button" data-act="copy">Copy</button>' : ''}
        <button type="button" data-act="save">Save</button>
        <button type="button" data-act="close">Close</button>
      </div>
    </div>`;
  overlay.querySelector('img').src = url;

  const close = () => {
    overlay.remove();
    document.removeEventListener('keydown', onKey);
    setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);

  overlay.addEventListener('click', async e => {
    if (e.target === overlay) { close(); return; }
    const act = e.target.closest('button')?.dataset.act;
    if (!act) return;
    if (act === 'close') close();
    else if (act === 'save') { downloadBlob(blob); }
    else if (act === 'share') {
      try { await navigator.share({ files: [file] }); close(); }
      catch (err) { if (err && err.name !== 'AbortError') problemsetToast('Could not share — press and hold the image'); }
    } else if (act === 'copy') {
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
        problemsetToast('✓ Image copied to clipboard');
        close();
      } catch (err) { problemsetToast('Could not copy — press and hold the image'); }
    }
  });
  document.body.appendChild(overlay);
}

async function copyQuestionAsImage(item, qEl, accent, topicLabel, btn) {
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add('busy');
  btn.innerHTML = '<span class="img-btn-spin">◌</span>';

  // Safari only allows clipboard writes that start during the tap itself, but
  // the image takes a moment to draw. So start the write now with a *promise*
  // of the image (supported by Safari and Chrome) and fulfil it once drawn.
  let resolveBlob, rejectBlob, clipboardWrite = null;
  const blobPromise = new Promise((res, rej) => { resolveBlob = res; rejectBlob = rej; });
  blobPromise.catch(() => {});
  if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem) {
    try {
      clipboardWrite = navigator.clipboard.write([new ClipboardItem({ 'image/png': blobPromise })]);
      clipboardWrite.catch(() => {});
    } catch (e) { clipboardWrite = null; }
  }

  let card;
  try {
    await ensureHtml2Canvas();

    const qTextNode = qEl.querySelector('.q-text');
    card = document.createElement('div');
    card.className = 'share-card';
    card.style.setProperty('--card-accent', accent || 'var(--accent-nt)');
    card.innerHTML = `
      <div class="share-card-top">
        <div class="share-card-brand">
          <span class="share-card-mark">∑</span>
          <span class="share-card-word">problemset</span>
        </div>
        <span class="share-card-topic">${_escHtml((topicLabel || '').toUpperCase())}</span>
      </div>
      <div class="share-card-q"></div>
      <div class="share-card-bottom">
        ${difficultyIndicator(item.difficulty)}
        <span class="share-card-url">problemset.in</span>
      </div>
    `;
    // Rebuild the question so long lines wrap and the card grows downward
    // instead of clipping on the right (see buildShareQuestionHTML).
    const qSlot = card.querySelector('.share-card-q');
    if (window.katex && item.q) {
      qSlot.innerHTML = buildShareQuestionHTML(item.q);
    } else if (qTextNode) {
      qSlot.appendChild(qTextNode.cloneNode(true));
    }
    document.body.appendChild(card);

    // Make sure fonts (Inter + KaTeX) are ready before measuring/snapshotting.
    if (document.fonts && document.fonts.ready) { try { await document.fonts.ready; } catch (e) {} }
    await new Promise(r => setTimeout(r, 60));

    // Shrink only formulas that can't wrap and are still wider than the card.
    // (Font-size, not CSS zoom: html2canvas paints zoomed KaTeX incorrectly.)
    const qBox = card.querySelector('.share-card-q');
    fitShareMath(qBox);
    await new Promise(r => requestAnimationFrame(() => r()));
    liftTallDelimiters(card);

    const bg = getComputedStyle(document.body).backgroundColor || '#0a0a0b';
    // Phones/tablets: 2x is plenty sharp and draws ~2x faster than 3x with far
    // less memory (iOS kills pages that use too much canvas memory). Also keep
    // the bitmap well under iOS's ~16-million-pixel canvas limit.
    const area = Math.max(1, card.offsetWidth * card.offsetHeight);
    const maxScale = IS_TOUCH_DEVICE ? 2 : 3;
    const maxPixels = IS_TOUCH_DEVICE ? 8e6 : 16e6;
    const scale = Math.max(1, Math.min(maxScale, Math.max(2, window.devicePixelRatio || 2), Math.sqrt(maxPixels / area)));
    // html2canvas's own renderer. (Its foreignObject mode always came out blank
    // on this site because of the external font/KaTeX stylesheets, so drawing
    // with it first only doubled the time; the fixes in buildShareQuestionHTML,
    // fitShareMath and liftTallDelimiters target this renderer.)
    const canvas = await withTimeout(html2canvas(card, {
      backgroundColor: bg,
      scale,
      logging: false,
      useCORS: true,
      imageTimeout: 4000,
      // html2canvas copies the WHOLE page into a hidden frame and waits for every
      // <img> in it to load — with no time limit. Safari never loads lazy images
      // (e.g. the donation QR code) inside that hidden frame, so on iPhone/iPad
      // the capture waited forever. Copy only the card: nothing else to wait
      // for, and far less work on slower phones.
      ignoreElements: el => el.parentNode === document.body && el !== card,
      // Tall (long) questions: make sure the capture viewport fits the whole card
      windowWidth: Math.max(window.innerWidth, card.offsetWidth + 40),
      windowHeight: Math.max(window.innerHeight, card.offsetHeight + 40)
    }), 25000, 'image render timed out');
    if (isCanvasBlank(canvas)) throw new Error('blank capture');

    const blob = await new Promise(res => canvas.toBlob(res, 'image/png'));
    if (!blob) throw new Error('toBlob returned null');

    resolveBlob(blob);
    // Don't let a clipboard prompt that never settles keep the button spinning.
    const copied = clipboardWrite
      ? await withTimeout(clipboardWrite, 8000, 'clipboard timed out').then(() => true, () => false)
      : false;

    if (copied) {
      problemsetToast('✓ Image copied to clipboard');
    } else if (IS_TOUCH_DEVICE) {
      // Phones/tablets often refuse the clipboard write (and silently ignore
      // the download link) once the tap is "used up" by the wait. Show the
      // image instead: long-press to copy/save, or tap Share / Save.
      showSharePreview(blob);
    } else {
      // Clipboard image writes aren't supported everywhere — fall back to download.
      downloadBlob(blob);
      problemsetToast('✓ Image saved');
    }
  } catch (err) {
    rejectBlob(err);
    console.warn('Copy-as-image failed:', err);
    problemsetToast('Could not create image');
  } finally {
    if (card && card.parentNode) card.parentNode.removeChild(card);
    btn.disabled = false;
    btn.classList.remove('busy');
    btn.innerHTML = original;
  }
}

// ============================================================
// SHARED QUESTION RENDERING (used by every topic page)
// ============================================================
// ============================================================
// SOLVED-QUESTION TRACKING (per browser, stored in localStorage)
// Controlled by SHOW_PROGRESS. IDs are position-based, so append new
// questions to the END of a topic in the sheet to keep progress intact.
// ============================================================
const PROGRESS_KEY = "problemset_solved_v2";       // { topicKey: [questionId, …] }
const OLD_PROGRESS_KEY = "problemset_solved_v1";   // { topicKey: [position, …] } (before permanent IDs)

// One-time move of saved ticks from row positions to permanent IDs.
function migrateProgress(data) {
  try {
    if (localStorage.getItem(PROGRESS_KEY) !== null) return;
    const old = JSON.parse(localStorage.getItem(OLD_PROGRESS_KEY) || 'null');
    if (!old) return;
    const next = {};
    Object.keys(old).forEach(key => {
      const qs = data[key] ? data[key].questions : [];
      next[key] = (Array.isArray(old[key]) ? old[key] : [])
        .map(pos => (qs.find(q => q.pos === pos) || qs[pos] || {}).id)
        .filter(Boolean);
    });
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(next));
  } catch (e) {}
}

function readAllProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch (e) { return {}; }
}
function getSolvedSet(topicKey) {
  const list = readAllProgress()[topicKey];
  return new Set(Array.isArray(list) ? list : []);
}
function setSolved(topicKey, id, solved) {
  const all = readAllProgress();
  const set = new Set(Array.isArray(all[topicKey]) ? all[topicKey] : []);
  if (solved) set.add(id); else set.delete(id);
  all[topicKey] = Array.from(set);
  try { localStorage.setItem(PROGRESS_KEY, JSON.stringify(all)); } catch (e) {}
}

// Open/close a question and keep the chevron button's aria-expanded in sync.
function setQuestionOpen(qEl, open) {
  qEl.classList.toggle('open', open);
  const toggle = qEl.querySelector('.chevron-btn');
  if (toggle) {
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Hide solution' : 'Show solution');
  }
}

function renderQuestionItem(item, index, accent, topicLabel, topicKey, onProgressChange) {
  const qEl = document.createElement('div');
  qEl.className = 'q-item';
  qEl.style.setProperty('--glow', accent);
  qEl.dataset.qid = item.id;
  const isSolved = SHOW_PROGRESS && topicKey && getSolvedSet(topicKey).has(item.id);
  qEl.innerHTML = `
    <div class="q-row">
      <span class="q-index">${String(index + 1).padStart(2, '0')}</span>
      <div class="q-body">
        <div class="q-text">${_escHtml(item.q)}</div>
        ${(SHOW_IMAGES && item.img) ? `<img class="q-image${item.solutionLink ? ' q-image-linked' : ''}" src="${_escHtml(safeUrl(item.img))}" alt="question diagram">` : ''}
        <div class="q-meta">
          ${difficultyIndicator(item.difficulty)}
          ${safeUrl(item.solutionLink) ? `<a class="solution-btn" href="${_escHtml(safeUrl(item.solutionLink))}" target="_blank" rel="noopener" aria-label="Watch the video solution on YouTube">
            <svg class="yt-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="4.5" fill="#FF0000"/><path d="M10 9v6l5-3-5-3z" fill="#fff"/></svg>
            Video
          </a>` : ''}
          <button class="img-btn" data-qid="${item.id}" aria-label="Copy this question as an image" title="Copy as image">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-5-5L5 21"/></svg>
            Image
          </button>
          <button class="share-btn" data-qid="${item.id}" aria-label="Share this question" title="Share this question">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 10.5 15.4 6.5M8.6 13.5l6.8 4"/></svg>
            Share
          </button>
          ${SHOW_PROGRESS ? `<button class="solved-btn" aria-pressed="false" title="Mark this question as solved">
            <span class="dcb" aria-hidden="true"><svg width="14" height="14" viewBox="0 0 16 16"><rect class="dcb-box" x="1.25" y="1.25" width="13.5" height="13.5" rx="4"/><path class="dcb-check" d="M4.7 8.3 7.1 10.7l4.3-5.1" pathLength="1"/></svg></span>
            <span class="solved-label">Mark solved</span>
          </button>` : ''}
        </div>
        ${(SHOW_TAGS && topicKey && item.tags && item.tags.length) ? `<div class="q-tags">${item.tags.map(t => `<a class="q-tag" href="/${topicKey}/?tag=${encodeURIComponent(tagSlug(t))}" data-tag="${tagSlug(t)}">${_escHtml(t)}</a>`).join('')}</div>` : ''}
        <div class="q-answer"><div class="q-answer-inner"><span class="label">SOLUTION</span>${_escHtml(item.a)}</div></div>
      </div>
      <button class="chevron-btn" type="button" aria-expanded="false" aria-label="Show solution">
        <svg class="chevron" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
      </button>
    </div>
  `;

  // Diagram image: attach handlers in JS instead of inline attributes (avoids
  // breaking on quotes in the solution URL). Linked images open the video.
  const diagram = qEl.querySelector('.q-image');
  if (diagram) {
    diagram.addEventListener('error', () => { diagram.style.display = 'none'; });
    if (item.solutionLink) {
      diagram.addEventListener('click', (e) => {
        e.stopPropagation();
        if (safeUrl(item.solutionLink)) window.open(safeUrl(item.solutionLink), '_blank', 'noopener');
      });
    }
  }

  // Solved toggle — must not toggle the answer either.
  const solvedBtn = qEl.querySelector('.solved-btn');
  if (solvedBtn) {
    const paint = (solved) => {
      qEl.classList.toggle('solved', solved);
      solvedBtn.setAttribute('aria-pressed', solved ? 'true' : 'false');
      solvedBtn.querySelector('.solved-label').textContent = solved ? 'Solved' : 'Mark solved';
    };
    paint(isSolved);
    solvedBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = !qEl.classList.contains('solved');
      paint(next);
      // Tactile snap on the checkbox (restart the animation every click)
      const box = solvedBtn.querySelector('.dcb');
      if (box) { box.classList.remove('dcb-pop'); void box.offsetWidth; box.classList.add('dcb-pop'); }
      if (next) {
        const r = (box || solvedBtn).getBoundingClientRect();
        const cs = getComputedStyle(qEl);
        particleBurst(r.left + r.width / 2, r.top + r.height / 2, [
          cs.getPropertyValue('--glow').trim(),
          getComputedStyle(document.documentElement).getPropertyValue('--solved').trim()
        ]);
      }
      setSolved(topicKey, item.id, next);
      if (onProgressChange) onProgressChange();
    });
  }

  const shareBtn = qEl.querySelector('.share-btn');
  // On phones, Share sends the question's picture together with its link.
  // The picture is fetched as soon as a finger touches the button, because the
  // share sheet must open soon after the tap.
  const sharesImage = !!(navigator.share && navigator.canShare && window.matchMedia('(pointer: coarse)').matches);
  let shareImage = null;
  const loadShareImage = () => shareImage || (shareImage = fetch(`/assets/og/${encodeURIComponent(item.id)}.png`)
    .then(r => r.ok ? r.blob() : null)
    .then(b => b && new File([b], `problemset-${item.id}.png`, { type: 'image/png' }))
    .catch(() => null));
  if (sharesImage) shareBtn.addEventListener('pointerdown', loadShareImage, { passive: true });
  shareBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const url = `${location.origin}/q/${encodeURIComponent(item.id)}/`;
    if (sharesImage) {
      // A very new question has no picture yet: share just the link.
      const file = await loadShareImage();
      const data = file && navigator.canShare({ files: [file] }) ? { files: [file], text: url } : { url };
      try { await navigator.share(data); return; }
      catch (err) { if (err && err.name === 'AbortError') return; }
    }
    try {
      await navigator.clipboard.writeText(url);
      const original = shareBtn.innerHTML;
      shareBtn.innerHTML = 'Copied!';
      setTimeout(() => { shareBtn.innerHTML = original; }, 1500);
    } catch (err) {
      console.warn('Clipboard copy failed:', err);
    }
  });

  // The Solution button opens its link normally (new tab), but must NOT also
  // toggle the answer reveal — stop the click from bubbling up to the item.
  const solutionBtn = qEl.querySelector('.solution-btn');
  if (solutionBtn) solutionBtn.addEventListener('click', (e) => e.stopPropagation());

  // Copy-as-image button — also must not toggle the answer.
  const imgBtn = qEl.querySelector('.img-btn');
  // Start downloading the image library the moment a finger touches the
  // button, so slow mobile connections don't add to the wait after the tap.
  if (imgBtn) imgBtn.addEventListener('pointerdown', () => { ensureHtml2Canvas().catch(() => {}); }, { once: true, passive: true });
  if (imgBtn) imgBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    copyQuestionAsImage(item, qEl, accent, topicLabel, imgBtn);
  });

  // Clicking anywhere else on the question toggles the inline answer reveal.
  // The chevron is a real <button>, so keyboard users can Tab to it and press
  // Enter/Space; its click bubbles up here and reveals the answer too.
  qEl.addEventListener('click', () => setQuestionOpen(qEl, !qEl.classList.contains('open')));
  if (item.solutionLink) qEl.classList.add('has-link');
  return qEl;
}

function renderMath(container) {
  if (!window.renderMathInElement) {
    // KaTeX loads with "defer"; try again once it has run.
    if (document.querySelector('script[src*="katex"]') && !container.__mathRetry) {
      container.__mathRetry = true;
      const retry = () => { container.__mathRetry = false; if (window.renderMathInElement) renderMath(container); };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', retry, { once: true });
      else window.addEventListener('load', retry, { once: true });
    }
    return;
  }
  if (window.renderMathInElement) {
    renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      strict: "ignore"   // questions use \\ line breaks inside display math; don't spam the console
    });
  }
}

function renderSkeleton(container, count) {
  const list = document.createElement('div');
  list.className = 'skeleton-list';
  for (let i = 0; i < count; i++) {
    const row = document.createElement('div');
    row.className = 'skeleton-item';
    row.innerHTML = `
      <div class="skeleton-index"></div>
      <div class="skeleton-lines">
        <div class="skeleton-line"></div>
        <div class="skeleton-line"></div>
        <div class="skeleton-tag"></div>
      </div>
    `;
    list.appendChild(row);
  }
  container.innerHTML = '';
  container.appendChild(list);
}

// (Difficulty donut chart removed in the redesign: see renderStats in initTopicPage)
// ============================================================
// SINGLE-TOPIC PAGE LOGIC
// Call initTopicPage("trigonometry") from that page's inline script.
// ============================================================
// Works for a single topic and for a group's hub page (all its sub-topics'
// questions, plus a grid of sub-topic cards in #subtopicGrid).
function initTopicPage(topicKey) {
  const main = document.getElementById('questionList') || document.getElementById('main');
  const topicDef = findEntry(topicKey);
  const headIcon = document.getElementById('topicHeadIcon');
  if (headIcon && topicDef) headIcon.innerHTML = topicDef.icon;
  const subGrid = document.getElementById('subtopicGrid');
  renderPager();
  let allQuestions = [];
  let currentFilter = 'all';
  let currentSearch = '';
  let currentTag = SHOW_TAGS ? tagSlug(new URLSearchParams(location.search).get('tag') || '') : '';

  // One chip per tag used on this page, with the number of questions.
  function renderTagBar() {
    const toolbar = document.getElementById('toolbar');
    if (!SHOW_TAGS || !toolbar) return;
    const tags = new Map();
    allQuestions.forEach(q => (q.tags || []).forEach(name => {
      const slug = tagSlug(name);
      const entry = tags.get(slug) || { name, count: 0 };
      entry.count++;
      tags.set(slug, entry);
    }));
    let bar = document.getElementById('tagBar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'tagBar';
      bar.className = 'tag-bar';
      bar.setAttribute('role', 'group');
      bar.setAttribute('aria-label', 'Filter by tag');
      toolbar.after(bar);
      bar.addEventListener('click', e => {
        const chip = e.target.closest('button[data-tag]');
        if (chip) setTag(chip.dataset.tag === currentTag ? '' : chip.dataset.tag);
      });
    }
    if (currentTag && !tags.has(currentTag) && allQuestions.length) currentTag = '';
    bar.hidden = !tags.size;
    bar.innerHTML = Array.from(tags).sort((a, b) => a[1].name.localeCompare(b[1].name))
      .map(([slug, t]) => `<button type="button" class="tag-chip" data-tag="${slug}">${_escHtml(t.name)} <span>${t.count}</span></button>`).join('');
    markTag();
  }

  function markTag() {
    document.querySelectorAll('#tagBar button').forEach(b => b.setAttribute('aria-pressed', b.dataset.tag === currentTag));
  }

  // The tag is kept in the address, so a filtered list can be shared.
  function setTag(slug) {
    currentTag = slug;
    const url = new URL(location.href);
    if (slug) url.searchParams.set('tag', slug); else url.searchParams.delete('tag');
    url.searchParams.delete('q');
    history.replaceState(null, '', url);
    markTag();
    render();
  }

  // Tapping a tag on a question filters this page instead of reloading it.
  main.addEventListener('click', e => {
    const chip = e.target.closest('.q-tag');
    if (!chip || !document.getElementById('tagBar') || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    e.stopPropagation();
    setTag(chip.dataset.tag);
    document.getElementById('tagBar').scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, true);

  function render() {
    main.innerHTML = '';
    const filtered = allQuestions.filter(item => {
      const matchesFilter = currentFilter === 'all' || item.difficulty === currentFilter;
      const text = SHOW_TAGS ? [item.q, ...(item.tags || [])].join(' ') : item.q;
      const matchesSearch = text.toLowerCase().includes(currentSearch.toLowerCase());
      const matchesTag = !currentTag || (item.tags || []).some(t => tagSlug(t) === currentTag);
      return matchesFilter && matchesSearch && matchesTag;
    });

    if (allQuestions.length === 0) {
      main.innerHTML = '<div class="empty-state is-soon"><span class="badge">Coming soon</span><p>Questions for this topic are on the way — check back soon.</p></div>';
      return;
    }

    if (filtered.length === 0) {
      main.innerHTML = '<div class="empty-state">No questions match your search. <button type="button" class="empty-reset">Clear filters</button></div>';
      main.querySelector('.empty-reset').addEventListener('click', () => {
        currentFilter = 'all';
        currentSearch = '';
        const input = document.getElementById('searchInput');
        if (input) input.value = '';
        document.querySelectorAll('.pill').forEach(p => p.classList.toggle('active', p.dataset.filter === 'all'));
        setTag('');
      });
      return;
    }

    const list = document.createElement('div');
    list.className = 'question-list';
    filtered.forEach((item, i) => {
      const t = findEntry(item._tk) || topicDef;
      list.appendChild(renderQuestionItem(item, i, t.accent, t.label, item._tk, updateSolvedCount));
    });
    main.appendChild(list);
    renderMath(main);
  }

  // Shows "N solved" in the stats row (SHOW_PROGRESS only).
  function updateSolvedCount() {
    const el = document.getElementById('stat-solved');
    if (!el) return;
    el.textContent = allQuestions.filter(q => getSolvedSet(q._tk).has(q.id)).length;
  }

  // Slim stats row: question count, solved count, difficulty split.
  function renderStats() {
    const box = document.getElementById('topicStats');
    if (!box) return;
    const c = { easy: 0, medium: 0, hard: 0 };
    allQuestions.forEach(q => { c[q.difficulty]++; });
    box.innerHTML = `
      <div class="ts-item"><span class="ts-num" id="stat-count">${allQuestions.length}</span><span class="ts-label">question${allQuestions.length !== 1 ? 's' : ''}</span></div>
      ${SHOW_PROGRESS ? '<div class="ts-item"><span class="ts-num" id="stat-solved">0</span><span class="ts-label">solved</span></div>' : ''}
      ${allQuestions.length ? `<div class="ts-diff">${diffBarHTML(c)}
        <div class="ts-legend">${['easy', 'medium', 'hard'].map(d => `<span><i class="db-${d}"></i>${c[d]} ${d}</span>`).join('')}</div></div>` : ''}`;
    updateSolvedCount();
  }

  // Previous / next topic links at the bottom of the page.
  function renderPager() {
    const pager = document.getElementById('topicPager');
    if (!pager) return;
    // Sub-topics page through their group (starting and ending at its hub page);
    // everything else pages through the home page's list.
    const list = topicDef && topicDef.group
      ? [TOPIC_GROUPS[topicDef.group], ...groupTopics(topicDef.group), TOPIC_GROUPS[topicDef.group]]
      : homeEntries();
    const i = list.findIndex(t => t.key === topicKey);
    const prev = list[i - 1], next = list[i + 1];
    const link = (t, dir) => t ? `<a class="pager-link pager-${dir}" href="/${t.key}/" style="--card-accent:${t.accent}">
        <span class="pager-dir">${dir === 'prev' ? '← Previous topic' : 'Next topic →'}</span>
        <span class="pager-name"><span class="pager-ic">${t.icon}</span>${t.label}</span></a>` : '<span></span>';
    pager.innerHTML = link(prev, 'prev') + link(next, 'next');
  }

  // Adds a live count to each filter pill, e.g. "Easy 4".
  function renderPillCounts() {
    const counts = { all: allQuestions.length, easy: 0, medium: 0, hard: 0 };
    allQuestions.forEach(q => { counts[q.difficulty]++; });
    document.querySelectorAll('.pill').forEach(pill => {
      let badge = pill.querySelector('.pill-count');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'pill-count';
        pill.appendChild(badge);
      }
      badge.textContent = counts[pill.dataset.filter] ?? '';
    });
  }

  renderSkeleton(main, 5);

  function applyData(data) {
    allQuestions = topicDef ? entryQuestions(topicDef, data) : [];
    if (subGrid && topicDef && topicDef.isGroup) {
      subGrid.innerHTML = groupTopics(topicDef.key).map(t => topicCardHTML(t, data, '/')).join('');
    }
  }

  // The sheet changed since the saved copy: refresh in place, keeping open questions.
  function refreshWith(data) {
    const open = Array.from(main.querySelectorAll('.q-item.open')).map(el => el.dataset.qid);
    applyData(data);
    renderStats();
    renderPillCounts();
    renderTagBar();
    render();
    open.forEach(id => {
      const el = main.querySelector(`.q-item[data-qid="${id}"]`);
      if (el) setQuestionOpen(el, true);
    });
  }

  waitForLibs(() => {
    loadData(refreshWith).then(data => {
      applyData(data);

      renderStats();
      renderPillCounts();

      // If the URL has ?q=<id>, make sure filters don't hide it, then scroll + highlight
      const params = new URLSearchParams(location.search);
      const sharedId = params.get('q');
      if (sharedId !== null) {
        currentFilter = 'all';
        currentSearch = '';
        currentTag = '';
      }

      renderTagBar();
      render();

      if (sharedId !== null) {
        setTimeout(() => {
          let qid = sharedId;
          // Old links used the row position (?q=3); map them to the permanent ID.
          if (/^\d{1,3}$/.test(qid) && !allQuestions.some(q => q.id === qid)) {
            const byPos = allQuestions.find(q => q.pos === +qid) || allQuestions[+qid];
            if (byPos) qid = byPos.id;
          }
          const target = Array.from(main.querySelectorAll('.q-item')).find(el => el.dataset.qid === qid);
          if (target) {
            setQuestionOpen(target, true);
            target.classList.add('shared-highlight');
            target.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(() => target.classList.remove('shared-highlight'), 2200);
          }
        }, 50);
      }
    }).catch(err => {
      console.error("Failed to load questions:", err);
      main.innerHTML = '<div class="empty-state">Could not load questions right now. Check back shortly.</div>';
    });
  });

  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearch = e.target.value;
      render();
    });
  }

  document.querySelectorAll('.pill').forEach(pill => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      currentFilter = pill.dataset.filter;
      render();
    });
  });
}

// ============================================================
// TODAY'S SET (/today/)
// Five questions picked from all topics. Everyone gets the same set, and
// it changes at midnight India time.
// ============================================================
const TODAY_MIX = { easy: 2, medium: 2, hard: 1 };
const TODAY_SIZE = 5;

function todaysDate() {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
}

// Stable pseudo-random number for a string (FNV-1a with a final mix).
function seededRank(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  h = Math.imul(h ^ (h >>> 16), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

function pickTodaysSet(data, date) {
  const pool = Object.keys(data)
    .flatMap(k => data[k].questions.map(q => Object.assign({}, q, { _tk: k })))
    .sort((x, y) => seededRank(date + x.id) - seededRank(date + y.id));
  const picked = Object.entries(TODAY_MIX).flatMap(([level, n]) => pool.filter(q => q.difficulty === level).slice(0, n));
  // Top up if one difficulty doesn't have enough questions.
  pool.forEach(q => { if (picked.length < TODAY_SIZE && !picked.includes(q)) picked.push(q); });
  const order = { easy: 0, medium: 1, hard: 2 };
  return picked.sort((x, y) => order[x.difficulty] - order[y.difficulty]);
}

function initTodayPage() {
  const main = document.getElementById('questionList');
  if (!main) return;
  const date = todaysDate();
  const dateEl = document.getElementById('todayDate');
  if (dateEl) dateEl.textContent = new Date(date + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  let set = [];

  function updateCount() {
    const el = document.getElementById('todayCount');
    if (!el || !SHOW_PROGRESS) return;
    const done = set.filter(q => getSolvedSet(q._tk).has(q.id)).length;
    el.textContent = done === set.length && done ? 'All solved. Come back tomorrow for a new set.' : `${done} of ${set.length} solved`;
  }

  function show(data) {
    const open = Array.from(main.querySelectorAll('.q-item.open')).map(el => el.dataset.qid);
    set = pickTodaysSet(data, date);
    if (!set.length) { main.innerHTML = '<div class="empty-state">No questions yet. Check back soon.</div>'; return; }
    const list = document.createElement('div');
    list.className = 'question-list';
    set.forEach((item, i) => {
      const t = findEntry(item._tk);
      const el = renderQuestionItem(item, i, t.accent, t.label, item._tk, updateCount);
      list.appendChild(el);
      if (open.includes(item.id)) setQuestionOpen(el, true);
    });
    main.innerHTML = '';
    main.appendChild(list);
    updateCount();
    renderMath(main);
  }

  waitForLibs(() => {
    loadData(show).then(show).catch(err => {
      console.error('Failed to load questions:', err);
      main.innerHTML = '<div class="empty-state">Could not load questions right now. Check back shortly.</div>';
    });
  });
}

// ============================================================
// SINGLE-QUESTION PAGE (/q/<id>/, generated by tools/build-pages.cjs)
// The page ships with the question text in its HTML (for search engines and
// link previews); this upgrades it to the full interactive card.
// ============================================================
function initQuestionPage(qid, topicKey) {
  const main = document.getElementById('questionList');
  const topic = findEntry(topicKey);
  const headIcon = document.getElementById('topicHeadIcon');
  if (headIcon && topic) headIcon.innerHTML = topic.icon;
  if (!main || !topic) return;

  function show(data) {
    const qs = data[topicKey] ? data[topicKey].questions : [];
    const idx = qs.findIndex(q => q.id === qid);
    if (idx < 0) {
      main.innerHTML = `<div class="empty-state">This question is no longer on problemset. <a class="inline-link" href="/${topicKey}/">See all ${topic.label} questions</a></div>`;
      return;
    }
    const wasOpen = !!main.querySelector('.q-item.open');
    const list = document.createElement('div');
    list.className = 'question-list';
    const el = renderQuestionItem(qs[idx], idx, topic.accent, topic.label, topicKey, null);
    list.appendChild(el);
    main.innerHTML = '';
    main.appendChild(list);
    if (wasOpen) setQuestionOpen(el, true);
    const pos = document.getElementById('qPosition');
    if (pos) pos.textContent = `Question ${idx + 1} of ${qs.length}`;
    renderMath(main);
  }
  waitForLibs(() => {
    renderMath(main);   // typeset the pre-rendered text right away
    loadData(show).then(show).catch(err => console.warn('Could not load live question:', err));
  });
}

// 404 page: the search button opens the global search.
function initNotFoundPage() {
  const btn = document.getElementById('nfSearch');
  if (btn) btn.addEventListener('click', () => document.getElementById('searchTrigger')?.click());
}

// ============================================================
// "COMING SOON" TOPICS
// A topic with no questions in the sheet is shown as "Coming soon" and every
// link to it (menu, footer, topic pager, 404 chips) is made unclickable. As soon
// as a question for it is added to the sheet, the links work again by themselves.
// ============================================================
let _emptyTopicKeys = new Set();

function topicKeyFromHref(href) {
  if (!href || href.startsWith('#')) return null;
  try {
    const m = new URL(href, location.href).pathname.match(/^\/([a-z-]+(?:\/[a-z-]+)?)\/(?:index\.html)?$/);
    return m && findEntry(m[1]) ? m[1] : null;
  } catch (e) { return null; }
}

function applyTopicAvailability(data) {
  if (!data) return;
  const counts = [...Object.values(TOPICS), ...Object.values(TOPIC_GROUPS)]
    .map(t => [t.key, entryQuestions(t, data).length]);
  // Never disable everything because of an empty or broken download.
  if (!counts.some(([, n]) => n > 0)) return;
  _emptyTopicKeys = new Set(counts.filter(([, n]) => n === 0).map(([k]) => k));

  document.querySelectorAll('a[href], a[data-soon-href]').forEach(a => {
    const href = a.getAttribute('href') || a.dataset.soonHref;
    const key = topicKeyFromHref(href);
    if (!key) return;
    const soon = _emptyTopicKeys.has(key);
    if (soon && a.hasAttribute('href')) {
      a.dataset.soonHref = href;
      a.removeAttribute('href');
      a.classList.add('is-soon-link');
      a.setAttribute('aria-disabled', 'true');
      a.title = 'Coming soon';
      if (!a.querySelector('.soon-tag')) {
        const tag = document.createElement('span');
        tag.className = 'soon-tag';
        tag.textContent = 'Soon';
        (a.querySelector('.pager-name') || a).appendChild(tag);
      }
    } else if (!soon && a.dataset.soonHref) {
      a.setAttribute('href', a.dataset.soonHref);
      delete a.dataset.soonHref;
      a.classList.remove('is-soon-link');
      a.removeAttribute('aria-disabled');
      a.removeAttribute('title');
      a.querySelectorAll('.soon-tag').forEach(el => el.remove());
    }
  });
}

function initTopicAvailability() {
  applyTopicAvailability(readCachedData());
  // setTimeout: run after the page's own renders of the same data.
  const later = data => setTimeout(() => applyTopicAvailability(data), 0);
  waitForLibs(() => loadData(later).then(later).catch(() => {}));
}

// ============================================================
// LANDING PAGE LOGIC
// Call initLandingPage() from index.html's inline script.
// ============================================================
function initLandingPage() {
  const grid = document.getElementById('topicGrid');
  if (!grid) return;
  grid.innerHTML = Object.keys(TOPICS).map(() => `
    <div class="topic-card is-skeleton" aria-hidden="true">
      <div class="sk sk-icon"></div><div class="sk sk-line" style="width:55%"></div>
      <div class="sk sk-line" style="width:80%"></div><div class="sk sk-bar"></div>
    </div>`).join('');

  waitForLibs(() => {
    loadData(renderGrid).then(renderGrid).catch(err => {
      console.error("Failed to load questions:", err);
      grid.innerHTML = '<div class="empty-state">Could not load topics right now. Check back shortly.</div>';
    });
  });

  function renderGrid(data) {
      const total = Object.values(data).reduce((sum, s) => sum + s.questions.length, 0);
      const heroCount = document.getElementById('heroCount');
      if (heroCount) heroCount.textContent = total;
      const statLine = document.getElementById('statLine');
      const live = homeEntries().filter(e => entryQuestions(e, data).length > 0).length;
      if (statLine) statLine.textContent = `${total} questions · ${live} topics`;
      grid.innerHTML = homeEntries().map(e => topicCardHTML(e, data, '')).join('');
  }
}

// One card for a topic or a group (home page, and a group's hub page).
// Empty ones are a non-clickable "Coming soon" card.
function topicCardHTML(entry, data, base) {
  const qs = entryQuestions(entry, data);
  const n = qs.length;
  if (!n) {
    return `<div class="topic-card is-soon" aria-disabled="true" style="--card-accent:${entry.accent}">
      <div class="tc-head"><span class="topic-icon">${entry.icon}</span><span class="badge">Coming soon</span></div>
      <h3>${entry.label}</h3>
      <p class="tc-tag">${entry.tagline}</p>
      <div class="diffbar is-empty" aria-hidden="true"></div>
      <div class="tc-foot"><span>Problems on the way</span></div>
    </div>`;
  }
  const c = { easy: 0, medium: 0, hard: 0 };
  qs.forEach(q => { c[q.difficulty]++; });
  const solved = qs.filter(q => getSolvedSet(q._tk).has(q.id)).length;
  const subs = entry.isGroup ? groupTopics(entry.key).length : 0;
  return `<a class="topic-card" href="${base}${entry.key}/" style="--card-accent:${entry.accent}">
    <div class="tc-head"><span class="topic-icon">${entry.icon}</span><span class="tc-count">${n} question${n !== 1 ? 's' : ''}</span></div>
    <h3>${entry.label}</h3>
    <p class="tc-tag">${entry.tagline}${subs ? ` <span class="tc-subs">${subs} sub-topics</span>` : ''}</p>
    ${diffBarHTML(c)}
    <div class="tc-foot">
      <span>${SHOW_PROGRESS ? `<b>${solved}</b> / ${n} solved` : ''}</span>
      <span class="tc-arrow" aria-hidden="true">→</span>
    </div>
  </a>`;
}

// A thin easy/medium/hard bar used on topic cards and the topic header.
function diffBarHTML(c) {
  const label = `${c.easy} easy, ${c.medium} medium, ${c.hard} hard`;
  return `<div class="diffbar" role="img" aria-label="${label}">${
    ['easy', 'medium', 'hard'].map(d => c[d] ? `<span class="db-${d}" style="flex:${c[d]}"></span>` : '').join('')
  }</div>`;
}

// ============================================================
// CUSTOM CURSOR GLOW
// Call initCursorGlow() from every page's inline script.
// Skips itself automatically on touch devices.
// ============================================================
function initCursorGlow() {
  // Precision cursor: a small dot that tracks the pointer exactly, plus a thin
  // ring that follows with a light easing. The ring expands and takes the page's
  // accent colour over clickable things; text fields keep the native I-beam.
  if (!window.matchMedia('(pointer: fine)').matches) return;

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const ring = document.createElement('div');
  ring.className = 'cursor-ring';
  const dot = document.createElement('div');
  dot.className = 'cursor-dot';
  document.body.append(ring, dot);
  root.classList.add('cursor-ready');

  let mx = -100, my = -100, rx = -100, ry = -100;
  let raf = null, shown = false;
  const place = (el, x, y) => { el.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`; };

  function follow() {
    rx += (mx - rx) * 0.22;
    ry += (my - ry) * 0.22;
    place(ring, rx, ry);
    if (Math.abs(mx - rx) > 0.1 || Math.abs(my - ry) > 0.1) raf = requestAnimationFrame(follow);
    else raf = null;
  }

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    place(dot, mx, my);
    if (!shown) {
      // First move (or re-entry): snap the ring into place instead of sliding in from a corner
      rx = mx; ry = my;
      place(ring, rx, ry);
      shown = true;
      root.classList.add('cursor-visible');
    }
    if (reduceMotion) place(ring, mx, my);
    else if (!raf) raf = requestAnimationFrame(follow);
  });

  document.addEventListener('mouseout', (e) => {
    if (!e.relatedTarget) { shown = false; root.classList.remove('cursor-visible'); }
  });

  const interactive = 'a, button, .q-item, .topic-card, .pill, label, [role="button"]';
  const textual = 'input, textarea, select, [contenteditable="true"]';
  document.addEventListener('mouseover', (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;
    const isText = !!t.closest(textual);
    root.classList.toggle('cursor-text', isText);
    root.classList.toggle('cursor-hover', !isText && !!t.closest(interactive));
  });

  document.addEventListener('mousedown', () => root.classList.add('cursor-down'));
  document.addEventListener('mouseup', () => root.classList.remove('cursor-down'));
}

// ============================================================
// MOBILE NAV MENU TOGGLE
// Call initMobileMenu() from every page's inline script.
// ============================================================
function initMobileMenu() {
  const btn = document.getElementById('menuToggle');
  const links = document.querySelector('.nav-links');
  if (!btn || !links) return;
  btn.addEventListener('click', () => links.classList.toggle('open'));
}

// ============================================================
// GOOEY TOPIC MENU (top-right of every page)
// A pill that shows the current topic; clicking it drops a panel of topics
// out of the pill like a drop of liquid. The "goo" comes from an SVG filter
// (blur + alpha threshold) applied to two plain shapes, the pill and the
// panel, so they visually melt together while they are close. The text and
// links sit on a separate, unfiltered layer above, so they stay crisp.
// Built from the existing .nav-links, which remain the no-JS fallback.
// ============================================================
const GOO_ALL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1.6"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" fill="currentColor" fill-opacity="0.25"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" fill="currentColor" fill-opacity="0.25"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.6"/></svg>';
const GOO_ABOUT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5"/><circle cx="12" cy="7.8" r="1.1" fill="currentColor" stroke="none"/></svg>';

function initTopicMenu() {
  const links = document.querySelector('.nav-links');
  const controls = document.querySelector('.nav-controls');
  const logo = document.querySelector('.logo');
  if (!links || !controls) { initMobileMenu(); initTopicAvailability(); return; }

  const isHome = !!document.getElementById('topicGrid');
  const items = [{ label: 'All topics', href: logo ? logo.getAttribute('href') : '/', icon: GOO_ALL_ICON, accent: 'var(--goo-fg)', active: isHome }];
  links.querySelectorAll('a').forEach(a => {
    const label = (a.firstChild && a.firstChild.nodeType === 3 ? a.firstChild.textContent : a.textContent).trim();
    const t = TOPICS[label] || Object.values(TOPIC_GROUPS).find(g => g.label === label);
    items.push({
      label, href: a.getAttribute('href') || a.dataset.soonHref,
      icon: t ? t.icon : GOO_ABOUT_ICON,
      accent: t ? t.accent : 'var(--goo-fg-dim)',
      active: a.classList.contains('active'),
      sep: !t
    });
  });
  const current = items.find(it => it.active && it.label !== 'All topics' && it.label !== 'About');
  const trigIcon = current ? current.icon : GOO_ALL_ICON;
  const trigAccent = current ? current.accent : 'var(--goo-fg)';
  const trigLabel = current ? current.label : 'Topics';

  const wrap = document.createElement('div');
  wrap.className = 'goo';
  wrap.dataset.open = 'false';
  wrap.innerHTML = `
    <svg class="goo-defs" width="0" height="0" aria-hidden="true" focusable="false">
      <filter id="ps-goo" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="7" result="blur"/>
        <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -12" result="goo"/>
        <feComposite in="SourceGraphic" in2="goo" operator="atop"/>
      </filter>
    </svg>
    <div class="goo-blobs" aria-hidden="true"><div class="goo-pill"></div><div class="goo-panel"></div></div>
    <button class="goo-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="gooMenu">
      <span class="goo-ic" style="--item-accent:${trigAccent}">${trigIcon}</span>
      <span class="goo-label">${trigLabel}</span>
      <svg class="goo-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <ul class="goo-list" id="gooMenu" role="menu" aria-label="Topics">
      ${items.map((it, i) => `${it.sep ? '<li class="goo-sep" role="separator"></li>' : ''}<li role="none" style="--i:${i}"><a role="menuitem" tabindex="-1" href="${it.href}" class="goo-item${it.active ? ' active' : ''}" style="--item-accent:${it.accent}"${it.active ? ' aria-current="page"' : ''}><span class="goo-ic">${it.icon}</span><span class="goo-text">${it.label}</span>${it.active ? '<span class="goo-dot" aria-hidden="true"></span>' : ''}</a></li>`).join('')}
    </ul>`;
  const mount = document.getElementById('topicMenuMount');
  if (mount) { mount.appendChild(wrap); wrap.classList.add('goo--left'); }
  else controls.appendChild(wrap);
  document.documentElement.classList.add('has-goo');
  initTagMenu();

  wireGoo(wrap);
  // Grey out links to topics with no questions yet (after the menu is built from the plain links).
  initTopicAvailability();
}

// Open/close, sizing and keyboard handling shared by the Topics and Tags menus.
// Returns a function to call again after the menu's contents change.
function wireGoo(wrap) {
  const anchorLeft = wrap.classList.contains('goo--left');
  const trigger = wrap.querySelector('.goo-trigger');
  const list = wrap.querySelector('.goo-list');
  const items = () => Array.from(wrap.querySelectorAll('.goo-item'));

  // The two blobs must match the real sizes of the button and the list.
  function layout() {
    const tw = trigger.offsetWidth, th = trigger.offsetHeight;
    const pw = list.offsetWidth, ph = list.offsetHeight;
    wrap.style.setProperty('--tw', tw + 'px');
    wrap.style.setProperty('--th', th + 'px');
    wrap.style.setProperty('--pw', pw + 'px');
    wrap.style.setProperty('--ph', ph + 'px');
    // Closed: shrink the panel so it hides entirely inside the pill
    // (same colour, so it's invisible), centred under the pill.
    if (pw && ph) {
      wrap.style.setProperty('--sx', Math.min(1, (tw * 0.6) / pw).toFixed(4));
      wrap.style.setProperty('--sy', Math.min(1, (th * 0.6) / ph).toFixed(4));
      // Open rightwards unless that would run off the screen.
      wrap.classList.toggle('goo--left', anchorLeft && wrap.getBoundingClientRect().left + pw <= document.documentElement.clientWidth - 8);
      wrap.style.setProperty('--ox', (wrap.classList.contains('goo--left') ? tw / 2 : pw - tw / 2) + 'px');
    }
  }
  layout();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  window.addEventListener('resize', layout);

  let open = false;
  function setOpen(next, focusFirst) {
    if (next === open) return;
    open = next;
    if (open) layout();
    const menuItems = items();
    wrap.dataset.open = String(open);
    trigger.setAttribute('aria-expanded', String(open));
    menuItems.forEach(a => a.tabIndex = open ? 0 : -1);
    if (open && focusFirst) {
      const target = menuItems.find(a => a.classList.contains('active')) || menuItems[0];
      setTimeout(() => target.focus({ preventScroll: true }), 120);
    }
  }

  trigger.addEventListener('click', (e) => { setOpen(!open, e.detail === 0); });
  trigger.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setOpen(true, true); }
  });
  list.addEventListener('keydown', (e) => {
    const menuItems = items();
    const i = menuItems.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const n = menuItems.length;
      const next = e.key === 'ArrowDown' ? (i + 1) % n : (i - 1 + n) % n;
      menuItems[next].focus();
    } else if (e.key === 'Home') { e.preventDefault(); menuItems[0].focus(); }
    else if (e.key === 'End') { e.preventDefault(); menuItems[menuItems.length - 1].focus(); }
    else if (e.key === 'Tab') { setOpen(false); }
  });
  document.addEventListener('click', (e) => { if (open && !wrap.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) { setOpen(false); trigger.focus(); }
  });
  return layout;
}

// ============================================================
// TAGS MENU (next to the Topics menu) and the /tags/ page
// ============================================================
// Every tag in use, across all topics: [slug, {name, items}], A to Z.
function collectTags(data) {
  const tags = new Map();
  Object.keys(data).forEach(k => data[k].questions.forEach(q => (q.tags || []).forEach(name => {
    const slug = tagSlug(name);
    if (!tags.has(slug)) tags.set(slug, { name, items: [] });
    tags.get(slug).items.push(Object.assign({}, q, { _tk: k }));
  })));
  return Array.from(tags).sort((a, b) => a[1].name.localeCompare(b[1].name));
}

const GOO_TAG_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M9.5 4 7.5 20M16.5 4l-2 16M4.5 9h15.5M4 15h15.5"/></svg>';

function initTagMenu() {
  const mount = document.getElementById('topicMenuMount');
  if (!SHOW_TAGS || !mount) return;
  const onTagPage = !!document.getElementById('tagTitle');
  const current = tagSlug(new URLSearchParams(location.search).get('tag') || '');
  const wrap = document.createElement('div');
  wrap.className = 'goo goo--left goo--tags';
  wrap.dataset.open = 'false';
  wrap.hidden = true; // until we know there is at least one tag
  wrap.innerHTML = `
    <div class="goo-blobs" aria-hidden="true"><div class="goo-pill"></div><div class="goo-panel"></div></div>
    <button class="goo-trigger" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="gooTags" aria-label="Browse by tag">
      <span class="goo-ic">${GOO_TAG_ICON}</span>
      <span class="goo-label">Tags</span>
      <svg class="goo-chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
    </button>
    <ul class="goo-list" id="gooTags" role="menu" aria-label="Tags"></ul>`;
  mount.after(wrap);
  const layout = wireGoo(wrap);

  function fill(data) {
    const tags = collectTags(data);
    wrap.hidden = !tags.length;
    const open = wrap.dataset.open === 'true';
    wrap.querySelector('.goo-list').innerHTML = tags.map(([slug, t], i) => {
      const active = onTagPage && (current ? slug === current : i === 0);
      return `<li role="none" style="--i:${i}"><a role="menuitem" tabindex="${open ? 0 : -1}" href="/tags/?tag=${encodeURIComponent(slug)}" class="goo-item${active ? ' active' : ''}"${active ? ' aria-current="page"' : ''}><span class="goo-ic">${GOO_TAG_ICON}</span><span class="goo-text">${_escHtml(t.name)}</span><span class="goo-count">${t.items.length}</span></a></li>`;
    }).join('');
    const activeName = wrap.querySelector('.goo-item.active .goo-text');
    wrap.querySelector('.goo-label').textContent = activeName ? activeName.textContent : 'Tags';
    layout();
  }
  loadData(fill).then(fill).catch(() => {});
}

function initTagPage() {
  const main = document.getElementById('questionList');
  if (!main) return;
  const wanted = tagSlug(new URLSearchParams(location.search).get('tag') || '');

  function show(data) {
    const tags = collectTags(data);
    const entry = tags.find(([slug]) => slug === wanted) || (wanted ? null : tags[0]);
    const title = entry ? entry[1].name : 'Tags';
    document.getElementById('tagTitle').textContent = title;
    document.title = `${title} — problemset`;

    const bar = document.getElementById('tagBar');
    bar.hidden = tags.length < 2 && !!entry;
    bar.innerHTML = tags.map(([slug, t]) => `<a class="tag-chip" href="/tags/?tag=${encodeURIComponent(slug)}"${entry && slug === entry[0] ? ' aria-current="page"' : ''}>${_escHtml(t.name)} <span>${t.items.length}</span></a>`).join('');

    const open = Array.from(main.querySelectorAll('.q-item.open')).map(el => el.dataset.qid);
    const count = document.getElementById('tagCount');
    if (!entry) {
      count.textContent = '';
      main.innerHTML = '<div class="empty-state">No questions with this tag yet.</div>';
      return;
    }
    const items = entry[1].items;
    count.textContent = `${items.length} question${items.length === 1 ? '' : 's'}`;
    const list = document.createElement('div');
    list.className = 'question-list';
    items.forEach((item, i) => {
      const t = findEntry(item._tk);
      const el = renderQuestionItem(item, i, t.accent, t.label, item._tk);
      list.appendChild(el);
      if (open.includes(item.id)) setQuestionOpen(el, true);
    });
    main.innerHTML = '';
    main.appendChild(list);
    renderMath(main);
  }

  waitForLibs(() => {
    loadData(show).then(show).catch(err => {
      console.error('Failed to load questions:', err);
      main.innerHTML = '<div class="empty-state">Could not load questions right now. Check back shortly.</div>';
    });
  });
}

// ============================================================
// GRAVITY PARTICLE BURST
// A short physical burst (velocity, gravity, friction, fade) drawn on one
// shared full-screen canvas. Used when a question is marked solved.
// ============================================================
let _burstCanvas = null, _burstCtx = null, _burstParticles = [], _burstRaf = null;
function particleBurst(x, y, colors) {
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const palette = (colors || []).filter(Boolean);
  if (!palette.length) palette.push('#6c8fff');
  if (!_burstCanvas) {
    _burstCanvas = document.createElement('canvas');
    _burstCanvas.className = 'burst-canvas';
    _burstCanvas.setAttribute('aria-hidden', 'true');
    document.body.appendChild(_burstCanvas);
    _burstCtx = _burstCanvas.getContext('2d');
  }
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  if (_burstCanvas.width !== Math.round(innerWidth * dpr) || _burstCanvas.height !== Math.round(innerHeight * dpr)) {
    _burstCanvas.width = Math.round(innerWidth * dpr);
    _burstCanvas.height = Math.round(innerHeight * dpr);
  }
  const now = performance.now();
  for (let i = 0; i < 34; i++) {
    const angle = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.35;
    const speed = 2.6 + Math.random() * 5.2;
    _burstParticles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 1.2,
      size: 1.6 + Math.random() * 2.8,
      color: palette[i % palette.length],
      square: Math.random() < 0.35,
      rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.3,
      born: now, life: 650 + Math.random() * 450
    });
  }
  if (!_burstRaf) _burstRaf = requestAnimationFrame(_burstTick);
}
function _burstTick(t) {
  const ctx = _burstCtx, dpr = _burstCanvas.width / innerWidth;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, _burstCanvas.width, _burstCanvas.height);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  _burstParticles = _burstParticles.filter(p => t - p.born < p.life);
  for (const p of _burstParticles) {
    p.vy += 0.22;           // gravity
    p.vx *= 0.985; p.vy *= 0.985;  // friction
    p.x += p.vx; p.y += p.vy; p.rot += p.vr;
    const k = 1 - (t - p.born) / p.life;
    ctx.globalAlpha = Math.max(0, Math.min(1, k * 1.4));
    ctx.fillStyle = p.color;
    if (p.square) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
      ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
      ctx.restore();
    } else {
      ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  if (_burstParticles.length) _burstRaf = requestAnimationFrame(_burstTick);
  else { _burstRaf = null; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, _burstCanvas.width, _burstCanvas.height); }
}

// ============================================================
// SPOTLIGHT SEARCH (⌘K / Ctrl+K, "/" or the Search button)
// Searches every question across all topics and jumps straight to it.
// ============================================================
const _LATEX_WORDS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', theta: 'θ', phi: 'φ', chi: 'χ', pi: 'π', omega: 'ω', lambda: 'λ', mu: 'μ', sigma: 'σ',
  leq: '≤', geq: '≥', le: '≤', ge: '≥', neq: '≠', ne: '≠', lt: '<', gt: '>', in: '∈', notin: '∉', infty: '∞', cdot: '·', times: '×', circ: '∘', pm: '±',
  sum: 'Σ', prod: 'Π', int: '∫', sqrt: '√', dots: '…', ldots: '…', cdots: '⋯',
  sin: 'sin', cos: 'cos', tan: 'tan', log: 'log', ln: 'ln', lim: 'lim', mathbb: ''
};
// Turn a question's LaTeX source into readable plain text for searching/snippets.
function latexToPlain(src) {
  let s = String(src || '')
    .replace(/\\(begin|end)\s*\{[^}]*\}/g, ' ')                       // environment names
    .replace(/\^\s*(?:\{\s*\\circ\s*\}|\\circ)/g, '°');               // degrees, before fractions
  for (let i = 0; i < 3; i++) s = s.replace(/\\sqrt\s*\{([^{}]*)\}/g, (m, b) => (/^[\w.]+$/.test(b.trim()) ? '√' + b.trim() : '√(' + b + ')'));
  for (let i = 0; i < 3; i++) s = s.replace(/\\(?:text|textrm|mathrm|mbox|textbf|textit|operatorname)\s*\{([^{}]*)\}/g, ' $1 ');
  for (let i = 0; i < 3; i++) s = s.replace(/\\[dt]?frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}/g, ' ($1)/($2) ');
  // Superscripts / subscripts → real Unicode where possible (10^6 → 10⁶, S_{999} → S₉₉₉)
  const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', 'n': 'ⁿ', 'i': 'ⁱ',
    a: 'ᵃ', b: 'ᵇ', c: 'ᶜ', d: 'ᵈ', e: 'ᵉ', k: 'ᵏ', m: 'ᵐ', p: 'ᵖ', r: 'ʳ', t: 'ᵗ', x: 'ˣ', y: 'ʸ', z: 'ᶻ', N: 'ᴺ', T: 'ᵀ' };
  const SUB = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', 'i': 'ᵢ', 'n': 'ₙ', 'k': 'ₖ', 'r': 'ᵣ', 'x': 'ₓ' };
  const script = (map, body, mark) => {
    const t = body.replace(/\s+/g, '');
    return [...t].every(c => c in map) ? [...t].map(c => map[c]).join('') : mark + (t.length > 1 ? '(' + t + ')' : t);
  };
  s = s.replace(/\^\s*(?:\{\s*\\circ\s*\}|\\circ)/g, '°')
       .replace(/\^\s*\{([^{}]*)\}/g, (m, b) => script(SUP, b, '^'))
       .replace(/\^\s*([0-9A-Za-z+-])/g, (m, b) => script(SUP, b, '^'))
       .replace(/_\s*\{([^{}]*)\}/g, (m, b) => script(SUB, b, '_'))
       .replace(/_\s*([0-9A-Za-z])/g, (m, b) => script(SUB, b, '_'));
  s = s
       .replace(/\\([a-zA-Z]+)/g, (m, w) => (w in _LATEX_WORDS ? ' ' + _LATEX_WORDS[w] + ' ' : ' '))
       .replace(/\\[\s\S]/g, ' ')
       .replace(/\$+/g, ' ')
       .replace(/[{}&]/g, ' ')
       .replace(/_(?=\()/g, '_').replace(/\^\s+/g, '^')
       .replace(/\(\s*([A-Za-z0-9.\u0370-\u03ff]+)\s*\)\/\(\s*([A-Za-z0-9.\u0370-\u03ff]+)\s*\)/g, '$1/$2')
       .replace(/\s+([,.;:?)])/g, '$1').replace(/\(\s+/g, '(')
       .replace(/\s+([⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻ⁿⁱ₀₁₂₃₄₅₆₇₈₉₊₋ᵢₙₖᵣₓ])/g, '$1')
       .replace(/\s+/g, ' ').trim();
  return s;
}

function initSpotlightSearch() {
  const trigger = document.getElementById('searchTrigger');
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  if (trigger) {
    const kbd = trigger.querySelector('.st-kbd');
    if (kbd) kbd.textContent = isMac ? '⌘K' : 'Ctrl K';
  }
  const logo = document.querySelector('.logo');
  const base = logo ? logo.getAttribute('href') : '/';  // "./" on the home page, "../" elsewhere

  let overlay, panel, input, list, hl, countEl, index = null, tagIndex = [], results = [], active = 0, lastFocus = null;

  function build() {
    overlay = document.createElement('div');
    overlay.className = 'spot-overlay';
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="spot" role="dialog" aria-modal="true" aria-label="Search all questions">
        <div class="spot-head">
          <svg class="spot-icon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>
          <input class="spot-input" type="text" placeholder="Search every question…" autocomplete="off" autocorrect="off" spellcheck="false"
                 role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="spotList" aria-label="Search questions">
          <kbd class="spot-esc">Esc</kbd>
        </div>
        <div class="spot-body">
          <div class="spot-hl" aria-hidden="true"></div>
          <ul class="spot-list" id="spotList" role="listbox" aria-label="Results"></ul>
        </div>
        <div class="spot-foot">
          <span><kbd>↑</kbd><kbd>↓</kbd> to move</span><span><kbd>↵</kbd> to open</span><span class="spot-count"></span>
        </div>
      </div>`;
    document.body.appendChild(overlay);
    panel = overlay.querySelector('.spot');
    input = overlay.querySelector('.spot-input');
    list = overlay.querySelector('.spot-list');
    hl = overlay.querySelector('.spot-hl');
    countEl = overlay.querySelector('.spot-count');

    overlay.addEventListener('mousedown', (e) => { if (e.target === overlay) close(); });
    overlay.querySelector('.spot-esc').addEventListener('click', close);
    input.addEventListener('input', () => { active = 0; render(); });
    input.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
      else if (e.key === 'Enter') { e.preventDefault(); go(results[active]); }
      else if (e.key === 'Escape') { e.preventDefault(); close(); }
      else if (e.key === 'Tab') { e.preventDefault(); move(e.shiftKey ? -1 : 1); }
    });
    list.addEventListener('mousemove', (e) => {
      const li = e.target.closest('.spot-item');
      if (li && +li.dataset.i !== active) { active = +li.dataset.i; paintActive(); }
    });
    list.addEventListener('click', (e) => {
      const li = e.target.closest('.spot-item');
      if (li) go(results[+li.dataset.i]);
    });
  }

  function buildIndex(data) {
    const items = [];
    tagIndex = SHOW_TAGS ? collectTags(data).map(([slug, t]) => ({ type: 'g', slug, name: t.name, count: t.items.length })) : [];
    Object.values(TOPICS).forEach(t => {
      const section = data[t.key];
      (section ? section.questions : []).forEach(q => {
        const plain = latexToPlain(q.q);
        items.push({ type: 'q', topic: t, id: q.id, plain, difficulty: q.difficulty,
                     hay: (plain + ' ' + t.label + ' ' + q.difficulty + ' ' + (SHOW_TAGS ? (q.tags || []).join(' ') : '')).toLowerCase() });
      });
    });
    return items;
  }

  function topicResults(tokens) {
    return homeEntries().flatMap(e => (e.isGroup ? [e, ...groupTopics(e.key)] : [e]))
      .filter(t => !_emptyTopicKeys.has(t.key))
      .filter(t => !tokens.length || tokens.every(tok => t.label.toLowerCase().includes(tok)))
      .map(t => ({ type: 't', topic: t }));
  }

  // "#tele" and "tele" both find the tag.
  function tagResults(tokens) {
    const words = tokens.map(t => t.replace(/^#/, '')).filter(Boolean);
    return tagIndex.filter(t => words.every(w => t.name.toLowerCase().includes(w)));
  }

  function search(q) {
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean).map(t => t.replace(/^#/, '')).filter(Boolean);
    if (!tokens.length) return topicResults([]).concat(tagIndex);
    const topics = topicResults(tokens).concat(tagResults(tokens));
    const qs = (index || [])
      .map(it => {
        let score = 0;
        for (const tok of tokens) {
          const at = it.hay.indexOf(tok);
          if (at < 0) return null;
          score += at + (it.hay.indexOf(' ' + tok) >= 0 || it.hay.startsWith(tok) ? 0 : 40);
        }
        return { it, score };
      })
      .filter(Boolean)
      .sort((a, b) => a.score - b.score)
      .slice(0, 40)
      .map(x => x.it);
    return topics.concat(qs);
  }

  function snippet(plain, tokens) {
    const lower = plain.toLowerCase();
    let at = -1;
    for (const tok of tokens) { const i = lower.indexOf(tok); if (i >= 0 && (at < 0 || i < at)) at = i; }
    let start = Math.max(0, (at < 0 ? 0 : at) - 32);
    let text = plain.slice(start, start + 120);
    if (start > 0) text = '…' + text.replace(/^\S*\s/, '');
    if (start + 120 < plain.length) text = text.replace(/\s\S*$/, '') + '…';
    if (!tokens.length) return _escHtml(text);
    const re = new RegExp('(' + tokens.map(t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
    return text.split(re).map((part, i) => i % 2 ? `<mark>${_escHtml(part)}</mark>` : _escHtml(part)).join('');
  }

  function render() {
    const q = input.value.trim();
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean).map(t => t.replace(/^#/, '')).filter(Boolean);
    results = search(q);
    let html = '', lastType = null;
    results.forEach((r, i) => {
      if (r.type !== lastType) {
        html += `<li class="spot-group" role="presentation">${r.type === 't' ? (q ? 'Topics' : 'Jump to a topic') : r.type === 'g' ? 'Tags' : 'Questions'}</li>`;
        lastType = r.type;
      }
      const t = r.topic;
      if (r.type === 'g') {
        html += `<li class="spot-item spot-topic" role="option" id="spot-${i}" data-i="${i}" style="--item-accent:var(--accent-nt)">
          <span class="spot-ic">${GOO_TAG_ICON}</span><span class="spot-main"><span class="spot-title">${_escHtml(r.name)}</span><span class="spot-sub">${r.count} question${r.count === 1 ? '' : 's'}</span></span>
          <span class="spot-go" aria-hidden="true">↵</span></li>`;
      } else if (r.type === 't') {
        html += `<li class="spot-item spot-topic" role="option" id="spot-${i}" data-i="${i}" style="--item-accent:${t.accent}">
          <span class="spot-ic">${t.icon}</span><span class="spot-main"><span class="spot-title">${t.label}</span><span class="spot-sub">${t.tagline}</span></span>
          <span class="spot-go" aria-hidden="true">↵</span></li>`;
      } else {
        html += `<li class="spot-item" role="option" id="spot-${i}" data-i="${i}" style="--item-accent:${t.accent}">
          <span class="spot-ic">${t.icon}</span>
          <span class="spot-main"><span class="spot-snip">${snippet(r.plain, tokens)}</span>
          <span class="spot-meta">${t.label} · ${difficultyIndicator(r.difficulty)}</span></span>
          <span class="spot-go" aria-hidden="true">↵</span></li>`;
      }
    });
    if (!results.length) {
      html = `<li class="spot-empty" role="presentation">${index ? 'No questions match “' + _escHtml(q) + '”.' : 'Loading questions…'}</li>`;
    }
    list.innerHTML = html;
    const nq = results.filter(r => r.type === 'q').length;
    countEl.textContent = q ? `${nq} question${nq === 1 ? '' : 's'}` : (index ? `${index.length} questions in total` : '');
    active = Math.min(active, Math.max(0, results.length - 1));
    paintActive(true);
  }

  function paintActive(instant) {
    const items = list.querySelectorAll('.spot-item');
    items.forEach(el => el.classList.toggle('is-active', +el.dataset.i === active));
    const el = items[active];
    if (!el) { hl.style.opacity = '0'; input.removeAttribute('aria-activedescendant'); return; }
    input.setAttribute('aria-activedescendant', el.id);
    if (instant) hl.classList.add('no-anim');
    hl.style.opacity = '1';
    hl.style.transform = `translateY(${el.offsetTop}px)`;
    hl.style.height = el.offsetHeight + 'px';
    if (instant) requestAnimationFrame(() => hl.classList.remove('no-anim'));
    const body = list.parentElement;
    if (el.offsetTop < body.scrollTop) body.scrollTop = el.offsetTop - 6;
    else if (el.offsetTop + el.offsetHeight > body.scrollTop + body.clientHeight) body.scrollTop = el.offsetTop + el.offsetHeight - body.clientHeight + 6;
  }

  function move(d) {
    if (!results.length) return;
    active = (active + d + results.length) % results.length;
    paintActive();
  }

  function go(r) {
    if (!r) return;
    const url = r.type === 'g' ? `${base}tags/?tag=${encodeURIComponent(r.slug)}` : r.type === 't' ? `${base}${r.topic.key}/` : `${base}${r.topic.key}/?q=${r.id}`;
    close();
    window.location.href = url;
  }

  function open() {
    if (!overlay) build();
    if (!overlay.hidden) return;
    lastFocus = document.activeElement;
    overlay.hidden = false;
    document.documentElement.classList.add('spot-open');
    requestAnimationFrame(() => overlay.classList.add('is-open'));
    input.value = '';
    active = 0;
    render();
    setTimeout(() => input.focus({ preventScroll: true }), 10);
    if (!index) {
      waitForLibs(() => loadData(fresh => { index = buildIndex(fresh); if (!overlay.hidden) render(); }).then(data => {
        index = buildIndex(data);
        if (!overlay.hidden) render();
      }).catch(() => { index = []; if (!overlay.hidden) render(); }));
    }
  }

  function close() {
    if (!overlay || overlay.hidden) return;
    overlay.classList.remove('is-open');
    document.documentElement.classList.remove('spot-open');
    setTimeout(() => { overlay.hidden = true; }, 180);
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  if (trigger) trigger.addEventListener('click', open);
  const heroSearch = document.getElementById('heroSearch');
  if (heroSearch) {
    heroSearch.addEventListener('click', open);
    const hk = heroSearch.querySelector('.hs-kbd');
    if (hk) hk.textContent = isMac ? '⌘K' : 'Ctrl K';
  }
  document.addEventListener('keydown', (e) => {
    const k = e.key.toLowerCase();
    if ((e.metaKey || e.ctrlKey) && k === 'k') { e.preventDefault(); (overlay && !overlay.hidden) ? close() : open(); return; }
    const typing = /^(input|textarea|select)$/i.test((e.target.tagName || '')) || e.target.isContentEditable;
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); open(); }
  });
}

// ============================================================
// LIGHT/DARK THEME TOGGLE
// Call initThemeToggle() from every page's inline script.
// Preference is saved in localStorage and applied instantly
// on future visits via the anti-flash script in <head>.
// ============================================================
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  // Keep the mobile browser's address-bar colour in step with the theme
  function syncThemeColor() {
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement('meta');
      meta.name = 'theme-color';
      document.head.appendChild(meta);
    }
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    meta.content = isLight ? '#f6f7f9' : '#0b0b0e';
  }
  syncThemeColor();

  // Liquid switch: role="switch", "on" = dark mode. Enable the slide
  // transition only after first paint so it doesn't animate on page load.
  const syncSwitch = () => {
    const dark = document.documentElement.getAttribute('data-theme') !== 'light';
    btn.setAttribute('aria-checked', String(dark));
  };
  syncSwitch();
  requestAnimationFrame(() => requestAnimationFrame(() => btn.classList.add('lt-ready')));
  let moveTimer;

  function applyTheme(next) {
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('problemset_theme', next); } catch (e) {}
    syncThemeColor();
    syncSwitch();
  }

  btn.addEventListener('click', () => {
    btn.classList.remove('lt-moving'); void btn.offsetWidth; btn.classList.add('lt-moving');
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => btn.classList.remove('lt-moving'), 650);
    const root = document.documentElement;
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';

    // Theme wave: the new theme spreads out from the toggle as a circle
    // with a soft, feathered edge and sweeps diagonally across the page.
    // Uses the View Transitions API; browsers without it (or users who
    // prefer reduced motion) just switch instantly.
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduce || root.classList.contains('theme-vt')) {
      applyTheme(next);
      return;
    }
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const feather = Math.max(120, reach * 0.28);
    const R = reach + feather, D = 2 * R;
    const solid = (reach / R * 100).toFixed(2);
    const px = n => n.toFixed(1) + 'px';
    // All numbers are written out literally (no CSS variables or @property):
    // Safari doesn't animate custom properties on view-transition layers,
    // which showed the new theme for one frame before the wave started.
    // The circle grows by animating mask-size/mask-position, which every
    // browser with view transitions animates natively.
    const css = `
html.theme-vt::view-transition-new(root){
  -webkit-mask-image:radial-gradient(circle closest-side,#000 ${solid}%,transparent 100%);
          mask-image:radial-gradient(circle closest-side,#000 ${solid}%,transparent 100%);
  -webkit-mask-repeat:no-repeat; mask-repeat:no-repeat;
  -webkit-mask-size:0 0; mask-size:0 0;
  -webkit-mask-position:${px(x)} ${px(y)}; mask-position:${px(x)} ${px(y)};
  animation:theme-wave .7s cubic-bezier(.45,0,.2,1) both;
}
@keyframes theme-wave{
  from{-webkit-mask-size:0 0;mask-size:0 0;-webkit-mask-position:${px(x)} ${px(y)};mask-position:${px(x)} ${px(y)}}
  to{-webkit-mask-size:${px(D)} ${px(D)};mask-size:${px(D)} ${px(D)};-webkit-mask-position:${px(x - R)} ${px(y - R)};mask-position:${px(x - R)} ${px(y - R)}}
}`;
    let style = document.getElementById('themeWaveStyle');
    if (!style) {
      style = document.createElement('style');
      style.id = 'themeWaveStyle';
      document.head.appendChild(style);
    }
    style.textContent = css;
    root.classList.add('theme-vt');
    let vt;
    try { vt = document.startViewTransition(() => applyTheme(next)); }
    catch (e) { root.classList.remove('theme-vt'); applyTheme(next); return; }
    vt.finished.finally(() => root.classList.remove('theme-vt'));
  });
}

// ============================================================
// TAB-AWAY TITLE MESSAGE
// Changes the browser tab title when the user switches away,
// picking a random message each time, and restores the
// original title when they come back.
// Call initTabAwayMessage(["msg1", "msg2", "msg3"]) from every page.
// ============================================================
function initTabAwayMessage(messages) {
  const originalTitle = document.title;
  const list = (messages && messages.length) ? messages : ["Come back! 👋"];

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      const pick = list[Math.floor(Math.random() * list.length)];
      document.title = pick;
    } else {
      document.title = originalTitle;
    }
  });
}

// ============================================================
// DONATION / SUPPORT CARD
// Controlled by the SHOW_DONATION flag at the top of this file.
// Call initSupportCard() from the homepage's inline script.
// ============================================================
function initSupportCard() {
  const chaiBtn = document.getElementById('chaiBtn');
  const overlay = document.getElementById('supportModalOverlay');
  if (!chaiBtn || !overlay) return;

  if (!SHOW_DONATION) {
    chaiBtn.style.display = 'none';
    return;
  }

  const closeBtn = document.getElementById('supportCloseBtn');

  const openModal = () => overlay.classList.add('open');
  const closeModal = () => overlay.classList.remove('open');

  chaiBtn.addEventListener('click', openModal);
  document.querySelectorAll('[data-open-support]').forEach(el => el.addEventListener('click', openModal));
  closeBtn.addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal(); // click on the dark backdrop, not the card itself
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  const copyBtn = document.getElementById('copyUpiBtn');
  const upiText = document.getElementById('upiIdText');
  if (copyBtn && upiText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(upiText.textContent.trim());
        const original = copyBtn.innerHTML;
        copyBtn.innerHTML = 'Copied!';
        setTimeout(() => { copyBtn.innerHTML = original; }, 1500);
      } catch (e) {
        console.warn('Clipboard copy failed:', e);
      }
    });
  }
}

// ============================================================
// ALT+MATH EASTER EGG
// Toggle a fancy serif KaTeX rendering mode.
// Hold Alt and press M to activate/deactivate.
// ============================================================
function initMathEasterEgg() {
  let active = false;

  // Inject a style tag we'll toggle on/off
  const styleEl = document.createElement('style');
  styleEl.id = 'math-serif-override';
  styleEl.textContent = `
    .katex { font-family: 'Computer Modern', 'Latin Modern Math', 'STIX Two Math', Georgia, serif !important; }
    .katex .mathrm, .katex .mathit { font-family: 'Computer Modern', Georgia, serif !important; }
    .q-text, .q-answer-inner { font-family: Georgia, 'Times New Roman', serif !important; font-size: 15.5px !important; }
  `;
  document.head.appendChild(styleEl);
  styleEl.disabled = true;

  // Toast notification
  const toast = document.createElement('div');
  toast.id = 'math-toast';
  toast.style.cssText = `
    position: fixed; bottom: 32px; left: 50%; transform: translateX(-50%) translateY(12px);
    background: var(--bg-elevated); border: 1px solid var(--border);
    color: var(--text); font-family: var(--mono); font-size: 12px;
    padding: 10px 18px; border-radius: 8px; opacity: 0;
    transition: opacity 0.2s ease, transform 0.2s ease;
    pointer-events: none; z-index: 9998; white-space: nowrap;
  `;
  document.body.appendChild(toast);

  let toastTimer;
  function showToast(msg) {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    toastTimer = setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(-50%) translateY(12px)';
    }, 2200);
  }

  document.addEventListener('keydown', (e) => {
    if (e.shiftKey && e.altKey && e.code === 'KeyM') {
      e.preventDefault();
      active = !active;
      styleEl.disabled = !active;
      showToast(active ? '✦ Serif mode on — math as it should look' : '✦ Serif mode off');
    }
  });
}

// ============================================================
// CONTRIBUTE CTA BANNER
// Shows a permanent, subtle "Suggest a question" banner at the
// top of every page. Controlled by the SHOW_CONTRIBUTE flag.
// ============================================================
const SHOW_CONTRIBUTE = true; // set to false to hide the banner globally
const CONTRIBUTE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLScaugl3z372IpP0eLkylh8d1bLmPWjiJDyuCIFc8G3bw4Rspw/viewform";
function initContributeBanner() {
  // The top "Suggest a question" strip was removed in the redesign; the link
  // now lives in the footer. Kept as a no-op so older pages don't break.
}

// ============================================================
// HOLIDAY BANNER (seasonal)
// A slim greeting above the header on every page. Controlled by
// SHOW_HOLIDAY_BANNER, which also puts the Santa hat on the logo.
// It has no close button; it stays until the flag is turned off.
// ============================================================
function initSantaHat() {
  if (!SHOW_HOLIDAY_BANNER) return;
  const hat = '<svg class="santa-hat" viewBox="0 0 32 26" aria-hidden="true"><path d="M5 20C6 9 14 2 22 3c4 .6 6 4 6.5 9-2.5-3-4.5-3.500-6-2.500 2 3 3.5 6.500 4 10.500z" fill="#d7263d"/><path d="M14 6c-4 3-6 7-6.500 12" stroke="#ff6b7a" stroke-width="1.6" fill="none" stroke-linecap="round"/><circle cx="28.5" cy="13" r="3.4" fill="#fff"/><rect x="2" y="18" width="26" height="7" rx="3.5" fill="#fff"/></svg>';
  document.querySelectorAll('.logo-mark').forEach(mark => {
    if (mark.querySelector('.santa-hat')) return;
    mark.classList.add('has-hat');
    mark.insertAdjacentHTML('beforeend', hat);
  });
}

function initHolidayBanner() {
  const header = document.querySelector('.site-header');
  if (!SHOW_HOLIDAY_BANNER || !header || document.querySelector('.holiday')) return;

  const tree = '<svg class="holiday-tree" viewBox="0 0 20 22" aria-hidden="true"><path d="M10 3 15 9h-2.5l4 5H14l4.5 5h-17L6 14H3.5l4-5H5z" fill="#2f9a55"/><path d="M8.6 19h2.8v3H8.6z" fill="#8a5a2b"/><path d="m10 0 .9 2 2.1.2-1.6 1.4.5 2.1L10 4.6 8.1 5.7l.5-2.1L7 2.2 9.1 2z" fill="#ffe08a"/><circle cx="8" cy="11" r="1" fill="#ffe08a"/><circle cx="12.5" cy="15" r="1" fill="#ff5a4f"/><circle cx="6.5" cy="16.5" r="1" fill="#6fd3ff"/></svg>';
  const bar = document.createElement('aside');
  bar.className = 'holiday';
  bar.setAttribute('aria-label', 'Holiday greeting');
  bar.innerHTML = `
    <span class="holiday-snow" aria-hidden="true"></span>
    <p class="holiday-text">${tree}<span><strong>Merry Christmas</strong> &amp; Happy Holidays <span class="holiday-from">from ProblemSet</span></span>${tree}</p>
    <a class="holiday-cta" href="/today/">Try today’s set <span aria-hidden="true">→</span></a>`;
  header.parentNode.insertBefore(bar, header);
}
initSantaHat();
initHolidayBanner();
