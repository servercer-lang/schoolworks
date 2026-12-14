// ================= KEY SYSTEM CONFIG =================
const KEY_CONFIG = {
  enabled: true, // Set to false to turn off the lock screen anytime
  checkpointUrl: "https://srnky.com/afG4",
  secretSalt: "STUDY_PORTAL_2026",
  manualCode: "STUDY24",
  durationHours: 24,
};

// ================= MULTI-NODE IP ROTATOR =================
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
// =========================================================

// Storage keys
const NODE_KEY = "study_portal_node_url";
const BM_KEY = "study_portal_bookmarks";
const TILES_KEY = "study_portal_tiles";
const SESSION_KEY = "study_portal_session";
const HISTORY_KEY = "study_portal_history";
const PASS_KEY = "study_portal_pass_exp";
const PREFS_KEY = "study_portal_prefs";
const WALLPAPER_KEY = "study_portal_wallpaper";

// DOM references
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

// Taskbar & Start Menu
const taskbarWindows = document.getElementById("taskbar-windows");
const startBtn = document.getElementById("btn-start");
const startMenu = document.getElementById("start-menu");
const clockTimeEl = document.getElementById("clock-time");
const clockDateEl = document.getElementById("clock-date");

// Modals
const historyModal = document.getElementById("history-modal");
const historyList = document.getElementById("history-list");
const accessGate = document.getElementById("access-gate");
const gateError = document.getElementById("gate-error");
const gateCodeInput = document.getElementById("gate-code-input");
const verifyShell = document.getElementById("verify-shell");
const verifyFrameEl = document.getElementById("verify-frame");
const nodeModal = document.getElementById("node-modal");
const nodePreset = document.getElementById("node-preset");
const nodeInput = document.getElementById("node-input");
const nodePingList = document.getElementById("node-ping-list");
const cloakPreset = document.getElementById("cloak-preset");
const panicKeySelect = document.getElementById("panic-key");
const panicUrlInput = document.getElementById("panic-url");
const autoPopoutToggle = document.getElementById("auto-popout-toggle");
const autoSleepToggle = document.getElementById("auto-sleep-toggle");
const themePreset = document.getElementById("theme-preset");
const wallpaperFile = document.getElementById("wallpaper-file");
const bmModal = document.getElementById("bm-modal");
const bmNameInput = document.getElementById("bm-name");
const bmUrlInput = document.getElementById("bm-url");
const tileModal = document.getElementById("tile-modal");
const tileIconInput = document.getElementById("tile-icon");
const tileNameInput = document.getElementById("tile-name");
const tileUrlInput = document.getElementById("tile-url");
const mirrorsModal = document.getElementById("mirrors-modal");
const mirrorsList = document.getElementById("mirrors-list");
const gamesModal = document.getElementById("games-modal");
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
    { icon: "🎵", name: "Spotify", url: atob("aHR0cHM6Ly9vcGVuLnNwb3RpZnkuY29t") },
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
    customColors: null,
  };
  try {
    return { ...defaults, ...JSON.parse(localStorage.getItem(PREFS_KEY) || "{}") };
  } catch {
    return defaults;
  }
}

function savePrefs() {
  localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
}

function loadTiles() {
  try {
    const saved = JSON.parse(localStorage.getItem(TILES_KEY));
    if (Array.isArray(saved) && saved.length > 0) return saved;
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

// ================= PHOTO WALLPAPER + AUTO COLOR EXTRACTOR =================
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

function extractDominantColor(img) {
  const c = document.createElement("canvas");
  c.width = 32;
  c.height = 32;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, 32, 32);
  const data = ctx.getImageData(0, 0, 32, 32).data;

  let bestR = 59, bestG = 130, bestB = 246;
  let sumR = 0, sumG = 0, sumB = 0, count = 0;
  let vibR = 0, vibG = 0, vibB = 0, vibCount = 0;

  for (let i = 0; i < data.length; i += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const lum = (r + g + b) / 3;

    sumR += r; sumG += g; sumB += b; count++;
    if (sat > 0.28 && lum > 45 && lum < 225) {
      vibR += r; vibG += g; vibB += b; vibCount++;
    }
  }

  if (vibCount > 8) {
    bestR = Math.round(vibR / vibCount);
    bestG = Math.round(vibG / vibCount);
    bestB = Math.round(vibB / vibCount);
  } else if (count > 0) {
    bestR = Math.min(230, Math.max(70, Math.round(sumR / count)));
    bestG = Math.min(230, Math.max(70, Math.round(sumG / count)));
    bestB = Math.min(230, Math.max(70, Math.round(sumB / count)));
  }
  return { r: bestR, g: bestG, b: bestB };
}

document.getElementById("btn-upload-wallpaper")?.addEventListener("click", () => {
  wallpaperFile?.click();
});

wallpaperFile?.addEventListener("change", (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 1280, maxH = 720;
      const scale = Math.min(1, maxW / img.width, maxH / img.height);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);

      const dataUrl = canvas.toDataURL("image/jpeg", 0.72);
      const rgb = extractDominantColor(img);
      try {
        localStorage.setItem(WALLPAPER_KEY, dataUrl);
      } catch {
        return alert("Photo is too large for browser storage. Try a smaller image.");
      }
      prefs.customColors = rgb;
      savePrefs();
      applyWallpaper();
      showToast("Wallpaper set & colors auto-matched!");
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
  applyWallpaper();
  applyTheme(prefs.theme);
  showToast("Wallpaper cleared.");
});

// ================= THEME, CLOAK, PANIC & AUTO-POPOUT =================
function applyTheme(themeName) {
  document.documentElement.setAttribute("data-theme", themeName || "midnight");
  if (!localStorage.getItem(WALLPAPER_KEY)) clearCustomColorVars();
}

function applyCloak(cloakId) {
  const preset = CLOAK_PRESETS[cloakId] || CLOAK_PRESETS.classroom;
  document.title = preset.title;
  let link = document.getElementById("site-favicon") || document.querySelector("link[rel~='icon']");
  if (!link) {
    link = document.createElement("link");
    link.rel = "icon";
    document.head.appendChild(link);
  }
  link.href = preset.icon;
}

function triggerPanic() {
  const target = prefs.panicUrl && /^https?:\/\//i.test(prefs.panicUrl)
    ? prefs.panicUrl
    : "https://classroom.google.com";
  try {
    window.top.location.replace(target);
  } catch {
    location.replace(target);
  }
}

function openCloakedPopout() {
  const preset = CLOAK_PRESETS[prefs.cloak] || CLOAK_PRESETS.classroom;
  const blank = "about" + ":blank";
  const win = window.open(blank, "_blank");
  if (!win) return false;
  const doc = win.document;
  doc.title = preset.title;
  const link = doc.createElement("link");
  link.rel = "icon";
  link.href = preset.icon;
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
      if (now - lastEscPress < 450) {
        e.preventDefault();
        triggerPanic();
      }
      lastEscPress = now;
    }
    return;
  }

  if (isTyping && prefs.panicKey !== "F9") return;
  if (e.key === prefs.panicKey) {
    e.preventDefault();
    triggerPanic();
  }
}

window.addEventListener("keydown", handlePanicKeyEvent, true);

applyTheme(prefs.theme);
applyCloak(prefs.cloak);
applyWallpaper();

const initParams = new URLSearchParams(location.search);
if (
  prefs.autoPopout &&
  window.self === window.top &&
  !initParams.has("portal_unlock") &&
  !initParams.has("sync_exp")
) {
  if (!openCloakedPopout()) {
    setTimeout(() => showToast("Allow popups for Auto-Popout to launch automatically."), 600);
  }
}

// ================= INTENT:// INTERCEPTOR =================
function sanitizeTargetUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return rawUrl;
  const str = rawUrl.trim();
  if (/^intent:\/\//i.test(str)) {
    const fallbackMatch = str.match(/S\.browser_fallback_url=([^;]+)/i);
    if (fallbackMatch && fallbackMatch[1]) {
      try { return decodeURIComponent(fallbackMatch[1]); } catch {}
    }
    return str.replace(/^intent:\/\//i, "https://").split("#Intent")[0];
  }
  return str;
}

// ================= 24-HOUR STACKABLE KEY + CROSS-SITE SYNC =================
function fnvHash(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(36);
}

function signSyncExp(exp) {
  return fnvHash(`${KEY_CONFIG.secretSalt}-SYNC-${exp}`);
}

function buildSyncedUrl(baseUrl) {
  const exp = Number(localStorage.getItem(PASS_KEY) || 0);
  if (exp <= Date.now()) return baseUrl;
  const sig = signSyncExp(exp);
  const sep = baseUrl.includes("?") ? "&" : "?";
  return `${baseUrl}${sep}sync_exp=${exp}&sig=${sig}`;
}

function getDailyCode() {
  const day = Math.floor(Date.now() / (24 * 60 * 60 * 1000));
  const seed = `${KEY_CONFIG.secretSalt}-${day}`;
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const num = ((hash >>> 0) % 900000) + 100000;
  return `SP-${num}`;
}

function hasValidPass() {
  if (!KEY_CONFIG.enabled) return true;
  const exp = Number(localStorage.getItem(PASS_KEY) || 0);
  return Date.now() < exp;
}

function formatTimeRemaining(ms) {
  if (ms <= 0) return "Expired";
  const totalSec = Math.floor(ms / 1000);
  const days = Math.floor(totalSec / 86400);
  const hours = Math.floor((totalSec % 86400) / 3600);
  const mins = Math.floor((totalSec % 3600) / 60);
  const secs = totalSec % 60;
  const pad = (n) => String(n).padStart(2, "0");

  if (days > 0) return `${days}d ${pad(hours)}h ${pad(mins)}m`;
  return `${pad(hours)}h ${pad(mins)}m ${pad(secs)}s`;
}

function updatePassTimer() {
  if (!KEY_CONFIG.enabled) {
    if (passTimerEl) passTimerEl.style.display = "none";
    if (stackTimeBtn) stackTimeBtn.style.display = "none";
    return;
  }

  const exp = Number(localStorage.getItem(PASS_KEY) || 0);
  const remaining = exp - Date.now();

  if (remaining <= 0) {
    if (passTimerEl) {
      passTimerEl.textContent = "Expired";
      passTimerEl.classList.add("expiring");
    }
    if (!accessGate.classList.contains("open")) {
      accessGate.classList.add("open");
    }
    return;
  }

  if (passTimerEl) {
    passTimerEl.textContent = formatTimeRemaining(remaining);
    passTimerEl.classList.toggle("expiring", remaining < 60 * 60 * 1000);
  }
}

function grantPass(showDailyCode = false, stack = true) {
  const currentExp = Number(localStorage.getItem(PASS_KEY) || 0);
  const baseTime = stack ? Math.max(Date.now(), currentExp) : Date.now();
  const expiresAt = baseTime + KEY_CONFIG.durationHours * 60 * 60 * 1000;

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

  // 1. Cross-site signed timer sync
  const syncExp = Number(params.get("sync_exp") || 0);
  const sig = params.get("sig") || "";
  if (syncExp > Date.now() && sig === signSyncExp(syncExp)) {
    const currentExp = Number(localStorage.getItem(PASS_KEY) || 0);
    if (syncExp > currentExp) {
      localStorage.setItem(PASS_KEY, String(syncExp));
    }
    history.replaceState({}, "", location.pathname);
    accessGate.classList.remove("open");
    updatePassTimer();
    setTimeout(() => showToast("Timer synced across websites!"), 300);
    return true;
  }

  // 2. Standard checkpoint unlock
  if (params.get("portal_unlock") === "true") {
    history.replaceState({}, "", location.pathname);
    grantPass(true, true);
    return true;
  }
  return false;
}

function startDirectCheckpoint() {
  const win = window.open(KEY_CONFIG.checkpointUrl, "_blank");
  if (!win) {
    location.href = KEY_CONFIG.checkpointUrl;
    return;
  }
  gateError.style.color = "#93c5fd";
  gateError.textContent =
    "Finish the check in the new tab — it will redirect back and add +24h automatically.";
}

window.addEventListener("storage", (e) => {
  if (e.key === PASS_KEY) {
    updatePassTimer();
    if (hasValidPass()) {
      accessGate.classList.remove("open");
      if (tabs.length === 0) restoreSession();
    }
  }
});

document.getElementById("btn-get-key")?.addEventListener("click", startDirectCheckpoint);
stackTimeBtn?.addEventListener("click", startDirectCheckpoint);

document.getElementById("btn-verify-cancel")?.addEventListener("click", () => {
  verifyShell.classList.remove("open");
  verifyFrameEl.src = "about:blank";
});

document.getElementById("gate-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = gateCodeInput.value.trim().toUpperCase();
  const validManual = KEY_CONFIG.manualCode.toUpperCase();
  const validDaily = getDailyCode().toUpperCase();

  if (entered === validManual || entered === validDaily) {
    gateCodeInput.value = "";
    grantPass(false, true);
  } else {
    gateError.style.color = "#f87171";
    gateError.textContent = "Invalid access code.";
  }
});

// ================= TASKBAR CLOCK & START MENU =================
function updateClock() {
  const now = new Date();
  if (clockTimeEl) {
    clockTimeEl.textContent = now.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  }
  if (clockDateEl) {
    clockDateEl.textContent = now.toLocaleDateString([], { month: "numeric", day: "numeric", year: "numeric" });
  }
}

function closeStartMenu() {
  startMenu?.classList.remove("open");
  startBtn?.classList.remove("open");
}

startBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  const isOpen = startMenu.classList.toggle("open");
  startBtn.classList.toggle("open", isOpen);
});

document.addEventListener("click", (e) => {
  if (startMenu?.classList.contains("open") && !startMenu.contains(e.target) && e.target !== startBtn) {
    closeStartMenu();
  }
});

function showDesktop() {
  const tab = getActiveTab();
  if (!tab) return;
  tab.isHome = true;
  tab.title = "Desktop";
  tab.url = "";
  syncView();
  saveSession();
}

document.getElementById("tb-desktop")?.addEventListener("click", showDesktop);
document.getElementById("sm-newtab")?.addEventListener("click", () => { closeStartMenu(); createTab(); });
document.getElementById("sm-games")?.addEventListener("click", () => { closeStartMenu(); openGamesHub(); });
document.getElementById("sm-links")?.addEventListener("click", () => { closeStartMenu(); openMirrorsModal(); });
document.getElementById("sm-settings")?.addEventListener("click", () => { closeStartMenu(); openSettingsModal(); });
document.getElementById("sm-history")?.addEventListener("click", () => { closeStartMenu(); renderHistory(); historyModal.classList.add("open"); });
document.getElementById("sm-popout")?.addEventListener("click", () => { closeStartMenu(); if (!openCloakedPopout()) alert("Allow popups to open Popout Mode."); });
document.getElementById("sm-panic")?.addEventListener("click", triggerPanic);
document.getElementById("sm-rotate")?.addEventListener("click", () => {
  const currentIdx = NODE_PRESETS.findIndex((n) => n.url === activeNodeUrl);
  const nextNode = NODE_PRESETS[(currentIdx + 1) % NODE_PRESETS.length];
  if (nextNode.id === "default") localStorage.removeItem(NODE_KEY);
  else localStorage.setItem(NODE_KEY, nextNode.url);
  location.reload();
});

// ================= HISTORY & WIPE =================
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
  if (historyItems.length === 0) {
    historyList.innerHTML = `<p style="text-align:center;padding:18px 0;">No browsing history yet.</p>`;
    return;
  }

  for (const item of historyItems) {
    const row = document.createElement("div");
    row.className = "history-item";
    const timeStr = new Date(item.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

    row.innerHTML = `
      <div class="history-meta">
        <div class="history-title"></div>
        <div class="history-url"></div>
      </div>
      <span class="history-time">${timeStr}</span>
    `;
    row.querySelector(".history-title").textContent = item.title;
    row.querySelector(".history-url").textContent = item.url;
    row.addEventListener("click", () => {
      historyModal.classList.remove("open");
      navigate(item.url);
    });
    historyList.appendChild(row);
  }
}

function wipeAllData() {
  localStorage.removeItem(HISTORY_KEY);
  localStorage.removeItem(BM_KEY);
  localStorage.removeItem(SESSION_KEY);
  historyItems = [];
  bookmarks = getDefaultBookmarks();
  renderBookmarks();
  renderHistory();

  for (const tab of tabs) {
    if (tab.iframeEl) tab.iframeEl.remove();
  }
  tabs = [];
  activeTabId = null;
  createTab();
  historyModal.classList.remove("open");
  showToast("Session, history, and bookmarks reset.");
}

document.getElementById("btn-history")?.addEventListener("click", () => {
  renderHistory();
  historyModal.classList.add("open");
});

document.getElementById("btn-history-close")?.addEventListener("click", () => {
  historyModal.classList.remove("open");
});

document.getElementById("btn-wipe-all")?.addEventListener("click", wipeAllData);

historyModal?.addEventListener("click", (e) => {
  if (e.target === historyModal) historyModal.classList.remove("open");
});

// ================= SESSION, BOOKMARKS & DESKTOP ICONS =================
function saveSession() {
  try {
    const activeIndex = Math.max(0, tabs.findIndex((t) => t.id === activeTabId));
    const payload = {
      activeIndex,
      tabs: tabs.map((t) => ({ title: t.title, url: t.url, isHome: t.isHome })),
    };
    localStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  } catch {}
}

function saveBookmarks() {
  localStorage.setItem(BM_KEY, JSON.stringify(bookmarks));
  renderBookmarks();
  updateStarState();
}

function renderBookmarks() {
  bookmarksBar.innerHTML = "";

  bookmarks.forEach((bm, idx) => {
    const item = document.createElement("div");
    item.className = "bm-item";
    item.title = bm.url;

    const label = document.createElement("span");
    label.textContent = bm.name;

    const del = document.createElement("button");
    del.className = "bm-del";
    del.type = "button";
    del.textContent = "×";
    del.title = "Remove bookmark";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      bookmarks.splice(idx, 1);
      saveBookmarks();
    });

    item.appendChild(label);
    item.appendChild(del);
    item.addEventListener("click", () => navigate(bm.url));
    bookmarksBar.appendChild(item);
  });

  const addBtn = document.createElement("button");
  addBtn.className = "bm-add";
  addBtn.type = "button";
  addBtn.textContent = "+ Bookmark";
  addBtn.addEventListener("click", () => {
    const active = getActiveTab();
    bmNameInput.value = active && !active.isHome ? active.title : "";
    bmUrlInput.value = active && !active.isHome ? active.url : "";
    bmModal.classList.add("open");
    bmNameInput.focus();
  });
  bookmarksBar.appendChild(addBtn);
}

function updateStarState() {
  const active = getActiveTab();
  const isStarred = active && !active.isHome && bookmarks.some((b) => b.url === active.url);
  starBtn.textContent = isStarred ? "★" : "☆";
  starBtn.classList.toggle("starred", Boolean(isStarred));
}

function saveTiles() {
  localStorage.setItem(TILES_KEY, JSON.stringify(tiles));
  renderShortcuts();
}

function renderShortcuts() {
  shortcutsGrid.innerHTML = "";

  // Built-in Desktop Apps
  const systemApps = [
    { icon: "🎮", name: "Games Hub", action: openGamesHub },
    { icon: "🔗", name: "Sync Links", action: openMirrorsModal },
    { icon: "⚙️", name: "Settings", action: openSettingsModal },
  ];

  for (const app of systemApps) {
    const el = document.createElement("div");
    el.className = "desk-icon";
    el.innerHTML = `<div class="d-glyph">${app.icon}</div><div class="d-label">${app.name}</div>`;
    el.addEventListener("click", app.action);
    shortcutsGrid.appendChild(el);
  }

  // Customizable Website Shortcuts
  tiles.forEach((tile, idx) => {
    const el = document.createElement("div");
    el.className = "desk-icon";
    el.title = tile.url;

    const delBtn = document.createElement("button");
    delBtn.className = "desk-del";
    delBtn.type = "button";
    delBtn.textContent = "×";
    delBtn.title = "Remove icon";
    delBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      tiles.splice(idx, 1);
      saveTiles();
    });

    const glyph = document.createElement("div");
    glyph.className = "d-glyph";
    glyph.textContent = tile.icon || "🌐";

    const label = document.createElement("div");
    label.className = "d-label";
    label.textContent = tile.name;

    el.appendChild(delBtn);
    el.appendChild(glyph);
    el.appendChild(label);
    el.addEventListener("click", () => navigate(tile.url));
    shortcutsGrid.appendChild(el);
  });

  // Add Icon tile
  const addEl = document.createElement("div");
  addEl.className = "desk-icon";
  addEl.style.borderStyle = "dashed";
  addEl.style.borderColor = "var(--border-glass)";
  addEl.innerHTML = `<div class="d-glyph">＋</div><div class="d-label">Add Site</div>`;
  addEl.addEventListener("click", () => {
    tileIconInput.value = "🌐";
    tileNameInput.value = "";
    tileUrlInput.value = "";
    tileModal.classList.add("open");
    tileNameInput.focus();
  });
  shortcutsGrid.appendChild(addEl);
}

document.getElementById("btn-tile-cancel")?.addEventListener("click", () => {
  tileModal.classList.remove("open");
});

document.getElementById("btn-tile-save")?.addEventListener("click", () => {
  const icon = tileIconInput.value.trim() || "🌐";
  const name = tileNameInput.value.trim();
  const formatted = formatInput(tileUrlInput.value.trim());
  if (!name || !formatted) return alert("Enter both a name and a URL.");
  tiles.push({ icon, name, url: formatted });
  saveTiles();
  tileModal.classList.remove("open");
});

tileModal?.addEventListener("click", (e) => {
  if (e.target === tileModal) tileModal.classList.remove("open");
});

// ================= LIVE SERVER PING & AUTO-FAILOVER =================
function wsToHttpOrigin(wsUrl) {
  try {
    const u = new URL(wsUrl.replace(/^wss:/i, "https:").replace(/^ws:/i, "http:"));
    return u.origin + "/";
  } catch {
    return null;
  }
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
  } catch {
    clearTimeout(timer);
    return { ok: false, ms: null };
  }
}

async function renderServerPings() {
  if (!nodePingList) return;
  nodePingList.innerHTML = "";
  const rows = NODE_PRESETS.map((node) => {
    const row = document.createElement("div");
    row.className = "ping-row";
    const isCurrent = node.url === activeNodeUrl;
    row.innerHTML = `
      <span>${node.name}${isCurrent ? " •" : ""}</span>
      <span class="ping-badge ping-wait">Pinging...</span>
    `;
    nodePingList.appendChild(row);
    return { node, badge: row.querySelector(".ping-badge") };
  });

  await Promise.all(
    rows.map(async ({ node, badge }) => {
      const res = await pingServer(node.url);
      if (res.ok) {
        badge.textContent = `${res.ms}ms`;
        badge.className = "ping-badge " + (res.ms < 450 ? "ping-fast" : "ping-slow");
      } else {
        badge.textContent = "Sleeping";
        badge.className = "ping-badge ping-down";
      }
    })
  );
}

// ================= CORE ENGINE (WITH AUTO-FAILOVER) =================
function getActiveNodeLabel() {
  const match = NODE_PRESETS.find((n) => n.url === activeNodeUrl);
  if (match) return match.id === "default" ? "Online" : match.name;
  return "Custom Node";
}

async function getControllingWorker() {
  const reg = await navigator.serviceWorker.register("/sw.js", { scope: "/" });
  await navigator.serviceWorker.ready;

  if (navigator.serviceWorker.controller) {
    return navigator.serviceWorker.controller;
  }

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
      const transport = new NetClient({
        wisp: activeNodeUrl,
        websocket: activeNodeUrl,
      });

      const ctlKey = "$" + "scram" + "jetController";
      const { Controller } = globalThis[ctlKey];
      controller = new Controller({
        serviceworker,
        transport,
        config: {
          prefix: "/view/",
          scramjetPath: "/core/runtime.js",
          wasmPath: "/core/runtime.wasm",
          injectPath: "/ctl/controller.inject.js",
        },
      });

      await Promise.race([
        controller.wait(),
        new Promise((_, reject) => setTimeout(() => reject(new Error("Node timeout")), 7000)),
      ]);

      statusPill.textContent = getActiveNodeLabel();
    } catch (err) {
      console.error("Engine boot failed on", activeNodeUrl, err);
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

// ================= TABS, TASKBAR WINDOWS & AUTO TAB-SLEEPING =================
const SLEEP_AFTER_MS = 5 * 60 * 1000;

function checkSleepingTabs() {
  if (!prefs.autoSleep) return;
  const now = Date.now();
  let changed = false;

  for (const tab of tabs) {
    if (
      tab.id !== activeTabId &&
      !tab.isHome &&
      tab.iframeEl &&
      now - (tab.lastActive || now) > SLEEP_AFTER_MS
    ) {
      tab.iframeEl.remove();
      tab.iframeEl = null;
      tab.viewFrame = null;
      tab.isSleeping = true;
      changed = true;
    }
  }
  if (changed) renderTabs();
}

setInterval(checkSleepingTabs, 30000);

function getLabelFromUrl(rawUrl) {
  try {
    const host = new URL(rawUrl).hostname.replace(/^www\./, "");
    return host || "Tab";
  } catch {
    return "Tab";
  }
}

function getActiveTab() {
  return tabs.find((t) => t.id === activeTabId) || null;
}

function renderTabs() {
  tabBar.querySelectorAll(".tab").forEach((el) => el.remove());
  if (taskbarWindows) taskbarWindows.innerHTML = "";

  for (const tab of tabs) {
    const el = document.createElement("div");
    el.className =
      "tab" +
      (tab.id === activeTabId ? " active" : "") +
      (tab.isSleeping ? " sleeping" : "");

    const titleSpan = document.createElement("span");
    titleSpan.className = "tab-title";
    titleSpan.textContent = (tab.isSleeping ? "💤 " : "") + tab.title;

    const closeBtn = document.createElement("button");
    closeBtn.className = "tab-close";
    closeBtn.type = "button";
    closeBtn.textContent = "×";
    closeBtn.title = "Close Tab (Alt+W)";
    closeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeTab(tab.id);
    });

    el.appendChild(titleSpan);
    el.appendChild(closeBtn);
    el.addEventListener("click", () => switchTab(tab.id));
    tabBar.insertBefore(el, newTabBtn);

    // Mirror open tabs in the bottom Taskbar
    if (taskbarWindows) {
      const tbBtn = document.createElement("button");
      tbBtn.type = "button";
      tbBtn.className = "tb-win" + (tab.id === activeTabId && !tab.isHome ? " active" : "");
      tbBtn.textContent = tab.isHome ? "🖥️ Desktop" : `🌐 ${tab.title}`;
      tbBtn.title = tab.url || "Desktop";
      tbBtn.addEventListener("click", () => {
        if (tab.id === activeTabId && !tab.isHome) {
          showDesktop();
        } else {
          switchTab(tab.id);
        }
      });
      taskbarWindows.appendChild(tbBtn);
    }
  }
}

function syncView() {
  const active = getActiveTab();
  for (const tab of tabs) {
    if (tab.iframeEl) {
      tab.iframeEl.classList.toggle(
        "active",
        Boolean(active && tab.id === active.id && !tab.isHome)
      );
    }
  }

  if (!active || active.isHome) {
    homeView.classList.remove("hidden");
    topUrl.value = "";
    heroUrl.value = "";
  } else {
    homeView.classList.add("hidden");
    topUrl.value = active.url;
  }

  renderTabs();
  updateStarState();
}

function createTab(initialUrl = null, skipSave = false) {
  const id = ++tabCounter;
  const tab = {
    id,
    title: "Desktop",
    url: "",
    isHome: true,
    isSleeping: false,
    lastActive: Date.now(),
    iframeEl: null,
    viewFrame: null,
  };
  tabs.push(tab);
  activeTabId = id;
  syncView();
  if (!skipSave) saveSession();

  if (initialUrl) navigate(initialUrl);
  return tab;
}

async function switchTab(id) {
  const tab = tabs.find((t) => t.id === id);
  if (!tab) return;
  activeTabId = id;
  tab.lastActive = Date.now();
  tab.isSleeping = false;
  syncView();
  saveSession();

  if (!tab.isHome && tab.url && !tab.viewFrame) {
    const viewFrame = await ensureTabFrame(tab);
    syncView();
    viewFrame.go(tab.url);
  }
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;

  const [removed] = tabs.splice(idx, 1);
  if (removed.iframeEl) removed.iframeEl.remove();

  if (tabs.length === 0) {
    createTab();
    return;
  }

  if (activeTabId === id) {
    const nextTab = tabs[Math.max(0, idx - 1)];
    activeTabId = nextTab.id;
    nextTab.lastActive = Date.now();
  }
  syncView();
  saveSession();
}

function formatInput(raw) {
  const cleaned = sanitizeTargetUrl(raw);
  if (!cleaned) return null;
  if (/^https?:\/\//i.test(cleaned)) return cleaned;
  if (cleaned.includes(".") && !cleaned.includes(" ")) {
    return "https://" + cleaned;
  }
  return "https://www.google.com/search?q=" + encodeURIComponent(cleaned);
}

function patchFramePopups(iframeEl, tab) {
  try {
    const win = iframeEl.contentWindow;
    const doc = iframeEl.contentDocument;
    if (!win || win.__popupPatched) return;
    win.__popupPatched = true;

    win.addEventListener("keydown", handlePanicKeyEvent, true);

    win.open = (popupUrl) => {
      if (popupUrl && tab.viewFrame) {
        const safeUrl = sanitizeTargetUrl(String(popupUrl));
        try {
          const resolved = new URL(safeUrl, tab.url || location.origin).toString();
          tab.viewFrame.go(resolved);
        } catch {
          tab.viewFrame.go(safeUrl);
        }
      }
      return win;
    };

    if (doc) {
      doc.addEventListener(
        "click",
        (e) => {
          const link = e.target.closest && e.target.closest("a");
          if (!link || !link.href) return;

          if (/^intent:/i.test(link.getAttribute("href") || link.href)) {
            e.preventDefault();
            e.stopPropagation();
            const safeUrl = sanitizeTargetUrl(link.getAttribute("href") || link.href);
            if (tab.viewFrame && safeUrl) tab.viewFrame.go(safeUrl);
            return;
          }

          if (link.target === "_blank") {
            e.preventDefault();
            createTab(sanitizeTargetUrl(link.href));
          }
        },
        true
      );
    }
  } catch {}
}

async function ensureTabFrame(tab) {
  if (tab.viewFrame) return tab.viewFrame;

  await bootEngine();
  const utilKey = "$" + "scram" + "jetUtils";
  const utils = globalThis[utilKey];

  const iframeEl = document.createElement("iframe");
  iframeEl.className = "tab-frame";
  iframeEl.allow =
    "autoplay; fullscreen; gamepad; encrypted-media; microphone; accelerometer; gyroscope; clipboard-read; clipboard-write";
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
        tab.url = rawStr;
        tab.title = getLabelFromUrl(rawStr);
        tab.lastActive = Date.now();
        recordHistory(rawStr);
        if (tab.id === activeTabId) {
          topUrl.value = rawStr;
          updateStarState();
        }
        renderTabs();
        saveSession();
      }),
      new utils.CatchEscapedLinksPlugin((url) => {
        const safe = sanitizeTargetUrl(url.toString());
        if (tab.viewFrame) tab.viewFrame.go(safe);
        return url;
      }),
    ],
  });

  tab.iframeEl = iframeEl;
  tab.viewFrame = viewFrame;
  tab.isSleeping = false;
  return viewFrame;
}

async function navigate(rawInput) {
  const target = formatInput(rawInput);
  if (!target) return;

  let tab = getActiveTab();
  if (!tab) tab = createTab();

  const viewFrame = await ensureTabFrame(tab);
  tab.isHome = false;
  tab.isSleeping = false;
  tab.lastActive = Date.now();
  tab.url = target;
  tab.title = getLabelFromUrl(target);
  recordHistory(target);
  syncView();
  saveSession();

  viewFrame.go(target);
}

async function restoreSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) {
      createTab();
      return;
    }
    const saved = JSON.parse(raw);
    if (!saved || !Array.isArray(saved.tabs) || saved.tabs.length === 0) {
      createTab();
      return;
    }

    tabs = saved.tabs.map((item) => ({
      id: ++tabCounter,
      title: item.title || "Desktop",
      url: item.url || "",
      isHome: Boolean(item.isHome || !item.url),
      isSleeping: false,
      lastActive: Date.now(),
      iframeEl: null,
      viewFrame: null,
    }));

    const idx = Math.min(Math.max(0, Number(saved.activeIndex) || 0), tabs.length - 1);
    activeTabId = tabs[idx].id;
    syncView();

    const active = getActiveTab();
    if (active && !active.isHome && active.url) {
      const viewFrame = await ensureTabFrame(active);
      syncView();
      viewFrame.go(active.url);
    }
  } catch {
    createTab();
  }
}

// ================= BROWSER SHORTCUTS =================
window.addEventListener("keydown", (e) => {
  if (!e.altKey || !hasValidPass()) return;
  const key = e.key.toLowerCase();

  if (key === "t") {
    e.preventDefault();
    createTab();
  } else if (key === "w") {
    e.preventDefault();
    if (activeTabId) closeTab(activeTabId);
  } else if (e.key === "ArrowLeft") {
    e.preventDefault();
    const tab = getActiveTab();
    if (tab && tab.viewFrame && !tab.isHome) tab.viewFrame.back();
  } else if (e.key === "ArrowRight") {
    e.preventDefault();
    const tab = getActiveTab();
    if (tab && tab.viewFrame && !tab.isHome) tab.viewFrame.forward();
  }
});

// ================= NAVIGATION EVENTS =================
newTabBtn?.addEventListener("click", () => createTab());

document.getElementById("top-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  navigate(topUrl.value);
});

document.getElementById("hero-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  navigate(heroUrl.value);
});

document.getElementById("btn-home")?.addEventListener("click", showDesktop);

document.getElementById("btn-back")?.addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.viewFrame && !tab.isHome) tab.viewFrame.back();
});

document.getElementById("btn-forward")?.addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.viewFrame && !tab.isHome) tab.viewFrame.forward();
});

document.getElementById("btn-reload")?.addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.viewFrame && !tab.isHome) tab.viewFrame.reload();
});

document.getElementById("btn-fullscreen")?.addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.iframeEl && !tab.isHome && tab.iframeEl.requestFullscreen) {
    tab.iframeEl.requestFullscreen();
  }
});

starBtn?.addEventListener("click", () => {
  const active = getActiveTab();
  if (!active || active.isHome || !active.url) return;
  const existingIdx = bookmarks.findIndex((b) => b.url === active.url);
  if (existingIdx !== -1) bookmarks.splice(existingIdx, 1);
  else bookmarks.push({ name: active.title, url: active.url });
  saveBookmarks();
});

document.getElementById("btn-focus")?.addEventListener("click", () => {
  if (!openCloakedPopout()) alert("Allow popups to open Popout Mode.");
});

// ================= UNIFIED SETTINGS MODAL =================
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
    opt.value = preset.id;
    opt.textContent = preset.name;
    nodePreset.appendChild(opt);
  }
  const customOpt = document.createElement("option");
  customOpt.value = "custom";
  customOpt.textContent = "Custom Address (wss://...)";
  nodePreset.appendChild(customOpt);
}

function openSettingsModal() {
  populateNodePresets();
  const saved = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;
  const match = NODE_PRESETS.find((n) => n.url === saved);

  if (match) {
    nodePreset.value = match.id;
    nodeInput.value = match.url;
    nodeInput.disabled = true;
  } else {
    nodePreset.value = "custom";
    nodeInput.value = saved;
    nodeInput.disabled = false;
  }

  cloakPreset.value = prefs.cloak;
  panicKeySelect.value = prefs.panicKey;
  panicUrlInput.value = prefs.panicUrl;
  autoPopoutToggle.checked = Boolean(prefs.autoPopout);
  autoSleepToggle.checked = Boolean(prefs.autoSleep);
  themePreset.value = prefs.theme;

  nodeModal.classList.add("open");
  renderServerPings();
}

document.getElementById("btn-node")?.addEventListener("click", openSettingsModal);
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

themePreset?.addEventListener("change", () => applyTheme(themePreset.value));

document.getElementById("btn-reset-tiles")?.addEventListener("click", () => {
  tiles = getDefaultTiles();
  saveTiles();
  showToast("Desktop icons restored to defaults.");
});

document.getElementById("btn-node-rotate")?.addEventListener("click", () => {
  const currentIdx = NODE_PRESETS.findIndex((n) => n.url === activeNodeUrl);
  const nextNode = NODE_PRESETS[(currentIdx + 1) % NODE_PRESETS.length];
  if (nextNode.id === "default") localStorage.removeItem(NODE_KEY);
  else localStorage.setItem(NODE_KEY, nextNode.url);
  location.reload();
});

document.getElementById("btn-node-cancel")?.addEventListener("click", () => {
  applyTheme(prefs.theme);
  applyWallpaper();
  nodeModal.classList.remove("open");
});

document.getElementById("btn-node-reset")?.addEventListener("click", () => {
  localStorage.removeItem(NODE_KEY);
  location.reload();
});

document.getElementById("btn-node-save")?.addEventListener("click", () => {
  prefs.cloak = cloakPreset.value;
  prefs.panicKey = panicKeySelect.value;
  prefs.panicUrl = panicUrlInput.value.trim() || "https://classroom.google.com";
  prefs.autoPopout = autoPopoutToggle.checked;
  prefs.autoSleep = autoSleepToggle.checked;
  prefs.theme = themePreset.value;
  savePrefs();
  applyTheme(prefs.theme);
  applyWallpaper();
  applyCloak(prefs.cloak);

  const val = nodeInput.value.trim();
  const prevNode = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;
  let newNode = DEFAULT_NODE;

  if (nodePreset.value === "default" || !val || val === DEFAULT_NODE) {
    localStorage.removeItem(NODE_KEY);
    newNode = DEFAULT_NODE;
  } else {
    if (!/^wss?:\/\//i.test(val)) {
      return alert("Endpoint URL must start with wss:// or ws://");
    }
    localStorage.setItem(NODE_KEY, val);
    newNode = val;
  }

  nodeModal.classList.remove("open");
  if (newNode !== prevNode) location.reload();
  else showToast("Settings saved.");
});

nodeModal?.addEventListener("click", (e) => {
  if (e.target === nodeModal) {
    applyTheme(prefs.theme);
    applyWallpaper();
    nodeModal.classList.remove("open");
  }
});

// ================= BACKUP LINKS & CROSS-SITE TIMER SYNC MODAL =================
function openMirrorsModal() {
  mirrorsList.innerHTML = "";
  for (const m of BACKUP_MIRRORS) {
    const syncedUrl = buildSyncedUrl(m.url);
    const row = document.createElement("div");
    row.className = "mirror-item";
    row.innerHTML = `
      <div class="history-meta">
        <div class="history-title"></div>
        <div class="history-url"></div>
      </div>
      <div class="mirror-actions">
        <button type="button" class="btn-secondary btn-copy-one" style="padding:5px 10px;font-size:12px;">Copy</button>
        <button type="button" class="btn-primary btn-open-one" style="padding:5px 10px;font-size:12px;">Open</button>
      </div>
    `;
    row.querySelector(".history-title").textContent = m.name;
    row.querySelector(".history-url").textContent = m.url;
    row.querySelector(".btn-copy-one").addEventListener("click", () => {
      navigator.clipboard?.writeText(syncedUrl);
      showToast(`Copied synced link for ${m.name}`);
    });
    row.querySelector(".btn-open-one").addEventListener("click", () => {
      window.open(syncedUrl, "_blank");
    });
    mirrorsList.appendChild(row);
  }
  mirrorsModal.classList.add("open");
}

document.getElementById("btn-mirrors")?.addEventListener("click", openMirrorsModal);

document.getElementById("btn-copy-sync")?.addEventListener("click", () => {
  const synced = buildSyncedUrl(location.origin + "/");
  navigator.clipboard?.writeText(synced);
  showToast("Synced timer link copied!");
});

document.getElementById("btn-mirrors-close")?.addEventListener("click", () => {
  mirrorsModal.classList.remove("open");
});

mirrorsModal?.addEventListener("click", (e) => {
  if (e.target === mirrorsModal) mirrorsModal.classList.remove("open");
});

// ================= ADD BOOKMARK MODAL =================
document.getElementById("btn-bm-cancel")?.addEventListener("click", () => {
  bmModal.classList.remove("open");
});

document.getElementById("btn-bm-save")?.addEventListener("click", () => {
  const name = bmNameInput.value.trim();
  const rawUrl = bmUrlInput.value.trim();
  const formatted = formatInput(rawUrl);
  if (!name || !formatted) return alert("Enter both a name and a URL.");
  bookmarks.push({ name, url: formatted });
  saveBookmarks();
  bmModal.classList.remove("open");
});

bmModal?.addEventListener("click", (e) => {
  if (e.target === bmModal) bmModal.classList.remove("open");
});

// ================= BUILT-IN HTML5 GAMES HUB =================
let currentGameId = null;
let stopCurrentGame = () => {};

function getBest(id) {
  return Number(localStorage.getItem("study_portal_best_" + id) || 0);
}

function setScore(id, val) {
  gameScoreEl.textContent = String(val);
  const best = getBest(id);
  if (val > best) {
    localStorage.setItem("study_portal_best_" + id, String(val));
    gameBestEl.textContent = String(val);
  } else {
    gameBestEl.textContent = String(best);
  }
}

function closeActiveGame() {
  stopCurrentGame();
  stopCurrentGame = () => {};
  gameCanvasWrap.innerHTML = "";
}

function launchGame(id) {
  closeActiveGame();
  currentGameId = id;
  gamesMenu.style.display = "none";
  document.getElementById("games-sub").style.display = "none";
  gameStage.classList.add("active");
  setScore(id, 0);

  if (id === "snake") startSnake();
  else if (id === "2048") start2048();
  else if (id === "flappy") startFlappy();
  else if (id === "aim") startAim();
}

function startSnake() {
  gameTitleEl.textContent = "🐍 Neon Snake";
  const canvas = document.createElement("canvas");
  canvas.width = 360;
  canvas.height = 360;
  gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const size = 18;
  const cols = canvas.width / size;

  let snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  let dir = { x: 1, y: 0 };
  let nextDir = { x: 1, y: 0 };
  let food = { x: 15, y: 10 };
  let score = 0;
  let dead = false;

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
    if (
      head.x < 0 || head.y < 0 || head.x >= cols || head.y >= cols ||
      snake.some((s) => s.x === head.x && s.y === head.y)
    ) {
      dead = true;
      ctx.fillStyle = "rgba(0,0,0,0.65)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f87171";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Game Over", canvas.width / 2, canvas.height / 2);
      return;
    }
    snake.unshift(head);
    if (head.x === food.x && head.y === food.y) {
      score += 10;
      setScore("snake", score);
      food = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * cols) };
    } else {
      snake.pop();
    }

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#f43f5e";
    ctx.fillRect(food.x * size + 2, food.y * size + 2, size - 4, size - 4);
    snake.forEach((s, i) => {
      ctx.fillStyle = i === 0 ? "#60a5fa" : "#3b82f6";
      ctx.fillRect(s.x * size + 1, s.y * size + 1, size - 2, size - 2);
    });
  }, 105);

  stopCurrentGame = () => {
    clearInterval(loop);
    window.removeEventListener("keydown", onKey);
  };
}

function start2048() {
  gameTitleEl.textContent = "🔢 2048";
  const gridEl = document.createElement("div");
  gridEl.className = "g2048-grid";
  gameCanvasWrap.appendChild(gridEl);

  let board = Array(16).fill(0);
  let score = 0;

  const colors = {
    0: "#1e293b", 2: "#334155", 4: "#475569", 8: "#2563eb", 16: "#1d4ed8",
    32: "#7c3aed", 64: "#9333ea", 128: "#059669", 256: "#10b981",
    512: "#d97706", 1024: "#ea580c", 2048: "#facc15",
  };

  function addTile() {
    const empty = board.map((v, i) => (v === 0 ? i : -1)).filter((i) => i !== -1);
    if (empty.length === 0) return;
    const pick = empty[Math.floor(Math.random() * empty.length)];
    board[pick] = Math.random() < 0.9 ? 2 : 4;
  }

  function draw() {
    gridEl.innerHTML = "";
    board.forEach((v) => {
      const cell = document.createElement("div");
      cell.className = "g2048-cell";
      cell.style.background = colors[v] || "#f59e0b";
      if (v === 2048) cell.style.color = "#020617";
      cell.textContent = v || "";
      gridEl.appendChild(cell);
    });
  }

  function slide(line) {
    const arr = line.filter((v) => v !== 0);
    for (let i = 0; i < arr.length - 1; i++) {
      if (arr[i] === arr[i + 1]) {
        arr[i] *= 2;
        score += arr[i];
        arr.splice(i + 1, 1);
      }
    }
    while (arr.length < 4) arr.push(0);
    return arr;
  }

  function move(dir) {
    const before = board.join(",");
    for (let i = 0; i < 4; i++) {
      let line = [];
      for (let j = 0; j < 4; j++) {
        const idx = dir === "left" ? i * 4 + j
          : dir === "right" ? i * 4 + (3 - j)
          : dir === "up" ? j * 4 + i
          : (3 - j) * 4 + i;
        line.push(board[idx]);
      }
      const res = slide(line);
      for (let j = 0; j < 4; j++) {
        const idx = dir === "left" ? i * 4 + j
          : dir === "right" ? i * 4 + (3 - j)
          : dir === "up" ? j * 4 + i
          : (3 - j) * 4 + i;
        board[idx] = res[j];
      }
    }
    if (board.join(",") !== before) {
      addTile();
      setScore("2048", score);
      draw();
    }
  }

  const onKey = (e) => {
    if (e.key === "ArrowLeft") move("left");
    else if (e.key === "ArrowRight") move("right");
    else if (e.key === "ArrowUp") move("up");
    else if (e.key === "ArrowDown") move("down");
    else return;
    e.preventDefault();
  };
  window.addEventListener("keydown", onKey);

  addTile();
  addTile();
  draw();

  stopCurrentGame = () => window.removeEventListener("keydown", onKey);
}

function startFlappy() {
  gameTitleEl.textContent = "⚡ Flappy Pulse";
  const canvas = document.createElement("canvas");
  canvas.width = 420;
  canvas.height = 340;
  gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let y = 160, vy = 0, score = 0, dead = false, rafId = 0;
  let pipes = [{ x: 420, gapY: 110 }];
  const gap = 105;

  const flap = () => { if (!dead) vy = -5.6; };
  const onKey = (e) => { if (e.code === "Space" || e.key === "ArrowUp") { e.preventDefault(); flap(); } };
  canvas.addEventListener("mousedown", flap);
  window.addEventListener("keydown", onKey);

  function frame() {
    if (!dead) {
      vy += 0.28;
      y += vy;
      if (y < 0 || y > canvas.height - 18) dead = true;

      pipes.forEach((p) => {
        p.x -= 2.4;
        if (!p.passed && p.x + 42 < 70) {
          p.passed = true;
          score++;
          setScore("flappy", score);
        }
        if (70 + 18 > p.x && 70 < p.x + 42 && (y < p.gapY || y + 18 > p.gapY + gap)) {
          dead = true;
        }
      });
      if (pipes[pipes.length - 1].x < 220) {
        pipes.push({ x: 440, gapY: 45 + Math.random() * 140 });
      }
      if (pipes[0].x < -50) pipes.shift();
    }

    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#10b981";
    pipes.forEach((p) => {
      ctx.fillRect(p.x, 0, 42, p.gapY);
      ctx.fillRect(p.x, p.gapY + gap, 42, canvas.height - (p.gapY + gap));
    });

    ctx.fillStyle = "#38bdf8";
    ctx.fillRect(70, y, 18, 18);

    if (dead) {
      ctx.fillStyle = "rgba(0,0,0,0.6)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#f87171";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("Game Over — Click Restart", canvas.width / 2, canvas.height / 2);
      return;
    }
    rafId = requestAnimationFrame(frame);
  }
  rafId = requestAnimationFrame(frame);

  stopCurrentGame = () => {
    cancelAnimationFrame(rafId);
    canvas.removeEventListener("mousedown", flap);
    window.removeEventListener("keydown", onKey);
  };
}

function startAim() {
  gameTitleEl.textContent = "🎯 Aim Trainer (30s)";
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 340;
  gameCanvasWrap.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  let score = 0;
  let timeLeft = 30;
  let target = { x: 240, y: 170, r: 22 };

  function spawn() {
    target = {
      x: 36 + Math.random() * (canvas.width - 72),
      y: 36 + Math.random() * (canvas.height - 72),
      r: 20,
    };
  }

  function draw() {
    ctx.fillStyle = "#020617";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#94a3b8";
    ctx.font = "600 13px sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`Time: ${timeLeft}s`, 12, 22);

    if (timeLeft <= 0) {
      ctx.fillStyle = "#38bdf8";
      ctx.font = "bold 24px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(`Final Score: ${score} Hits`, canvas.width / 2, canvas.height / 2);
      return;
    }

    ctx.beginPath();
    ctx.arc(target.x, target.y, target.r, 0, Math.PI * 2);
    ctx.fillStyle = "#3b82f6";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(target.x, target.y, target.r * 0.45, 0, Math.PI * 2);
    ctx.fillStyle = "#f8fafc";
    ctx.fill();
  }

  const onClick = (e) => {
    if (timeLeft <= 0) return;
    const rect = canvas.getBoundingClientRect();
    const mx = (e.clientX - rect.left) * (canvas.width / rect.width);
    const my = (e.clientY - rect.top) * (canvas.height / rect.height);
    if (Math.hypot(mx - target.x, my - target.y) <= target.r + 4) {
      score++;
      setScore("aim", score);
      spawn();
      draw();
    }
  };
  canvas.addEventListener("mousedown", onClick);

  const timer = setInterval(() => {
    timeLeft--;
    draw();
    if (timeLeft <= 0) clearInterval(timer);
  }, 1000);

  draw();

  stopCurrentGame = () => {
    clearInterval(timer);
    canvas.removeEventListener("mousedown", onClick);
  };
}

function openGamesHub() {
  closeActiveGame();
  gameStage.classList.remove("active");
  gamesMenu.style.display = "grid";
  document.getElementById("games-sub").style.display = "block";
  gamesModal.classList.add("open");
}

document.querySelectorAll(".game-card").forEach((card) => {
  card.addEventListener("click", () => launchGame(card.dataset.game));
});

document.getElementById("btn-games")?.addEventListener("click", openGamesHub);

document.getElementById("btn-game-back")?.addEventListener("click", () => {
  closeActiveGame();
  gameStage.classList.remove("active");
  gamesMenu.style.display = "grid";
  document.getElementById("games-sub").style.display = "block";
});

document.getElementById("btn-game-restart")?.addEventListener("click", () => {
  if (currentGameId) launchGame(currentGameId);
});

document.getElementById("btn-games-close")?.addEventListener("click", () => {
  closeActiveGame();
  gamesModal.classList.remove("open");
});

gamesModal?.addEventListener("click", (e) => {
  if (e.target === gamesModal) {
    closeActiveGame();
    gamesModal.classList.remove("open");
  }
});

// ================= BOOT =================
renderShortcuts();
renderBookmarks();
updateClock();
setInterval(updateClock, 10000);

const unlockedViaUrl = checkUrlUnlockAndSync();

if (!unlockedViaUrl && !hasValidPass()) {
  accessGate.classList.add("open");
  bootEngine();
} else {
  bootEngine().then(() => restoreSession());
}

updatePassTimer();
setInterval(updatePassTimer, 1000);