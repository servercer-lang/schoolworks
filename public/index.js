const tabBar = document.getElementById("tab-bar");
const newTabBtn = document.getElementById("btn-new-tab");
const framesContainer = document.getElementById("frames-container");
const homeView = document.getElementById("home-view");
const topUrl = document.getElementById("top-url");
const heroUrl = document.getElementById("hero-url");
const statusPill = document.getElementById("status-pill");
const errorBox = document.getElementById("error-box");

// Wisp modal elements
const wispModal = document.getElementById("wisp-modal");
const wispPreset = document.getElementById("wisp-preset");
const wispInput = document.getElementById("wisp-input");

const DEFAULT_WISP =
  (location.protocol === "https:" ? "wss://" : "ws://") +
  location.host +
  "/sync/";

const STORAGE_KEY = "study_portal_wisp_url";
const activeWispUrl = localStorage.getItem(STORAGE_KEY) || DEFAULT_WISP;

let controller = null;
let bootPromise = null;
let tabs = [];
let activeTabId = null;
let tabCounter = 0;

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

      const libcurlMod = await import("/net/index.mjs");
      const LibcurlClient = libcurlMod.default || libcurlMod.LibcurlClient;
      const transport = new LibcurlClient({
        wisp: activeWispUrl,
        websocket: activeWispUrl,
      });

      const { Controller } = globalThis.$scramjetController;
      controller = new Controller({
        serviceworker,
        transport,
        config: {
          prefix: "/view/",
          scramjetPath: "/core/scramjet.js",
          wasmPath: "/core/scramjet.wasm",
          injectPath: "/ctl/controller.inject.js",
        },
      });

      await controller.wait();
      statusPill.textContent =
        activeWispUrl === DEFAULT_WISP ? "Online" : "Custom Server";
      errorBox.textContent = "";
    } catch (err) {
      console.error("Engine boot failed:", err);
      statusPill.textContent = "Error";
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
    closeBtn.title = "Close Tab";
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
}

function createTab(initialUrl = null) {
  const id = ++tabCounter;
  const tab = {
    id,
    title: "New Tab",
    url: "",
    isHome: true,
    iframeEl: null,
    sjFrame: null,
  };
  tabs.push(tab);
  activeTabId = id;
  syncView();

  if (initialUrl) {
    navigate(initialUrl);
  }
  return tab;
}

function switchTab(id) {
  if (!tabs.some((t) => t.id === id)) return;
  activeTabId = id;
  syncView();
}

function closeTab(id) {
  const idx = tabs.findIndex((t) => t.id === id);
  if (idx === -1) return;

  const [removed] = tabs.splice(idx, 1);
  if (removed.iframeEl) {
    removed.iframeEl.remove();
  }

  if (tabs.length === 0) {
    createTab();
    return;
  }

  if (activeTabId === id) {
    const nextTab = tabs[Math.max(0, idx - 1)];
    activeTabId = nextTab.id;
  }
  syncView();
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

async function ensureTabFrame(tab) {
  if (tab.sjFrame) return tab.sjFrame;

  await bootEngine();
  const utils = globalThis.$scramjetUtils;

  const iframeEl = document.createElement("iframe");
  iframeEl.className = "tab-frame";
  iframeEl.allow =
    "autoplay; fullscreen; gamepad; accelerometer; gyroscope; clipboard-read; clipboard-write";
  iframeEl.allowFullscreen = true;
  framesContainer.appendChild(iframeEl);

  const sjFrame = controller.createFrame(iframeEl, {
    plugins: [
      new utils.HttpCachePlugin(),
      new utils.UrlWatcherPlugin((url) => {
        const str = url.toString();
        tab.url = str;
        tab.title = getLabelFromUrl(str);
        if (tab.id === activeTabId) {
          topUrl.value = str;
        }
        renderTabs();
      }),
      new utils.CatchEscapedLinksPlugin((url) => {
        if (tab.sjFrame) tab.sjFrame.go(url.toString());
        return url;
      }),
    ],
  });

  tab.iframeEl = iframeEl;
  tab.sjFrame = sjFrame;
  return sjFrame;
}

async function navigate(rawInput) {
  const target = formatInput(rawInput);
  if (!target) return;

  let tab = getActiveTab();
  if (!tab) tab = createTab();

  const sjFrame = await ensureTabFrame(tab);
  tab.isHome = false;
  tab.url = target;
  tab.title = getLabelFromUrl(target);
  syncView();

  sjFrame.go(target);
}

// Navigation listeners
newTabBtn.addEventListener("click", () => createTab());

document.getElementById("top-form").addEventListener("submit", (e) => {
  e.preventDefault();
  navigate(topUrl.value);
});

document.getElementById("hero-form").addEventListener("submit", (e) => {
  e.preventDefault();
  navigate(heroUrl.value);
});

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => navigate(card.dataset.url));
});

document.getElementById("btn-home").addEventListener("click", () => {
  const tab = getActiveTab();
  if (!tab) return;
  tab.isHome = true;
  tab.title = "New Tab";
  tab.url = "";
  syncView();
});

document.getElementById("btn-back").addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.sjFrame && !tab.isHome) tab.sjFrame.back();
});

document.getElementById("btn-forward").addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.sjFrame && !tab.isHome) tab.sjFrame.forward();
});

document.getElementById("btn-reload").addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.sjFrame && !tab.isHome) tab.sjFrame.reload();
});

document.getElementById("btn-fullscreen").addEventListener("click", () => {
  const tab = getActiveTab();
  if (tab && tab.iframeEl && !tab.isHome && tab.iframeEl.requestFullscreen) {
    tab.iframeEl.requestFullscreen();
  }
});

document.getElementById("btn-cloak").addEventListener("click", () => {
  const win = window.open("about:blank", "_blank");
  if (!win) return alert("Allow popups to open in about:blank.");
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

// Wisp Switcher Modal listeners
function openWispModal() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved || saved === DEFAULT_WISP) {
    wispPreset.value = "default";
    wispInput.value = DEFAULT_WISP;
    wispInput.disabled = true;
  } else {
    wispPreset.value = "custom";
    wispInput.value = saved;
    wispInput.disabled = false;
  }
  wispModal.classList.add("open");
}

wispPreset.addEventListener("change", () => {
  if (wispPreset.value === "default") {
    wispInput.value = DEFAULT_WISP;
    wispInput.disabled = true;
  } else {
    wispInput.disabled = false;
    if (wispInput.value === DEFAULT_WISP) wispInput.value = "";
    wispInput.focus();
  }
});

document.getElementById("btn-wisp").addEventListener("click", openWispModal);

document.getElementById("btn-wisp-cancel").addEventListener("click", () => {
  wispModal.classList.remove("open");
});

document.getElementById("btn-wisp-reset").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
});

document.getElementById("btn-wisp-save").addEventListener("click", () => {
  const val = wispInput.value.trim();
  if (wispPreset.value === "default" || !val || val === DEFAULT_WISP) {
    localStorage.removeItem(STORAGE_KEY);
  } else {
    if (!/^wss?:\/\//i.test(val)) {
      return alert("Wisp URL must start with wss:// or ws://");
    }
    localStorage.setItem(STORAGE_KEY, val);
  }
  location.reload();
});

wispModal.addEventListener("click", (e) => {
  if (e.target === wispModal) wispModal.classList.remove("open");
});

// Initialize first tab and boot engine
createTab();
bootEngine();