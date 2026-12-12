/* ===== EDIT THIS BLOCK ONLY ===== */
const C = {
  name: "Vachan Kumar",
  role: "ML & Web Developer",
  headline: "Building practical software and machine learning systems.",
  bio: "I study machine learning and build clean, fast web applications. Focused on turning models and ideas into reliable tools people actually use.",
  email: "you@example.com",
  github: "https://github.com/", /* Paste your GitHub profile URL here */
  photo: "", /* Paste your photo URL, filename, or data URI here */
  quoteAudio: "", /* Optional: set your own .mp3 path/URL to override the built-in Japanese voice */
  projects: [
    {
      year: "2026",
      title: "Project One",
      summary: "Short one-line description of what it does.",
      detail: "Replace this with a concise note on the problem you solved, how you built it, and what result or metric mattered.",
      stack: "Python · PyTorch · FastAPI",
      url: "https://github.com/"
    },
    {
      year: "2025",
      title: "Project Two",
      summary: "Short one-line description of what it does.",
      detail: "Explain the architecture, key trade-offs, or what you learned while shipping this project.",
      stack: "TypeScript · React · PostgreSQL",
      url: "https://github.com/"
    },
    {
      year: "2025",
      title: "Project Three",
      summary: "Short one-line description of what it does.",
      detail: "Keep project notes direct and concrete — real constraints and outcomes read better than buzzwords.",
      stack: "JavaScript · HTML · CSS",
      url: "https://github.com/"
    }
  ],
  about: [
    "I focus on the intersection of applied machine learning and front-end engineering — training models when they add real value, and shipping straightforward interfaces around them.",
    "Currently open to internships and full-time engineering roles."
  ],
  facts: [
    { label: "Focus", value: "Applied ML, Web Engineering, Systems" },
    { label: "Tools", value: "Python, TypeScript, PyTorch, SQL, Git" },
    { label: "Based in", value: "Your City" }
  ],
  links: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" }
  ]
};
/* ================================= */

const $ = id => document.getElementById(id);

/* Populate portfolio content from C */
document.title = C.name + " — Portfolio";
if ($("brandName")) $("brandName").textContent = C.name;
if (C.github && $("heroGithub")) $("heroGithub").href = C.github;
if (C.photo && $("heroPhoto")) {
  $("heroPhoto").src = C.photo;
  $("heroPhoto").classList.add("loaded");
}
let avatarScrambleRaf = null;
function playAvatarScramble() {
  const el = $("heroErrText");
  if (!el || C.photo) return;
  const target = "ERROR 404";
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = target;
    return;
  }
  if (avatarScrambleRaf) cancelAnimationFrame(avatarScrambleRaf);
  const glyphs = "0123456789ABCDEF#$%&*";
  const start = performance.now();
  const dur = 1050;
  function step(now) {
    const p = Math.min(1, (now - start) / dur);
    const locked = Math.floor(p * target.length);
    let out = "";
    for (let i = 0; i < target.length; i++) {
      if (target[i] === " ") {
        out += " ";
      } else if (i < locked) {
        out += target[i];
      } else {
        const g = glyphs[(Math.floor(now / 38) + i * 7) % glyphs.length];
        out += `<span class="noise">${g}</span>`;
      }
    }
    el.innerHTML = out;
    if (p < 1) avatarScrambleRaf = requestAnimationFrame(step);
    else { el.textContent = target; avatarScrambleRaf = null; }
  }
  avatarScrambleRaf = requestAnimationFrame(step);
}
if ($("heroPhotoPlaceholder")) {
  $("heroPhotoPlaceholder").addEventListener("click", playAvatarScramble);
}
if ($("heroName")) {
  const hn = $("heroName");
  hn.setAttribute("aria-label", C.name);
  hn.innerHTML = "";
  let idx = 0;
  const words = C.name.split(" ");
  words.forEach((word, wIdx) => {
    const wSpan = document.createElement("span");
    wSpan.className = "split-word";
    [...word].forEach(ch => {
      const sp = document.createElement("span");
      sp.className = "hero-ch";
      sp.style.setProperty("--d", (220 + idx * 42) + "ms");
      sp.textContent = ch;
      wSpan.append(sp);
      idx++;
    });
    hn.append(wSpan);
    if (wIdx < words.length - 1) hn.append(document.createTextNode(" "));
  });
}
function splitPopWords(el, baseDelay, stepMs) {
  if (!el) return baseDelay;
  const parts = [];
  el.childNodes.forEach(node => {
    const strong = node.nodeType === 1 && node.tagName === "STRONG";
    const text = (node.textContent || "").trim();
    if (!text) return;
    text.split(/\s+/).forEach(w => parts.push({ word: w, strong }));
  });
  el.textContent = "";
  parts.forEach((p, i) => {
    const mask = document.createElement("span");
    mask.className = "sub-mask";
    const sp = document.createElement("span");
    sp.className = "sub-word" + (p.strong ? " sub-strong" : "");
    sp.style.setProperty("--d", (baseDelay + i * stepMs) + "ms");
    sp.textContent = p.word;
    mask.append(sp);
    el.append(mask);
    if (i < parts.length - 1) el.append(document.createTextNode(" "));
  });
  return baseDelay + parts.length * stepMs;
}
const afterSub = splitPopWords($("heroSub"), 900, 85);
splitPopWords($("heroMotto"), afterSub + 260, 95);

function alignHelmToName() {
  const helm = document.querySelector(".sunny-helm");
  const hn = $("heroName");
  const site = $("site");
  if (!helm || !hn || !site) return;
  const nr = hn.getBoundingClientRect();
  const sr = site.getBoundingClientRect();
  if (nr.height > 0) {
    helm.style.top = Math.round((nr.top - sr.top) + nr.height * 0.5) + "px";
  }
}
alignHelmToName();
window.addEventListener("resize", alignHelmToName);
window.addEventListener("orientationchange", () => setTimeout(alignHelmToName, 180));
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(alignHelmToName).catch(() => {});
}
if ($("eyebrow")) $("eyebrow").textContent = C.name + " · " + C.role;
if ($("headline")) $("headline").textContent = C.headline;
if ($("bio")) $("bio").textContent = C.bio;

const mailHref = "mailto:" + C.email;
if ($("emailBtn")) $("emailBtn").href = mailHref;
if ($("footMail")) {
  $("footMail").href = mailHref;
  $("footMail").textContent = C.email;
}
if ($("year")) $("year").textContent = "© " + new Date().getFullYear() + " " + C.name;

/* Work list */
const workList = $("workList");
if (workList) C.projects.forEach((p, idx) => {
  const li = document.createElement("li");
  li.className = "work-item" + (idx === 0 ? " open" : "");

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "work-toggle";
  btn.setAttribute("aria-expanded", idx === 0 ? "true" : "false");

  const yr = document.createElement("span");
  yr.className = "work-year";
  yr.textContent = p.year;

  const main = document.createElement("span");
  main.className = "work-main";

  const title = document.createElement("span");
  title.className = "work-name";
  title.textContent = p.title;

  const sum = document.createElement("span");
  sum.className = "work-summary";
  sum.textContent = p.summary;

  main.append(title, sum);

  const icon = document.createElement("span");
  icon.className = "work-icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "+";

  btn.append(yr, main, icon);

  const detail = document.createElement("div");
  detail.className = "work-detail";

  const desc = document.createElement("p");
  desc.textContent = p.detail;

  const meta = document.createElement("div");
  meta.className = "work-meta";

  const stack = document.createElement("span");
  stack.textContent = p.stack;
  meta.append(stack);

  if (p.url) {
    const link = document.createElement("a");
    link.className = "work-link";
    link.href = p.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "View project ↗";
    meta.append(link);
  }

  detail.append(desc, meta);

  btn.addEventListener("click", () => {
    const isOpen = li.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(isOpen));
  });

  li.append(btn, detail);
  workList.append(li);
});

/* About */
const aboutCopy = $("aboutCopy");
if (aboutCopy) C.about.forEach(text => {
  const p = document.createElement("p");
  p.textContent = text;
  aboutCopy.append(p);
});

const facts = $("facts");
if (facts) C.facts.forEach(f => {
  const box = document.createElement("div");
  const l = document.createElement("p");
  l.className = "fact-label";
  l.textContent = f.label;
  const v = document.createElement("p");
  v.className = "fact-val";
  v.textContent = f.value;
  box.append(l, v);
  facts.append(box);
});

/* Social links */
const socialLinks = $("socialLinks");
if (socialLinks) C.links.forEach(l => {
  const a = document.createElement("a");
  a.href = l.url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.textContent = l.label;
  socialLinks.append(a);
});

/* Copy email helper with fallback */
function copyText(text, btn) {
  const done = () => {
    const orig = btn.textContent;
    btn.textContent = "Copied";
    setTimeout(() => { btn.textContent = orig; }, 1600);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => fallbackCopy(text, done));
  } else {
    fallbackCopy(text, done);
  }
}
function fallbackCopy(text, cb) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.append(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  ta.remove();
  cb();
}
if ($("copyEmail")) $("copyEmail").addEventListener("click", e => copyText(C.email, e.currentTarget));
if ($("copyEmailFoot")) $("copyEmailFoot").addEventListener("click", e => copyText(C.email, e.currentTarget));

/* intro: greetings overlap, one leaves in 3D while the next is written (tap screen to skip ahead) */
const stage = $("stage"), stb = $("start"), W = [$("a"), $("b")], wait = ms => new Promise(r => setTimeout(r, ms));
let skip = false, n = 0, prev = null, skipResolve = null;
const waitSkippable = ms => new Promise(r => {
  const id = setTimeout(() => { skipResolve = null; r(); }, ms);
  skipResolve = () => { clearTimeout(id); skipResolve = null; r(); };
});

/* Theme pull-cord switch with continuous natural wind & Verlet rope physics */
const root = document.documentElement;
const ropeBtn = $("ropeBtn"), ropePath = $("ropePath"), ropeKnob = $("ropeKnob");
const NODES = 12, SEG_LEN = 6.2, REST_Y = 3 + (NODES - 1) * SEG_LEN, MAX_PULL = 58, TRIGGER_PULL = 26;
const ropePts = [];
for (let i = 0; i < NODES; i++) {
  const ox = Math.sin((i / (NODES - 1)) * Math.PI * 0.5) * 4;
  ropePts.push({ x: ox, y: 3 + i * SEG_LEN, oldX: ox - 0.12 * (i / NODES), oldY: 3 + i * SEG_LEN });
}

let dragging = false, startX = 0, startY = 0, moved = 0, triggered = false, dragX = 0, dragY = REST_Y, swingDir = 1, windTime = 0;

function applyTheme(dark, save) {
  if (dark) root.setAttribute("data-theme", "dark");
  else root.removeAttribute("data-theme");
  ropeBtn.setAttribute("aria-pressed", String(dark));
  ropeBtn.setAttribute("title", dark ? "Pull for light mode" : "Pull for dark mode");
  if (save) { try { localStorage.setItem("portfolio-theme", dark ? "dark" : "light"); } catch (e) {} }
}
function toggleTheme() {
  const nextDark = root.getAttribute("data-theme") !== "dark";
  if (typeof playCoupDeBurst === "function") {
    playCoupDeBurst(null, nextDark);
  } else {
    applyTheme(nextDark, true);
  }
}
try {
  if (localStorage.getItem("portfolio-theme") === "dark") applyTheme(true, false);
} catch (e) {}

function givePullImpulse() {
  swingDir = -swingDir;
  const tip = ropePts[NODES - 1];
  tip.oldY = tip.y - 16;
  tip.oldX = tip.x - swingDir * 4.5;
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

let lastRopeNow = performance.now();
function stepWindRope(now) {
  if (document.hidden) {
    lastRopeNow = now;
    requestAnimationFrame(stepWindRope);
    return;
  }
  const rDt = Math.min(0.032, Math.max(0.004, (now - lastRopeNow) / 1000));
  lastRopeNow = now;
  windTime += rDt;
  const gustEnv = 0.55 + 0.45 * Math.sin(windTime * 0.42 + Math.sin(windTime * 0.19));
  const wind = reducedMotion ? 0 : (
    Math.sin(windTime * 1.15) * 0.042 +
    Math.sin(windTime * 2.35 + 1.1) * 0.018 +
    Math.cos(windTime * 0.55) * 0.022
  ) * gustEnv;

  const gravity = 0.38;
  const damping = 0.982;

  for (let i = 1; i < NODES; i++) {
    const p = ropePts[i];
    const vx = (p.x - p.oldX) * damping;
    const vy = (p.y - p.oldY) * damping;
    p.oldX = p.x;
    p.oldY = p.y;
    const t = i / (NODES - 1);
    /* Mid-to-lower cord catches the breeze; weighted pendant adds inertia */
    const windCatch = Math.sin(t * Math.PI * 0.85) * 0.85 + 0.35;
    p.x += vx + wind * windCatch;
    p.y += vy + gravity * (i === NODES - 1 ? 1.45 : 1);
  }

  let seg = SEG_LEN;
  if (dragging) {
    const dist = Math.hypot(dragX, dragY - 3);
    const restLen = (NODES - 1) * SEG_LEN;
    if (dist > restLen) seg = Math.min(SEG_LEN * 1.75, dist / (NODES - 1));
  }

  for (let iter = 0; iter < 12; iter++) {
    ropePts[0].x = 0;
    ropePts[0].y = 3;
    if (dragging) {
      const tip = ropePts[NODES - 1];
      tip.x += (dragX - tip.x) * 0.6;
      tip.y += (dragY - tip.y) * 0.6;
    }
    for (let i = 0; i < NODES - 1; i++) {
      const a = ropePts[i], b = ropePts[i + 1];
      const dx = b.x - a.x, dy = b.y - a.y;
      const d = Math.hypot(dx, dy) || 0.0001;
      const diff = (seg - d) / d;
      if (i === 0) {
        b.x += dx * diff;
        b.y += dy * diff;
      } else if (dragging && i === NODES - 2) {
        a.x -= dx * diff;
        a.y -= dy * diff;
      } else {
        const ox = dx * diff * 0.5;
        const oy = dy * diff * 0.5;
        a.x -= ox; a.y -= oy;
        b.x += ox; b.y += oy;
      }
    }
  }

  /* Render smooth curved cord */
  let d = `M ${ropePts[0].x.toFixed(1)} ${ropePts[0].y.toFixed(1)}`;
  for (let i = 1; i < NODES - 1; i++) {
    const mx = (ropePts[i].x + ropePts[i + 1].x) * 0.5;
    const my = (ropePts[i].y + ropePts[i + 1].y) * 0.5;
    d += ` Q ${ropePts[i].x.toFixed(1)} ${ropePts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
  }
  const tip = ropePts[NODES - 1], prevPt = ropePts[NODES - 2];
  d += ` L ${tip.x.toFixed(1)} ${tip.y.toFixed(1)}`;
  ropePath.setAttribute("d", d);

  const ang = Math.max(-40, Math.min(40, -(Math.atan2(tip.x - prevPt.x, tip.y - prevPt.y) * 180) / Math.PI));
  ropeKnob.setAttribute("transform", `translate(${tip.x.toFixed(1)}, ${tip.y.toFixed(1)}) rotate(${ang.toFixed(1)})`);

  requestAnimationFrame(stepWindRope);
}
requestAnimationFrame(stepWindRope);

let activeRopePid = null;
ropeBtn.addEventListener("pointerdown", e => {
  e.preventDefault();
  e.stopPropagation();
  dragging = true;
  activeRopePid = e.pointerId;
  triggered = false;
  moved = 0;
  startX = e.clientX;
  startY = e.clientY;
  dragX = ropePts[NODES - 1].x;
  dragY = ropePts[NODES - 1].y;
  try { ropeBtn.setPointerCapture(e.pointerId); } catch (err) {}
});
window.addEventListener("pointermove", e => {
  if (!dragging || e.pointerId !== activeRopePid) return;
  e.preventDefault();
  const dx = e.clientX - startX;
  const dy = e.clientY - startY;
  moved = Math.max(moved, Math.hypot(dx, dy));
  dragX = Math.max(-32, Math.min(32, dx * 0.55));
  const pull = Math.max(0, Math.min(MAX_PULL, dy * 0.85));
  dragY = REST_Y + pull;
  /* Arm only — never switch mode while still holding the rope */
  triggered = pull >= TRIGGER_PULL;
});
function releaseRope(e, cancelled) {
  if (!dragging || (e.pointerId !== undefined && e.pointerId !== activeRopePid)) return;
  dragging = false;
  try { ropeBtn.releasePointerCapture(activeRopePid); } catch (err) {}
  activeRopePid = null;
  const shouldSwitch = !cancelled && (triggered || moved < 6);
  triggered = false;
  if (shouldSwitch) {
    toggleTheme();
    if (moved < 6) {
      givePullImpulse();
      return;
    }
  }
  const tip = ropePts[NODES - 1];
  const stretch = Math.max(0, tip.y - REST_Y);
  swingDir = -swingDir;
  if (stretch > 6) tip.oldY = tip.y + stretch * 0.16;
  tip.oldX = tip.x - (Math.abs(tip.x) > 3 ? Math.sign(tip.x) * 2.4 : swingDir * 3.2);
}
window.addEventListener("pointerup", e => releaseRope(e, false));
window.addEventListener("pointercancel", e => releaseRope(e, true));
ropeBtn.addEventListener("lostpointercapture", e => releaseRope(e, false));
window.addEventListener("blur", () => { if (dragging) releaseRope({}, true); });
ropeBtn.addEventListener("keydown", e => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    toggleTheme();
    givePullImpulse();
  }
});

$("intro").addEventListener("click", e => { if (!e.target.closest("#ropeBtn")) { skip = true; if (skipResolve) skipResolve(); } });
const HI = [["hello","en"],["नमस्ते","hi",1],["こんにちは","ja",1],["hola","es"],["bonjour","fr"]];
function splitGraphemes(str, lang) {
  if (typeof Intl !== "undefined" && typeof Intl.Segmenter === "function") {
    const seg = new Intl.Segmenter(lang || "en", { granularity: "grapheme" });
    return [...seg.segment(str)].map(s => s.segment);
  }
  return lang === "hi" ? [str] : [...str];
}
function renderSplit3D(el, txt, lang, stepMs) {
  el.innerHTML = "";
  let idx = 0;
  const words = txt.split(" ");
  words.forEach((word, wIdx) => {
    const wSpan = document.createElement("span");
    wSpan.className = "split-word";
    splitGraphemes(word, lang).forEach(ch => {
      const sp = document.createElement("span");
      sp.className = "split-ch";
      sp.style.setProperty("--d", (idx * stepMs) + "ms");
      sp.textContent = ch;
      wSpan.append(sp);
      idx++;
    });
    el.append(wSpan);
    if (wIdx < words.length - 1) el.append(document.createTextNode(" "));
  });
  return idx;
}
function show(txt, lang, sans, bold) {
  const el = W[n % 2]; n++;
  if (prev) prev.className = "w out split-3d" + (prev.classList.contains("sans") ? " sans" : "");
  el.className = "w split-3d" + (sans ? " sans" : "") + (bold ? " bold" : "");
  renderSplit3D(el, txt, lang, 36);
  el.lang = lang;
  prev = el;
  const f = $("flare");
  f.classList.remove("fl");
  requestAnimationFrame(() => {
    el.classList.add("in");
    f.classList.add("fl");
  });
}
async function typeWelcome(txt) {
  const el = W[n % 2]; n++;
  if (prev) prev.className = "w out split-3d" + (prev.classList.contains("sans") ? " sans" : "");
  el.className = "w bold split-3d";
  el.lang = "en";
  const stepMs = skip ? 14 : 28;
  const count = renderSplit3D(el, txt, "en", stepMs);
  prev = el;
  const f = $("flare");
  f.classList.remove("fl");
  requestAnimationFrame(() => {
    el.classList.add("in");
    f.classList.add("fl");
  });

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) return;
  await waitSkippable(count * stepMs + 640);
}
(async () => {
  await wait(300);
  for (const h of HI) { if (skip) break; show(...h); await waitSkippable(820); }
  skip = false;
  await typeWelcome("Welcome to my portfolio website");
  await wait(320);
  stage.classList.add("up");
  stb.classList.add("show");
})();
const QUOTE_LINES = [
  { text: "AS LONG AS", red: false, start: 26150, end: 26900 },
  { text: "I LIVE,",    red: false, start: 26950, end: 27650 },
  { text: "THERE ARE",  red: false, start: 28800, end: 29450 },
  { text: "INFINITE",   red: true,  start: 29500, end: 30150 },
  { text: "CHANCES!",   red: true,  start: 30200, end: 30750 }
];
const QUOTE_MAX_AUDIO_SEC = 32.8;
const quoteAudioEl = $("quoteAudio");
if (C.quoteAudio && quoteAudioEl) quoteAudioEl.src = C.quoteAudio;
if (quoteAudioEl) {
  quoteAudioEl.addEventListener("loadedmetadata", () => {
    try { if (quoteAudioEl.currentTime < 24.5) quoteAudioEl.currentTime = 25.0; } catch (e) {}
  }, { once: true });
}

let quoteRafId = null;
let quoteFadeRafId = null;
let quoteFadeTimeout = null;
let quoteHardStopTimer = null;
let quoteReducedTimer = null;
let quoteAudioStopped = false;

function stopQuoteAudioImmediately() {
  quoteAudioStopped = true;
  if (quoteFadeRafId) { cancelAnimationFrame(quoteFadeRafId); quoteFadeRafId = null; }
  if (quoteFadeTimeout) { clearTimeout(quoteFadeTimeout); quoteFadeTimeout = null; }
  if (quoteHardStopTimer) { clearTimeout(quoteHardStopTimer); quoteHardStopTimer = null; }
  if (quoteAudioEl) {
    try {
      quoteAudioEl.pause();
      quoteAudioEl.muted = true;
      quoteAudioEl.volume = 0;
      quoteAudioEl.currentTime = 25.0;
    } catch (e) {}
  }
}

if (quoteAudioEl) {
  quoteAudioEl.addEventListener("play", () => {
    if (quoteAudioStopped) {
      try {
        quoteAudioEl.pause();
        quoteAudioEl.muted = true;
        quoteAudioEl.volume = 0;
      } catch (e) {}
    }
  });
  quoteAudioEl.addEventListener("timeupdate", () => {
    if (quoteAudioStopped || quoteAudioEl.currentTime >= QUOTE_MAX_AUDIO_SEC) {
      stopQuoteAudioImmediately();
    }
  });
}

function finishQuoteSequence(immediate = false) {
  if (quoteRafId) { cancelAnimationFrame(quoteRafId); quoteRafId = null; }
  if (quoteReducedTimer) { clearTimeout(quoteReducedTimer); quoteReducedTimer = null; }
  if (immediate) stopQuoteAudioImmediately();
  const qs = $("quoteStage");
  if (qs.classList.contains("exit")) return;
  qs.classList.add("exit");
  $("intro").classList.add("out");
  document.body.classList.add("go");
  if (typeof playAvatarScramble === "function") setTimeout(playAvatarScramble, 180);
  if (typeof alignHelmToName === "function") {
    requestAnimationFrame(alignHelmToName);
    setTimeout(alignHelmToName, 360);
  }
  if (!immediate) {
    /* Smoothly fade out audio over 1.2s with a hard timer fallback (works even in background tabs) */
    if (quoteAudioEl && !quoteAudioEl.paused && !quoteAudioStopped) {
      const fadeStart = performance.now();
      const startVol = quoteAudioEl.volume;
      quoteFadeTimeout = setTimeout(stopQuoteAudioImmediately, 1250);
      (function fadeOut(now) {
        if (quoteAudioStopped) { quoteFadeRafId = null; return; }
        const p = Math.min(1, (now - fadeStart) / 1200);
        quoteAudioEl.volume = Math.max(0, startVol * (1 - p));
        if (p < 1) quoteFadeRafId = requestAnimationFrame(fadeOut);
        else { quoteFadeRafId = null; stopQuoteAudioImmediately(); }
      })(fadeStart);
    } else {
      stopQuoteAudioImmediately();
    }
  }
  setTimeout(() => { $("intro").style.display = "none"; }, 680);
}

const quoteSkipBtn = $("quoteSkip");
if (quoteSkipBtn) {
  quoteSkipBtn.addEventListener("click", e => {
    e.stopPropagation();
    finishQuoteSequence(true);
  });
}

function playTypedQuote() {
  if (quoteAudioStopped) return;
  const qs = $("quoteStage");
  const qLines = $("qLines");
  const qAuthor = $("qAuthor");
  qLines.innerHTML = "";
  qAuthor.classList.remove("show");

  const lineCues = [];
  const wordCues = [];

  QUOTE_LINES.forEach(item => {
    const sp = document.createElement("span");
    sp.className = "q-line" + (item.red ? " q-red" : "");
    const parts = item.text.split(" ");
    const stepMs = parts.length > 1 ? (item.end - item.start) / parts.length : 0;
    parts.forEach((word, idx) => {
      const w = document.createElement("span");
      w.className = "q-word";
      w.textContent = word;
      sp.append(w);
      if (idx < parts.length - 1) sp.append(document.createTextNode(" "));
      wordCues.push({ el: w, at: item.start + idx * stepMs, shown: false });
    });
    qLines.append(sp);
    lineCues.push({ el: sp, at: item.start - 90, shown: false });
  });

  qs.classList.add("show");

  /* Start playing exact audio segment from 0:25 to 0:32.8 with a hard safety stop */
  if (quoteAudioEl && !quoteAudioStopped) {
    try {
      quoteAudioEl.muted = false;
      quoteAudioEl.volume = 1;
      quoteAudioEl.currentTime = 25.0;
      quoteHardStopTimer = setTimeout(stopQuoteAudioImmediately, 8200);
      const p = quoteAudioEl.play();
      if (p && typeof p.then === "function") {
        p.then(() => { if (quoteAudioStopped) stopQuoteAudioImmediately(); }).catch(() => {});
      }
    } catch (e) {}
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    lineCues.forEach(l => l.el.classList.add("in"));
    wordCues.forEach(w => w.el.classList.add("on"));
    qAuthor.classList.add("show");
    quoteReducedTimer = setTimeout(() => finishQuoteSequence(false), 6500);
    return;
  }

  const fallbackStart = performance.now();
  let revealedWords = 0;
  let authorShown = false;

  function frame(now) {
    const wallDt = 25000 + (now - fallbackStart);
    const audioDt = (quoteAudioEl && quoteAudioEl.readyState >= 3 && !quoteAudioEl.paused && !quoteAudioEl.ended && quoteAudioEl.currentTime >= 25.0)
      ? quoteAudioEl.currentTime * 1000
      : wallDt;
    const dt = Math.max(wallDt - 120, Math.min(wallDt + 120, audioDt));

    for (let i = 0; i < lineCues.length; i++) {
      if (!lineCues[i].shown && dt >= lineCues[i].at) {
        lineCues[i].shown = true;
        lineCues[i].el.classList.add("in");
      }
    }
    while (revealedWords < wordCues.length && dt >= wordCues[revealedWords].at) {
      wordCues[revealedWords].shown = true;
      wordCues[revealedWords].el.classList.add("on");
      revealedWords++;
    }
    if (!authorShown && revealedWords === wordCues.length) {
      authorShown = true;
      qAuthor.classList.add("show");
    }
    if (dt < 31600) {
      quoteRafId = requestAnimationFrame(frame);
    } else {
      quoteRafId = null;
      playLuffyHaki(finishQuoteSequence);
    }
  }
  quoteRafId = requestAnimationFrame(frame);
}
let burstRafId = null;

/* Pre-rendered volumetric cloud sprites (zero per-frame gradient allocations = locked 60/120fps) */
const cloudSprites = {};
function getCloudSprite(kind) {
  if (cloudSprites[kind]) return cloudSprites[kind];
  const c = document.createElement("canvas");
  c.width = 64; c.height = 64;
  const g = c.getContext("2d");
  const grad = g.createRadialGradient(24, 24, 3, 32, 32, 31);
  if (kind === "cyanDark") {
    grad.addColorStop(0, "rgba(224,242,254,0.78)");
    grad.addColorStop(0.55, "rgba(56,189,248,0.42)");
    grad.addColorStop(1, "rgba(14,116,144,0)");
  } else if (kind === "cyanLight") {
    grad.addColorStop(0, "rgba(255,255,255,0.92)");
    grad.addColorStop(0.55, "rgba(56,189,248,0.38)");
    grad.addColorStop(1, "rgba(14,116,144,0)");
  } else if (kind === "smokeDark") {
    grad.addColorStop(0, "rgba(255,255,255,0.84)");
    grad.addColorStop(0.6, "rgba(148,163,184,0.38)");
    grad.addColorStop(1, "rgba(100,116,139,0)");
  } else {
    grad.addColorStop(0, "rgba(255,255,255,0.92)");
    grad.addColorStop(0.6, "rgba(203,213,225,0.48)");
    grad.addColorStop(1, "rgba(100,116,139,0)");
  }
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  cloudSprites[kind] = c;
  return c;
}

let sharedAudioCtx = null;
function playSmoothHakiSound() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!sharedAudioCtx || sharedAudioCtx.state === "closed") sharedAudioCtx = new Ctx();
    if (sharedAudioCtx.state === "suspended") sharedAudioCtx.resume();
    const now = sharedAudioCtx.currentTime;

    const sub = sharedAudioCtx.createOscillator();
    const subGain = sharedAudioCtx.createGain();
    sub.type = "sine";
    sub.frequency.setValueAtTime(102, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.85);
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(0.22, now + 0.14);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + 0.92);
    sub.connect(subGain);
    subGain.connect(sharedAudioCtx.destination);
    sub.start(now);
    sub.stop(now + 0.96);

    const pad = sharedAudioCtx.createOscillator();
    const padFilter = sharedAudioCtx.createBiquadFilter();
    const padGain = sharedAudioCtx.createGain();
    pad.type = "triangle";
    pad.frequency.setValueAtTime(210, now);
    pad.frequency.exponentialRampToValueAtTime(108, now + 0.8);
    padFilter.type = "lowpass";
    padFilter.frequency.setValueAtTime(640, now);
    padFilter.frequency.exponentialRampToValueAtTime(170, now + 0.85);
    padGain.gain.setValueAtTime(0.001, now);
    padGain.gain.linearRampToValueAtTime(0.07, now + 0.16);
    padGain.gain.exponentialRampToValueAtTime(0.001, now + 0.88);
    pad.connect(padFilter);
    padFilter.connect(padGain);
    padGain.connect(sharedAudioCtx.destination);
    pad.start(now);
    pad.stop(now + 0.92);
  } catch (e) {}
}

let hakiAuraSprite = null;
function getHakiAuraSprite() {
  if (hakiAuraSprite) return hakiAuraSprite;
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(128, 128, 44, 128, 128, 126);
  gr.addColorStop(0, "rgba(255,255,255,0)");
  gr.addColorStop(0.7, "rgba(255,244,230,0.16)");
  gr.addColorStop(0.92, "rgba(255,255,255,0.28)");
  gr.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = gr;
  g.fillRect(0, 0, 256, 256);
  hakiAuraSprite = c;
  return c;
}

function playLuffyHaki(onDone) {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) { if (onDone) onDone(); return; }
  if (burstRafId) { cancelAnimationFrame(burstRafId); burstRafId = null; }

  playSmoothHakiSound();

  const cv = $("burstCanvas");
  const ctx = cv.getContext("2d", { alpha: true });
  const isMobile = window.innerWidth <= 760;
  const dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const spr = getHakiAuraSprite();
  const ox = W * 0.5, oy = H * 0.42;
  const maxR = Math.hypot(W, H) * 0.65;
  const totalMs = 920;
  const t0 = performance.now();
  let switched = false;

  function step(now) {
    const dt = now - t0;
    ctx.clearRect(0, 0, W, H);
    const p = Math.min(1, dt / totalMs);
    const ease = 1 - Math.pow(1 - p, 2.8);
    const fade = p > 0.55 ? Math.max(0, 1 - (p - 0.55) / 0.45) : 1;

    const rad = 24 + maxR * ease;
    ctx.globalAlpha = fade;
    ctx.drawImage(spr, ox - rad, oy - rad, rad * 2, rad * 2);
    ctx.globalAlpha = 1;

    if (!switched && dt >= 380) {
      switched = true;
      if (onDone) onDone();
    }

    if (dt < totalMs) {
      burstRafId = requestAnimationFrame(step);
    } else {
      burstRafId = null;
      ctx.clearRect(0, 0, W, H);
    }
  }
  burstRafId = requestAnimationFrame(step);
}

function playCoupDeBurst(onDone, targetDark) {
  const hasThemeSwitch = typeof targetDark === "boolean";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduced) {
    if (hasThemeSwitch) applyTheme(targetDark, true);
    if (onDone) onDone();
    return;
  }
  if (burstRafId) { cancelAnimationFrame(burstRafId); burstRafId = null; }

  const cv = $("burstCanvas");
  const ctx = cv.getContext("2d", { alpha: true });
  const ship = $("sunnyShip");
  const wipeEl = $("themeWipe");
  const onIntro = $("intro").style.display !== "none";
  const shakeTarget = onIntro ? $("intro") : $("site");

  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  const W = window.innerWidth, H = window.innerHeight;
  cv.width = Math.round(W * dpr);
  cv.height = Math.round(H * dpr);
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  const shipW = ship.getBoundingClientRect().width || 195;
  const shipH = shipW * (170 / 220);
  const startX = -shipW * 0.04;
  const startY = H - shipH * 0.9;
  const endX = W + shipW * 0.7;
  const endY = -shipH * 0.95;

  /* Half-screen circular shockwave radius */
  const halfScreenR = Math.max(W, H) * 0.52;
  const blastX = startX + shipW * 0.1;
  const blastY = startY + shipH * 0.62;

  const bubbleMaxR = Math.hypot(Math.max(blastX, W - blastX), Math.max(blastY, H - blastY)) * 1.06;
  const bubbleSize = Math.ceil(bubbleMaxR * 2);

  if (hasThemeSwitch && wipeEl) {
    const wipeBg = targetDark ? (onIntro ? "#0f0e0d" : "#141312") : (onIntro ? "#ede9e1" : "#f5f3ef");
    wipeEl.classList.toggle("on-intro", onIntro);
    wipeEl.style.width = bubbleSize + "px";
    wipeEl.style.height = bubbleSize + "px";
    wipeEl.style.left = (blastX - bubbleMaxR).toFixed(1) + "px";
    wipeEl.style.top = (blastY - bubbleMaxR).toFixed(1) + "px";
    wipeEl.style.background = wipeBg;
    wipeEl.style.transform = "scale3d(.001,.001,1)";
    wipeEl.style.opacity = "0";
    document.body.classList.add("wiping");
  }

  const rings = [];
  const puffs = [];
  const streaks = [];
  const sparks = [];
  let fired = false;
  let themeApplied = false;
  const chargeMs = 280;
  const flightMs = 880;
  const totalMs = chargeMs + flightMs + 380;
  const t0 = performance.now();
  let lastNow = t0;
  let trailAcc = 0;

  function spawnBlast(bx, by) {
    rings.push({ x: bx, y: by, r: 16, maxR: halfScreenR, a: 0.9, w: 8, delay: 0, dur: 740, fill: true });
    rings.push({ x: bx, y: by, r: 12, maxR: halfScreenR * 0.85, a: 0.72, w: 5, delay: 65, dur: 690, fill: false });
    rings.push({ x: bx, y: by, r: 8, maxR: halfScreenR * 0.66, a: 0.58, w: 2.8, delay: 130, dur: 620, dashed: true, fill: false });

    for (let i = 0; i < 32; i++) {
      const ang = (Math.PI * 0.76) + (Math.random() - 0.5) * 1.1;
      const spd = 210 + Math.random() * 680;
      puffs.push({
        x: bx + (Math.random() - 0.5) * 24,
        y: by + (Math.random() - 0.5) * 22,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 14 + Math.random() * 24,
        a: 0.82 + Math.random() * 0.16,
        grow: 34 + Math.random() * 34,
        cyan: Math.random() > 0.44
      });
    }
    for (let i = 0; i < 24; i++) {
      const ang = (Math.PI * 0.76) + (Math.random() - 0.5) * 0.7;
      const spd = 760 + Math.random() * 1000;
      streaks.push({
        x: bx, y: by,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        a: 0.92,
        w: 1.8 + Math.random() * 2.0
      });
    }
    for (let i = 0; i < 20; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = 280 + Math.random() * 640;
      sparks.push({
        x: bx, y: by,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        r: 1.6 + Math.random() * 2.2,
        a: 1
      });
    }
  }

  function step(now) {
    const dt = now - t0;
    const frameDt = Math.min(0.04, Math.max(0.004, (now - lastNow) / 1000));
    lastNow = now;
    const damp = Math.pow(0.025, frameDt);

    ctx.clearRect(0, 0, W, H);
    const isDark = hasThemeSwitch ? targetDark : (root.getAttribute("data-theme") === "dark");
    const cyanSpr = getCloudSprite(isDark ? "cyanDark" : "cyanLight");
    const smokeSpr = getCloudSprite(isDark ? "smokeDark" : "smokeLight");

    let sx = startX, sy = startY, rot = -18, op = 1, sc = 1.06;

    if (dt < chargeMs) {
      const p = dt / chargeMs;
      op = Math.min(1, p * 2.5);
      const vib = Math.sin(dt * 0.14) * 3.8 * p;
      sx = startX - shipW * 0.34 * (1 - p) + vib;
      sy = startY + shipH * 0.26 * (1 - p) + vib * 0.5;
      rot = -16 - p * 14;
      sc = 1.04 + p * 0.06;

      /* Lightweight sprite glow at stern while charging */
      const gx = sx + shipW * 0.08, gy = sy + shipH * 0.64;
      const gr = 24 + p * 42;
      ctx.globalAlpha = 0.85 * p;
      ctx.drawImage(cyanSpr, gx - gr, gy - gr, gr * 2, gr * 2);
      ctx.globalAlpha = 1;
    } else {
      if (!fired) {
        fired = true;
        shakeTarget.classList.add("burst-shake");
        setTimeout(() => shakeTarget.classList.remove("burst-shake"), 280);
        spawnBlast(blastX, blastY);
      }

      const ct = dt - chargeMs;
      const fp = Math.min(1, ct / flightMs);
      const ease = 1 - Math.pow(1 - fp, 3.2);
      sx = startX + (endX - startX) * ease;
      sy = startY + (endY - startY) * ease - Math.sin(fp * Math.PI) * (H * 0.15);
      rot = -28 - fp * 10;
      sc = 1.12 - fp * 0.28;
      op = fp > 0.84 ? Math.max(0, (1 - fp) / 0.16) : 1;

      /* Expanding bubble behind the Thousand Sunny's stern — strictly paced to the ship, zero DOM box-shadow lag */
      if (hasThemeSwitch && wipeEl) {
        const sternX = sx + shipW * 0.1;
        const sternY = sy + shipH * 0.62;
        const sternDist = Math.hypot(Math.max(0, sternX - blastX), Math.max(0, blastY - sternY));
        const bubbleScale = Math.min(1, Math.max(0.001, sternDist / bubbleMaxR));
        if (!themeApplied) {
          wipeEl.style.opacity = "1";
          wipeEl.style.transform = `scale3d(${bubbleScale.toFixed(4)},${bubbleScale.toFixed(4)},1)`;
          /* Lightweight GPU-fast bubble rim drawn directly on canvas */
          if (sternDist > 12) {
            const rimA = Math.max(0, 1 - fp * 0.55);
            ctx.strokeStyle = targetDark ? `rgba(56,189,248,${(rimA * 0.28).toFixed(3)})` : `rgba(251,191,36,${(rimA * 0.3).toFixed(3)})`;
            ctx.lineWidth = 10;
            ctx.beginPath();
            ctx.arc(blastX, blastY, sternDist, 0, Math.PI * 2);
            ctx.stroke();
            ctx.strokeStyle = targetDark ? `rgba(186,230,253,${(rimA * 0.85).toFixed(3)})` : `rgba(254,240,138,${(rimA * 0.88).toFixed(3)})`;
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.arc(blastX, blastY, sternDist, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        if (!themeApplied && (bubbleScale >= 0.995 || fp >= 0.96)) {
          themeApplied = true;
          applyTheme(targetDark, true);
          document.body.classList.remove("wiping");
          wipeEl.style.opacity = "0";
        }
      }

      /* Ignition flash bloom */
      if (ct < 240) {
        const fa = (1 - ct / 240) * 0.72;
        const fr = 110 + ct * 0.65;
        ctx.globalAlpha = fa;
        ctx.drawImage(cyanSpr, blastX - fr, blastY - fr, fr * 2, fr * 2);
        ctx.globalAlpha = 1;
      }

      /* Time-throttled smooth trail puffs behind the ship */
      trailAcc += frameDt;
      if (fp < 0.86 && trailAcc >= 0.022) {
        trailAcc = 0;
        puffs.push({
          x: sx + shipW * 0.08 * sc + (Math.random() - 0.5) * 8,
          y: sy + shipH * 0.62 * sc + (Math.random() - 0.5) * 8,
          vx: -240 - Math.random() * 200,
          vy: 140 + Math.random() * 140,
          r: (10 + Math.random() * 11) * sc,
          a: 0.68,
          grow: 32,
          cyan: Math.random() > 0.38
        });
      }
    }

    ship.style.opacity = op.toFixed(2);
    ship.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) rotate(${rot.toFixed(1)}deg) scale3d(${sc.toFixed(3)},${sc.toFixed(3)},1)`;

    /* Fast 2-pass shockwave rings (no expensive shadowBlur!) */
    for (let i = 0; i < rings.length; i++) {
      const rg = rings[i];
      const elapsed = dt - chargeMs - rg.delay;
      if (elapsed <= 0) continue;
      const prog = Math.min(1, elapsed / rg.dur);
      const easeOut = 1 - Math.pow(1 - prog, 2.7);
      const rad = rg.r + (rg.maxR - rg.r) * easeOut;
      const alpha = rg.a * Math.pow(1 - prog, 1.25);
      if (alpha <= 0.01) continue;

      if (rg.fill) {
        ctx.fillStyle = isDark ? `rgba(125,211,252,${(alpha * 0.1).toFixed(3)})` : `rgba(56,189,248,${(alpha * 0.09).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.save();
      if (rg.dashed) ctx.setLineDash([14, 10]);
      /* Soft outer halo pass */
      ctx.strokeStyle = isDark ? `rgba(125,211,252,${(alpha * 0.28).toFixed(3)})` : `rgba(14,165,233,${(alpha * 0.24).toFixed(3)})`;
      ctx.lineWidth = Math.max(2, rg.w * 2.4 * (1 - prog * 0.6));
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rad, 0, Math.PI * 2);
      ctx.stroke();
      /* Crisp core ring pass */
      ctx.strokeStyle = isDark ? `rgba(224,242,254,${alpha.toFixed(3)})` : `rgba(2,132,199,${(alpha * 0.85).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, rg.w * (1 - prog * 0.65));
      ctx.stroke();
      ctx.restore();
    }

    /* Draw supersonic streaks */
    ctx.lineCap = "round";
    for (let i = streaks.length - 1; i >= 0; i--) {
      const st = streaks[i];
      st.x += st.vx * frameDt; st.y += st.vy * frameDt;
      st.vx *= damp; st.vy *= damp;
      st.a -= frameDt * 1.85;
      if (st.a <= 0) { streaks.splice(i, 1); continue; }
      ctx.strokeStyle = isDark ? `rgba(224,242,254,${st.a.toFixed(3)})` : `rgba(2,132,199,${(st.a * 0.78).toFixed(3)})`;
      ctx.lineWidth = st.w;
      ctx.beginPath();
      ctx.moveTo(st.x, st.y);
      ctx.lineTo(st.x - st.vx * 0.036, st.y - st.vy * 0.036);
      ctx.stroke();
    }

    /* Fast GPU-blitted volumetric cloud puffs */
    for (let i = puffs.length - 1; i >= 0; i--) {
      const pf = puffs[i];
      pf.x += pf.vx * frameDt; pf.y += pf.vy * frameDt;
      pf.vx *= damp; pf.vy *= damp;
      pf.r += pf.grow * frameDt;
      pf.a -= frameDt * 1.15;
      if (pf.a <= 0) { puffs.splice(i, 1); continue; }
      ctx.globalAlpha = pf.a;
      ctx.drawImage(pf.cyan ? cyanSpr : smokeSpr, pf.x - pf.r, pf.y - pf.r, pf.r * 2, pf.r * 2);
    }
    ctx.globalAlpha = 1;

    /* Draw golden cola-energy sparks */
    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx * frameDt; sp.y += sp.vy * frameDt;
      sp.vx *= damp; sp.vy *= damp;
      sp.a -= frameDt * 1.9;
      if (sp.a <= 0) { sparks.splice(i, 1); continue; }
      ctx.fillStyle = `rgba(251,191,36,${sp.a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (dt < totalMs) {
      burstRafId = requestAnimationFrame(step);
    } else {
      burstRafId = null;
      ctx.clearRect(0, 0, W, H);
      ship.style.opacity = "0";
      if (hasThemeSwitch && !themeApplied) applyTheme(targetDark, true);
      if (wipeEl) {
        wipeEl.style.opacity = "0";
      }
      document.body.classList.remove("wiping");
      if (onDone) onDone();
    }
  }
  burstRafId = requestAnimationFrame(step);
}

/* Pre-decode Luffy image into GPU memory before Start is clicked for zero frame-1 stutter */
(function () {
  const img = $("quoteBgImg");
  if (img && typeof img.decode === "function") { img.decode().catch(() => {}); }
})();
stb.addEventListener("click", () => {
  if (stb.classList.contains("launching")) return;
  stb.blur();
  /* Unlock & pre-seek audio to 0:25 inside the Start click gesture */
  if (quoteAudioEl) {
    try {
      quoteAudioEl.muted = true;
      quoteAudioEl.currentTime = 25.0;
      const u = quoteAudioEl.play();
      if (u && typeof u.then === "function") {
        u.then(() => { quoteAudioEl.pause(); quoteAudioEl.currentTime = 25.0; if (!quoteAudioStopped) quoteAudioEl.muted = false; }).catch(() => {});
      }
    } catch (e) {}
  }
  stb.classList.add("launching");
  const f = $("flare");
  f.classList.remove("fl");
  void f.offsetWidth;
  f.classList.add("fl");
  stage.classList.add("hide-for-quote");
  setTimeout(() => {
    playCoupDeBurst(() => { playTypedQuote(); });
  }, 180);
});
