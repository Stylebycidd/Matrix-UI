/* =====================================================================
   CUSTOMIZE HERE  (edit this block, then use SETTINGS > RESET once
   so the new defaults load)
   ===================================================================== */

// Default look
const DEFAULT_SETTINGS = {
  theme: "dark",          // dark | light | signal | terminal | amber
  accent: "",             // "" = use theme accent, or e.g. "#ff2d2d"
  iconShape: "circle",    // circle | squircle | rounded | square | none
  iconStyle: "matrix",    // matrix | solid | accent | ring | bare | text
  iconSize: 60,           // 44 - 84
  columns: 4,             // 3 - 6
  clockStyle: "dots",     // dots | squares | thin
  clock24: true,
  labels: true,
  gridBg: true,           // faint dot grid wallpaper
  monoImages: true,       // custom photo icons in black & white
  showBattery: true
};

// Themes: add your own colours here
const THEMES = {
  dark:     { bg: "#000000", fg: "#ffffff", dim: "#3a3a3a", accent: "#ffffff" },
  light:    { bg: "#f2f2f0", fg: "#0a0a0a", dim: "#c4c4c0", accent: "#0a0a0a" },
  signal:   { bg: "#000000", fg: "#ffffff", dim: "#3a3a3a", accent: "#ff2a2a" },
  terminal: { bg: "#000000", fg: "#38ff7a", dim: "#12401f", accent: "#38ff7a" },
  amber:    { bg: "#0b0600", fg: "#ffb000", dim: "#41290a", accent: "#ffb000" }
};

// Your apps.  target = "pkg:com.package.name" (opens installed Android app),
// or "https://site", "tel:", "sms:", or any "intent:#Intent;...;end"
// glyph = 1-2 letters shown in the dot-matrix icon.  dock:true = bottom bar.
const DEFAULT_APPS = [
  { id: "phone",  name: "Phone",     glyph: "PH", target: "tel:",                      dock: true },
  { id: "msg",    name: "Messages",  glyph: "SM", target: "sms:",                      dock: true },
  { id: "cam",    name: "Camera",    glyph: "CM", target: "intent:#Intent;action=android.media.action.STILL_IMAGE_CAMERA;end", dock: true },
  { id: "chrome", name: "Chrome",    glyph: "C",  target: "pkg:com.android.chrome",    dock: true },
  { id: "wa",     name: "WhatsApp",  glyph: "W",  target: "pkg:com.whatsapp" },
  { id: "ig",     name: "Instagram", glyph: "IG", target: "pkg:com.instagram.android" },
  { id: "yt",     name: "YouTube",   glyph: "YT", target: "pkg:com.google.android.youtube" },
  { id: "gm",     name: "Gmail",     glyph: "GM", target: "pkg:com.google.android.gm" },
  { id: "maps",   name: "Maps",      glyph: "MP", target: "pkg:com.google.android.apps.maps" },
  { id: "photos", name: "Photos",    glyph: "PO", target: "pkg:com.google.android.apps.photos" },
  { id: "play",   name: "Play Store",glyph: "PS", target: "pkg:com.android.vending" },
  { id: "tg",     name: "Telegram",  glyph: "TG", target: "pkg:org.telegram.messenger" },
  { id: "spot",   name: "Spotify",   glyph: "SP", target: "pkg:com.spotify.music" },
  { id: "set",    name: "Settings",  glyph: "ST", target: "intent:#Intent;action=android.settings.SETTINGS;end" }
];

// "Quick fill" list inside the app editor
const PRESETS = [
  { n: "WhatsApp",  g: "W",  t: "pkg:com.whatsapp" },
  { n: "Instagram", g: "IG", t: "pkg:com.instagram.android" },
  { n: "YouTube",   g: "YT", t: "pkg:com.google.android.youtube" },
  { n: "Chrome",    g: "C",  t: "pkg:com.android.chrome" },
  { n: "Gmail",     g: "GM", t: "pkg:com.google.android.gm" },
  { n: "Maps",      g: "MP", t: "pkg:com.google.android.apps.maps" },
  { n: "Photos",    g: "PO", t: "pkg:com.google.android.apps.photos" },
  { n: "Play Store",g: "PS", t: "pkg:com.android.vending" },
  { n: "Telegram",  g: "TG", t: "pkg:org.telegram.messenger" },
  { n: "Spotify",   g: "SP", t: "pkg:com.spotify.music" },
  { n: "Snapchat",  g: "SC", t: "pkg:com.snapchat.android" },
  { n: "X",         g: "X",  t: "pkg:com.twitter.android" },
  { n: "Website",   g: "WW", t: "https://" }
];

/* ===================== END OF CUSTOMIZE BLOCK ===================== */


/* ---------- 5x7 dot-matrix font ---------- */
const FONT = {
  " ":"00000/00000/00000/00000/00000/00000/00000",
  "A":"01110/10001/10001/11111/10001/10001/10001","B":"11110/10001/10001/11110/10001/10001/11110",
  "C":"01110/10001/10000/10000/10000/10001/01110","D":"11110/10001/10001/10001/10001/10001/11110",
  "E":"11111/10000/10000/11110/10000/10000/11111","F":"11111/10000/10000/11110/10000/10000/10000",
  "G":"01110/10001/10000/10111/10001/10001/01111","H":"10001/10001/10001/11111/10001/10001/10001",
  "I":"01110/00100/00100/00100/00100/00100/01110","J":"00111/00010/00010/00010/00010/10010/01100",
  "K":"10001/10010/10100/11000/10100/10010/10001","L":"10000/10000/10000/10000/10000/10000/11111",
  "M":"10001/11011/10101/10101/10001/10001/10001","N":"10001/11001/10101/10011/10001/10001/10001",
  "O":"01110/10001/10001/10001/10001/10001/01110","P":"11110/10001/10001/11110/10000/10000/10000",
  "Q":"01110/10001/10001/10001/10101/10010/01101","R":"11110/10001/10001/11110/10100/10010/10001",
  "S":"01111/10000/10000/01110/00001/00001/11110","T":"11111/00100/00100/00100/00100/00100/00100",
  "U":"10001/10001/10001/10001/10001/10001/01110","V":"10001/10001/10001/10001/10001/01010/00100",
  "W":"10001/10001/10001/10101/10101/10101/01010","X":"10001/10001/01010/00100/01010/10001/10001",
  "Y":"10001/10001/01010/00100/00100/00100/00100","Z":"11111/00001/00010/00100/01000/10000/11111",
  "0":"01110/10001/10011/10101/11001/10001/01110","1":"00100/01100/00100/00100/00100/00100/01110",
  "2":"01110/10001/00001/00010/00100/01000/11111","3":"11110/00001/00001/01110/00001/00001/11110",
  "4":"00010/00110/01010/10010/11111/00010/00010","5":"11111/10000/11110/00001/00001/10001/01110",
  "6":"00110/01000/10000/11110/10001/10001/01110","7":"11111/00001/00010/00100/01000/01000/01000",
  "8":"01110/10001/10001/01110/10001/10001/01110","9":"01110/10001/10001/01111/00001/00010/01100",
  ":":"00000/00100/00100/00000/00100/00100/00000","+":"00000/00100/00100/11111/00100/00100/00000",
  "*":"00000/10101/01110/11111/01110/10101/00000","-":"00000/00000/00000/11111/00000/00000/00000",
  "#":"01010/11111/01010/01010/11111/01010/00000","@":"01110/10001/10111/10101/10111/10000/01110"
};

/* ---------- helpers ---------- */
const $ = id => document.getElementById(id);
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } };
const persist = () => { try { localStorage.setItem("ml_s", JSON.stringify(S)); localStorage.setItem("ml_a", JSON.stringify(APPS)); } catch (e) {} };

let S = Object.assign({}, DEFAULT_SETTINGS, load("ml_s", {}));
let APPS = load("ml_a", null) || DEFAULT_APPS.map(a => Object.assign({}, a));

function T() {
  const t = Object.assign({}, THEMES[S.theme] || THEMES.dark);
  if (S.accent) t.accent = S.accent;
  return t;
}

function applyTheme() {
  const t = T(), r = document.documentElement.style;
  r.setProperty("--bg", t.bg); r.setProperty("--fg", t.fg);
  r.setProperty("--dim", t.dim); r.setProperty("--accent", t.accent);
  document.body.classList.toggle("dots", !!S.gridBg);
  document.querySelector("meta[name=theme-color]").content = t.bg;
}

/* ---------- launching ---------- */
function launch(target) {
  if (!target) return;
  if (target.indexOf("pkg:") === 0) {
    location.href = "intent:#Intent;package=" + target.slice(4) + ";end";
  } else {
    location.href = target;
  }
}

/* ---------- drawing ---------- */
function dot(c, x, y, r, sq) {
  if (sq) c.fillRect(x - r, y - r, r * 2, r * 2);
  else { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
}

function glyphDots(c, text, x, y, w, h, o) {
  const chars = Array.from(String(text).toUpperCase()).slice(0, o.max || 2);
  if (!chars.length) return;
  const cols = chars.length * 5 + (chars.length - 1), rows = 7;
  const cell = Math.min(w / cols, h / rows);
  const ox = x + (w - cell * cols) / 2, oy = y + (h - cell * rows) / 2;
  chars.forEach((ch, i) => {
    const rs = (FONT[ch] || FONT[" "]).split("/");
    for (let r = 0; r < 7; r++) for (let q = 0; q < 5; q++) {
      const lit = rs[r][q] === "1";
      if (!lit && !o.unlit) continue;
      c.fillStyle = lit ? o.on : o.off;
      dot(c, ox + (i * 6 + q + 0.5) * cell, oy + (r + 0.5) * cell, cell * (lit ? o.k : o.k * 0.4), o.sq);
    }
  });
}

function rr(c, x, y, w, h, r) {
  c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}

function shapePath(c, s, shape) {
  const p = 1.5;
  c.beginPath();
  if (shape === "circle") c.arc(s / 2, s / 2, s / 2 - p, 0, 7);
  else if (shape === "square") c.rect(p, p, s - 2 * p, s - 2 * p);
  else if (shape === "rounded") rr(c, p, p, s - 2 * p, s - 2 * p, s * 0.18);
  else rr(c, p, p, s - 2 * p, s - 2 * p, s * 0.32); // squircle
}

function drawIcon(cv, app) {
  const t = T(), s = S.iconSize, d = window.devicePixelRatio || 1;
  cv.width = cv.height = Math.round(s * d);
  cv.style.width = cv.style.height = s + "px";
  const c = cv.getContext("2d");
  c.setTransform(d, 0, 0, d, 0, 0);
  c.clearRect(0, 0, s, s);

  const sh = S.iconShape, st = app.style || S.iconStyle;
  const inner = s * 0.62, pad = (s - inner) / 2;
  const stroke = (col, w) => { if (sh === "none") return; shapePath(c, s, sh); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
  const fill = col => { if (sh === "none") return false; shapePath(c, s, sh); c.fillStyle = col; c.fill(); return true; };

  if (app.img) {
    const im = new Image();
    im.onload = () => {
      c.save();
      shapePath(c, s, sh === "none" ? "squircle" : sh);
      c.clip();
      if (S.monoImages) c.filter = "grayscale(1) contrast(1.25)";
      c.drawImage(im, 0, 0, s, s);
      c.restore();
      stroke(t.dim, 1.5);
    };
    im.src = app.img;
    return;
  }

  const g = app.glyph || (app.name || "?").slice(0, 1);
  if (st === "solid") {
    const filled = fill(t.fg);
    glyphDots(c, g, pad, pad, inner, inner, { on: filled ? t.bg : t.fg, k: 0.42, sq: true });
  } else if (st === "accent") {
    const filled = fill(t.accent);
    glyphDots(c, g, pad, pad, inner, inner, { on: filled ? t.bg : t.accent, k: 0.4 });
  } else if (st === "ring") {
    stroke(t.fg, 2.5);
    glyphDots(c, g, pad, pad, inner, inner, { on: t.fg, k: 0.34 });
  } else if (st === "bare") {
    glyphDots(c, g, s * 0.08, s * 0.08, s * 0.84, s * 0.84, { on: t.fg, k: 0.4 });
  } else if (st === "text") {
    stroke(t.fg, 1.5);
    c.fillStyle = t.fg; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "bold " + Math.round(s * (g.length > 1 ? 0.32 : 0.44)) + "px 'Courier New',monospace";
    c.fillText(g.toUpperCase(), s / 2, s / 2 + 1);
  } else { // matrix
    stroke(t.dim, 1.5);
    glyphDots(c, g, pad, pad, inner, inner, { on: t.fg, off: t.dim, unlit: true, k: 0.36 });
  }
}

/* ---------- clock / date / battery ---------- */
function drawClock() {
  const t = T(), cv = $("clock"), d = window.devicePixelRatio || 1;
  const now = new Date();
  let h = now.getHours();
  if (!S.clock24) h = h % 12 || 12;
  const colon = now.getSeconds() % 2 === 0 ? ":" : " ";
  const str = String(h).padStart(2, "0") + colon + String(now.getMinutes()).padStart(2, "0");
  const w = Math.min(window.innerWidth - 48, 380), cell = w / 29, hh = cell * 7;
  cv.width = Math.round(w * d); cv.height = Math.round(hh * d);
  cv.style.width = w + "px"; cv.style.height = hh + "px";
  const c = cv.getContext("2d");
  c.setTransform(d, 0, 0, d, 0, 0);
  const style = S.clockStyle;
  glyphDots(c, str, 0, 0, w, hh, {
    max: 5, on: t.fg, off: t.dim, unlit: true,
    k: style === "thin" ? 0.2 : style === "squares" ? 0.42 : 0.4,
    sq: style === "squares"
  });
  $("date").textContent = now.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" })
    .replace(/,/g, "").toUpperCase();
}

let batInfo = null;
function drawBattery() {
  const el = $("bat");
  if (!S.showBattery || !batInfo) { el.textContent = ""; return; }
  const p = Math.round(batInfo.level * 100), n = Math.round(p / 10);
  el.textContent = "BAT " + "\u25CF".repeat(n) + "\u25CB".repeat(10 - n) + " " + p + "%" + (batInfo.charging ? " +" : "");
}
if (navigator.getBattery) {
  navigator.getBattery().then(b => {
    batInfo = b; drawBattery();
    b.addEventListener("levelchange", drawBattery);
    b.addEventListener("chargingchange", drawBattery);
  }).catch(() => {});
}

/* ---------- home screen ---------- */
let query = "";

function appButton(app, inDock) {
  const b = document.createElement("button");
  b.className = "app";
  const cv = document.createElement("canvas");
  drawIcon(cv, app);
  b.appendChild(cv);
  if (S.labels && !inDock) {
    const l = document.createElement("span");
    l.textContent = app.name;
    b.appendChild(l);
  }
  let timer = null, fired = false;
  b.addEventListener("pointerdown", () => {
    fired = false;
    timer = setTimeout(() => { fired = true; if (navigator.vibrate) navigator.vibrate(15); openEditor(app.id); }, 450);
  });
  const stop = () => clearTimeout(timer);
  b.addEventListener("pointerup", stop);
  b.addEventListener("pointerleave", stop);
  b.addEventListener("pointercancel", stop);
  b.addEventListener("contextmenu", e => e.preventDefault());
  b.addEventListener("click", () => { if (!fired) launch(app.target); });
  return b;
}

function visibleApps() {
  const q = query.trim().toLowerCase();
  return APPS.filter(a => !q || a.name.toLowerCase().indexOf(q) !== -1);
}

function renderGrid() {
  const g = $("grid");
  g.innerHTML = "";
  g.style.gridTemplateColumns = "repeat(" + S.columns + ",1fr)";
  visibleApps().forEach(a => g.appendChild(appButton(a, false)));
}

function renderDock() {
  const d = $("dock");
  d.innerHTML = "";
  APPS.filter(a => a.dock).slice(0, 5).forEach(a => d.appendChild(appButton(a, true)));
}

function refresh() {
  applyTheme(); renderGrid(); renderDock(); drawClock(); drawBattery();
}

$("q").addEventListener("input", e => { query = e.target.value; renderGrid(); });
$("q").addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const v = visibleApps();
  if (v.length === 1) launch(v[0].target);
  else if (!v.length && query.trim()) launch("https://www.google.com/search?q=" + encodeURIComponent(query.trim()));
});

/* ---------- sheets ---------- */
function openSheet(id) { $("shade").classList.add("show"); $(id).classList.add("open"); }
function closeSheets() {
  $("shade").classList.remove("show");
  document.querySelectorAll(".sheet").forEach(s => s.classList.remove("open"));
}
$("shade").addEventListener("click", closeSheets);

/* ---------- settings ---------- */
const themeSel = $("s_theme");
Object.keys(THEMES).forEach(k => {
  const o = document.createElement("option");
  o.value = k; o.textContent = k.charAt(0).toUpperCase() + k.slice(1);
  themeSel.appendChild(o);
});

function bindSettings() {
  document.querySelectorAll("[data-set]").forEach(el => {
    const k = el.dataset.set;
    if (el.type === "checkbox") el.checked = !!S[k];
    else if (k === "accent") el.value = S.accent || (T().accent.length === 7 ? T().accent : "#ffffff");
    else el.value = S[k];
  });
}
document.querySelectorAll("[data-set]").forEach(el => {
  el.addEventListener("input", () => {
    const k = el.dataset.set;
    S[k] = el.type === "checkbox" ? el.checked : el.type === "range" ? +el.value : el.value;
    persist(); refresh();
  });
});
$("accent_reset").addEventListener("click", () => { S.accent = ""; persist(); refresh(); bindSettings(); });
$("gear").addEventListener("click", () => { bindSettings(); openSheet("settings"); });
$("b_close").addEventListener("click", closeSheets);
$("b_reset").addEventListener("click", () => {
  if (!confirm("Reset all settings and apps to the defaults in launcher.js?")) return;
  S = Object.assign({}, DEFAULT_SETTINGS);
  APPS = DEFAULT_APPS.map(a => Object.assign({}, a));
  persist(); refresh(); bindSettings();
});
$("b_export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify({ settings: S, apps: APPS })], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "launcher-backup.json"; a.click();
});
$("b_import").addEventListener("click", () => $("importfile").click());
$("importfile").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result);
      if (j.settings) S = Object.assign({}, DEFAULT_SETTINGS, j.settings);
      if (j.apps) APPS = j.apps;
      persist(); refresh(); bindSettings();
    } catch (err) { alert("Not a valid backup file"); }
  };
  r.readAsText(f);
});

/* ---------- app editor ---------- */
let ed = null;
const presetSel = $("e_preset");
presetSel.innerHTML = '<option value="">Choose...</option>' +
  PRESETS.map((p, i) => '<option value="' + i + '">' + p.n + "</option>").join("");

function editorPreview() { drawIcon($("e_prev"), ed); }

function openEditor(id) {
  const a = id ? APPS.find(x => x.id === id) : { id: "", name: "", glyph: "", target: "", dock: false };
  if (!a) return;
  ed = Object.assign({}, a);
  $("e_title").textContent = id ? "EDIT APP" : "NEW APP";
  $("e_name").value = ed.name; $("e_glyph").value = ed.glyph || "";
  $("e_target").value = ed.target; $("e_dock").checked = !!ed.dock;
  $("e_style").value = ed.style || ""; presetSel.value = "";
  $("e_delete").style.display = id ? "" : "none";
  editorPreview();
  openSheet("editor");
}
$("plus").addEventListener("click", () => openEditor(null));

presetSel.addEventListener("change", () => {
  const p = PRESETS[+presetSel.value]; if (!p) return;
  ed.name = p.n; ed.glyph = p.g; ed.target = p.t;
  $("e_name").value = p.n; $("e_glyph").value = p.g; $("e_target").value = p.t;
  editorPreview();
});
$("e_name").addEventListener("input", e => { ed.name = e.target.value; editorPreview(); });
$("e_glyph").addEventListener("input", e => { ed.glyph = e.target.value; editorPreview(); });
$("e_target").addEventListener("input", e => { ed.target = e.target.value.trim(); });
$("e_dock").addEventListener("change", e => { ed.dock = e.target.checked; });
$("e_style").addEventListener("change", e => { ed.style = e.target.value; editorPreview(); });
$("e_pick").addEventListener("click", () => $("e_img").click());
$("e_clearimg").addEventListener("click", () => { delete ed.img; editorPreview(); });
$("e_img").addEventListener("change", e => {
  const f = e.target.files[0]; if (!f) return;
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const cv = document.createElement("canvas"); cv.width = cv.height = 128;
      const m = Math.min(im.width, im.height);
      cv.getContext("2d").drawImage(im, (im.width - m) / 2, (im.height - m) / 2, m, m, 0, 0, 128, 128);
      ed.img = cv.toDataURL("image/png");
      editorPreview();
    };
    im.src = r.result;
  };
  r.readAsDataURL(f);
  e.target.value = "";
});

function moveApp(dir) {
  const i = APPS.findIndex(x => x.id === ed.id);
  const j = i + dir;
  if (i < 0 || j < 0 || j >= APPS.length) return;
  const tmp = APPS[i]; APPS[i] = APPS[j]; APPS[j] = tmp;
  persist(); renderGrid(); renderDock();
}
$("e_left").addEventListener("click", () => moveApp(-1));
$("e_right").addEventListener("click", () => moveApp(1));
$("e_cancel").addEventListener("click", closeSheets);
$("e_delete").addEventListener("click", () => {
  if (!confirm("Delete " + ed.name + "?")) return;
  APPS = APPS.filter(x => x.id !== ed.id);
  persist(); refresh(); closeSheets();
});
$("e_save").addEventListener("click", () => {
  if (!ed.name.trim()) { alert("Give the app a name"); return; }
  const old = APPS.find(x => x.id === ed.id);
  if (ed.dock && !(old && old.dock) && APPS.filter(a => a.dock).length >= 5) {
    alert("The dock holds 5 apps. Un-pin one first."); return;
  }
  if (!ed.glyph) ed.glyph = ed.name.slice(0, 1);
  if (!ed.style) delete ed.style;
  if (!ed.id) { ed.id = "a" + Date.now(); APPS.push(ed); }
  else APPS[APPS.findIndex(x => x.id === ed.id)] = ed;
  persist(); refresh(); closeSheets();
});

/* ---------- start ---------- */
refresh();
setInterval(drawClock, 1000);
window.addEventListener("resize", refresh);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
