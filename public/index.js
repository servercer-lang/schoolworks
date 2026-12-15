// ================= CONFIG =================
const KEY_CONFIG = {
  enabled: true,
  checkpointUrl: "https://lockr.net/Pdz5UFnd",
  secretSalt: "STUDY_PORTAL_2026",
  manualCode: "STUDY24",
  durationHours: 24,
};

const DEFAULT_NODE =
  (location.protocol === "https:" ? "wss://" : "ws://") +
  location.host +
  "/sync/";

const NODE_PRESETS = [
  { id: "default", name: "Standard (This Server)", url: DEFAULT_NODE },
  { id: "server2", name: "Server 2 (Koyeb)", url: "wss://forthcoming-juliana-maxlimits-374ed9a6.cloud.mistral.run/sync/" },
  { id: "server3", name: "Server 3 (Render)", url: "wss://node3213.onrender.com/sync/" },
];

const BACKUP_MIRRORS = [
  { name: "Main Server (Render)", url: "https://bio-notes-copy.onrender.com/" },
  { name: "Backup 1 (Koyeb)", url: "https://forthcoming-juliana-maxlimits-374ed9a6.cloud.mistral.run/" },
  { name: "Backup 2 (Render)", url: "https://node3213.onrender.com/" },
];

const CLOAK_PRESETS = {
  classroom: { title: "Classroom Notes", icon: "https://ssl.gstatic.com/classroom/favicon.png" },
  docs: { title: "Untitled document - Google Docs", icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico" },
  canvas: { title: "Dashboard", icon: "https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico" },
  drive: { title: "My Drive - Google Drive", icon: "https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png" },
  khan: { title: "Dashboard | Khan Academy", icon: "https://www.khanacademy.org/favicon.ico" },
  gmail: { title: "Inbox (3) - Gmail", icon: "https://ssl.gstatic.com/ui/v1/icons/mail/rfr/gmail.ico" },
};

const UA_PRESETS = {
  default: "",
  windows: "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  macos: "Mozilla/5.0 (Macintosh; Intel Mac OS X 14_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15",
  iphone: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  android: "Mozilla/5.0 (Linux; Android 15; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
};

const BUILTIN_STREAMS = [
  { id: "st-lofi", title: "Lo-Fi Study Beats (Live)", artist: "Nightride Chill", url: "https://stream.nightride.fm/chillsynth.mp3", art: "" },
  { id: "st-synth", title: "Synthwave Radio (Live)", artist: "Nightride FM", url: "https://stream.nightride.fm/nightride.mp3", art: "" },
  { id: "st-dark", title: "Dark Synth Focus (Live)", artist: "Nightride Dark", url: "https://stream.nightride.fm/darksynth.mp3", art: "" },
  { id: "st-space", title: "Space Station Ambient", artist: "SomaFM", url: "https://ice1.somafm.com/spacestation-128-mp3", art: "" },
];

// Storage Keys
const NODE_KEY = "study_portal_node_url";
const BM_KEY = "study_portal_bookmarks";
const TILES_KEY = "study_portal_tiles";
const SESSION_KEY = "study_portal_session";
const HISTORY_KEY = "study_portal_history";
const PASS_KEY = "study_portal_pass_exp";
const PREFS_KEY = "study_portal_prefs";
const WALLPAPER_KEY = "study_portal_wallpaper";
const PLAYLISTS_KEY = "study_portal_playlists";
const CHAT_NAME_KEY = "study_portal_chat_name";
const ANN_DISMISS_KEY = "study_portal_ann_dismissed";

// DOM Refs
const tabBar = document.getElementById("tab-bar");
const newTabBtn = document.getElementById("btn-new-tab");
const framesContainer = document.getElementById("frames-container");
const homeView = document.getElementById("home-view");
const topUrl = document.getElementById("top-url");
const heroUrl = document.getElementById("hero-url");
const statusPill = document.getElementById("status-pill");
const passTimerEl = document.getElementById("pass-timer");
const stackTimeBtn = document.getElementById("btn-stack-time");
const errorBox = document.getElementById("error-box");
const bookmarksBar = document.getElementById("bookmarks-bar");
const shortcutsGrid = document.getElementById("shortcuts-grid");
const starBtn = document.getElementById("btn-star");
const toastEl = document.getElementById("toast");
const customCssTag = document.getElementById("user-custom-css");

const taskbarWindows = document.getElementById("taskbar-windows");
const startBtn = document.getElementById("btn-start");
const startMenu = document.getElementById("start-menu");
const clockTimeEl = document.getElementById("clock-time");
const clockDateEl = document.getElementById("clock-date");

const historyModal = document.getElementById("history-modal");
const historyList = document.getElementById("history-list");
const accessGate = document.getElementById("access-gate");
const gateError = document.getElementById("gate-error");
const gateCodeInput = document.getElementById("gate-code-input");
const verifyShell = document.getElementById("verify-shell");
const verifyFrameEl = document.getElementById("verify-frame");
const nodePreset = document.getElementById("node-preset");
const nodeInput = document.getElementById("node-input");
const nodePingList = document.getElementById("node-ping-list");
const uaPreset = document.getElementById("ua-preset");
const cloakPreset = document.getElementById("cloak-preset");
const panicKeySelect = document.getElementById("panic-key");
const panicUrlInput = document.getElementById("panic-url");
const autoPopoutToggle = document.getElementById("auto-popout-toggle");
const autoSleepToggle = document.getElementById("auto-sleep-toggle");
const themePreset = document.getElementById("theme-preset");
const cursorPreset = document.getElementById("cursor-preset");
const blurRange = document.getElementById("blur-range");
const blurVal = document.getElementById("blur-val");
const customCssInput = document.getElementById("custom-css-input");
const wallpaperFile = document.getElementById("wallpaper-file");
const bmModal = document.getElementById("bm-modal");
const bmNameInput = document.getElementById("bm-name");
const bmUrlInput = document.getElementById("bm-url");
const tileModal = document.getElementById("tile-modal");
const tileIconInput = document.getElementById("tile-icon");
const tileNameInput = document.getElementById("tile-name");
const tileUrlInput = document.getElementById("tile-url");
const mirrorsList = document.getElementById("mirrors-list");

const gamesMenu = document.getElementById("games-menu");
const gameStage = document.getElementById("game-stage");
const gameTitleEl = document.getElementById("game-title");
const gameScoreEl = document.getElementById("game-score");
const gameBestEl = document.getElementById("game-best");
const gameCanvasWrap = document.getElementById("game-canvas-wrap");

let activeNodeUrl = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;

function getDefaultTiles() {
  return [
    { icon: "▶", name: "YouTube", url: atob("aHR0cHM6Ly93d3cueW91dHViZS5jb20=") },
    { icon: "◎", name: "Instagram", url: atob("aHR0cHM6Ly93d3cuaW5zdGFncmFtLmNvbS9hY2NvdW50cy9sb2dpbi8=") },
    { icon: "✦", name: "Poki", url: atob("aHR0cHM6Ly9wb2tpLmNvbQ==") },
    { icon: "🔎", name: "Google", url: atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbQ==") },
    { icon: "💬", name: "Discord", url: atob("aHR0cHM6Ly9kaXNjb3JkLmNvbS9hcHA=") },
    { icon: "👽", name: "Reddit", url: atob("aHR0cHM6Ly93d3cucmVkZGl0LmNvbQ==") },
    { icon: "🎬", name: "TikTok", url: atob("aHR0cHM6Ly93d3cudGlrdG9rLmNvbQ==") },
  ];
}

function getDefaultBookmarks() {
  return [
    { name: "Google", url: atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbQ==") },
    { name: "Videos", url: atob("aHR0cHM6Ly93d3cueW91dHViZS5jb20=") },
    { name: "Activities", url: atob("aHR0cHM6Ly9wb2tpLmNvbQ==") },
  ];
}

function loadPrefs() {
  const defaults = {
    cloak: "classroom",
    panicKey: "dbl-Escape",
    panicUrl: "https://classroom.google.com",
    autoPopout: false,
    autoSleep: true,
    theme: "midnight",
    cursor: "default",
    blur: 16,
    customCss: "",
    userAgent: "default",
    customColors: null,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

function savePrefs() { localStorage.setItem(PREFS_KEY, JSON.stringify(prefs)); }

function loadTiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(TILES_KEY));
    if (Array.isArray(saved) && saved.length > 0) {
      return saved.filter((t) => !/spotify\.com/i.test(t.url || ""));
    }
  } catch {}
  return getDefaultTiles();
}

function loadBookmarks() {
  try {
    const saved = JSON.parse(localStorage.getItem(BM_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return getDefaultBookmarks();
}

function loadHistory() {
  try {
    const saved = JSON.parse(localStorage.getItem(HISTORY_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [];
}

let prefs = loadPrefs();
let tiles = loadTiles();
let bookmarks = loadBookmarks();
let historyItems = loadHistory();
let controller = null;
let bootPromise = null;
let tabs = [];
let activeTabId = null;
let tabCounter = 0;
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
}

// ================= FLOATING, DRAGGABLE OS WINDOWS =================
let topZ = 55;
const WIN_BUTTON_MAP = {
  "win-music": "btn-music",
  "win-chat": "btn-chat",
  "win-games": "btn-games",
  "win-mirrors": "btn-mirrors",
  "win-settings": "btn-node",
};

function focusWindow(winEl) {
  if (!winEl) return;
  winEl.style.zIndex = String(++topZ);
}

function openWindow(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.add("open");
  focusWindow(el);
  const btn = document.getElementById(WIN_BUTTON_MAP[id]);
  if (btn) btn.classList.add("running");
}

function minimizeWindow(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");
}

function closeWindow(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.classList.remove("open");
  const btn = document.getElementById(WIN_BUTTON_MAP[id]);
  if (btn) btn.classList.remove("running");
  if (id === "win-games") closeActiveGame();
}

function toggleWindow(id, onOpen) {
  const el = document.getElementById(id);
  if (!el) return;
  if (el.classList.contains("open")) {
    minimizeWindow(id);
  } else {
    if (onOpen) onOpen();
    openWindow(id);
  }
}

document.querySelectorAll(".os-window").forEach((winEl) => {
  winEl.addEventListener("mousedown", () => focusWindow(winEl));
  const header = winEl.querySelector(".win-header");
  if (!header) return;

  let dragging = false, offsetX = 0, offsetY = 0;
  header.addEventListener("mousedown", (e) => {
    if (e.target.closest(".win-controls")) return;
    dragging = true;
    const rect = winEl.getBoundingClientRect();
    winEl.classList.add("dragged");
    winEl.style.left = rect.left + "px";
    winEl.style.top = rect.top + "px";
    offsetX = e.clientX - rect.left;
    offsetY = e.clientY - rect.top;
    focusWindow(winEl);
  });

  window.addEventListener("mousemove", (e) => {
    if (!dragging) return;
    const x = Math.max(0, Math.min(window.innerWidth - 120, e.clientX - offsetX));
    const y = Math.max(0, Math.min(window.innerHeight - 90, e.clientY - offsetY));
    winEl.style.left = x + "px";
    winEl.style.top = y + "px";
  });

  window.addEventListener("mouseup", () => { dragging = false; });
});

document.querySelectorAll(".win-min").forEach((b) => {
  b.addEventListener("click", () => minimizeWindow(b.dataset.win));
});
document.querySelectorAll(".win-close").forEach((b) => {
  b.addEventListener("click", () => closeWindow(b.dataset.win));
});

// ================= LIVE ANNOUNCEMENT BANNER =================
async function loadAnnouncements() {
  try {
    const res = await fetch(`/announcements.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (!data || !data.enabled || !data.message) return;
    if (localStorage.getItem(ANN_DISMISS_KEY) === String(data.id)) return;

    const banner = document.getElementById("announcement-banner");
    const textEl = document.getElementById("announcement-text");
    const actionBtn = document.getElementById("announcement-action");
    const closeBtn = document.getElementById("announcement-close");

    textEl.textContent = data.message;
    if (data.actionLabel) {
      actionBtn.textContent = data.actionLabel;
      actionBtn.style.display = "inline-flex";
      actionBtn.onclick = () => {
        if (data.actionType === "settings") openSettingsWindow();
        else if (data.actionType === "mirrors") openMirrorsWindow();
        else if (data.actionUrl) navigate(data.actionUrl);
      };
    } else {
      actionBtn.style.display = "none";
    }

    closeBtn.onclick = () => {
      localStorage.setItem(ANN_DISMISS_KEY, String(data.id));
      banner.classList.remove("open");
    };

    banner.classList.add("open");
  } catch {}
}

// ================= APPEARANCE, PHOTO THEME, CURSORS & CUSTOM CSS =================
function clearCustomColorVars() {
  const root = document.documentElement.style;
  ["--accent", "--accent-hover", "--accent-soft", "--accent-glow", "--border-glass", "--bg-tab-active", "--bg-radial"].forEach((v) =>
    root.removeProperty(v)
  );
}

function applyCustomColors(rgb) {
  if (!rgb) return clearCustomColorVars();
  const { r, g, b } = rgb;
  const root = document.documentElement.style;
  const clamp = (n) => Math.max(0, Math.min(255, Math.round(n)));
  const hr = clamp(r * 0.82), hg = clamp(g * 0.82), hb = clamp(b * 0.82);
  const sr = clamp(r + (255 - r) * 0.35), sg = clamp(g + (255 - g) * 0.35), sb = clamp(b + (255 - b) * 0.35);

  root.setProperty("--accent", `rgb(${r}, ${g}, ${b})`);
  root.setProperty("--accent-hover", `rgb(${hr}, ${hg}, ${hb})`);
  root.setProperty("--accent-soft", `rgb(${sr}, ${sg}, ${sb})`);
  root.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.45)`);
  root.setProperty("--border-glass", `rgba(${sr}, ${sg}, ${sb}, 0.28)`);
  root.setProperty("--bg-tab-active", `rgba(${r}, ${g}, ${b}, 0.28)`);
  root.setProperty("--bg-radial", `rgb(${clamp(r * 0.22)}, ${clamp(g * 0.22)}, ${clamp(b * 0.22)})`);
}

function applyWallpaper() {
  const savedImg = localStorage.getItem(WALLPAPER_KEY);
  if (savedImg) {
    homeView.style.backgroundImage = `url("${savedImg}")`;
    if (prefs.customColors) applyCustomColors(prefs.customColors);
  } else {
    homeView.style.backgroundImage = "";
    clearCustomColorVars();
  }
}

function applyAppearance() {
  document.documentElement.setAttribute("data-theme", prefs.theme || "midnight");
  document.documentElement.setAttribute("data-cursor", prefs.cursor || "default");
  document.documentElement.style.setProperty("--glass-blur", `${Number(prefs.blur ?? 16)}px`);
  if (customCssTag) customCssTag.textContent = prefs.customCss || "";
  applyWallpaper();
}

function extractDominantColor(img) {
  const c = document.createElement("canvas");
  c.width = 32; c.height = 32;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, 32, 32);
  const data = ctx.getImageData(0, 0, 32, 32).data;
  let sumR = 0, sumG = 0, sumB = 0, count = 0;
  let vibR = 0, vibG = 0, vibB = 0, vibCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (r + g + b) / 3;
    sumR += r; sumG += g; sumB += b; count++;
    if (sat > 0.28 && lum > 45 && lum < 225) { vibR += r; vibG += g; vibB += b; vibCount++; }
  }
  if (vibCount > 8) return { r: Math.round(vibR / vibCount), g: Math.round(vibG / vibCount), b: Math.round(vibB / vibCount) };
  return {
    r: Math.min(230, Math.max(70, Math.round(sumR / Math.max(1, count)))),
    g: Math.min(230, Math.max(70, Math.round(sumG / Math.max(1, count)))),
    b: Math.min(230, Math.max(70, Math.round(sumB / Math.max(1, count)))),
  };
}

document.getElementById("btn-upload-wallpaper")?.addEventListener("click", () => wallpaperFile?.click());
wallpaperFile?.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1280 / img.width, 720 / img.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      try { localStorage.setItem(WALLPAPER_KEY, canvas.toDataURL("image/jpeg", 0.72)); }
      catch { return alert("Photo too large for browser storage. Try a smaller image."); }
      prefs.customColors = extractDominantColor(img);
      savePrefs();
      applyWallpaper();
      showToast("Wallpaper set & colors matched!");
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
  e.target.value = "";
});

document.getElementById("btn-clear-wallpaper")?.addEventListener("click", () => {
  localStorage.removeItem(WALLPAPER_KEY);
  prefs.customColors = null;
  savePrefs();
  applyAppearance();
  showToast("Wallpaper cleared.");
});

// ================= CLOAK, PANIC & AUTO-POPOUT =================
function applyCloak(cloakId) {
  const preset = CLOAK_PRESETS[cloakId] || CLOAK_PRESETS.classroom;
  document.title = preset.title;
  let link = document.getElementById("site-favicon") || document.querySelector("link[rel~='icon']");
  if (!link) { link = document.createElement("link"); link.rel = "icon"; document.head.appendChild(link); }
  link.href = preset.icon;
}

function triggerPanic() {
  const target = prefs.panicUrl && /^https?:\/\//i.test(prefs.panicUrl) ? prefs.panicUrl : "https://classroom.google.com";
  try { window.top.location.replace(target); } catch { location.replace(target); }
}

function openCloakedPopout() {
  const preset = CLOAK_PRESETS[prefs.cloak] || CLOAK_PRESETS.classroom;
  const win = window.open("about" + ":blank", "_blank");
  if (!win) return false;
  const doc = win.document;
  doc.title = preset.title;
  const link = doc.createElement("link");
  link.rel = "icon"; link.href = preset.icon;
  doc.head.appendChild(link);
  const frame = doc.createElement("iframe");
  frame.src = location.href;
  frame.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:none;";
  doc.body.style.margin = "0";
  doc.body.appendChild(frame);
  location.replace(prefs.panicUrl || "https://classroom.google.com");
  return true;
}

let lastEscPress = 0;
function handlePanicKeyEvent(e) {
  if (!prefs.panicKey || prefs.panicKey === "off") return;
  const tag = (e.target && e.target.tagName) || "";
  const isTyping = tag === "INPUT" || tag === "TEXTAREA";
  if (prefs.panicKey === "dbl-Escape") {
    if (e.key === "Escape") {
      const now = Date.now();
      if (now - lastEscPress < 450) { e.preventDefault(); triggerPanic(); }
      lastEscPress = now;
    }
    return;
  }
  if (isTyping && prefs.panicKey !== "F9") return;
  if (e.key === prefs.panicKey) { e.preventDefault(); triggerPanic(); }
}
window.addEventListener("keydown", handlePanicKeyEvent, true);

applyAppearance();
applyCloak(prefs.cloak);

const initParams = new URLSearchParams(location.search);
if (prefs.autoPopout && window.self === window.top && !initParams.has("portal_unlock") && !initParams.has("sync_exp")) {
  if (!openCloakedPopout()) setTimeout(() => showToast("Allow popups for Auto-Popout."), 600);
}

// ================= INTENT:// INTERCEPTOR =================
function sanitizeTargetUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return rawUrl;
  const str = rawUrl.trim();
  if (/^intent:\/\//i.test(str)) {
    const fb = str.match(/S\.browser_fallback_url=([^;]+)/i);
    if (fb && fb[1]) { try { return decodeURIComponent(fb[1]); } catch {} }
    return str.replace(/^intent:\/\//i, "https://").split("#Intent")[0];
  }
  return str;
}

// ================= 24-HOUR STACKABLE KEY + CROSS-SITE SYNC =================
function fnvHash(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) { hash ^= str.charCodeAt(i); hash = Math.imul(hash, 16777619); }
  return (hash >>> 0).toString(36);
}
function signSyncExp(exp) { return fnvHash(`${KEY_CONFIG.secretSalt}-SYNC-${exp}`); }
function buildSyncedUrl(baseUrl) {
  const exp = Number(localStorage.getItem(PASS_KEY) || 0);
  if (exp <= Date.now()) return baseUrl;
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}sync_exp=${exp}&sig=${signSyncExp(exp)}`;
}
function getDailyCode() {
  const day = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
  const seed = `${KEY_CONFIG.secretSalt}-${day}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) { hash ^= seed.charCodeAt(i); hash = Math.imul(hash, 16777619); }
  return `SP-${((hash >>> 0) % 900000) + 100000}`;
}
function hasValidPass() {
  if (!KEY_CONFIG.enabled) return true;
  return Date.now() < Number(localStorage.getItem(PASS_KEY) || 0);
}
function formatTimeRemaining(ms) {
  if (ms <= 0) return "Expired";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const pad = (n) => String(n).padStart(2, "0");
  return d > 0 ? `${d}d ${pad(h)}h ${pad(m)}m` : `${pad(h)}h ${pad(m)}m ${pad(sec)}s`;
}
function updatePassTimer() {
  if (!KEY_CONFIG.enabled) {
    if (passTimerEl) passTimerEl.style.display = "none";
    if (stackTimeBtn) stackTimeBtn.style.display = "none";
    return;
  }
  const remaining = Number(localStorage.getItem(PASS_KEY) || 0) - Date.now();
  if (remaining <= 0) {
    if (passTimerEl) { passTimerEl.textContent = "Expired"; passTimerEl.classList.add("expiring"); }
    if (!accessGate.classList.contains("open")) accessGate.classList.add("open");
    return;
  }
  if (passTimerEl) {
    passTimerEl.textContent = formatTimeRemaining(remaining);
    passTimerEl.classList.toggle("expiring", remaining < 3600000);
  }
}
function grantPass(showDailyCode = false, stack = true) {
  const currentExp = Number(localStorage.getItem(PASS_KEY) || 0);
  const expiresAt = (stack ? Math.max(Date.now(), currentExp) : Date.now()) + KEY_CONFIG.durationHours * 3600000;
  localStorage.setItem(PASS_KEY, String(expiresAt));
  verifyShell.classList.remove("open");
  accessGate.classList.remove("open");
  verifyFrameEl.src = "about:blank";
  gateError.textContent = "";
  updatePassTimer();
  if (showDailyCode) {
    errorBox.style.color = "#60a5fa";
    errorBox.textContent = `+24h Added (${formatTimeRemaining(expiresAt - Date.now())} total) — Today's Code: ${getDailyCode()}`;
  }
  if (tabs.length === 0) restoreSession();
}
function checkUrlUnlockAndSync() {
  const params = new URLSearchParams(location.search);
  const syncExp = Number(params.get("sync_exp") || 0);
  const sig = params.get("sig") || "";
  if (syncExp > Date.now() && sig === signSyncExp(syncExp)) {
    if (syncExp > Number(localStorage.getItem(PASS_KEY) || 0)) localStorage.setItem(PASS_KEY, String(syncExp));
    history.replaceState({}, "", location.pathname);
    accessGate.classList.remove("open");
    updatePassTimer();
    setTimeout(() => showToast("Timer synced across websites!"), 300);
    return true;
  }
  if (params.get("portal_unlock") === "true") {
    history.replaceState({}, "", location.pathname);
    grantPass(true, true);
    return true;
  }
  return false;
}

let verifyControllerFrame = null;

async function startDirectCheckpoint() {
  gateError.style.color = "#93c5fd";
  gateError.textContent = "Loading verification inside proxy...";

  try {
    await bootEngine();
    const utils = globalThis["$" + "scram" + "jetUtils"];

    verifyShell.classList.add("open");

    if (!verifyControllerFrame) {
      verifyControllerFrame = controller.createFrame(verifyFrameEl, {
        plugins: [
          new utils.UrlWatcherPlugin((url) => {
            const str = url.toString();
            if (str.includes("portal_unlock=true")) {
              verifyShell.classList.remove("open");
              verifyFrameEl.src = "about:blank";
              grantPass(true, true);
            }
          }),
          new utils.CatchEscapedLinksPlugin((url) => {
            if (verifyControllerFrame) verifyControllerFrame.go(url.toString());
            return url;
          }),
        ],
      });
    }

    verifyControllerFrame.go(KEY_CONFIG.checkpointUrl);
  } catch (err) {
    console.error("Proxied checkpoint failed:", err);
    verifyShell.classList.remove("open");
    gateError.style.color = "#f87171";
    gateError.textContent = "Proxy failed to load check. Try rotating your server IP in Settings.";
  }
}

window.addEventListener("storage", (e) => {
  if (e.key === PASS_KEY) {
    updatePassTimer();
    if (hasValidPass()) { accessGate.classList.remove("open"); if (tabs.length === 0) restoreSession(); }
  }
});
document.getElementById("btn-get-key")?.addEventListener("click", startDirectCheckpoint);
stackTimeBtn?.addEventListener("click", startDirectCheckpoint);
document.getElementById("btn-verify-cancel")?.addEventListener("click", () => { verifyShell.classList.remove("open"); verifyFrameEl.src = "about:blank"; });
document.getElementById("gate-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = gateCodeInput.value.trim().toUpperCase();
  if (entered === KEY_CONFIG.manualCode.toUpperCase() || entered === getDailyCode().toUpperCase()) {
    gateCodeInput.value = "";
    grantPass(false, true);
  } else {
    gateError.style.color = "#f87171";
    gateError.textContent = "Invalid access code.";
  }
});

// ================= MUSIC APP & PERSISTENT TASKBAR PLAYER =================
const audioEl = document.getElementById("global-audio");
const musicNpArt = document.getElementById("music-np-art");
const musicNpFallback = document.getElementById("music-np-art-fallback");
const musicNpTitle = document.getElementById("music-np-title");
const musicNpArtist = document.getElementById("music-np-artist");
const musicSeek = document.getElementById("music-seek");
const musicTime = document.getElementById("music-time");
const mPlayBtn = document.getElementById("m-play");
const tbPlayBtn = document.getElementById("tb-m-play");
const tbMusicTitle = document.getElementById("tb-m-title");
const musicResults = document.getElementById("music-results");
const albumResults = document.getElementById("album-results");
const playlistsList = document.getElementById("music-playlists-list");
const radioList = document.getElementById("music-radio-list");

let musicQueue = [...BUILTIN_STREAMS];
let queueIdx = -1;
let localMp3s = [];
let playlists = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(PLAYLISTS_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {}
  return [{ name: "Favorites", tracks: [] }];
})();

function savePlaylists() { localStorage.setItem(PLAYLISTS_KEY, JSON.stringify(playlists)); }

function updatePlayButtons() {
  const icon = audioEl.paused ? "▶" : "⏸";
  if (mPlayBtn) mPlayBtn.textContent = icon;
  if (tbPlayBtn) tbPlayBtn.textContent = icon;
}

function playTrackFromQueue(index) {
  if (!musicQueue.length) return;
  queueIdx = ((index % musicQueue.length) + musicQueue.length) % musicQueue.length;
  const track = musicQueue[queueIdx];
  audioEl.src = track.url;
  audioEl.play().catch(() => showToast("Click ▶ to start audio."));
  musicNpTitle.textContent = track.title;
  musicNpArtist.textContent = track.artist || "Unknown Artist";
  tbMusicTitle.textContent = track.title;
  if (track.art) {
    musicNpArt.src = track.art;
    musicNpArt.style.display = "block";
    musicNpFallback.style.display = "none";
  } else {
    musicNpArt.style.display = "none";
    musicNpFallback.style.display = "grid";
  }
  updatePlayButtons();
}

function playSingleTrack(track, list = null) {
  if (Array.isArray(list) && list.length) {
    musicQueue = list;
    const idx = list.findIndex((t) => t.url === track.url);
    playTrackFromQueue(idx >= 0 ? idx : 0);
  } else {
    musicQueue = [track];
    playTrackFromQueue(0);
  }
}

function promptAddToPlaylist(track) {
  if (!playlists.length) playlists.push({ name: "Favorites", tracks: [] });
  const names = playlists.map((p, i) => `${i + 1}. ${p.name}`).join("\n");
  const pick = prompt(`Add "${track.title}" to which playlist? (Enter number)\n${names}`, "1");
  const idx = Number(pick) - 1;
  if (!Number.isInteger(idx) || idx < 0 || idx >= playlists.length) return;
  if (!playlists[idx].tracks.some((t) => t.url === track.url)) {
    playlists[idx].tracks.push({ title: track.title, artist: track.artist, url: track.url, art: track.art || "" });
    savePlaylists();
    renderPlaylists();
    showToast(`Added to ${playlists[idx].name}`);
  }
}

function renderTrackList(container, tracks, isPlaylist = false, plIdx = -1) {
  container.innerHTML = "";
  if (!tracks.length) {
    container.innerHTML = `<p style="font-size:12px;color:var(--text-muted);text-align:center;padding:18px 0;">No tracks found.</p>`;
    return;
  }
  tracks.forEach((t, idx) => {
    const row = document.createElement("div");
    row.className = "track-row";
    row.innerHTML = `
      ${t.art ? `<img class="track-thumb" src="${t.art}" alt="" />` : `<div class="track-thumb" style="display:grid;place-items:center;">🎵</div>`}
      <div class="track-info">
        <div class="track-name"></div>
        <div class="track-sub"></div>
      </div>
      <button type="button" class="btn-primary btn-tr-play" style="padding:5px 10px;">▶</button>
      ${isPlaylist
        ? `<button type="button" class="btn-danger btn-tr-rm" style="padding:5px 9px;">×</button>`
        : `<button type="button" class="btn-secondary btn-tr-add" style="padding:5px 9px;" title="Add to Playlist">+</button>`}
    `;
    row.querySelector(".track-name").textContent = t.title;
    row.querySelector(".track-sub").textContent = t.artist || "";
    row.querySelector(".btn-tr-play").addEventListener("click", () => playSingleTrack(t, tracks));
    if (isPlaylist) {
      row.querySelector(".btn-tr-rm").addEventListener("click", () => {
        playlists[plIdx].tracks.splice(idx, 1);
        savePlaylists();
        renderPlaylists();
      });
    } else {
      row.querySelector(".btn-tr-add").addEventListener("click", () => promptAddToPlaylist(t));
    }
    container.appendChild(row);
  });
}

async function searchSongs(query) {
  musicResults.innerHTML = `<p style="text-align:center;padding:18px;color:var(--text-muted);">Searching...</p>`;
  let found = [];

  try {
    const r = await fetch(`https://discoveryprovider.audius.co/v1/tracks/search?query=${encodeURIComponent(query)}&app_name=ClassroomNotes`);
    if (r.ok) {
      const j = await r.json();
      if (Array.isArray(j.data)) {
        found = j.data.slice(0, 12).map((item) => ({
          title: item.title,
          artist: (item.user && item.user.name) || "Artist",
          art: (item.artwork && (item.artwork["150x150"] || item.artwork["480x480"])) || "",
          url: `https://discoveryprovider.audius.co/v1/tracks/${item.id}/stream?app_name=ClassroomNotes`,
        }));
      }
    }
  } catch {}

  try {
    const r2 = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=15`);
    if (r2.ok) {
      const j2 = await r2.json();
      const itunesTracks = (j2.results || [])
        .filter((x) => x.previewUrl)
        .map((x) => ({
          title: x.trackName,
          artist: `${x.artistName}${x.collectionName ? " • " + x.collectionName : ""}`,
          art: x.artworkUrl100 || "",
          url: x.previewUrl,
        }));
      found = found.concat(itunesTracks);
    }
  } catch {}

  renderTrackList(musicResults, found);
}

async function searchAlbums(query) {
  albumResults.innerHTML = `<p style="text-align:center;padding:18px;color:var(--text-muted);">Searching albums...</p>`;
  try {
    const r = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=album&limit=15`);
    const j = await r.json();
    const albums = j.results || [];
    albumResults.innerHTML = "";
    if (!albums.length) {
      albumResults.innerHTML = `<p style="text-align:center;padding:18px;color:var(--text-muted);">No albums found.</p>`;
      return;
    }
    for (const alb of albums) {
      const row = document.createElement("div");
      row.className = "track-row";
      row.innerHTML = `
        <img class="track-thumb" src="${alb.artworkUrl100 || ""}" alt="" />
        <div class="track-info">
          <div class="track-name"></div>
          <div class="track-sub"></div>
        </div>
        <button type="button" class="btn-primary btn-open-alb" style="padding:5px 10px;">Open Album</button>
      `;
      row.querySelector(".track-name").textContent = alb.collectionName;
      row.querySelector(".track-sub").textContent = `${alb.artistName} • ${alb.trackCount || "?"} tracks`;
      row.querySelector(".btn-open-alb").addEventListener("click", () => loadAlbumTracks(alb));
      albumResults.appendChild(row);
    }
  } catch {
    albumResults.innerHTML = `<p style="text-align:center;padding:18px;color:#f87171;">Album search failed.</p>`;
  }
}

async function loadAlbumTracks(alb) {
  albumResults.innerHTML = `<p style="text-align:center;padding:18px;color:var(--text-muted);">Loading album tracks...</p>`;
  try {
    const r = await fetch(`https://itunes.apple.com/lookup?id=${alb.collectionId}&entity=song`);
    const j = await r.json();
    const tracks = (j.results || [])
      .filter((x) => x.wrapperType === "track" && x.previewUrl)
      .map((x) => ({
        title: x.trackName,
        artist: x.artistName,
        art: x.artworkUrl100 || alb.artworkUrl100 || "",
        url: x.previewUrl,
      }));

    albumResults.innerHTML = "";
    const bar = document.createElement("div");
    bar.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;";
    bar.innerHTML = `
      <strong style="font-size:13px;">💿 ${alb.collectionName} — ${alb.artistName}</strong>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-primary" id="btn-play-whole-alb" style="padding:4px 10px;font-size:12px;">▶ Play Album</button>
      </div>
    `;
    albumResults.appendChild(bar);
    bar.querySelector("#btn-play-whole-alb").addEventListener("click", () => {
      if (tracks.length) playSingleTrack(tracks[0], tracks);
    });

    const listWrap = document.createElement("div");
    listWrap.className = "music-list";
    albumResults.appendChild(listWrap);
    renderTrackList(listWrap, tracks);
  } catch {
    albumResults.innerHTML = `<p style="text-align:center;padding:18px;color:#f87171;">Could not load album.</p>`;
  }
}

function renderPlaylists() {
  playlistsList.innerHTML = "";
  playlists.forEach((pl, idx) => {
    const box = document.createElement("div");
    box.style.cssText = "padding:10px;border-radius:10px;background:rgba(2,6,23,0.55);border:1px solid var(--border-glass);display:flex;flex-direction:column;gap:8px;";
    const head = document.createElement("div");
    head.style.cssText = "display:flex;justify-content:space-between;align-items:center;";
    head.innerHTML = `
      <strong style="font-size:13px;">📂 ${pl.name} (${pl.tracks.length})</strong>
      <div style="display:flex;gap:6px;">
        <button type="button" class="btn-primary btn-pl-play" style="padding:4px 10px;font-size:11.5px;">▶ Play All</button>
        <button type="button" class="btn-danger btn-pl-del" style="padding:4px 9px;font-size:11.5px;">Delete</button>
      </div>
    `;
    head.querySelector(".btn-pl-play").addEventListener("click", () => {
      if (!pl.tracks.length) return showToast("Playlist is empty.");
      playSingleTrack(pl.tracks[0], pl.tracks);
    });
    head.querySelector(".btn-pl-del").addEventListener("click", () => {
      playlists.splice(idx, 1);
      savePlaylists();
      renderPlaylists();
    });
    box.appendChild(head);
    const sub = document.createElement("div");
    sub.style.cssText = "display:flex;flex-direction:column;gap:6px;";
    renderTrackList(sub, pl.tracks, true, idx);
    box.appendChild(sub);
    playlistsList.appendChild(box);
  });
}

function renderRadioAndMp3() {
  renderTrackList(radioList, [...localMp3s, ...BUILTIN_STREAMS]);
}

document.querySelectorAll(".app-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".app-tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".app-pane").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("mtab-" + btn.dataset.mtab)?.classList.add("active");
  });
});

document.getElementById("music-search-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("music-search-input").value.trim();
  if (q) searchSongs(q);
});
document.getElementById("album-search-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = document.getElementById("album-search-input").value.trim();
  if (q) searchAlbums(q);
});
document.getElementById("btn-new-playlist")?.addEventListener("click", () => {
  const input = document.getElementById("new-playlist-name");
  const name = input.value.trim();
  if (!name) return;
  playlists.push({ name, tracks: [] });
  input.value = "";
  savePlaylists();
  renderPlaylists();
  showToast(`Created playlist "${name}"`);
});
document.getElementById("btn-upload-mp3")?.addEventListener("click", () => document.getElementById("music-mp3-input")?.click());
document.getElementById("music-mp3-input")?.addEventListener("change", (e) => {
  const files = Array.from(e.target.files || []);
  for (const f of files) {
    localMp3s.unshift({ title: f.name.replace(/\.[^.]+$/, ""), artist: "Local MP3", url: URL.createObjectURL(f), art: "" });
  }
  renderRadioAndMp3();
  if (files.length) showToast(`Added ${files.length} local track(s)`);
  e.target.value = "";
});

function toggleAudioPlay() {
  if (!audioEl.src) return playTrackFromQueue(0);
  if (audioEl.paused) audioEl.play().catch(() => {});
  else audioEl.pause();
  updatePlayButtons();
}

mPlayBtn?.addEventListener("click", toggleAudioPlay);
tbPlayBtn?.addEventListener("click", toggleAudioPlay);
document.getElementById("m-prev")?.addEventListener("click", () => playTrackFromQueue(queueIdx - 1));
document.getElementById("m-next")?.addEventListener("click", () => playTrackFromQueue(queueIdx + 1));
document.getElementById("tb-m-prev")?.addEventListener("click", () => playTrackFromQueue(queueIdx - 1));
document.getElementById("tb-m-next")?.addEventListener("click", () => playTrackFromQueue(queueIdx + 1));
tbMusicTitle?.addEventListener("click", () => openWindow("win-music"));

document.getElementById("m-vol")?.addEventListener("input", (e) => { audioEl.volume = Number(e.target.value); });
audioEl.volume = 0.8;
audioEl.addEventListener("play", updatePlayButtons);
audioEl.addEventListener("pause", updatePlayButtons);
audioEl.addEventListener("ended", () => playTrackFromQueue(queueIdx + 1));
audioEl.addEventListener("timeupdate", () => {
  if (!audioEl.duration || !isFinite(audioEl.duration)) return;
  musicSeek.value = String(Math.round((audioEl.currentTime / audioEl.duration) * 100));
  const m = Math.floor(audioEl.currentTime / 60), s = Math.floor(audioEl.currentTime % 60);
  musicTime.textContent = `${m}:${String(s).padStart(2, "0")}`;
});
musicSeek?.addEventListener("input", () => {
  if (audioEl.duration && isFinite(audioEl.duration)) {
    audioEl.currentTime = (Number(musicSeek.value) / 100) * audioEl.duration;
  }
});

function openMusicApp() {
  renderPlaylists();
  renderRadioAndMp3();
  openWindow("win-music");
}
document.getElementById("btn-music")?.addEventListener("click", () => toggleWindow("win-music", () => { renderPlaylists(); renderRadioAndMp3(); }));

// ================= BUILT-IN LIVE CHATROOM =================
const chatStatus = document.getElementById("chat-status");
const chatNameInput = document.getElementById("chat-name-input");
const chatMessages = document.getElementById("chat-messages");
const chatInput = document.getElementById("chat-input");

let chatNick = localStorage.getItem(CHAT_NAME_KEY) || `Student${Math.floor(100 + Math.random() * 899)}`;
if (chatNameInput) chatNameInput.value = chatNick;
let chatWs = null;
const localChatChannel = "BroadcastChannel" in window ? new BroadcastChannel("study_portal_chat") : null;

function appendChatMessage({ user, text, time, sys = false }) {
  if (!chatMessages) return;
  const div = document.createElement("div");
  if (sys) {
    div.className = "chat-msg sys";
    div.textContent = text;
  } else {
    div.className = "chat-msg" + (user === chatNick ? " me" : "");
    const tStr = new Date(time || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    div.innerHTML = `<div class="chat-meta"><span class="cm-u"></span><span class="cm-t">${tStr}</span></div><div class="cm-b"></div>`;
    div.querySelector(".cm-u").textContent = user;
    div.querySelector(".cm-b").textContent = text;
  }
  chatMessages.appendChild(div);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function connectChat() {
  if (chatWs && (chatWs.readyState === WebSocket.OPEN || chatWs.readyState === WebSocket.CONNECTING)) return;
  const wsUrl = (location.protocol === "https:" ? "wss://" : "ws://") + location.host + "/chat";
  try {
    chatWs = new WebSocket(wsUrl);
    chatWs.onopen = () => {
      chatStatus.textContent = "Live";
      chatStatus.className = "ping-badge ping-fast";
    };
    chatWs.onmessage = (e) => {
      try {
        const msg = JSON.parse(e.data);
        if (msg.type === "history" && Array.isArray(msg.items)) {
          chatMessages.innerHTML = "";
          msg.items.forEach(appendChatMessage);
        } else if (msg.type === "count") {
          chatStatus.textContent = `${msg.count} Online`;
        } else if (msg.type === "msg") {
          appendChatMessage(msg);
        }
      } catch {}
    };
    chatWs.onerror = () => {
      chatStatus.textContent = "Local Tab Mode";
      chatStatus.className = "ping-badge ping-slow";
    };
    chatWs.onclose = () => {
      chatStatus.textContent = "Local Tab Mode";
      chatStatus.className = "ping-badge ping-slow";
    };
  } catch {}
}

if (localChatChannel) {
  localChatChannel.onmessage = (e) => { if (e.data) appendChatMessage(e.data); };
}

document.getElementById("btn-chat-name")?.addEventListener("click", () => {
  const n = chatNameInput.value.trim();
  if (!n) return;
  chatNick = n;
  localStorage.setItem(CHAT_NAME_KEY, n);
  showToast(`Nickname set to ${n}`);
});

document.getElementById("chat-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (!text) return;
  const payload = { type: "msg", user: chatNick, text, time: Date.now() };
  if (chatWs && chatWs.readyState === WebSocket.OPEN) {
    chatWs.send(JSON.stringify(payload));
  } else {
    appendChatMessage(payload);
    localChatChannel?.postMessage(payload);
  }
  chatInput.value = "";
});

function openChatApp() {
  connectChat();
  openWindow("win-chat");
}
document.getElementById("btn-chat")?.addEventListener("click", () => toggleWindow("win-chat", connectChat));

// ================= TASKBAR CLOCK & START MENU =================
function updateClock() {
  const now = new Date();
  if (clockTimeEl) clockTimeEl.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  if (clockDateEl) clockDateEl.textContent = now.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" });
}
function closeStartMenu() { startMenu?.classList.remove("open"); startBtn?.classList.remove("open"); }
startBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = startMenu.classList.toggle("open");
  startBtn.classList.toggle("open", isOpen);
});
document.addEventListener("click", (e) => {
  if (startMenu?.classList.contains("open") && !startMenu.contains(e.target) && e.target !== startBtn) closeStartMenu();
});

function showDesktop() {
  const tab = getActiveTab();
  if (!tab) return;
  tab.isHome = true; tab.title = "Desktop"; tab.url = "";
  syncView(); saveSession();
}

document.getElementById("tb-desktop")?.addEventListener("click", showDesktop);
document.getElementById("sm-newtab")?.addEventListener("click", () => { closeStartMenu(); createTab(); });
document.getElementById("sm-music")?.addEventListener("click", () => { closeStartMenu(); openMusicApp(); });
document.getElementById("sm-chat")?.addEventListener("click", () => { closeStartMenu(); openChatApp(); });
document.getElementById("sm-games")?.addEventListener("click", () => { closeStartMenu(); openGamesHub(); });
document.getElementById("sm-links")?.addEventListener("click", () => { closeStartMenu(); openMirrorsWindow(); });
document.getElementById("sm-settings")?.addEventListener("click", () => { closeStartMenu(); openSettingsWindow(); });
document.getElementById("sm-history")?.addEventListener("click", () => { closeStartMenu(); renderHistory(); historyModal.classList.add("open"); });
document.getElementById("sm-popout")?.addEventListener("click", () => { closeStartMenu(); if (!openCloakedPopout()) alert("Allow popups."); });
document.getElementById("sm-panic")?.addEventListener("click", triggerPanic);
document.getElementById("sm-rotate")?.addEventListener("click", rotateNodeIp);

// ================= HISTORY, BOOKMARKS & DESKTOP ICONS =================
function recordHistory(url) {
  if (!url || url === "about:blank") return;
  const title = getLabelFromUrl(url);
  if (historyItems[0] && historyItems[0].url === url) return;
  historyItems.unshift({ title, url, time: Date.now() });
  if (historyItems.length > 100) historyItems.length = 100;
  localStorage.setItem(HISTORY_KEY, JSON.stringify(historyItems));
}
function renderHistory() {
  historyList.innerHTML = "";
  if (!historyItems.length) { historyList.innerHTML = `<p style="text-align:center;padding:18px 0;">No browsing history yet.</p>`; return; }
  for (const item of historyItems) {
    const row = document.createElement("div");
    row.className = "history-item";
    const timeStr = new Date(item.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    row.innerHTML = `<div class="history-meta"><div class="history-title"></div><div class="history-url"></div></div><span class="history-time">${timeStr}</span>`;
    row.querySelector(".history-title").textContent = item.title;
    row.querySelector(".history-url").textContent = item.url;
    row.addEventListener("click", () => { historyModal.classList.remove("open"); navigate(item.url); });
    historyList.appendChild(row);
  }
}
document.getElementById("btn-history")?.addEventListener("click", () => { renderHistory(); historyModal.classList.add("open"); });
document.getElementById("btn-history-close")?.addEventListener("click", () => historyModal.classList.remove("open"));
document.getElementById("btn-wipe-all")?.addEventListener("click", () => {
  localStorage.removeItem(HISTORY_KEY); localStorage.removeItem(BM_KEY); localStorage.removeItem(SESSION_KEY);
  historyItems = []; bookmarks = getDefaultBookmarks();
  renderBookmarks(); renderHistory();
  tabs.forEach((t) => t.iframeEl?.remove());
  tabs = []; activeTabId = null; createTab();
  historyModal.classList.remove("open");
  showToast("Reset complete.");
});
historyModal?.addEventListener("click", (e) => { if (e.target === historyModal) historyModal.classList.remove("open"); });

function saveSession() {
  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify({
      activeIndex: Math.max(0, tabs.findIndex((t) => t.id === activeTabId)),
      tabs: tabs.map((t) => ({ title: t.title, url: t.url, isHome: t.isHome })),
    }));
  } catch {}
}
function saveBookmarks() { localStorage.setItem(BM_KEY, JSON.stringify(bookmarks)); renderBookmarks(); updateStarState(); }
function renderBookmarks() {
  bookmarksBar.innerHTML = "";
  bookmarks.forEach((bm, idx) => {
    const item = document.createElement("div");
    item.className = "bm-item"; item.title = bm.url;
    const label = document.createElement("span"); label.textContent = bm.name;
    const del = document.createElement("button"); del.className = "bm-del"; del.type = "button"; del.textContent = "×";
    del.addEventListener("click", (e) => { e.stopPropagation(); bookmarks.splice(idx, 1); saveBookmarks(); });
    item.append(label, del);
    item.addEventListener("click", () => navigate(bm.url));
    bookmarksBar.appendChild(item);
  });
  const addBtn = document.createElement("button");
  addBtn.className = "bm-add"; addBtn.type = "button"; addBtn.textContent = "+ Bookmark";
  addBtn.addEventListener("click", () => {
    const active = getActiveTab();
    bmNameInput.value = active && !active.isHome ? active.title : "";
    bmUrlInput.value = active && !active.isHome ? active.url : "";
    bmModal.classList.add("open"); bmNameInput.focus();
  });
  bookmarksBar.appendChild(addBtn);
}
function updateStarState() {
  const active = getActiveTab();
  const isStarred = active && !active.isHome && bookmarks.some((b) => b.url === active.url);
  starBtn.textContent = isStarred ? "★" : "☆";
  starBtn.classList.toggle("starred", Boolean(isStarred));
}
function saveTiles() { localStorage.setItem(TILES_KEY, JSON.stringify(tiles)); renderShortcuts(); }
function renderShortcuts() {
  shortcutsGrid.innerHTML = "";
  const systemApps = [
    { icon: "🎵", name: "Music", action: openMusicApp },
    { icon: "💬", name: "Live Chat", action: openChatApp },
    { icon: "🎮", name: "Games Hub", action: openGamesHub },
    { icon: "🔗", name: "Sync Links", action: openMirrorsWindow },
    { icon: "⚙️", name: "Settings", action: openSettingsWindow },
  ];
  for (const app of systemApps) {
    const el = document.createElement("div");
    el.className = "desk-icon";
    el.innerHTML = `<div class="d-glyph">${app.icon}</div><div class="d-label">${app.name}</div>`;
    el.addEventListener("click", app.action);
    shortcutsGrid.appendChild(el);
  }
  tiles.forEach((tile, idx) => {
    const el = document.createElement("div");
    el.className = "desk-icon"; el.title = tile.url;
    const delBtn = document.createElement("button");
    delBtn.className = "desk-del"; delBtn.type = "button"; delBtn.textContent = "×";
    delBtn.addEventListener("click", (e) => { e.stopPropagation(); tiles.splice(idx, 1); saveTiles(); });
    const glyph = document.createElement("div"); glyph.className = "d-glyph"; glyph.textContent = tile.icon || "🌐";
    const label = document.createElement("div"); label.className = "d-label"; label.textContent = tile.name;
    el.append(delBtn, glyph, label);
    el.addEventListener("click", () => navigate(tile.url));
    shortcutsGrid.appendChild(el);
  });
  const addEl = document.createElement("div");
  addEl.className = "desk-icon";
  addEl.style.borderStyle = "dashed"; addEl.style.borderColor = "var(--border-glass)";
  addEl.innerHTML = `<div class="d-glyph">＋</div><div class="d-label">Add Site</div>`;
  addEl.addEventListener("click", () => { tileIconInput.value = "🌐"; tileNameInput.value = ""; tileUrlInput.value = ""; tileModal.classList.add("open"); tileNameInput.focus(); });
  shortcutsGrid.appendChild(addEl);
}

document.getElementById("btn-tile-cancel")?.addEventListener("click", () => tileModal.classList.remove("open"));
document.getElementById("btn-tile-save")?.addEventListener("click", () => {
  const icon = tileIconInput.value.trim() || "🌐", name = tileNameInput.value.trim(), formatted = formatInput(tileUrlInput.value.trim());
  if (!name || !formatted) return alert("Enter both a name and a URL.");
  tiles.push({ icon, name, url: formatted }); saveTiles(); tileModal.classList.remove("open");
});
tileModal?.addEventListener("click", (e) => { if (e.target === tileModal) tileModal.classList.remove("open"); });

// ================= PING & CORE PROXY ENGINE =================
function wsToHttpOrigin(wsUrl) {
  try { return new URL(wsUrl.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:")).origin + "/"; } catch { return null; }
}
async function pingServer(wsUrl, timeoutMs = 4500) {
  const httpUrl = wsToHttpOrigin(wsUrl);
  if (!httpUrl) return { ok: false, ms: null };
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  const start = performance.now();
  try {
    await fetch(httpUrl, { mode: "no-cors", cache: "no-store", signal: ctrl.signal });
    clearTimeout(timer);
    return { ok: true, ms: Math.round(performance.now() - start) };
  } catch { clearTimeout(timer); return { ok: false, ms: null }; }
}
async function renderServerPings() {
  if (!nodePingList) return;
  nodePingList.innerHTML = "";
  const rows = NODE_PRESETS.map((node) => {
    const row = document.createElement("div");
    row.className = "ping-row";
    row.innerHTML = `<span>${node.name}${node.url === activeNodeUrl ? " •" : ""}</span><span class="ping-badge ping-wait">Pinging...</span>`;
    nodePingList.appendChild(row);
    return { node, badge: row.querySelector(".ping-badge") };
  });
  await Promise.all(rows.map(async ({ node, badge }) => {
    const res = await pingServer(node.url);
    badge.textContent = res.ok ? `${res.ms}ms` : "Sleeping";
    badge.className = "ping-badge " + (res.ok ? (res.ms < 450 ? "ping-fast" : "ping-slow") : "ping-down");
  }));
}

function getActiveNodeLabel() {
  const match = NODE_PRESETS.find((n) => n.url === activeNodeUrl);
  return match ? (match.id === "default" ? "Online" : match.name) : "Custom Node";
}
async function getControllingWorker() {
  const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  await navigator.serviceWorker.ready;
  if (navigator.serviceWorker.controller) return navigator.serviceWorker.controller;
  return await new Promise((resolve) => {
    const onChange = () => {
      if (navigator.serviceWorker.controller) {
        navigator.serviceWorker.removeEventListener("controllerchange", onChange);
        resolve(navigator.serviceWorker.controller);
      }
    };
    navigator.serviceWorker.addEventListener("controllerchange", onChange);
    if (reg.active) resolve(reg.active);
  });
}
async function bootEngine(attempt = 0) {
  if (bootPromise) return bootPromise;
  bootPromise = (async () => {
    try {
      statusPill.textContent = attempt > 0 ? "Failover..." : "Loading...";
      const serviceworker = await getControllingWorker();
      const netMod = await import("/net/index.mjs");
      const NetClient = netMod.default || netMod.LibcurlClient;
      const transport = new NetClient({ wisp: activeNodeUrl, websocket: activeNodeUrl });
      const { Controller } = globalThis["$" + "scram" + "jetController"];
      controller = new Controller({
        serviceworker,
        transport,
        config: { prefix: "/view/", scramjetPath: "/core/runtime.js", wasmPath: "/core/runtime.wasm", injectPath: "/ctl/controller.inject.js" },
      });
      await Promise.race([
        controller.wait(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Node timeout")), 7000)),
      ]);
      statusPill.textContent = getActiveNodeLabel();
    } catch (err) {
      bootPromise = null;
      if (attempt < NODE_PRESETS.length - 1) {
        const curIdx = NODE_PRESETS.findIndex((n) => n.url === activeNodeUrl);
        const nextNode = NODE_PRESETS[(curIdx + 1) % NODE_PRESETS.length];
        activeNodeUrl = nextNode.url;
        if (nextNode.id === "default") localStorage.removeItem(NODE_KEY);
        else localStorage.setItem(NODE_KEY, nextNode.url);
        showToast(`Switched to ${nextNode.name}`);
        return bootEngine(attempt + 1);
      }
      statusPill.textContent = "Error";
      errorBox.style.color = "#f87171";
      errorBox.textContent = err.message || String(err);
      throw err;
    }
  })();
  return bootPromise;
}

// ================= TABS & TAB SLEEPING =================
setInterval(() => {
  if (!prefs.autoSleep) return;
  const now = Date.now();
  let changed = false;
  for (const tab of tabs) {
    if (tab.id !== activeTabId && !tab.isHome && tab.iframeEl && now - (tab.lastActive || now) > 300000) {
      tab.iframeEl.remove(); tab.iframeEl = null; tab.viewFrame = null; tab.isSleeping = true; changed = true;
    }
  }
  if (changed) renderTabs();
}, 30000);

function getLabelFromUrl(rawUrl) {
  try { return new URL(rawUrl).hostname.replace(/^www\./, "") || "Tab"; } catch { return "Tab"; }
}
function getActiveTab() { return tabs.find((t) => t.id === activeTabId) || null; }

function renderTabs() {
  tabBar.querySelectorAll(".tab").forEach((el) => el.remove());
  if (taskbarWindows) taskbarWindows.innerHTML = "";
  for (const tab of tabs) {
    const el = document.createElement("div");
    el.className = "tab" + (tab.id === activeTabId ? " active" : "") + (tab.isSleeping ? " sleeping" : "");
    const titleSpan = document.createElement("span");
    titleSpan.className = "tab-title";
    titleSpan.textContent = (tab.isSleeping ? "💤 " : "") + tab.title;
    const closeBtn = document.createElement("button");
    closeBtn.className = "tab-close"; closeBtn.type = "button"; closeBtn.textContent = "×";
    closeBtn.addEventListener("click", (e) => { e.stopPropagation(); closeTab(tab.id); });
    el.append(titleSpan, closeBtn);
    el.addEventListener("click", () => switchTab(tab.id));
    tabBar.insertBefore(el, newTabBtn);

    if (taskbarWindows) {
      const tbBtn = document.createElement("button");
      tbBtn.type = "button";
      tbBtn.className = "tb-win" + (tab.id === activeTabId && !tab.isHome ? " active" : "");
      tbBtn.textContent = tab.isHome ? "🖥️ Desktop" : `🌐 ${tab.title}`;
      tbBtn.addEventListener("click", () => (tab.id === activeTabId && !tab.isHome ? showDesktop() : switchTab(tab.id)));
      taskbarWindows.appendChild(tbBtn);
    }
  }
}

function syncView() {
  const active = getActiveTab();
  for (const tab of tabs) {
    if (tab.iframeEl) tab.iframeEl.classList.toggle("active", Boolean(active && tab.id === active.id && !tab.isHome));
  }
  if (!active || active.isHome) { homeView.classList.remove("hidden"); topUrl.value = ""; heroUrl.value = ""; }
  else { homeView.classList.add("hidden"); topUrl.value = active.url; }
  renderTabs(); updateStarState();
}

function createTab(initialUrl = null, skipSave = false) {
  const id = ++tabCounter;
  tabs.push({ id, title: "Desktop", url: "", isHome: true, isSleeping: false, lastActive: Date.now(), iframeEl: null, viewFrame: null });
  activeTabId = id; syncView();
  if (!skipSave) saveSession();
  if (initialUrl) navigate(initialUrl);
  return tabs[tabs.length - 1];
}

async function switchTab(id) {
  const tab = tabs.find((t) => t.id === id);
  if (!tab) return;
  activeTabId = id; tab.lastActive = Date.now(); tab.isSleeping = false;
  syncView(); saveSession();
  if (!tab.isHome && tab.url && !tab.viewFrame) {
    const viewFrame = await ensureTabFrame(tab);
    syncView(); viewFrame.go(tab.url);
  }
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;
  const [removed] = tabs.splice(idx, 1);
  removed.iframeEl?.remove();
  if (!tabs.length) return createTab();
  if (activeTabId === id) { activeTabId = tabs[Math.max(0, idx - 1)].id; }
  syncView(); saveSession();
}

function formatInput(raw) {
  const cleaned = sanitizeTargetUrl(raw);
  if (!cleaned) return null;
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  if (cleaned.includes(".") && !cleaned.includes(" ")) return "https://" + cleaned;
  return "https://www.google.com/search?q=" + encodeURIComponent(cleaned);
}

function patchFramePopups(iframeEl, tab) {
  try {
    const win = iframeEl.contentWindow;
    const doc = iframeEl.contentDocument;
    if (!win || win.__popupPatched) return;
    win.__popupPatched = true;

    const customUA = UA_PRESETS[prefs.userAgent];
    if (customUA) {
      try {
        Object.defineProperty(win.navigator, "userAgent", { get: () => customUA, configurable: true });
      } catch {}
    }

    win.addEventListener("keydown", handlePanicKeyEvent, true);
    win.open = (popupUrl) => {
      if (popupUrl && tab.viewFrame) {
        const safeUrl = sanitizeTargetUrl(String(popupUrl));
        try { tab.viewFrame.go(new URL(safeUrl, tab.url || location.origin).toString()); }
        catch { tab.viewFrame.go(safeUrl); }
      }
      return win;
    };
    if (doc) {
      doc.addEventListener("click", (e) => {
        const link = e.target.closest && e.target.closest("a");
        if (!link || !link.href) return;
        const rawHref = link.getAttribute("href") || link.href;
        if (/^intent:/i.test(rawHref)) {
          e.preventDefault(); e.stopPropagation();
          const safe = sanitizeTargetUrl(rawHref);
          if (tab.viewFrame && safe) tab.viewFrame.go(safe);
          return;
        }
        if (link.target === "_blank") { e.preventDefault(); createTab(sanitizeTargetUrl(link.href)); }
      }, true);
    }
  } catch {}
}

async function ensureTabFrame(tab) {
  if (tab.viewFrame) return tab.viewFrame;
  await bootEngine();
  const utils = globalThis["$" + "scram" + "jetUtils"];
  const iframeEl = document.createElement("iframe");
  iframeEl.className = "tab-frame";
  iframeEl.allow = "autoplay; fullscreen; gamepad; encrypted-media; microphone; accelerometer; gyroscope; clipboard-read; clipboard-write";
  iframeEl.allowFullscreen = true;
  iframeEl.addEventListener("load", () => patchFramePopups(iframeEl, tab));
  framesContainer.appendChild(iframeEl);

  const viewFrame = controller.createFrame(iframeEl, {
    plugins: [
      new utils.HttpCachePlugin(),
      new utils.UrlWatcherPlugin((url) => {
        const rawStr = url.toString();
        if (/^intent:/i.test(rawStr)) {
          const safe = sanitizeTargetUrl(rawStr);
          if (tab.viewFrame && safe) tab.viewFrame.go(safe);
          return;
        }
        tab.url = rawStr; tab.title = getLabelFromUrl(rawStr); tab.lastActive = Date.now();
        recordHistory(rawStr);
        if (tab.id === activeTabId) { topUrl.value = rawStr; updateStarState(); }
        renderTabs(); saveSession();
      }),
      new utils.CatchEscapedLinksPlugin((url) => {
        const safe = sanitizeTargetUrl(url.toString());
        if (tab.viewFrame) tab.viewFrame.go(safe);
        return url;
      }),
    ],
  });
  tab.iframeEl = iframeEl; tab.viewFrame = viewFrame; tab.isSleeping = false;
  return viewFrame;
}

async function navigate(rawInput) {
  const target = formatInput(rawInput);
  if (!target) return;
  let tab = getActiveTab() || createTab();
  const viewFrame = await ensureTabFrame(tab);
  tab.isHome = false; tab.isSleeping = false; tab.lastActive = Date.now();
  tab.url = target; tab.title = getLabelFromUrl(target);
  recordHistory(target); syncView(); saveSession();
  viewFrame.go(target);
}

async function restoreSession() {
  try {
    const saved = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    if (!saved || !Array.isArray(saved.tabs) || !saved.tabs.length) return createTab();
    tabs = saved.tabs.map((item) => ({
      id: ++tabCounter, title: item.title || "Desktop", url: item.url || "",
      isHome: Boolean(item.isHome || !item.url), isSleeping: false, lastActive: Date.now(), iframeEl: null, viewFrame: null,
    }));
    activeTabId = tabs[Math.min(Math.max(0, Number(saved.activeIndex) || 0), tabs.length - 1)].id;
    syncView();
    const active = getActiveTab();
    if (active && !active.isHome && active.url) {
      const viewFrame = await ensureTabFrame(active);
      syncView(); viewFrame.go(active.url);
    }
  } catch { createTab(); }
}

// ================= NAVIGATION & SHORTCUTS =================
window.addEventListener("keydown", (e) => {
  if (!e.altKey || !hasValidPass()) return;
  const k = e.key.toLowerCase();
  if (k === "t") { e.preventDefault(); createTab(); }
  else if (k === "w") { e.preventDefault(); if (activeTabId) closeTab(activeTabId); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); const t = getActiveTab(); if (t?.viewFrame && !t.isHome) t.viewFrame.back(); }
  else if (e.key === "ArrowRight") { e.preventDefault(); const t = getActiveTab(); if (t?.viewFrame && !t.isHome) t.viewFrame.forward(); }
});

newTabBtn?.addEventListener("click", () => createTab());
document.getElementById("top-form")?.addEventListener("submit", (e) => { e.preventDefault(); navigate(topUrl.value); });
document.getElementById("hero-form")?.addEventListener("submit", (e) => { e.preventDefault(); navigate(heroUrl.value); });
document.getElementById("btn-home")?.addEventListener("click", showDesktop);
document.getElementById("btn-back")?.addEventListener("click", () => { const t = getActiveTab(); if (t?.viewFrame && !t.isHome) t.viewFrame.back(); });
document.getElementById("btn-forward")?.addEventListener("click", () => { const t = getActiveTab(); if (t?.viewFrame && !t.isHome) t.viewFrame.forward(); });
document.getElementById("btn-reload")?.addEventListener("click", () => { const t = getActiveTab(); if (t?.viewFrame && !t.isHome) t.viewFrame.reload(); });
document.getElementById("btn-fullscreen")?.addEventListener("click", () => { const t = getActiveTab(); if (t?.iframeEl && !t.isHome) t.iframeEl.requestFullscreen?.(); });
starBtn?.addEventListener("click", () => {
  const active = getActiveTab();
  if (!active || active.isHome || !active.url) return;
  const idx = bookmarks.findIndex((b) => b.url === active.url);
  if (idx !== -1) bookmarks.splice(idx, 1); else bookmarks.push({ name: active.title, url: active.url });
  saveBookmarks();
});
document.getElementById("btn-focus")?.addEventListener("click", () => { if (!openCloakedPopout()) alert("Allow popups."); });

// ================= SETTINGS WINDOW =================
document.querySelectorAll(".settings-tab").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".settings-tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".settings-pane").forEach((p) => p.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById("tab-" + btn.dataset.tab)?.classList.add("active");
  });
});

function populateNodePresets() {
  nodePreset.innerHTML = "";
  for (const preset of NODE_PRESETS) {
    const opt = document.createElement("option");
    opt.value = preset.id; opt.textContent = preset.name;
    nodePreset.appendChild(opt);
  }
  const c = document.createElement("option"); c.value = "custom"; c.textContent = "Custom Address (wss://...)";
  nodePreset.appendChild(c);
}

function hydrateSettingsForm() {
  populateNodePresets();
  const saved = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;
  const match = NODE_PRESETS.find((n) => n.url === saved);
  if (match) { nodePreset.value = match.id; nodeInput.value = match.url; nodeInput.disabled = true; }
  else { nodePreset.value = "custom"; nodeInput.value = saved; nodeInput.disabled = false; }

  uaPreset.value = prefs.userAgent || "default";
  cloakPreset.value = prefs.cloak;
  panicKeySelect.value = prefs.panicKey;
  panicUrlInput.value = prefs.panicUrl;
  autoPopoutToggle.checked = Boolean(prefs.autoPopout);
  autoSleepToggle.checked = Boolean(prefs.autoSleep);
  themePreset.value = prefs.theme;
  cursorPreset.value = prefs.cursor || "default";
  blurRange.value = String(prefs.blur ?? 16);
  blurVal.textContent = `${blurRange.value}px`;
  customCssInput.value = prefs.customCss || "";
  renderServerPings();
}

function openSettingsWindow() { hydrateSettingsForm(); openWindow("win-settings"); }
document.getElementById("btn-node")?.addEventListener("click", () => toggleWindow("win-settings", hydrateSettingsForm));
document.getElementById("btn-ping-refresh")?.addEventListener("click", renderServerPings);

nodePreset?.addEventListener("change", () => {
  if (nodePreset.value === "custom") {
    nodeInput.disabled = false;
    if (NODE_PRESETS.some((n) => n.url === nodeInput.value)) nodeInput.value = "";
    nodeInput.focus();
  } else {
    const selected = NODE_PRESETS.find((n) => n.id === nodePreset.value);
    nodeInput.value = selected ? selected.url : DEFAULT_NODE;
    nodeInput.disabled = true;
  }
});

themePreset?.addEventListener("change", () => document.documentElement.setAttribute("data-theme", themePreset.value));
cursorPreset?.addEventListener("change", () => document.documentElement.setAttribute("data-cursor", cursorPreset.value));
blurRange?.addEventListener("input", () => {
  blurVal.textContent = `${blurRange.value}px`;
  document.documentElement.style.setProperty("--glass-blur", `${blurRange.value}px`);
});

function rotateNodeIp() {
  const curIdx = NODE_PRESETS.findIndex((n) => n.url === activeNodeUrl);
  const nextNode = NODE_PRESETS[(curIdx + 1) % NODE_PRESETS.length];
  if (nextNode.id === "default") localStorage.removeItem(NODE_KEY);
  else localStorage.setItem(NODE_KEY, nextNode.url);
  location.reload();
}

document.getElementById("btn-reset-tiles")?.addEventListener("click", () => { tiles = getDefaultTiles(); saveTiles(); showToast("Desktop icons reset."); });
document.getElementById("btn-node-rotate")?.addEventListener("click", rotateNodeIp);
document.getElementById("btn-node-reset")?.addEventListener("click", () => { localStorage.removeItem(NODE_KEY); location.reload(); });
document.getElementById("btn-node-save")?.addEventListener("click", () => {
  prefs.userAgent = uaPreset.value;
  prefs.cloak = cloakPreset.value;
  prefs.panicKey = panicKeySelect.value;
  prefs.panicUrl = panicUrlInput.value.trim() || "https://classroom.google.com";
  prefs.autoPopout = autoPopoutToggle.checked;
  prefs.autoSleep = autoSleepToggle.checked;
  prefs.theme = themePreset.value;
  prefs.cursor = cursorPreset.value;
  prefs.blur = Number(blurRange.value);
  prefs.customCss = customCssInput.value;
  savePrefs();
  applyAppearance();
  applyCloak(prefs.cloak);

  const val = nodeInput.value.trim();
  const prevNode = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;
  let newNode = DEFAULT_NODE;
  if (nodePreset.value === "default" || !val || val === DEFAULT_NODE) {
    localStorage.removeItem(NODE_KEY);
  } else {
    if (!/^wss?:\/\//i.test(val)) return alert("Endpoint URL must start with wss:// or ws://");
    localStorage.setItem(NODE_KEY, val);
    newNode = val;
  }

  closeWindow("win-settings");
  if (newNode !== prevNode) location.reload();
  else showToast("Settings saved!");
});

// ================= BACKUP LINKS & SYNC WINDOW =================
function renderMirrorsList() {
  mirrorsList.innerHTML = "";
  for (const m of BACKUP_MIRRORS) {
    const syncedUrl = buildSyncedUrl(m.url);
    const row = document.createElement("div");
    row.className = "mirror-item";
    row.innerHTML = `
      <div class="history-meta"><div class="history-title"></div><div class="history-url"></div></div>
      <div class="mirror-actions">
        <button type="button" class="btn-secondary btn-copy-one" style="padding:5px 10px;font-size:12px;">Copy</button>
        <button type="button" class="btn-primary btn-open-one" style="padding:5px 10px;font-size:12px;">Open</button>
      </div>
    `;
    row.querySelector(".history-title").textContent = m.name;
    row.querySelector(".history-url").textContent = m.url;
    row.querySelector(".btn-copy-one").addEventListener("click", () => { navigator.clipboard?.writeText(syncedUrl); showToast(`Copied synced link`); });
    row.querySelector(".btn-open-one").addEventListener("click", () => window.open(syncedUrl, "_blank"));
    mirrorsList.appendChild(row);
  }
}
function openMirrorsWindow() { renderMirrorsList(); openWindow("win-mirrors"); }
document.getElementById("btn-mirrors")?.addEventListener("click", () => toggleWindow("win-mirrors", renderMirrorsList));
document.getElementById("btn-copy-sync")?.addEventListener("click", () => { navigator.clipboard?.writeText(buildSyncedUrl(location.origin + "/")); showToast("Synced timer link copied!"); });

// Bookmark Dialog
document.getElementById("btn-bm-cancel")?.addEventListener("click", () => bmModal.classList.remove("open"));
document.getElementById("btn-bm-save")?.addEventListener("click", () => {
  const name = bmNameInput.value.trim(), formatted = formatInput(bmUrlInput.value.trim());
  if (!name || !formatted) return alert("Enter both a name and a URL.");
  bookmarks.push({ name, url: formatted }); saveBookmarks(); bmModal.classList.remove("open");
});
bmModal?.addEventListener("click", (e) => { if (e.target === bmModal) bmModal.classList.remove("open"); });

// ================= BUILT-IN GAMES HUB =================
let currentGameId = null;
let stopCurrentGame = () => {};
function getBest(id) { return Number(localStorage.getItem("study_portal_best_" + id) || 0); }
function setScore(id, val) {
  gameScoreEl.textContent = String(val);
  const best = getBest(id);
  if (val > best) { localStorage.setItem("study_portal_best_" + id, String(val)); gameBestEl.textContent = String(val); }
  else gameBestEl.textContent = String(best);
}
function closeActiveGame() { stopCurrentGame(); stopCurrentGame = () => {}; gameCanvasWrap.innerHTML = ""; }
function launchGame(id) {
  closeActiveGame(); currentGameId = id;
  gamesMenu.style.display = "none"; document.getElementById("games-sub").style.display = "none";
  gameStage.classList.add("active"); setScore(id, 0);
  if (id === "snake") startSnake();
  else if (id === "2048") start2048();
  else if (id === "flappy") startFlappy();
  else if (id === "aim") startAim();
}

function startSnake() {
  gameTitleEl.textContent = "🐍 Neon Snake";
  const canvas = document.createElement("canvas"); canvas.width = 342; canvas.height = 342;
  gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d"), size = 18, cols = canvas.width / size;
  let snake = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }], dir = { x: 1, y: 0 }, nextDir = { x: 1, y: 0 }, food = { x: 14, y: 9 }, score = 0, dead = false;
  const onKey = (e) => {
    const k = e.key.toLowerCase();
    if ((k === "arrowup" || k === "w") && dir.y === 0) nextDir = { x: 0, y: -1 };
    else if ((k === "arrowdown" || k === "s") && dir.y === 0) nextDir = { x: 0, y: 1 };
    else if ((k === "arrowleft" || k === "a") && dir.x === 0) nextDir = { x: -1, y: 0 };
    else if ((k === "arrowright" || k === "d") && dir.x === 0) nextDir = { x: 1, y: 0 };
    else return;
    e.preventDefault();
  };
  window.addEventListener("keydown", onKey);
  const loop = setInterval(() => {
    if (dead) return;
    dir = nextDir;
    const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
    if (head.x < 0 || head.y < 0 || head.x >= cols || head.y >= cols || snake.some((s) => s.x === head.x && s.y === head.y)) {
      dead = true; ctx.fillStyle = "rgba(0,0,0,0.65)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f87171"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "center"; ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2); return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) { score += 10; setScore("snake", score); food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * cols) }; }
    else snake.pop();
    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f43f5e"; ctx.fillRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4);
    snake.forEach((s, i) => { ctx.fillStyle = i === 0 ? "#60a5fa" : "#3b82f6"; ctx.fillRect(s.x * size + 1, s.y * size + 1, size - 2, size - 2); });
  }, 105);
  stopCurrentGame = () => { clearInterval(loop); window.removeEventListener("keydown", onKey); };
}

function start2048() {
  gameTitleEl.textContent = "🔢 2048";
  const gridEl = document.createElement("div"); gridEl.className = "g2048-grid"; gameCanvasWrap.appendChild(gridEl);
  let board = Array(16).fill(0), score = 0;
  const colors = { 0: "#1e293b", 2: "#334155", 4: "#475569", 8: "#2563eb", 16: "#1d4ed8", 32: "#7c3aed", 64: "#9333ea", 128: "#059669", 256: "#10b981", 512: "#d97706", 1024: "#ea580c", 2048: "#facc15" };
  const addTile = () => { const empty = board.map((v, i) => (v === 0 ? i : -1)).filter((i) => i !== -1); if (empty.length) board[empty[Math.floor(Math.random() * empty.length)]] = Math.random() < 0.9 ? 2 : 4; };
  const draw = () => { gridEl.innerHTML = ""; board.forEach((v) => { const c = document.createElement("div"); c.className = "g2048-cell"; c.style.background = colors[v] || "#f59e0b"; if (v === 2048) c.style.color = "#020617"; c.textContent = v || ""; gridEl.appendChild(c); }); };
  const slide = (line) => { const a = line.filter((v) => v !== 0); for (let i = 0; i < a.length - 1; i++) { if (a[i] === a[i + 1]) { a[i] *= 2; score += a[i]; a.splice(i + 1, 1); } } while (a.length < 4) a.push(0); return a; };
  const move = (dir) => {
    const before = board.join(",");
    for (let i = 0; i < 4; i++) {
      let line = [];
      for (let j = 0; j < 4; j++) line.push(board[dir === "left" ? i * 4 + j : dir === "right" ? i * 4 + (3 - j) : dir === "up" ? j * 4 + i : (3 - j) * 4 + i]);
      const res = slide(line);
      for (let j = 0; j < 4; j++) board[dir === "left" ? i * 4 + j : dir === "right" ? i * 4 + (3 - j) : dir === "up" ? j * 4 + i : (3 - j) * 4 + i] = res[j];
    }
    if (board.join(",") !== before) { addTile(); setScore("2048", score); draw(); }
  };
  const onKey = (e) => { if (e.key === "ArrowLeft") move("left"); else if (e.key === "ArrowRight") move("right"); else if (e.key === "ArrowUp") move("up"); else if (e.key === "ArrowDown") move("down"); else return; e.preventDefault(); };
  window.addEventListener("keydown", onKey); addTile(); addTile(); draw();
  stopCurrentGame = () => window.removeEventListener("keydown", onKey);
}

function startFlappy() {
  gameTitleEl.textContent = "⚡ Flappy Pulse";
  const canvas = document.createElement("canvas"); canvas.width = 420; canvas.height = 330; gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let y = 150, vy = 0, score = 0, dead = false, rafId = 0, pipes = [{ x: 420, gapY: 105 }];
  const gap = 105, flap = () => { if (!dead) vy = -5.6; };
  const onKey = (e) => { if (e.code === "Space" || e.key === "ArrowUp") { e.preventDefault(); flap(); } };
  canvas.addEventListener("mousedown", flap); window.addEventListener("keydown", onKey);
  function frame() {
    if (!dead) {
      vy += 0.28; y += vy;
      if (y < 0 || y > canvas.height - 18) dead = true;
      pipes.forEach((p) => {
        p.x -= 2.4;
        if (!p.passed && p.x + 42 < 70) { p.passed = true; score++; setScore("flappy", score); }
        if (70 + 18 > p.x && 70 < p.x + 42 && (y < p.gapY || y + 18 > p.gapY + gap)) dead = true;
      });
      if (pipes[pipes.length - 1].x < 220) pipes.push({ x: 440, gapY: 45 + Math.random() * 130 });
      if (pipes[0].x < -50) pipes.shift();
    }
    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#10b981"; pipes.forEach((p) => { ctx.fillRect(p.x, 0, 42, p.gapY); ctx.fillRect(p.x, p.gapY + gap, 42, canvas.height - (p.gapY + gap)); });
    ctx.fillStyle = "#38bdf8"; ctx.fillRect(70, y, 18, 18);
    if (dead) { ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.fillRect(0, 0, canvas.width, canvas.height); ctx.fillStyle = "#f87171"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "center"; ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2); return; }
    rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);
  stopCurrentGame = () => { cancelAnimationFrame(rafId); canvas.removeEventListener("mousedown", flap); window.removeEventListener("keydown", onKey); };
}

function startAim() {
  gameTitleEl.textContent = "🎯 Aim Trainer (30s)";
  const canvas = document.createElement("canvas"); canvas.width = 460; canvas.height = 330; gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  let score = 0, timeLeft = 30, target = { x: 230, y: 165, r: 20 };
  const spawn = () => { target = { x: 36 + Math.random() * (canvas.width - 72), y: 36 + Math.random() * (canvas.height - 72), r: 20 }; };
  const draw = () => {
    ctx.fillStyle = "#020617"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#94a3b8"; ctx.font = "600 13px sans-serif"; ctx.textAlign = "left"; ctx.fillText(`Time: ${timeLeft}s`, 12, 22);
    if (timeLeft <= 0) { ctx.fillStyle = "#38bdf8"; ctx.font = "bold 22px sans-serif"; ctx.textAlign = "center"; ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2); return; }
    ctx.beginPath(); ctx.arc(target.x, target.y, target.r, 0, Math.PI * 2); ctx.fillStyle = "#3b82f6"; ctx.fill();
    ctx.beginPath(); ctx.arc(target.x, target.y, target.r * 0.45, 0, Math.PI * 2); ctx.fillStyle = "#f8fafc"; ctx.fill();
  };
  const onClick = (e) => {
    if (timeLeft <= 0) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width), my = (e.clientY - rect.top) * (canvas.height / rect.height);
    if (Math.hypot(mx - target.x, my - target.y) <= target.r + 4) { score++; setScore("aim", score); spawn(); draw(); }
  };
  canvas.addEventListener("mousedown", onClick);
  const timer = setInterval(() => { timeLeft--; draw(); if (timeLeft <= 0) clearInterval(timer); }, 1000);
  draw();
  stopCurrentGame = () => { clearInterval(timer); canvas.removeEventListener("mousedown", onClick); };
}

function openGamesHub() {
  closeActiveGame(); gameStage.classList.remove("active");
  gamesMenu.style.display = "grid"; document.getElementById("games-sub").style.display = "block";
  openWindow("win-games");
}
document.querySelectorAll(".game-card").forEach((c) => c.addEventListener("click", () => launchGame(c.dataset.game)));
document.getElementById("btn-games")?.addEventListener("click", () => toggleWindow("win-games", () => {
  closeActiveGame(); gameStage.classList.remove("active"); gamesMenu.style.display = "grid"; document.getElementById("games-sub").style.display = "block";
}));
document.getElementById("btn-game-back")?.addEventListener("click", () => { closeActiveGame(); gameStage.classList.remove("active"); gamesMenu.style.display = "grid"; document.getElementById("games-sub").style.display = "block"; });
document.getElementById("btn-game-restart")?.addEventListener("click", () => { if (currentGameId) launchGame(currentGameId); });

// ================= BOOT =================
renderShortcuts();
renderBookmarks();
updateClock();
setInterval(updateClock, 10000);
loadAnnouncements();
setInterval(loadAnnouncements, 300000);

const unlockedViaUrl = checkUrlUnlockAndSync();
if (!unlockedViaUrl && !hasValidPass()) {
  accessGate.classList.add("open");
  bootEngine();
} else {
  bootEngine().then(() => restoreSession());
}
updatePassTimer();
setInterval(updatePassTimer, 1000);