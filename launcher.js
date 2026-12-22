/* =====================================================================
   MATRIX OS  -  CUSTOMIZE BLOCK
   Edit anything here, then open Settings > SYSTEM > RESET once so the
   new defaults load.
   ===================================================================== */

const DEFAULT_SETTINGS = {
  theme: "dark",        // dark | light | signal | terminal | amber | ice | violet
  accent: "",           // "" = theme accent, or e.g. "#ff2d2d"
  font: "mono",         // see FONTS below (or "custom")
  fontScale: 1, spacing: 0.12, upper: true,
  iconShape: "circle",  // circle | squircle | rounded | square | none
  iconStyle: "matrix",  // matrix | solid | accent | ring | glow | pixel | bare | text
  iconSize: 58, labels: true, monoImages: true,
  cols: 4, rows: 5,
  clockStyle: "dots",   // dots | squares | thin
  clock24: true, showBattery: true, showSearch: true,
  wall: "rain",         // none | rain | dots | stars | grid | ripple | image
  wallInt: 0.6, wallSpeed: 1, wallDensity: 1,
  texture: "grain",     // none | grain | scan | dots | grid | hatch | halftone | vignette | crt
  texAmount: 0.35, texAnim: false,
  speed: 1, launchFx: "ripple", boot: true, glass: true,
  navStyle: "pill",     // pill | buttons
  lockStart: false, haptics: true, sounds: true,
  bri: 1, vol: 0.5
};

const THEMES = {
  dark:     { bg: "#000000", fg: "#ffffff", dim: "#3a3a3a", accent: "#ffffff" },
  light:    { bg: "#f2f2f0", fg: "#0a0a0a", dim: "#c4c4c0", accent: "#0a0a0a" },
  signal:   { bg: "#000000", fg: "#ffffff", dim: "#3a3a3a", accent: "#ff2a2a" },
  terminal: { bg: "#000000", fg: "#38ff7a", dim: "#12401f", accent: "#38ff7a" },
  amber:    { bg: "#0b0600", fg: "#ffb000", dim: "#41290a", accent: "#ffb000" },
  ice:      { bg: "#050b14", fg: "#cfe8ff", dim: "#1c3550", accent: "#4da3ff" },
  violet:   { bg: "#07040f", fg: "#e9e0ff", dim: "#2d2250", accent: "#9b6bff" }
};

// System fonts only, so everything works offline. Add a custom font file in Settings.
const FONTS = {
  mono:      ["Mono (Courier)",   '"Courier New", ui-monospace, monospace'],
  sysmono:   ["Mono (System)",    'ui-monospace, "SF Mono", Menlo, Consolas, monospace'],
  sans:      ["Sans",             'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'],
  condensed: ["Condensed",        '"Arial Narrow", "Roboto Condensed", sans-serif-condensed, sans-serif'],
  rounded:   ["Rounded",          'ui-rounded, "Trebuchet MS", "Varela Round", sans-serif'],
  serif:     ["Serif",            'Georgia, "Times New Roman", serif'],
  hand:      ["Handwritten",      '"Comic Sans MS", "Chalkboard SE", cursive']
};

// target: "app:calc" built-in | "https://..." (opens the app if Android has an app link for it)
//         "pkg:com.package.name" or "intent:#Intent;...;end" (works only on some phones)
//         "tel:" "sms:" "mailto:" etc.
// home:false = only in the drawer.  dock:true = bottom bar (max 5).
const DEFAULT_APPS = [
  { id: "phone",  name: "Phone",     glyph: "PH", target: "tel:",    dock: true },
  { id: "msg",    name: "Messages",  glyph: "SM", target: "sms:",    dock: true },
  { id: "web",    name: "Browser",   glyph: "WW", target: "https://www.google.com/", dock: true },
  { id: "cam",    name: "Camera",    glyph: "CM", target: "intent:#Intent;action=android.media.action.IMAGE_CAPTURE;end", dock: true },
  { id: "calc",   name: "Calc",      glyph: "CA", target: "app:calc" },
  { id: "clock",  name: "Clock",     glyph: "CK", target: "app:clock" },
  { id: "notes",  name: "Notes",     glyph: "NT", target: "app:notes" },
  { id: "matrix", name: "Matrix",    glyph: "MX", target: "app:settings" },
  { id: "wa",     name: "WhatsApp",  glyph: "W",  target: "https://wa.me/" },
  { id: "ig",     name: "Instagram", glyph: "IG", target: "https://www.instagram.com/" },
  { id: "yt",     name: "YouTube",   glyph: "YT", target: "https://www.youtube.com/" },
  { id: "gm",     name: "Gmail",     glyph: "GM", target: "mailto:" },
  { id: "maps",   name: "Maps",      glyph: "MP", target: "https://maps.google.com/" },
  { id: "photos", name: "Photos",    glyph: "PO", target: "https://photos.google.com/" },
  { id: "play",   name: "Play Store",glyph: "PS", target: "https://play.google.com/store" },
  { id: "tg",     name: "Telegram",  glyph: "TG", target: "https://t.me/" },
  { id: "spot",   name: "Spotify",   glyph: "SP", target: "https://open.spotify.com/" },
  { id: "sys",    name: "System",    glyph: "SY", target: "intent:#Intent;action=android.settings.SETTINGS;end" },
  { id: "drive",  name: "Drive",     glyph: "DR", target: "https://drive.google.com/", home: false },
  { id: "cal",    name: "Calendar",  glyph: "CL", target: "https://calendar.google.com/", home: false },
  { id: "trans",  name: "Translate", glyph: "TR", target: "https://translate.google.com/", home: false }
];

// "Quick fill" list in the app editor
const PRESETS = [
  { n: "WhatsApp",  g: "W",  t: "https://wa.me/" },
  { n: "Instagram", g: "IG", t: "https://www.instagram.com/" },
  { n: "YouTube",   g: "YT", t: "https://www.youtube.com/" },
  { n: "Telegram",  g: "TG", t: "https://t.me/" },
  { n: "Spotify",   g: "SP", t: "https://open.spotify.com/" },
  { n: "Snapchat",  g: "SC", t: "https://www.snapchat.com/" },
  { n: "X",         g: "X",  t: "https://x.com/" },
  { n: "Facebook",  g: "FB", t: "https://www.facebook.com/" },
  { n: "Maps",      g: "MP", t: "https://maps.google.com/" },
  { n: "Gmail",     g: "GM", t: "mailto:" },
  { n: "Calculator",g: "CA", t: "app:calc" },
  { n: "Website",   g: "WW", t: "https://" }
];

const BUILTIN = { calc: "CALCULATOR", clock: "CLOCK", notes: "NOTES" };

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
  ".":"00000/00000/00000/00000/00000/01100/01100","%":"11001/11010/00010/00100/01000/01011/10011",
  "#":"01010/11111/01010/01010/11111/01010/00000","@":"01110/10001/10111/10101/10111/10000/01110"
};

/* ---------- helpers & state ---------- */
const $ = id => document.getElementById(id);
function load(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
function save(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast("STORAGE FULL"); return false; } }
function persist() { save("mo_s", S); save("mo_a", APPS); }
function persistN() { save("mo_n", NOTIFS); }
function hexRgb(h) {
  h = String(h || "#000").replace("#", "");
  if (h.length === 3) h = h.split("").map(x => x + x).join("");
  const n = parseInt(h, 16) || 0;
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].join(",");
}
const dpr = () => Math.min(window.devicePixelRatio || 1, 2);

let S = Object.assign({}, DEFAULT_SETTINGS, load("mo_s", {}));
let APPS = load("mo_a", null) || DEFAULT_APPS.map(a => Object.assign({}, a));
let NOTIFS = load("mo_n", null) || [{ t: "WELCOME", m: "Swipe up for apps. Pull down from the top right for the control centre, top left for notifications.", ts: Date.now() }];
let TH = {};
function T() {
  const t = Object.assign({}, THEMES[S.theme] || THEMES.dark);
  if (S.accent) t.accent = S.accent;
  return t;
}

/* ---------- theme / font / texture ---------- */
let customFontOK = false;
function applyTheme() {
  const t = T(), r = document.documentElement.style;
  TH = { bg: t.bg, fg: t.fg, dim: t.dim, accent: t.accent, bgr: hexRgb(t.bg), fgr: hexRgb(t.fg), accr: hexRgb(t.accent) };
  r.setProperty("--bg", t.bg); r.setProperty("--fg", t.fg); r.setProperty("--dim", t.dim);
  r.setProperty("--accent", t.accent); r.setProperty("--bg-rgb", TH.bgr); r.setProperty("--fg-rgb", TH.fgr);
  document.querySelector("meta[name=theme-color]").content = t.bg;
  document.body.classList.toggle("noglass", !S.glass);
}
function applyFont() {
  const r = document.documentElement.style;
  const fam = (S.font === "custom" && customFontOK) ? "MOCustom, monospace" : (FONTS[S.font] || FONTS.mono)[1];
  r.setProperty("--font", fam);
  r.setProperty("--fs", S.fontScale);
  r.setProperty("--ls", S.spacing + "em");
  r.setProperty("--tcase", S.upper ? "uppercase" : "none");
  r.setProperty("--dur", (0.28 / Math.max(0.2, S.speed)).toFixed(3) + "s");
}
function loadCustomFont() {
  const d = load("mo_font", null);
  if (!d) return;
  try {
    const ff = new FontFace("MOCustom", "url(" + d + ")");
    ff.load().then(f => { document.fonts.add(f); customFontOK = true; applyFont(); redrawAll(); }).catch(() => {});
  } catch (e) {}
}
const grainCache = {};
function grainURL(rgb) {
  if (grainCache[rgb]) return grainCache[rgb];
  const c = document.createElement("canvas"); c.width = c.height = 128;
  const x = c.getContext("2d"), im = x.createImageData(128, 128), p = rgb.split(",").map(Number);
  for (let i = 0; i < im.data.length; i += 4) {
    im.data[i] = p[0]; im.data[i + 1] = p[1]; im.data[i + 2] = p[2];
    im.data[i + 3] = Math.random() < 0.5 ? 0 : Math.random() * 90;
  }
  x.putImageData(im, 0, 0);
  return (grainCache[rgb] = c.toDataURL());
}
function applyTexture() {
  const el = $("tex"), k = S.texture, f = TH.fgr;
  const c = a => "rgba(" + f + "," + a + ")";
  let img = "none", size = "auto";
  if (k === "grain") { img = "url(" + grainURL(f) + ")"; size = "128px 128px"; }
  else if (k === "scan") { img = "repeating-linear-gradient(0deg," + c(0.22) + " 0 1px,transparent 1px 3px)"; }
  else if (k === "dots") { img = "radial-gradient(" + c(0.6) + " 1px,transparent 1.5px)"; size = "10px 10px"; }
  else if (k === "grid") { img = "linear-gradient(" + c(0.22) + " 1px,transparent 1px),linear-gradient(90deg," + c(0.22) + " 1px,transparent 1px)"; size = "24px 24px"; }
  else if (k === "hatch") { img = "repeating-linear-gradient(45deg," + c(0.22) + " 0 1px,transparent 1px 6px)"; }
  else if (k === "halftone") { img = "radial-gradient(circle," + c(0.55) + " 0 1.7px,transparent 2.2px),radial-gradient(circle," + c(0.55) + " 0 1.7px,transparent 2.2px)"; size = "10px 10px,10px 10px"; }
  else if (k === "vignette") { img = "radial-gradient(ellipse at center,transparent 35%,rgba(0,0,0,.9) 100%)"; }
  else if (k === "crt") { img = "repeating-linear-gradient(0deg," + c(0.2) + " 0 1px,transparent 1px 3px),radial-gradient(ellipse at center,transparent 45%,rgba(0,0,0,.85) 100%)"; }
  el.style.backgroundImage = img;
  el.style.backgroundSize = size;
  el.style.backgroundPosition = k === "halftone" ? "0 0,5px 5px" : "0 0";
  el.style.opacity = k === "none" ? 0 : S.texAmount;
  el.className = (S.texAnim && k === "grain") ? "tex-anim" : "";
}
function applyBri() { $("dim").style.opacity = ((1 - S.bri) * 0.85).toFixed(3); }

/* ---------- dot drawing ---------- */
function dot(c, x, y, r, sq) {
  if (sq) c.fillRect(x - r, y - r, r * 2, r * 2);
  else { c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); }
}
function glyphDots(c, text, x, y, w, h, o) {
  const chars = Array.from(String(text).toUpperCase()).slice(0, o.max || 2);
  if (!chars.length) return;
  const cols = chars.length * 6 - 1, rows = 7;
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
function clockOpts() {
  const st = S.clockStyle;
  return { on: TH.fg, off: TH.dim, unlit: true, k: st === "thin" ? 0.2 : st === "squares" ? 0.42 : 0.4, sq: st === "squares" };
}
// draws text as a dot-matrix line; minCols keeps the dot size steady for short strings
function dotText(cv, str, w, o) {
  o = o || {};
  const n = Array.from(str).length, cols = Math.max(n * 6 - 1, o.minCols || 0);
  const cell = w / cols, h = cell * 7, d = dpr();
  cv.width = Math.round(w * d); cv.height = Math.round(h * d);
  cv.style.width = w + "px"; cv.style.height = h + "px";
  const c = cv.getContext("2d");
  c.setTransform(d, 0, 0, d, 0, 0);
  const tw = cell * (n * 6 - 1);
  glyphDots(c, str, o.right ? w - tw : (w - tw) / 2, 0, tw, h, Object.assign({ max: n }, o.o || clockOpts()));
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
  else rr(c, p, p, s - 2 * p, s - 2 * p, s * 0.32);
}

/* ---------- app icons ---------- */
function drawIcon(cv, app, size) {
  const s = size || S.iconSize, d = dpr(), sh = S.iconShape, st = app.style || S.iconStyle;
  cv.width = cv.height = Math.round(s * d);
  cv.style.width = cv.style.height = s + "px";
  const c = cv.getContext("2d");
  c.setTransform(d, 0, 0, d, 0, 0);
  const inner = s * 0.62, pad = (s - inner) / 2;
  const stroke = (col, w) => { if (sh === "none") return; shapePath(c, s, sh); c.strokeStyle = col; c.lineWidth = w; c.stroke(); };
  const fill = col => { if (sh === "none") return false; shapePath(c, s, sh); c.fillStyle = col; c.fill(); return true; };
  if (app.img) {
    const im = new Image();
    im.onload = () => {
      c.save(); shapePath(c, s, sh === "none" ? "squircle" : sh); c.clip();
      if (S.monoImages) c.filter = "grayscale(1) contrast(1.25)";
      c.drawImage(im, 0, 0, s, s); c.restore(); stroke(TH.dim, 1.5);
    };
    im.src = app.img;
    return;
  }
  const g = app.glyph || (app.name || "?").slice(0, 1);
  if (st === "solid") {
    const f = fill(TH.fg); glyphDots(c, g, pad, pad, inner, inner, { on: f ? TH.bg : TH.fg, k: 0.42, sq: true });
  } else if (st === "accent") {
    const f = fill(TH.accent); glyphDots(c, g, pad, pad, inner, inner, { on: f ? TH.bg : TH.accent, k: 0.4 });
  } else if (st === "ring") {
    stroke(TH.fg, 2.5); glyphDots(c, g, pad, pad, inner, inner, { on: TH.fg, k: 0.34 });
  } else if (st === "glow") {
    c.shadowColor = TH.accent; c.shadowBlur = s * 0.16;
    stroke(TH.accent, 1.8); glyphDots(c, g, pad, pad, inner, inner, { on: TH.accent, k: 0.38 });
  } else if (st === "pixel") {
    stroke(TH.dim, 1.5); glyphDots(c, g, pad, pad, inner, inner, { on: TH.fg, off: TH.dim, unlit: true, k: 0.44, sq: true });
  } else if (st === "bare") {
    glyphDots(c, g, s * 0.08, s * 0.08, s * 0.84, s * 0.84, { on: TH.fg, k: 0.4 });
  } else if (st === "text") {
    stroke(TH.fg, 1.5); c.fillStyle = TH.fg; c.textAlign = "center"; c.textBaseline = "middle";
    c.font = "bold " + Math.round(s * (g.length > 1 ? 0.32 : 0.44)) + "px " + (getComputedStyle(document.body).fontFamily || "monospace");
    c.fillText(g.toUpperCase(), s / 2, s / 2 + 1);
  } else {
    stroke(TH.dim, 1.5); glyphDots(c, g, pad, pad, inner, inner, { on: TH.fg, off: TH.dim, unlit: true, k: 0.36 });
  }
}

/* ---------- live wallpapers ---------- */
const wc = $("wall"), wx = wc.getContext("2d");
let WW = 0, WH = 0, wraf = 0, wlast = 0, wst = null, wimg = null;

const WALLS = {
  none: { label: "Plain" },
  rain: {
    label: "Code rain",
    init() {
      const cw = 15, n = Math.ceil(WW / cw);
      return { cw, cols: Array.from({ length: n }, () => ({ y: Math.random() * WH, v: 60 + Math.random() * 140 })) };
    },
    draw(c, t, dt, st) {
      c.fillStyle = "rgba(" + TH.bgr + ",0.14)"; c.fillRect(0, 0, WW, WH);
      c.font = "13px monospace"; c.textAlign = "center";
      const chars = "01ABCDEFXYZ+*#:";
      st.cols.forEach((col, i) => {
        col.y += col.v * dt * S.wallSpeed;
        if (col.y > WH + 20) { col.y = -10; col.v = 60 + Math.random() * 140; }
        if (Math.random() > S.wallDensity * 0.55 + 0.25) return;
        c.fillStyle = "rgba(" + TH.fgr + "," + S.wallInt + ")";
        c.fillText(chars[(Math.random() * chars.length) | 0], i * st.cw + st.cw / 2, col.y);
      });
    },
    clear: false
  },
  dots: {
    label: "Dot wave",
    draw(c, t) {
      const gap = 24 / S.wallDensity;
      c.fillStyle = "rgba(" + TH.fgr + "," + S.wallInt * 0.5 + ")";
      for (let y = gap / 2; y < WH; y += gap) for (let x = gap / 2; x < WW; x += gap) {
        const v = Math.sin(x * 0.018 + t * S.wallSpeed * 1.4) + Math.cos(y * 0.014 - t * S.wallSpeed);
        dot(c, x, y, Math.max(0.4, 1.6 + v * 1.4), false);
      }
    }
  },
  stars: {
    label: "Warp stars",
    init() { return { s: Array.from({ length: Math.round(140 * S.wallDensity) }, () => ({ a: Math.random() * 6.28, r: Math.random(), v: 0.1 + Math.random() * 0.3 })) }; },
    draw(c, t, dt, st) {
      const cx = WW / 2, cy = WH / 2, m = Math.hypot(cx, cy);
      st.s.forEach(p => {
        p.r += p.v * dt * S.wallSpeed * (0.3 + p.r * 1.6);
        if (p.r > 1) { p.r = 0.02; p.a = Math.random() * 6.28; }
        c.fillStyle = "rgba(" + TH.fgr + "," + Math.min(1, p.r * 1.5) * S.wallInt + ")";
        dot(c, cx + Math.cos(p.a) * p.r * m, cy + Math.sin(p.a) * p.r * m, 0.5 + p.r * 2, false);
      });
    }
  },
  grid: {
    label: "Perspective grid",
    draw(c, t) {
      const hz = WH * 0.42, cx = WW / 2;
      c.strokeStyle = "rgba(" + TH.fgr + "," + S.wallInt * 0.8 + ")"; c.lineWidth = 1;
      const rows = Math.round(14 * S.wallDensity), off = (t * S.wallSpeed * 0.6) % 1;
      c.beginPath();
      for (let i = 0; i < rows; i++) {
        const p = Math.pow((i + off) / rows, 2.2), y = hz + p * (WH - hz);
        c.moveTo(0, y); c.lineTo(WW, y);
      }
      const cols = Math.round(16 * S.wallDensity);
      for (let i = -cols; i <= cols; i++) { c.moveTo(cx + i * 4, hz); c.lineTo(cx + i * (WW / cols) * 1.1, WH); }
      c.stroke();
      c.fillStyle = "rgba(" + TH.fgr + "," + S.wallInt * 0.3 + ")";
      dot(c, cx, hz - 60, 34, false);
    }
  },
  ripple: {
    label: "Dot ripples",
    draw(c, t) {
      const cx = WW / 2, cy = WH * 0.42, max = Math.hypot(WW, WH) * 0.6, n = Math.round(7 * S.wallDensity);
      for (let k = 0; k < n; k++) {
        const r = ((t * S.wallSpeed * 45 + k * (max / n)) % max), a = (1 - r / max) * S.wallInt;
        c.fillStyle = "rgba(" + TH.fgr + "," + a + ")";
        const cnt = Math.max(8, Math.round(r * 0.35));
        for (let i = 0; i < cnt; i++) {
          const an = (i / cnt) * 6.283 + k * 0.4;
          dot(c, cx + Math.cos(an) * r, cy + Math.sin(an) * r, 1.4, false);
        }
      }
    }
  },
  image: { label: "My photo" }
};

function sizeWall() {
  const d = dpr(); WW = innerWidth; WH = innerHeight;
  wc.width = Math.round(WW * d); wc.height = Math.round(WH * d);
  wx.setTransform(d, 0, 0, d, 0, 0);
  initWall();
}
function paintStatic() {
  wx.fillStyle = TH.bg; wx.fillRect(0, 0, WW, WH);
  if (S.wall === "image" && wimg) {
    const k = Math.max(WW / wimg.width, WH / wimg.height), w = wimg.width * k, h = wimg.height * k;
    wx.save();
    if (S.monoImages) wx.filter = "grayscale(1) contrast(1.15)";
    wx.globalAlpha = S.wallInt;
    wx.drawImage(wimg, (WW - w) / 2, (WH - h) / 2, w, h);
    wx.restore();
  }
}
function initWall() {
  cancelAnimationFrame(wraf);
  const w = WALLS[S.wall] || WALLS.none;
  wst = w.init ? w.init() : null;
  paintStatic();
  if (S.wall === "image" && !wimg) loadWallImage();
  if (!w.draw) return;
  wlast = performance.now();
  const loop = now => {
    wraf = requestAnimationFrame(loop);
    if (document.hidden || now - wlast < 33) return;
    const dt = Math.min(0.1, (now - wlast) / 1000); wlast = now;
    if (w.clear !== false) { wx.fillStyle = TH.bg; wx.fillRect(0, 0, WW, WH); }
    w.draw(wx, now / 1000, dt, wst);
  };
  wraf = requestAnimationFrame(loop);
}
function loadWallImage() {
  const d = load("mo_wall", null);
  if (!d) return;
  const im = new Image();
  im.onload = () => { wimg = im; if (S.wall === "image") paintStatic(); };
  im.src = d;
}
function pickWallImage(file) {
  const r = new FileReader();
  r.onload = () => {
    const im = new Image();
    im.onload = () => {
      const k = Math.min(1, 1100 / Math.max(im.width, im.height)), cv = document.createElement("canvas");
      cv.width = Math.round(im.width * k); cv.height = Math.round(im.height * k);
      cv.getContext("2d").drawImage(im, 0, 0, cv.width, cv.height);
      if (save("mo_wall", cv.toDataURL("image/jpeg", 0.72))) {
        wimg = null; S.wall = "image"; persist(); loadWallImage(); applyAll(); toast("WALLPAPER SET");
      }
    };
    im.src = r.result;
  };
  r.readAsDataURL(file);
}

/* ---------- launching ---------- */
function runTarget(t, name) {
  if (!t) { toast("NO TARGET SET"); return; }
  if (t.indexOf("app:") === 0) { openBuiltin(t.slice(4)); return; }
  toast("OPENING " + name);
  if (t.indexOf("pkg:") === 0) location.href = "intent:#Intent;package=" + t.slice(4) + ";end";
  else location.href = t;
}
function launchApp(app, ev, cv) {
  tick(1500); haptic(8);
  const fx = S.launchFx;
  if (fx === "ripple" && ev) {
    const r = document.createElement("div");
    r.className = "rip"; r.style.left = ev.clientX + "px"; r.style.top = ev.clientY + "px";
    $("fx").appendChild(r); setTimeout(() => r.remove(), 600);
  }
  if ((fx === "pop" || fx === "glitch") && cv) {
    const k = fx === "pop" ? "a-pop" : "a-glitch";
    cv.classList.add(k); setTimeout(() => cv.classList.remove(k), 420);
  }
  setTimeout(() => runTarget(app.target, app.name), fx === "none" ? 0 : 150);
}

/* ---------- app buttons ---------- */
function appButton(app, inDock) {
  const b = document.createElement("button");
  b.className = "app";
  const cv = document.createElement("canvas");
  drawIcon(cv, app);
  b.appendChild(cv);
  if (S.labels && !inDock) {
    const l = document.createElement("span"); l.textContent = app.name; b.appendChild(l);
  }
  let timer = null, fired = false;
  b.addEventListener("pointerdown", () => {
    fired = false;
    timer = setTimeout(() => { fired = true; haptic(20); openEditor(app.id); }, 480);
  });
  const stop = () => clearTimeout(timer);
  b.addEventListener("pointerup", stop);
  b.addEventListener("pointerleave", stop);
  b.addEventListener("pointercancel", stop);
  b.addEventListener("contextmenu", e => e.preventDefault());
  b.addEventListener("click", e => { if (!fired) launchApp(app, e, cv); });
  return b;
}

/* ---------- home ---------- */
let pageIdx = 1, pageTotal = 2, firstRender = true;
function renderPages() {
  const box = $("pages");
  const keep = firstRender ? 1 : (box.clientWidth ? Math.round(box.scrollLeft / box.clientWidth) : pageIdx);
  firstRender = false;
  document.documentElement.style.setProperty("--cols", S.cols);
  document.documentElement.style.setProperty("--rows", S.rows);
  box.innerHTML = "";
  const per = S.cols * S.rows, list = APPS.filter(a => a.home !== false && !a.dock);
  const n = Math.max(1, Math.ceil(list.length / per));
  box.appendChild(buildWidgetPage());
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div"); p.className = "page";
    list.slice(i * per, (i + 1) * per).forEach(a => p.appendChild(appButton(a, false)));
    box.appendChild(p);
  }
  pageTotal = n + 1;
  requestAnimationFrame(() => { box.scrollLeft = box.clientWidth * Math.min(keep, pageTotal - 1); updateDots(); });
  renderDots();
}
function renderDots() {
  const d = $("pdots"); d.innerHTML = "";
  for (let i = 0; i < pageTotal; i++) { const e = document.createElement("i"); if (i === 0) e.className = "w"; d.appendChild(e); }
  updateDots();
}
function updateDots() {
  const box = $("pages"); if (!box.clientWidth) return;
  pageIdx = Math.round(box.scrollLeft / box.clientWidth);
  Array.from($("pdots").children).forEach((e, i) => e.classList.toggle("on", i === pageIdx));
}
$("pages").addEventListener("scroll", updateDots, { passive: true });

function renderDock() {
  const d = $("dock"); d.innerHTML = "";
  APPS.filter(a => a.dock).slice(0, 5).forEach(a => d.appendChild(appButton(a, true)));
}
function renderAll() {
  renderPages(); renderDock();
  $("search").style.display = S.showSearch ? "" : "none";
  if (stack.indexOf("drawer") !== -1) renderDrawer();
}
function redrawAll() { renderAll(); drawClock(); }

/* ---------- drawer ---------- */
function renderDrawer() {
  const box = $("dlist"), q = $("dq").value.trim().toLowerCase();
  box.innerHTML = ""; box.style.setProperty("--cols", S.cols);
  const list = APPS.filter(a => !q || a.name.toLowerCase().indexOf(q) !== -1)
    .sort((a, b) => a.name.localeCompare(b.name));
  let last = "", i = 0;
  list.forEach(a => {
    const b = appButton(a, false); b.style.setProperty("--i", i++); box.appendChild(b);
  });
  if (!list.length) box.innerHTML = '<div class="empty" style="grid-column:1/-1">NO MATCH - PRESS ENTER TO SEARCH THE WEB</div>';
  box.classList.remove("stagger"); void box.offsetWidth; box.classList.add("stagger");
}
$("dq").addEventListener("input", renderDrawer);
$("dq").addEventListener("keydown", e => {
  if (e.key !== "Enter") return;
  const q = $("dq").value.trim(); if (!q) return;
  const hit = APPS.filter(a => a.name.toLowerCase().indexOf(q.toLowerCase()) !== -1);
  if (hit.length === 1) runTarget(hit[0].target, hit[0].name);
  else if (!hit.length) location.href = "https://www.google.com/search?q=" + encodeURIComponent(q);
});
$("q").addEventListener("click", () => { openLayer("drawer"); setTimeout(() => $("dq").focus(), 250); });
$("d_add").addEventListener("click", () => openEditor(null));

/* ---------- layers + back stack ---------- */
let stack = [];
function openLayer(id) {
  if (stack.indexOf(id) !== -1) return;
  if (id === "cc") closeLayer("notif"); if (id === "notif") closeLayer("cc");
  $(id).classList.add("open"); stack.push(id); tick(900);
  if (id === "drawer") { $("dq").value = ""; renderDrawer(); }
  if (id === "cc") renderCC();
  if (id === "notif") renderNotifs();
}
function closeLayer(id) {
  if (stack.indexOf(id) === -1) return;
  $(id).classList.remove("open"); stack = stack.filter(x => x !== id);
  if (id === "drawer") $("dq").blur();
  if (id === "appview") appClosed();
}
function closeAllLayers() { stack.slice().forEach(closeLayer); }
function closeSheets() {
  $("shade").classList.remove("show");
  document.querySelectorAll(".sheet").forEach(s => s.classList.remove("open"));
}
function sheetOpen() { return !!document.querySelector(".sheet.open"); }
function goBack() {
  if ($("lock").classList.contains("on")) return;
  if (sheetOpen()) { closeSheets(); return; }
  if (stack.length) { closeLayer(stack[stack.length - 1]); return; }
  if (pageIdx !== 1) $("pages").scrollTo({ left: $("pages").clientWidth, behavior: "smooth" });
}
function goHome() {
  closeSheets(); closeAllLayers();
  $("pages").scrollTo({ left: $("pages").clientWidth, behavior: "smooth" });
}
$("shade").addEventListener("click", closeSheets);
$("av_back").addEventListener("click", () => closeLayer("appview"));
$("set_back").addEventListener("click", () => closeLayer("settings"));
history.pushState({ base: 1 }, "");
window.addEventListener("popstate", () => { history.pushState({ base: 1 }, ""); goBack(); });

/* ---------- navigation bar ---------- */
function renderNav() {
  const n = $("nav"); n.innerHTML = "";
  const btn = S.navStyle === "buttons";
  n.className = btn ? "nav-buttons" : "";
  document.documentElement.style.setProperty("--nav", btn ? "46px" : "30px");
  if (btn) {
    [["ic-back", goBack], ["ic-home", goHome], ["ic-apps", () => { if (stack.indexOf("drawer") === -1) openLayer("drawer"); else closeLayer("drawer"); }]]
      .forEach(([ic, fn]) => { const b = document.createElement("button"); b.className = "nb"; b.innerHTML = '<i class="' + ic + '"></i>'; b.addEventListener("click", () => { tick(900); fn(); }); n.appendChild(b); });
  } else {
    const p = document.createElement("div"); p.className = "pill"; n.appendChild(p);
  }
}

/* ---------- gestures ---------- */
let g0 = null;
document.addEventListener("touchstart", e => {
  const t = e.touches[0]; g0 = { x: t.clientX, y: t.clientY, t: Date.now(), el: e.target };
}, { passive: true });
document.addEventListener("touchend", e => {
  if (!g0) return;
  const t = e.changedTouches[0], dx = t.clientX - g0.x, dy = t.clientY - g0.y;
  const ax = Math.abs(dx), ay = Math.abs(dy), g = g0; g0 = null;
  if (Date.now() - g.t > 900) return;
  if (ay > 55 && ay > ax * 1.3) swipe(dy < 0 ? "up" : "down", g);
  else if (ax > 70 && ax > ay * 1.5 && g.el.closest && g.el.closest("#nav .pill")) goBack();
  else if (ax < 12 && ay < 12 && g.el.closest && g.el.closest("#nav .pill")) goHome();
}, { passive: true });

function swipe(dir, g) {
  const el = g.el, inEl = s => el.closest && el.closest(s);
  if ($("lock").classList.contains("on")) { if (dir === "up") unlock(); return; }
  if (sheetOpen()) return;
  if (inEl("#nav .pill") && dir === "up") { if (stack.length) goHome(); else openLayer("drawer"); return; }
  const top = stack[stack.length - 1];
  if (top === "cc" || top === "notif") { if (dir === "up") closeLayer(top); return; }
  if (top === "drawer") {
    if (dir === "down" && (!inEl("#dlist") || $("dlist").scrollTop <= 0)) closeLayer("drawer");
    return;
  }
  if (top) return;
  if (inEl(".widgets") || inEl("#dock") && dir === "down") return;
  if (dir === "up") openLayer("drawer");
  else if (g.y < 90 && g.x > innerWidth * 0.55) openLayer("cc");
  else openLayer("notif");
}
$("status").addEventListener("click", e => openLayer(e.clientX > innerWidth / 2 ? "cc" : "notif"));

/* ---------- toast / sound / haptics ---------- */
let toastT = 0, AC = null;
function toast(m) {
  const t = $("toast"); t.textContent = m; t.classList.add("show");
  clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 1700);
}
function haptic(n) { if (S.haptics && navigator.vibrate) navigator.vibrate(n); }
function tick(f) {
  if (!S.sounds || S.vol <= 0) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const o = AC.createOscillator(), g = AC.createGain();
    o.type = "square"; o.frequency.value = f || 1400; g.gain.value = 0.05 * S.vol;
    o.connect(g); g.connect(AC.destination); o.start();
    g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime + 0.04); o.stop(AC.currentTime + 0.05);
  } catch (e) {}
}

/* ---------- clock, status, battery ---------- */
let batInfo = null;
function pad2(n) { return String(n).padStart(2, "0"); }
function drawClock() {
  const now = new Date();
  let h = now.getHours(); if (!S.clock24) h = h % 12 || 12;
  const str = pad2(h) + (now.getSeconds() % 2 === 0 ? ":" : " ") + pad2(now.getMinutes());
  dotText($("clock"), str, Math.min(innerWidth - 48, 380));
  const ds = now.toLocaleDateString("en-GB", { weekday: "short", day: "2-digit", month: "short" }).replace(/,/g, "");
  $("date").textContent = ds;
  if ($("lock").classList.contains("on")) {
    dotText($("lclock"), str, Math.min(innerWidth - 50, 340));
    $("ldate").textContent = ds;
    $("lnotif").textContent = NOTIFS.length ? NOTIFS.length + " NOTIFICATION" + (NOTIFS.length > 1 ? "S" : "") : "";
  }
  $("st_time").textContent = pad2(h) + ":" + pad2(now.getMinutes());
  $("cc_time").textContent = ds;
}
function drawBattery() {
  const el = $("bat"), p = batInfo ? Math.round(batInfo.level * 100) : null;
  if (S.showBattery && p != null) {
    const n = Math.round(p / 10);
    el.textContent = "BAT " + "\u25CF".repeat(n) + "\u25CB".repeat(10 - n) + " " + p + "%" + (batInfo.charging ? " +" : "");
  } else el.textContent = "";
  $("st_right").textContent = (navigator.onLine ? "NET" : "OFF") + (p != null ? "  " + p + "%" : "");
  $("cc_info").textContent = p != null ? "BAT " + p + "%" + (batInfo.charging ? " +" : "") : "";
}
if (navigator.getBattery) {
  navigator.getBattery().then(b => {
    batInfo = b; drawBattery();
    b.addEventListener("levelchange", drawBattery); b.addEventListener("chargingchange", drawBattery);
  }).catch(() => {});
}
window.addEventListener("online", drawBattery); window.addEventListener("offline", drawBattery);

/* ---------- notifications ---------- */
function ago(ts) {
  const m = Math.round((Date.now() - ts) / 60000);
  return m < 1 ? "NOW" : m < 60 ? m + "M" : m < 1440 ? Math.round(m / 60) + "H" : Math.round(m / 1440) + "D";
}
function addNotif(t, m) {
  NOTIFS.unshift({ t: t, m: m, ts: Date.now() }); NOTIFS = NOTIFS.slice(0, 30); persistN();
  if (stack.indexOf("notif") !== -1) renderNotifs();
  haptic([30, 40, 30]); tick(1000); toast(t);
}
function renderNotifs() {
  const box = $("notif_list"); box.innerHTML = "";
  if (!NOTIFS.length) { box.innerHTML = '<div class="empty">NOTHING NEW</div>'; return; }
  NOTIFS.forEach((n, i) => {
    const d = document.createElement("div"); d.className = "nitem";
    d.innerHTML = "<div><b></b><p></p></div><small></small>";
    d.querySelector("b").textContent = n.t; d.querySelector("p").textContent = n.m; d.querySelector("small").textContent = ago(n.ts);
    d.addEventListener("click", () => { NOTIFS.splice(i, 1); persistN(); renderNotifs(); haptic(10); });
    box.appendChild(d);
  });
}
$("n_clear").addEventListener("click", () => { NOTIFS = []; persistN(); renderNotifs(); });

/* ---------- control centre ---------- */
const CC_TILES = [
  { k: "wifi", l: "WIFI", ic: "WF", sys: "android.settings.WIFI_SETTINGS" },
  { k: "bt", l: "BLUETOOTH", ic: "BT", sys: "android.settings.BLUETOOTH_SETTINGS" },
  { k: "air", l: "AIRPLANE", ic: "AP", sys: "android.settings.AIRPLANE_MODE_SETTINGS" },
  { k: "disp", l: "DISPLAY", ic: "DS", sys: "android.settings.DISPLAY_SETTINGS" },
  { k: "torch", l: "TORCH", ic: "TC" },
  { k: "awake", l: "STAY AWAKE", ic: "AW" },
  { k: "full", l: "FULLSCREEN", ic: "FS" },
  { k: "dark", l: "LIGHT/DARK", ic: "LD" },
  { k: "haptic", l: "HAPTICS", ic: "HP" },
  { k: "snd", l: "SOUNDS", ic: "SN" },
  { k: "lock", l: "LOCK", ic: "LK" },
  { k: "set", l: "SETTINGS", ic: "ST" }
];
let torchStream = null, wakeLock = null;
function tileOn(k) {
  if (k === "torch") return !!torchStream;
  if (k === "awake") return !!wakeLock;
  if (k === "full") return !!document.fullscreenElement;
  if (k === "dark") return S.theme !== "light";
  if (k === "haptic") return S.haptics;
  if (k === "snd") return S.sounds;
  return false;
}
async function tileAction(k) {
  if (k === "torch") {
    if (torchStream) { torchStream.getTracks().forEach(t => t.stop()); torchStream = null; return; }
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      try { await s.getVideoTracks()[0].applyConstraints({ advanced: [{ torch: true }] }); torchStream = s; }
      catch (e) { s.getTracks().forEach(t => t.stop()); toast("TORCH NOT SUPPORTED"); }
    } catch (e) { toast("CAMERA BLOCKED"); }
  } else if (k === "awake") {
    if (wakeLock) { wakeLock.release(); wakeLock = null; return; }
    try { wakeLock = await navigator.wakeLock.request("screen"); wakeLock.addEventListener("release", () => { wakeLock = null; renderCC(); }); }
    catch (e) { toast("NOT SUPPORTED"); }
  } else if (k === "full") {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await document.documentElement.requestFullscreen(); }
    catch (e) { toast("NOT SUPPORTED"); }
  } else if (k === "dark") {
    if (S.theme === "light") S.theme = S.themeBack || "dark"; else { S.themeBack = S.theme; S.theme = "light"; }
    persist(); applyAll();
  } else if (k === "haptic") { S.haptics = !S.haptics; persist(); haptic(30); }
  else if (k === "snd") { S.sounds = !S.sounds; persist(); }
  else if (k === "lock") { closeAllLayers(); showLock(); return; }
  else if (k === "set") { closeLayer("cc"); openSettings(); return; }
  renderCC();
}
function renderCC() {
  const box = $("cc_tiles"); box.innerHTML = "";
  CC_TILES.forEach(t => {
    const b = document.createElement("button"), on = tileOn(t.k);
    b.className = "tile" + (on ? " on" : "");
    b.innerHTML = '<div class="tc"><canvas></canvas></div><span></span>';
    b.querySelector("span").textContent = t.l;
    const cv = b.querySelector("canvas"), d = dpr();
    cv.width = cv.height = 34 * d; cv.style.width = cv.style.height = "34px";
    const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
    glyphDots(c, t.ic, 0, 0, 34, 34, { on: on ? TH.bg : TH.fg, k: 0.36 });
    b.addEventListener("click", () => {
      tick(1200); haptic(12);
      if (t.sys) { toast("OPENING " + t.l); location.href = "intent:#Intent;action=" + t.sys + ";end"; }
      else tileAction(t.k);
    });
    box.appendChild(b);
  });
  drawSlider($("sl_bri"), S.bri, "BRIGHTNESS"); drawSlider($("sl_vol"), S.vol, "SOUND LEVEL");
}
function drawSlider(cv, val, label) {
  const w = cv.clientWidth || 300, h = 46, d = dpr();
  cv.width = Math.round(w * d); cv.height = Math.round(h * d);
  const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
  const n = 24, gap = w / n;
  for (let i = 0; i < n; i++) {
    const lit = (i + 0.5) / n <= val; c.fillStyle = lit ? TH.fg : TH.dim;
    dot(c, (i + 0.5) * gap, h * 0.66, lit ? 5.5 : 2.3, false);
  }
  c.fillStyle = TH.fg; c.globalAlpha = 0.55; c.font = "9px monospace"; c.textBaseline = "top";
  if ("letterSpacing" in c) c.letterSpacing = "3px";
  c.fillText(label, 2, 2);
}
function bindSlider(id, key, label, apply) {
  const cv = $(id);
  const set = e => {
    const r = cv.getBoundingClientRect();
    let v = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
    if (key === "bri") v = Math.max(0.15, v);
    S[key] = v; apply(); drawSlider(cv, v, label);
  };
  cv.addEventListener("pointerdown", e => { cv.setPointerCapture(e.pointerId); set(e); cv._d = true; });
  cv.addEventListener("pointermove", e => { if (cv._d) set(e); });
  const up = () => { if (cv._d) { cv._d = false; persist(); tick(1400); haptic(8); } };
  cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
}
bindSlider("sl_bri", "bri", "BRIGHTNESS", applyBri);
bindSlider("sl_vol", "vol", "SOUND LEVEL", () => {});

/* ---------- lock screen ---------- */
function showLock() { $("lock").classList.add("on"); drawClock(); haptic(15); tick(700); }
function unlock() { $("lock").classList.remove("on"); haptic(15); tick(1600); }
$("unlock").addEventListener("click", unlock);

/* ---------- boot animation ---------- */
function runBoot() {
  const boot = $("boot");
  if (!S.boot) { boot.classList.add("gone"); return; }
  const cv = $("bootc"), w = Math.min(innerWidth - 40, 320), str = "MATRIX", cols = str.length * 6 - 1, cell = w / cols;
  const d = dpr(); cv.width = w * d; cv.height = cell * 9 * d; cv.style.width = w + "px"; cv.style.height = cell * 9 + "px";
  const c = cv.getContext("2d"); c.setTransform(d, 0, 0, d, 0, 0);
  const pts = [];
  Array.from(str).forEach((ch, i) => {
    const rs = FONT[ch].split("/");
    for (let r = 0; r < 7; r++) for (let q = 0; q < 5; q++) if (rs[r][q] === "1") pts.push({ x: (i * 6 + q + 0.5) * cell, y: (r + 0.5) * cell, th: Math.random() * 0.8 });
  });
  const t0 = performance.now(), DUR = 1300;
  (function f(now) {
    const p = Math.min(1, (now - t0) / DUR);
    c.clearRect(0, 0, w, cell * 9);
    c.fillStyle = "#fff";
    pts.forEach(o => { if (o.th < p) dot(c, o.x, o.y, cell * 0.4, false); });
    c.fillRect(0, cell * 8.2, w * p, 2);
    if (p < 1) requestAnimationFrame(f);
    else setTimeout(() => { boot.classList.add("gone"); setTimeout(() => boot.remove(), 600); }, 250);
  })(t0);
}

/* ---------- built-in apps ---------- */
let appTimer = 0;
const SW = { run: false, start: 0, acc: 0, laps: [] };
const TM = { mins: 5, run: false, end: 0, left: 0 };
function appClosed() { clearInterval(appTimer); appTimer = 0; }

function openBuiltin(id) {
  if (id === "settings") { openSettings(); return; }
  $("av_title").textContent = BUILTIN[id] || id.toUpperCase();
  const b = $("av_body"); b.innerHTML = "";
  if (id === "calc") renderCalc(b);
  else if (id === "clock") renderClockApp(b);
  else if (id === "notes") renderNotes(b);
  openLayer("appview");
}
function mkBtn(txt, cls, fn) {
  const b = document.createElement("button"); b.className = "btn " + (cls || ""); b.textContent = txt;
  b.addEventListener("click", () => { tick(1300); haptic(8); fn(); }); return b;
}

/* calculator */
function renderCalc(b) {
  b.innerHTML = '<div class="center"><canvas id="calc_d"></canvas><div class="keys" id="calc_k"></div></div>';
  const C = { cur: "0", prev: null, op: null, fresh: false };
  const show = () => {
    let s = C.cur; if (s.length > 9) s = String(+parseFloat(s).toPrecision(8));
    if (s.length > 9) s = "E";
    dotText($("calc_d"), s, Math.min(innerWidth - 40, 340), { right: true, minCols: 29 });
  };
  const calc = (a, o, c) => o === "+" ? a + c : o === "-" ? a - c : o === "x" ? a * c : o === "/" ? (c === 0 ? NaN : a / c) : c;
  const press = k => {
    if (/\d/.test(k)) { C.cur = (C.fresh || C.cur === "0") ? k : C.cur + k; C.fresh = false; }
    else if (k === ".") { if (C.fresh) { C.cur = "0."; C.fresh = false; } else if (C.cur.indexOf(".") === -1) C.cur += "."; }
    else if (k === "C") { C.cur = "0"; C.prev = null; C.op = null; }
    else if (k === "<") { C.cur = C.cur.length > 1 ? C.cur.slice(0, -1) : "0"; }
    else if (k === "+/-") { C.cur = C.cur.charAt(0) === "-" ? C.cur.slice(1) : (C.cur === "0" ? "0" : "-" + C.cur); }
    else if (k === "%") { C.cur = String(parseFloat(C.cur) / 100); C.fresh = true; }
    else {
      if (C.op && !C.fresh) { const r = calc(C.prev, C.op, parseFloat(C.cur)); C.cur = isNaN(r) ? "E" : String(+r.toPrecision(12)); }
      C.prev = parseFloat(C.cur); C.op = k === "=" ? null : k; C.fresh = true;
      if (isNaN(C.prev)) { C.cur = "0"; C.prev = null; C.op = null; }
    }
    show();
  };
  ["C", "+/-", "%", "/", "7", "8", "9", "x", "4", "5", "6", "-", "1", "2", "3", "+", "0", ".", "<", "="].forEach(k => {
    const e = document.createElement("button"); e.textContent = k;
    if ("/x-+".indexOf(k) !== -1 && k.length === 1) e.className = "op"; if (k === "=") e.className = "eq";
    e.addEventListener("click", () => { tick(1300); haptic(6); press(k); }); $("calc_k").appendChild(e);
  });
  show();
}

/* clock app: stopwatch + timer */
function fmtSW(ms) {
  const t = Math.floor(ms / 10), cs = t % 100, s = Math.floor(t / 100) % 60, m = Math.floor(t / 6000) % 100;
  return pad2(m) + ":" + pad2(s) + "." + pad2(cs);
}
function renderClockApp(b) {
  b.innerHTML = '<div class="tabs"><button id="t_sw" class="on">STOPWATCH</button><button id="t_tm">TIMER</button></div><div class="center" id="ck_body"></div>';
  let tab = "sw";
  const draw = () => {
    const body = $("ck_body"), w = Math.min(innerWidth - 40, 340);
    if (tab === "sw") {
      body.innerHTML = '<canvas id="ck_d"></canvas><div class="btns" id="ck_b"></div><div class="laps" id="ck_l"></div>';
      const cur = () => SW.acc + (SW.run ? Date.now() - SW.start : 0);
      const upd = () => dotText($("ck_d"), fmtSW(cur()), w);
      const laps = () => { $("ck_l").innerHTML = SW.laps.map((l, i) => "<div><span>LAP " + (SW.laps.length - i) + "</span><span>" + fmtSW(l) + "</span></div>").reverse().join(""); };
      const btns = () => {
        const bx = $("ck_b"); bx.innerHTML = "";
        bx.appendChild(mkBtn(SW.run ? "PAUSE" : "START", "solid", () => { if (SW.run) { SW.acc += Date.now() - SW.start; SW.run = false; } else { SW.start = Date.now(); SW.run = true; } btns(); }));
        bx.appendChild(mkBtn(SW.run ? "LAP" : "RESET", "", () => { if (SW.run) { SW.laps.unshift(cur()); laps(); } else { SW.acc = 0; SW.laps = []; upd(); laps(); } }));
      };
      btns(); laps(); upd();
      clearInterval(appTimer); appTimer = setInterval(upd, 50);
    } else {
      body.innerHTML = '<canvas id="ck_d"></canvas><div class="btns" id="ck_m"></div><div class="btns" id="ck_b"></div>';
      const left = () => TM.run ? Math.max(0, TM.end - Date.now()) : TM.left;
      const upd = () => { const s = Math.ceil(left() / 1000); dotText($("ck_d"), pad2(Math.floor(s / 60)) + ":" + pad2(s % 60), w); };
      const setMin = m => { TM.mins = Math.max(1, Math.min(99, m)); if (!TM.run) { TM.left = TM.mins * 60000; upd(); } };
      if (!TM.run && !TM.left) TM.left = TM.mins * 60000;
      const mb = $("ck_m");
      [["-1", -1], ["+1", 1], ["+5", 5], ["+10", 10]].forEach(([l, d]) => mb.appendChild(mkBtn(l, "small", () => setMin(TM.mins + d))));
      const btns = () => {
        const bx = $("ck_b"); bx.innerHTML = "";
        bx.appendChild(mkBtn(TM.run ? "PAUSE" : "START", "solid", () => {
          if (TM.run) { TM.left = TM.end - Date.now(); TM.run = false; }
          else { if (TM.left <= 0) TM.left = TM.mins * 60000; TM.end = Date.now() + TM.left; TM.run = true; }
          btns();
        }));
        bx.appendChild(mkBtn("RESET", "", () => { TM.run = false; TM.left = TM.mins * 60000; upd(); btns(); }));
      };
      btns(); upd();
      let was = TM.run; clearInterval(appTimer); appTimer = setInterval(() => { upd(); if (was !== TM.run) { was = TM.run; btns(); } }, 250);
    }
  };
  $("t_sw").addEventListener("click", () => { tab = "sw"; $("t_sw").classList.add("on"); $("t_tm").classList.remove("on"); draw(); });
  $("t_tm").addEventListener("click", () => { tab = "tm"; $("t_tm").classList.add("on"); $("t_sw").classList.remove("on"); draw(); });
  draw();
}
function timerCheck() {
  if (TM.run && Date.now() >= TM.end) {
    TM.run = false; TM.left = 0; haptic([300, 120, 300, 120, 300]); tick(900);
    addNotif("TIMER DONE", TM.mins + " minute timer finished.");
  }
}

/* notes */
function renderNotes(b) {
  b.innerHTML = '<textarea id="notes_area" placeholder="WRITE SOMETHING..."></textarea>';
  const a = $("notes_area"); a.value = load("mo_note", "");
  a.addEventListener("input", () => save("mo_note", a.value));
}

/* ---------- widgets page ---------- */
function buildWidgetPage() {
  const p = document.createElement("div"); p.className = "page widgets";
  const now = new Date(), y = now.getFullYear(), m = now.getMonth(), today = now.getDate();
  const first = (new Date(y, m, 1).getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
  let cal = "";
  "MTWTFSS".split("").forEach(d => cal += "<b>" + d + "</b>");
  for (let i = 0; i < first; i++) cal += "<span></span>";
  for (let d = 1; d <= days; d++) cal += '<span class="' + (d === today ? "now" : "") + '">' + d + "</span>";
  p.innerHTML =
    '<div class="card"><h4>TODAY</h4><div class="today"><canvas id="w_day"></canvas><div>' +
    now.toLocaleDateString("en-GB", { weekday: "long" }) + "<br>" + now.toLocaleDateString("en-GB", { month: "long", year: "numeric" }) +
    '</div></div><div class="cal">' + cal + "</div></div>" +
    '<div class="card"><h4>QUICK NOTE</h4><textarea id="w_note" placeholder="JOT DOWN..."></textarea></div>' +
    '<div class="card"><h4>TO-DO</h4><input type="text" id="w_todo_in" placeholder="ADD TASK + ENTER"><div id="w_todo"></div></div>' +
    '<div class="card"><h4>SYSTEM</h4><div id="w_sys"></div></div>';
  setTimeout(() => {
    dotText($("w_day"), pad2(today), 96, { minCols: 11 });
    const n = $("w_note"); n.value = load("mo_qnote", ""); n.addEventListener("input", () => save("mo_qnote", n.value));
    const inp = $("w_todo_in");
    inp.addEventListener("keydown", e => {
      if (e.key !== "Enter" || !inp.value.trim()) return;
      const l = load("mo_todo", []); l.push({ t: inp.value.trim(), d: false }); save("mo_todo", l); inp.value = ""; renderTodo();
    });
    renderTodo(); renderSys();
  }, 0);
  return p;
}
function renderTodo() {
  const box = $("w_todo"); if (!box) return;
  const l = load("mo_todo", []); box.innerHTML = "";
  if (!l.length) box.innerHTML = '<div class="empty" style="padding:12px 0">NOTHING TO DO</div>';
  l.forEach((it, i) => {
    const d = document.createElement("div"); d.className = "todo" + (it.d ? " done" : "");
    d.innerHTML = "<i></i><span></span><button>x</button>"; d.querySelector("span").textContent = it.t;
    d.querySelector("i").addEventListener("click", () => { l[i].d = !l[i].d; save("mo_todo", l); renderTodo(); haptic(8); });
    d.querySelector("span").addEventListener("click", () => { l[i].d = !l[i].d; save("mo_todo", l); renderTodo(); haptic(8); });
    d.querySelector("button").addEventListener("click", () => { l.splice(i, 1); save("mo_todo", l); renderTodo(); });
    box.appendChild(d);
  });
}
function renderSys() {
  const el = $("w_sys"); if (!el) return;
  const rows = [["SCREEN", innerWidth + " x " + innerHeight], ["CORES", navigator.hardwareConcurrency || "?"],
    ["MEMORY", navigator.deviceMemory ? navigator.deviceMemory + " GB" : "?"], ["NETWORK", navigator.onLine ? "ONLINE" : "OFFLINE"]];
  el.innerHTML = rows.map(r => "<div style='display:flex;justify-content:space-between'><span style='opacity:.55'>" + r[0] + "</span><span>" + r[1] + "</span></div>").join("");
}

/* ---------- settings ---------- */
let applyQueued = false;
function applyAll() {
  if (applyQueued) return; applyQueued = true;
  requestAnimationFrame(() => {
    applyQueued = false;
    applyTheme(); applyFont(); applyTexture(); applyBri(); initWall(); renderNav(); redrawAll();
    if (stack.indexOf("cc") !== -1) renderCC();
  });
}
const opt = o => o.map(x => Array.isArray(x) ? x : [x, x.charAt(0).toUpperCase() + x.slice(1)]);
const SCHEMA = [
  { sec: "LOOK", items: [
    { k: "theme", l: "Theme", t: "sel", o: () => opt(Object.keys(THEMES)) },
    { k: "accent", l: "Accent colour", t: "col" },
    { k: "font", l: "Font", t: "sel", o: () => Object.keys(FONTS).map(k => [k, FONTS[k][0]]).concat([["custom", "My font file"]]) },
    { l: "Load font file (.ttf .otf .woff)", t: "btn", b: "PICK", a: () => pickFile(".ttf,.otf,.woff,.woff2", pickFont) },
    { k: "fontScale", l: "Text size", t: "rng", min: 0.8, max: 1.35, step: 0.05 },
    { k: "spacing", l: "Letter spacing", t: "rng", min: 0, max: 0.4, step: 0.02 },
    { k: "upper", l: "ALL CAPS", t: "chk" }] },
  { sec: "WALLPAPER", items: [
    { k: "wall", l: "Wallpaper", t: "sel", o: () => Object.keys(WALLS).map(k => [k, WALLS[k].label]) },
    { k: "wallInt", l: "Intensity", t: "rng", min: 0.1, max: 1, step: 0.05 },
    { k: "wallSpeed", l: "Speed", t: "rng", min: 0.2, max: 3, step: 0.1 },
    { k: "wallDensity", l: "Density", t: "rng", min: 0.5, max: 2, step: 0.1 },
    { l: "Your own photo", t: "btn", b: "PICK", a: () => pickFile("image/*", pickWallImage) }] },
  { sec: "TEXTURE", items: [
    { k: "texture", l: "Texture", t: "sel", o: () => opt(["none", "grain", "scan", "dots", "grid", "hatch", "halftone", "vignette", "crt"]) },
    { k: "texAmount", l: "Strength", t: "rng", min: 0.05, max: 1, step: 0.05 },
    { k: "texAnim", l: "Animated grain", t: "chk" }] },
  { sec: "ICONS", items: [
    { k: "iconShape", l: "Shape", t: "sel", o: () => opt(["circle", "squircle", "rounded", "square", "none"]) },
    { k: "iconStyle", l: "Style", t: "sel", o: () => opt(["matrix", "solid", "accent", "ring", "glow", "pixel", "bare", "text"]) },
    { k: "iconSize", l: "Size", t: "rng", min: 44, max: 80, step: 1 },
    { k: "labels", l: "App names", t: "chk" },
    { k: "monoImages", l: "Black & white photos", t: "chk" }] },
  { sec: "HOME", items: [
    { k: "cols", l: "Columns", t: "rng", min: 3, max: 6, step: 1 },
    { k: "rows", l: "Rows per page", t: "rng", min: 3, max: 7, step: 1 },
    { k: "clockStyle", l: "Clock dots", t: "sel", o: () => opt(["dots", "squares", "thin"]) },
    { k: "clock24", l: "24-hour clock", t: "chk" },
    { k: "showBattery", l: "Battery line", t: "chk" },
    { k: "showSearch", l: "Search bar", t: "chk" },
    { k: "navStyle", l: "Navigation", t: "sel", o: () => [["pill", "Gesture pill"], ["buttons", "3 buttons"]] }] },
  { sec: "MOTION & FEEL", items: [
    { k: "speed", l: "Animation speed", t: "rng", min: 0.4, max: 2.5, step: 0.1 },
    { k: "launchFx", l: "Launch effect", t: "sel", o: () => opt(["ripple", "pop", "glitch", "none"]) },
    { k: "boot", l: "Boot animation", t: "chk" },
    { k: "glass", l: "Frosted glass", t: "chk" },
    { k: "sounds", l: "Click sounds", t: "chk" },
    { k: "haptics", l: "Vibration", t: "chk" }] },
  { sec: "SYSTEM", items: [
    { k: "lockStart", l: "Lock screen on start", t: "chk" },
    { l: "Lock now", t: "btn", b: "LOCK", a: () => { closeAllLayers(); showLock(); } },
    { l: "Backup to file", t: "btn", b: "EXPORT", a: exportAll },
    { l: "Restore from file", t: "btn", b: "IMPORT", a: () => pickFile("application/json", importAll) },
    { l: "Restore defaults", t: "btn", b: "RESET", a: resetAll }] }
];
function pickFile(accept, cb) {
  const i = document.createElement("input"); i.type = "file"; i.accept = accept;
  i.onchange = () => { if (i.files[0]) cb(i.files[0]); }; i.click();
}
function pickFont(f) {
  if (f.size > 1500000) { toast("FONT TOO BIG (MAX 1.5MB)"); return; }
  const r = new FileReader();
  r.onload = () => { if (save("mo_font", r.result)) { S.font = "custom"; persist(); loadCustomFont(); applyAll(); toast("FONT LOADED"); buildSettings(); } };
  r.readAsDataURL(f);
}
function exportAll() {
  const data = { settings: S, apps: APPS, note: load("mo_note", ""), todo: load("mo_todo", []) };
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: "application/json" }));
  a.download = "matrix-os-backup.json"; a.click();
}
function importAll(f) {
  const r = new FileReader();
  r.onload = () => {
    try {
      const j = JSON.parse(r.result);
      if (j.settings) S = Object.assign({}, DEFAULT_SETTINGS, j.settings);
      if (j.apps) APPS = j.apps;
      if (j.note != null) save("mo_note", j.note);
      if (j.todo) save("mo_todo", j.todo);
      persist(); applyAll(); buildSettings(); toast("RESTORED");
    } catch (e) { toast("INVALID FILE"); }
  };
  r.readAsText(f);
}
function resetAll() {
  if (!confirm("Reset all settings and apps to the defaults in launcher.js?")) return;
  S = Object.assign({}, DEFAULT_SETTINGS); APPS = DEFAULT_APPS.map(a => Object.assign({}, a));
  persist(); applyAll(); buildSettings(); toast("RESET DONE");
}
function buildSettings() {
  const box = $("set_body"), openSec = box.querySelector("details[open]");
  const was = openSec ? openSec.dataset.s : "LOOK";
  box.innerHTML = "";
  SCHEMA.forEach(sec => {
    const d = document.createElement("details"); d.dataset.s = sec.sec; if (sec.sec === was) d.open = true;
    d.innerHTML = "<summary>" + sec.sec + "</summary>";
    sec.items.forEach(it => {
      const row = document.createElement("div"); row.className = "row";
      row.innerHTML = "<label>" + it.l + "</label>";
      let el;
      if (it.t === "sel") {
        el = document.createElement("select");
        it.o().forEach(([v, l]) => { const o = document.createElement("option"); o.value = v; o.textContent = l; el.appendChild(o); });
        el.value = S[it.k];
      } else if (it.t === "rng") {
        el = document.createElement("input"); el.type = "range"; el.min = it.min; el.max = it.max; el.step = it.step; el.value = S[it.k];
      } else if (it.t === "chk") {
        el = document.createElement("input"); el.type = "checkbox"; el.checked = !!S[it.k];
      } else if (it.t === "col") {
        el = document.createElement("span");
        const c = document.createElement("input"); c.type = "color"; c.value = S.accent || T().accent;
        c.addEventListener("input", () => { S.accent = c.value; persist(); applyAll(); });
        const r = mkBtn("AUTO", "small", () => { S.accent = ""; persist(); applyAll(); c.value = T().accent; });
        el.appendChild(c); el.appendChild(document.createTextNode(" ")); el.appendChild(r);
      } else {
        el = mkBtn(it.b, "small", it.a);
      }
      if (it.k && it.t !== "col") {
        el.addEventListener("input", () => {
          S[it.k] = it.t === "chk" ? el.checked : it.t === "rng" ? +el.value : el.value;
          if (it.k === "theme") S.accent = "";
          persist(); applyAll();
        });
      }
      row.appendChild(el); d.appendChild(row);
    });
    box.appendChild(d);
  });
}
function openSettings() { buildSettings(); openLayer("settings"); }

/* ---------- app editor ---------- */
let ed = null;
const presetSel = $("e_preset");
presetSel.innerHTML = '<option value="">Choose...</option>' + PRESETS.map((p, i) => '<option value="' + i + '">' + p.n + "</option>").join("");
function editorPreview() { drawIcon($("e_prev"), ed); }
function openEditor(id) {
  const a = id ? APPS.find(x => x.id === id) : { id: "", name: "", glyph: "", target: "", dock: false, home: true };
  if (!a) return;
  ed = Object.assign({}, a);
  $("e_title").textContent = id ? "EDIT APP" : "NEW APP";
  $("e_name").value = ed.name; $("e_glyph").value = ed.glyph || ""; $("e_target").value = ed.target;
  $("e_home").checked = ed.home !== false; $("e_dock").checked = !!ed.dock;
  $("e_style").value = ed.style || ""; presetSel.value = "";
  $("e_delete").style.display = id ? "" : "none";
  editorPreview();
  $("shade").classList.add("show"); $("editor").classList.add("open");
}
$("plus") && $("plus").addEventListener("click", () => openEditor(null));
presetSel.addEventListener("change", () => {
  const p = PRESETS[+presetSel.value]; if (!p) return;
  ed.name = p.n; ed.glyph = p.g; ed.target = p.t;
  $("e_name").value = p.n; $("e_glyph").value = p.g; $("e_target").value = p.t; editorPreview();
});
$("e_name").addEventListener("input", e => { ed.name = e.target.value; editorPreview(); });
$("e_glyph").addEventListener("input", e => { ed.glyph = e.target.value; editorPreview(); });
$("e_target").addEventListener("input", e => { ed.target = e.target.value.trim(); });
$("e_home").addEventListener("change", e => { ed.home = e.target.checked; });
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
      ed.img = cv.toDataURL("image/png"); editorPreview();
    };
    im.src = r.result;
  };
  r.readAsDataURL(f); e.target.value = "";
});
function moveApp(dir) {
  const i = APPS.findIndex(x => x.id === ed.id), j = i + dir;
  if (i < 0 || j < 0 || j >= APPS.length) return;
  const t = APPS[i]; APPS[i] = APPS[j]; APPS[j] = t; persist(); renderAll();
}
$("e_left").addEventListener("click", () => moveApp(-1));
$("e_right").addEventListener("click", () => moveApp(1));
$("e_cancel").addEventListener("click", closeSheets);
$("e_delete").addEventListener("click", () => {
  if (!confirm("Delete " + ed.name + "?")) return;
  APPS = APPS.filter(x => x.id !== ed.id); persist(); renderAll(); closeSheets();
});
$("e_save").addEventListener("click", () => {
  if (!ed.name.trim()) { toast("GIVE THE APP A NAME"); return; }
  const old = APPS.find(x => x.id === ed.id);
  if (ed.dock && !(old && old.dock) && APPS.filter(a => a.dock).length >= 5) { toast("DOCK HOLDS 5 APPS"); return; }
  if (!ed.glyph) ed.glyph = ed.name.slice(0, 1);
  if (!ed.style) delete ed.style;
  if (!ed.id) { ed.id = "a" + Date.now(); APPS.push(ed); } else APPS[APPS.findIndex(x => x.id === ed.id)] = ed;
  persist(); renderAll(); closeSheets();
});

/* ---------- start ---------- */
function mainTick() { drawClock(); timerCheck(); }
function init() {
  applyTheme(); applyFont(); applyTexture(); applyBri(); sizeWall(); renderNav(); renderAll();
  drawClock(); drawBattery(); loadCustomFont();
  if (S.lockStart) showLock();
  runBoot();
  setInterval(mainTick, 1000);
  setInterval(() => { drawBattery(); }, 20000);
  let rt = 0;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { sizeWall(); redrawAll(); }, 200); });
  if ("serviceWorker" in navigator) window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
init();
