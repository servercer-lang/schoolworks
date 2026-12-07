const iframeEl = document.getElementById("viewport");
const homeView = document.getElementById("home-view");
const topUrl = document.getElementById("top-url");
const heroUrl = document.getElementById("hero-url");
const statusPill = document.getElementById("status-pill");
const errorBox = document.getElementById("error-box");

const syncUrl =
  (location.protocol === "https:" ? "wss://" : "ws://") +
  location.host +
  "/sync/";

let controller = null;
let activeFrame = null;
let bootPromise = null;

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
      const transport = new LibcurlClient({ wisp: syncUrl, websocket: syncUrl });

      const { Controller } = globalThis.$scramjetController;
      const utils = globalThis.$scramjetUtils;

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

      activeFrame = controller.createFrame(iframeEl, {
        plugins: [
          new utils.HttpCachePlugin(),
          new utils.UrlWatcherPlugin((url) => {
            topUrl.value = url.toString();
          }),
          new utils.CatchEscapedLinksPlugin((url) => {
            if (activeFrame) activeFrame.go(url.toString());
            return url;
          }),
        ],
      });

      statusPill.textContent = "Online";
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

function formatInput(raw) {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.includes(".") && !trimmed.includes(" ")) {
    return "https://" + trimmed;
  }
  return "https://search.brave.com/search?q=" + encodeURIComponent(trimmed);
}

async function navigate(rawInput) {
  const target = formatInput(rawInput);
  if (!target) return;

  await bootEngine();
  homeView.style.display = "none";
  iframeEl.style.display = "block";
  topUrl.value = target;
  activeFrame.go(target);
}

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
  iframeEl.style.display = "none";
  iframeEl.src = "about:blank";
  homeView.style.display = "flex";
  topUrl.value = "";
});

document.getElementById("btn-back").addEventListener("click", () => {
  if (activeFrame) activeFrame.back();
});

document.getElementById("btn-forward").addEventListener("click", () => {
  if (activeFrame) activeFrame.forward();
});

document.getElementById("btn-reload").addEventListener("click", () => {
  if (activeFrame) activeFrame.reload();
});

document.getElementById("btn-fullscreen").addEventListener("click", () => {
  if (iframeEl.requestFullscreen) iframeEl.requestFullscreen();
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

bootEngine();