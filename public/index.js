// ================= KEY SYSTEM CONFIG =================
const KEY_CONFIG = {
  enabled: true, // Set to false to turn off the lock screen anytime
  checkpointUrl: "https://links.lootlabs.gg/s?8kwt8iWh",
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
// =========================================================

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

// History modal
const historyModal = document.getElementById("history-modal");
const historyList = document.getElementById("history-list");

// Access gate
const accessGate = document.getElementById("access-gate");
const gateError = document.getElementById("gate-error");
const gateCodeInput = document.getElementById("gate-code-input");
const verifyShell = document.getElementById("verify-shell");
const verifyFrameEl = document.getElementById("verify-frame");

// Node modal
const nodeModal = document.getElementById("node-modal");
const nodePreset = document.getElementById("node-preset");
const nodeInput = document.getElementById("node-input");

// Bookmark modal
const bmModal = document.getElementById("bm-modal");
const bmNameInput = document.getElementById("bm-name");
const bmUrlInput = document.getElementById("bm-url");

const NODE_KEY = "study_portal_node_url";
const BM_KEY = "study_portal_bookmarks";
const SESSION_KEY = "study_portal_session";
const HISTORY_KEY = "study_portal_history";
const PASS_KEY = "study_portal_pass_exp";
const activeNodeUrl = localStorage.getItem(NODE_KEY) || DEFAULT_NODE;

const DEFAULT_TILES = [
  { icon: "▶", name: "Videos", url: atob("aHR0cHM6Ly93d3cueW91dHViZS5jb20=") },
  { icon: "◎", name: "Social", url: atob("aHR0cHM6Ly93d3cuaW5zdGFncmFtLmNvbS9hY2NvdW50cy9sb2dpbi8=") },
  { icon: "✦", name: "Activities", url: atob("aHR0cHM6Ly9wb2tpLmNvbQ==") },
  { icon: "🔎", name: "Search", url: atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbQ==") },
];

function getDefaultBookmarks() {
  return [
    { name: "Google", url: atob("aHR0cHM6Ly93d3cuZ29vZ2xlLmNvbQ==") },
    { name: "Videos", url: atob("aHR0cHM6Ly93d3cueW91dHViZS5jb20=") },
    { name: "Activities", url: atob("aHR0cHM6Ly9wb2tpLmNvbQ==") },
  ];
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

let bookmarks = loadBookmarks();
let historyItems = loadHistory();
let controller = null;
let bootPromise = null;
let tabs = [];
let activeTabId = null;
let tabCounter = 0;

// ================= 24-HOUR STACKABLE KEY SYSTEM =================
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

  if (days > 0) {
    return `${days}d ${pad(hours)}h ${pad(mins)}m`;
  }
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

function checkUrlUnlock() {
  const params = new URLSearchParams(location.search);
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
    const timeStr = new Date(item.time).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });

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

// ================= SESSION & BOOKMARKS =================
function saveSession() {
  try {
    const activeIndex = Math.max(
      0,
      tabs.findIndex((t) => t.id === activeTabId)
    );
    const payload = {
      activeIndex,
      tabs: tabs.map((t) => ({
        title: t.title,
        url: t.url,
        isHome: t.isHome,
      })),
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
  const isStarred =
    active &&
    !active.isHome &&
    bookmarks.some((b) => b.url === active.url);
  starBtn.textContent = isStarred ? "★" : "☆";
  starBtn.classList.toggle("starred", Boolean(isStarred));
}

function renderShortcuts() {
  shortcutsGrid.innerHTML = "";
  for (const tile of DEFAULT_TILES) {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<div>${tile.icon}</div><span>${tile.name}</span>`;
    card.addEventListener("click", () => navigate(tile.url));
    shortcutsGrid.appendChild(card);
  }
}

// ================= CORE ENGINE =================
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
    if (reg.active) {
      resolve(reg.active);
    }
  });
}

async function bootEngine() {
  if (bootPromise) return bootPromise;

  bootPromise = (async () => {
    try {
      statusPill.textContent = "Loading...";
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

      await controller.wait();
      statusPill.textContent = getActiveNodeLabel();
    } catch (err) {
      console.error("Engine boot failed:", err);
      statusPill.textContent = "Error";
      errorBox.style.color = "#f87171";
      errorBox.textContent = err.message || String(err);
      bootPromise = null;
      throw err;
    }
  })();

  return bootPromise;
}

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

  for (const tab of tabs) {
    const el = document.createElement("div");
    el.className = "tab" + (tab.id === activeTabId ? " active" : "");

    const titleSpan = document.createElement("span");
    titleSpan.className = "tab-title";
    titleSpan.textContent = tab.title;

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
    title: "New Tab",
    url: "",
    isHome: true,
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
  }
  syncView();
  saveSession();
}

function formatInput(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes(".") && !trimmed.includes(" ")) {
    return "https://" + trimmed;
  }
  return "https://www.google.com/search?q=" + encodeURIComponent(trimmed);
}

function patchFramePopups(iframeEl, tab) {
  try {
    const win = iframeEl.contentWindow;
    const doc = iframeEl.contentDocument;
    if (!win || win.__popupPatched) return;
    win.__popupPatched = true;

    win.open = (popupUrl) => {
      if (popupUrl && tab.viewFrame) {
        try {
          const resolved = new URL(popupUrl, tab.url || location.origin).toString();
          tab.viewFrame.go(resolved);
        } catch {
          tab.viewFrame.go(String(popupUrl));
        }
      }
      return win;
    };

    if (doc) {
      doc.addEventListener(
        "click",
        (e) => {
          const link = e.target.closest && e.target.closest("a[target='_blank']");
          if (link && link.href) {
            e.preventDefault();
            createTab(link.href);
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
        const str = url.toString();
        tab.url = str;
        tab.title = getLabelFromUrl(str);
        recordHistory(str);
        if (tab.id === activeTabId) {
          topUrl.value = str;
          updateStarState();
        }
        renderTabs();
        saveSession();
      }),
      new utils.CatchEscapedLinksPlugin((url) => {
        if (tab.viewFrame) tab.viewFrame.go(url.toString());
        return url;
      }),
    ],
  });

  tab.iframeEl = iframeEl;
  tab.viewFrame = viewFrame;
  return viewFrame;
}

async function navigate(rawInput) {
  const target = formatInput(rawInput);
  if (!target) return;

  let tab = getActiveTab();
  if (!tab) tab = createTab();

  const viewFrame = await ensureTabFrame(tab);
  tab.isHome = false;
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
      title: item.title || "New Tab",
      url: item.url || "",
      isHome: Boolean(item.isHome || !item.url),
      iframeEl: null,
      viewFrame: null,
    }));

    const idx = Math.min(
      Math.max(0, Number(saved.activeIndex) || 0),
      tabs.length - 1
    );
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

document.getElementById("btn-home")?.addEventListener("click", () => {
  const tab = getActiveTab();
  if (!tab) return;
  tab.isHome = true;
  tab.title = "New Tab";
  tab.url = "";
  syncView();
  saveSession();
});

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
  if (existingIdx !== -1) {
    bookmarks.splice(existingIdx, 1);
  } else {
    bookmarks.push({ name: active.title, url: active.url });
  }
  saveBookmarks();
});

document.getElementById("btn-focus")?.addEventListener("click", () => {
  const blank = "about" + ":blank";
  const win = window.open(blank, "_blank");
  if (!win) return alert("Allow popups to open Popout Mode.");
  const doc = win.document;
  doc.title = "Classes";
  const link = doc.createElement("link");
  link.rel = "icon";
  link.href = "https://ssl.gstatic.com/classroom/favicon.png";
  doc.head.appendChild(link);
  const frame = doc.createElement("iframe");
  frame.src = location.href;
  frame.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:none;";
  doc.body.style.margin = "0";
  doc.body.appendChild(frame);
  location.replace("https://classroom.google.com");
});

// ================= NODE SWITCHER & IP ROTATOR =================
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

document.getElementById("btn-node")?.addEventListener("click", () => {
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
  nodeModal.classList.add("open");
});

nodePreset?.addEventListener("change", () => {
  if (nodePreset.value === "custom") {
    nodeInput.disabled = false;
    if (NODE_PRESETS.some((n) => n.url === nodeInput.value)) {
      nodeInput.value = "";
    }
    nodeInput.focus();
  } else {
    const selected = NODE_PRESETS.find((n) => n.id === nodePreset.value);
    nodeInput.value = selected ? selected.url : DEFAULT_NODE;
    nodeInput.disabled = true;
  }
});

document.getElementById("btn-node-rotate")?.addEventListener("click", () => {
  if (NODE_PRESETS.length < 2) {
    return alert("Add at least 1 extra server to NODE_PRESETS in public/index.js first.");
  }
  const currentIdx = NODE_PRESETS.findIndex((n) => n.url === activeNodeUrl);
  const nextNode = NODE_PRESETS[(currentIdx + 1) % NODE_PRESETS.length];
  if (nextNode.id === "default") {
    localStorage.removeItem(NODE_KEY);
  } else {
    localStorage.setItem(NODE_KEY, nextNode.url);
  }
  location.reload();
});

document.getElementById("btn-node-cancel")?.addEventListener("click", () => {
  nodeModal.classList.remove("open");
});

document.getElementById("btn-node-reset")?.addEventListener("click", () => {
  localStorage.removeItem(NODE_KEY);
  location.reload();
});

document.getElementById("btn-node-save")?.addEventListener("click", () => {
  const val = nodeInput.value.trim();
  if (nodePreset.value === "default" || !val || val === DEFAULT_NODE) {
    localStorage.removeItem(NODE_KEY);
  } else {
    if (!/^wss?:\/\//i.test(val)) {
      return alert("Endpoint URL must start with wss:// or ws://");
    }
    localStorage.setItem(NODE_KEY, val);
  }
  location.reload();
});

nodeModal?.addEventListener("click", (e) => {
  if (e.target === nodeModal) nodeModal.classList.remove("open");
});

// Add Bookmark Modal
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

// ================= BOOT =================
renderShortcuts();
renderBookmarks();

const unlockedViaUrl = checkUrlUnlock();

if (!unlockedViaUrl && !hasValidPass()) {
  accessGate.classList.add("open");
  bootEngine();
} else {
  bootEngine().then(() => restoreSession());
}

updatePassTimer();
setInterval(updatePassTimer, 1000);