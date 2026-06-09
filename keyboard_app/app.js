// ── Gallery data ───────────────────────────────────────────
const images = [
  {
    src: "https://picsum.photos/seed/arch1/800/450",
    caption: "Architecture — Steel & Glass",
  },
  {
    src: "https://picsum.photos/seed/nature2/800/450",
    caption: "Nature — Mountain Sunrise",
  },
  {
    src: "https://picsum.photos/seed/city3/800/450",
    caption: "City — Night Reflections",
  },
  {
    src: "https://picsum.photos/seed/ocean4/800/450",
    caption: "Ocean — Calm Waters",
  },
  {
    src: "https://picsum.photos/seed/forest5/800/450",
    caption: "Forest — Golden Hour",
  },
  {
    src: "https://picsum.photos/seed/desert6/800/450",
    caption: "Desert — Sand Dunes",
  },
  {
    src: "https://picsum.photos/seed/winter7/800/450",
    caption: "Winter — Frozen Lake",
  },
  {
    src: "https://picsum.photos/seed/macro8/800/450",
    caption: "Macro — Flower Detail",
  },
  {
    src: "https://picsum.photos/seed/aerial9/800/450",
    caption: "Aerial — Patchwork Fields",
  },
];

// ── Command palette data ───────────────────────────────────
const commands = [
  {
    icon: "🖼️",
    text: "Open Gallery",
    desc: "View all photos",
    action: () =>
      document
        .querySelector(".gallery-stage")
        .scrollIntoView({ behavior: "smooth" }),
  },
  {
    icon: "▶️",
    text: "Play Slideshow",
    desc: "Auto-advance photos",
    action: () => {
      if (!isPlaying) toggleSlideshow();
    },
  },
  {
    icon: "⏸️",
    text: "Pause Slideshow",
    desc: "Stop auto-advance",
    action: () => {
      if (isPlaying) toggleSlideshow();
    },
  },
  {
    icon: "⬅️",
    text: "Previous Photo",
    desc: "← arrow",
    action: () => goTo(currentIdx - 1),
  },
  {
    icon: "➡️",
    text: "Next Photo",
    desc: "→ arrow",
    action: () => goTo(currentIdx + 1),
  },
  {
    icon: "🌙",
    text: "Toggle Dark",
    desc: "Switch theme",
    action: () => document.body.classList.toggle("dark-mode"),
  },
  {
    icon: "🎯",
    text: "Jump to Photo 1",
    desc: "Press 1",
    action: () => goTo(0),
  },
  {
    icon: "📋",
    text: "Copy Caption",
    desc: "Copy current caption",
    action: () => navigator.clipboard?.writeText(images[currentIdx].caption),
  },
  {
    icon: "🔍",
    text: "Open Lightbox",
    desc: "Fullscreen view",
    action: () => openLightbox(currentIdx),
  },
  {
    icon: "❌",
    text: "Close Palette",
    desc: "Esc",
    action: () => closeCmdPalette(),
  },
];

// ── Gallery state ──────────────────────────────────────────
let currentIdx = 0;
let isPlaying = false;
let slideTimer = null;

// ── DOM refs ───────────────────────────────────────────────
const galleryImg = document.querySelector("#galleryImg");
const galleryCaption = document.querySelector("#galleryCaption");
const galleryThumbs = document.querySelector("#galleryThumbs");
const galleryCounter = document.querySelector("#galleryCounter");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const playPauseBtn = document.querySelector("#playPauseBtn");
const slideshowBadge = document.querySelector("#slideshowBadge");
const galleryStage = document.querySelector("#galleryStage");

const cmdPalette = document.querySelector("#cmdPalette");
const cmdInput = document.querySelector("#cmdInput");
const cmdList = document.querySelector("#cmdList");

const lightbox = document.querySelector("#lightbox");
const lbImg = document.querySelector("#lbImg");
const lbCaption = document.querySelector("#lbCaption");
const lbClose = document.querySelector("#lbClose");

// ── Gallery: build thumbnails ──────────────────────────────
function buildThumbs() {
  const frag = document.createDocumentFragment();
  images.forEach((img, i) => {
    const div = document.createElement("div");
    div.className = "thumb" + (i === 0 ? " active" : "");
    div.setAttribute("tabindex", "0");
    div.setAttribute("role", "button");
    div.setAttribute("aria-label", `Photo ${i + 1}: ${img.caption}`);
    div.dataset.idx = i;

    const im = document.createElement("img");
    im.src = img.src;
    im.alt = img.caption;
    im.loading = "lazy";
    div.appendChild(im);
    frag.appendChild(div);
  });
  galleryThumbs.appendChild(frag);
}

function goTo(idx) {
  // Wrap around
  currentIdx = ((idx % images.length) + images.length) % images.length;

  // Fade transition
  galleryImg.style.opacity = "0";
  setTimeout(() => {
    galleryImg.src = images[currentIdx].src;
    galleryImg.alt = images[currentIdx].caption;
    galleryCaption.textContent = images[currentIdx].caption;
    galleryImg.style.opacity = "1";
  }, 180);

  // Sync thumbnails
  document.querySelectorAll(".thumb").forEach((t, i) => {
    t.classList.toggle("active", i === currentIdx);
  });

  // Counter
  galleryCounter.textContent = `Photo ${currentIdx + 1} of ${images.length}`;

  // ARIA
  galleryStage.setAttribute(
    "aria-label",
    `Gallery: ${images[currentIdx].caption}`,
  );
}

// ── Slideshow ──────────────────────────────────────────────
function toggleSlideshow() {
  isPlaying = !isPlaying;
  if (isPlaying) {
    slideTimer = setInterval(() => goTo(currentIdx + 1), 3000);
    playPauseBtn.textContent = "⏸ Pause";
    playPauseBtn.classList.add("playing");
    slideshowBadge.classList.add("visible");
  } else {
    clearInterval(slideTimer);
    playPauseBtn.textContent = "▶ Play";
    playPauseBtn.classList.remove("playing");
    slideshowBadge.classList.remove("visible");
  }
}

playPauseBtn.addEventListener("click", toggleSlideshow);
prevBtn.addEventListener("click", () => goTo(currentIdx - 1));
nextBtn.addEventListener("click", () => goTo(currentIdx + 1));

// Delegation on thumbs
galleryThumbs.addEventListener("click", (e) => {
  const thumb = e.target.closest(".thumb");
  if (thumb) goTo(Number(thumb.dataset.idx));
});
galleryThumbs.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    const thumb = e.target.closest(".thumb");
    if (thumb) {
      e.preventDefault();
      goTo(Number(thumb.dataset.idx));
    }
  }
});

// Click stage → open lightbox
galleryStage.addEventListener("click", (e) => {
  if (e.target.closest(".gallery-nav") || e.target.closest(".ctrl-btn")) return;
  openLightbox(currentIdx);
});

// ── Lightbox ───────────────────────────────────────────────
function openLightbox(idx) {
  lbImg.src = images[idx].src;
  lbImg.alt = images[idx].caption;
  lbCaption.textContent = images[idx].caption;
  lightbox.classList.remove("hidden");
  lbClose.focus();
}
function closeLightbox() {
  lightbox.classList.add("hidden");
  galleryStage.focus();
}
lbClose.addEventListener("click", closeLightbox);
lightbox.querySelector(".lb-backdrop").addEventListener("click", closeLightbox);

// ── Command Palette ────────────────────────────────────────
let cmdFocusIdx = -1;
let filteredCmds = [...commands];

function openCmdPalette() {
  cmdPalette.classList.remove("hidden");
  cmdInput.value = "";
  cmdFocusIdx = -1;
  renderCmdList(commands);
  setTimeout(() => cmdInput.focus(), 50);
}
function closeCmdPalette() {
  cmdPalette.classList.add("hidden");
}

function renderCmdList(list) {
  filteredCmds = list;
  cmdFocusIdx = -1;
  cmdList.innerHTML = "";
  const frag = document.createDocumentFragment();

  list.forEach((cmd, i) => {
    const li = document.createElement("li");
    li.className = "cmd-item";
    li.setAttribute("role", "option");
    li.setAttribute("aria-label", cmd.text);
    li.dataset.idx = i;

    const icon = document.createElement("span");
    icon.className = "cmd-item-icon";
    icon.textContent = cmd.icon;

    const textEl = document.createElement("span");
    textEl.className = "cmd-item-text";
    textEl.textContent = cmd.text;

    const desc = document.createElement("span");
    desc.className = "cmd-item-desc";
    desc.textContent = cmd.desc;

    li.append(icon, textEl, desc);
    frag.appendChild(li);
  });
  cmdList.appendChild(frag);
}

function moveFocus(dir) {
  const items = cmdList.querySelectorAll(".cmd-item");
  if (!items.length) return;
  items[cmdFocusIdx]?.classList.remove("focused");
  cmdFocusIdx = (cmdFocusIdx + dir + items.length) % items.length;
  items[cmdFocusIdx].classList.add("focused");
  items[cmdFocusIdx].scrollIntoView({ block: "nearest" });
}

function selectCmd(idx) {
  const cmd = filteredCmds[idx];
  if (!cmd) return;
  closeCmdPalette();
  setTimeout(() => cmd.action(), 100);
}

cmdInput.addEventListener("input", () => {
  const q = cmdInput.value.toLowerCase();
  const filtered = q
    ? commands.filter(
        (c) =>
          c.text.toLowerCase().includes(q) || c.desc.toLowerCase().includes(q),
      )
    : commands;
  renderCmdList(filtered);
});

cmdInput.addEventListener("keydown", (e) => {
  if (e.key === "ArrowDown") {
    e.preventDefault();
    moveFocus(1);
  }
  if (e.key === "ArrowUp") {
    e.preventDefault();
    moveFocus(-1);
  }
  if (e.key === "Enter") {
    e.preventDefault();
    if (cmdFocusIdx >= 0) selectCmd(cmdFocusIdx);
    else if (filteredCmds.length > 0) selectCmd(0);
  }
  if (e.key === "Escape") closeCmdPalette();
});

cmdList.addEventListener("click", (e) => {
  const item = e.target.closest(".cmd-item");
  if (item) selectCmd(Number(item.dataset.idx));
});

cmdPalette
  .querySelector(".cmd-backdrop")
  .addEventListener("click", closeCmdPalette);

// ── Global keyboard handler ────────────────────────────────
document.addEventListener("keydown", (e) => {
  const activeEl = document.activeElement;
  const isInput = ["INPUT", "TEXTAREA", "SELECT"].includes(activeEl.tagName);

  // Ctrl+K — open command palette
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    cmdPalette.classList.contains("hidden")
      ? openCmdPalette()
      : closeCmdPalette();
    return;
  }

  // Escape — close overlays
  if (e.key === "Escape") {
    if (!lightbox.classList.contains("hidden")) {
      closeLightbox();
      return;
    }
    if (!cmdPalette.classList.contains("hidden")) {
      closeCmdPalette();
      return;
    }
    return;
  }

  // Gallery controls — only when no text input focused & overlays closed
  if (
    !isInput &&
    cmdPalette.classList.contains("hidden") &&
    lightbox.classList.contains("hidden")
  ) {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(currentIdx - 1);
      return;
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(currentIdx + 1);
      return;
    }
    if (e.key === " ") {
      e.preventDefault();
      toggleSlideshow();
      return;
    }

    // Number keys 1-9 → jump to photo
    const num = parseInt(e.key);
    if (!isNaN(num) && num >= 1 && num <= images.length) {
      e.preventDefault();
      goTo(num - 1);
    }
  }
});

// ── Init ───────────────────────────────────────────────────
buildThumbs();
goTo(0);
