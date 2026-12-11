(() => {
  "use strict";

  const MACOS_SCREENS = [
    {
      id: "overview",
      label: "Overview",
      title: "Overview",
      caption: "Unread rooms, active tasks, provider status, and recent threads in one view.",
      webp: "./assets/screenshots/macos/overview.webp",
      png: "./assets/screenshots/macos/overview.png",
      width: 1600,
      height: 1044,
      alt: "Foundation for macOS Overview workspace preview (mock data)"
    },
    {
      id: "founder-chat",
      label: "AI Chat",
      title: "Founder AI Chat",
      caption: "Direct AI assistant with model selection and explicit confirmation for destructive actions.",
      webp: "./assets/screenshots/macos/founder-chat.webp",
      png: "./assets/screenshots/macos/founder-chat.png",
      width: 1600,
      height: 1065,
      alt: "Foundation for macOS Founder AI Chat with destructive action confirmation preview (mock data)"
    },
    {
      id: "messages",
      label: "Messages",
      title: "Realtime Rooms",
      caption: "1:1, group, and project threads with reply quotes, media previews, and read receipts.",
      webp: "./assets/screenshots/macos/messages.webp",
      png: "./assets/screenshots/macos/messages.png",
      width: 1600,
      height: 1087,
      alt: "Foundation for macOS realtime Messages room preview (mock data)"
    },
    {
      id: "tasks-board",
      label: "Tasks Board",
      title: "Tasks Board",
      caption: "Track work from Backlog and To Do through Awaiting Verification and Done.",
      webp: "./assets/screenshots/macos/tasks-board.webp",
      png: "./assets/screenshots/macos/tasks-board.png",
      width: 1600,
      height: 1001,
      alt: "Foundation for macOS Tasks Board lanes preview (mock data)"
    },
    {
      id: "task-detail",
      label: "Task Detail",
      title: "Task Detail",
      caption: "Specifications, acceptance criteria, attached files, and full activity timeline side by side.",
      webp: "./assets/screenshots/macos/task-detail.webp",
      png: "./assets/screenshots/macos/task-detail.png",
      width: 1600,
      height: 1268,
      alt: "Foundation for macOS split Task Detail preview (mock data)"
    },
    {
      id: "files",
      label: "Files",
      title: "Shared Files",
      caption: "Browse team files, inline media thumbnails, publications, and direct transfers.",
      webp: "./assets/screenshots/macos/files.webp",
      png: "./assets/screenshots/macos/files.png",
      width: 1600,
      height: 1001,
      alt: "Foundation for macOS Finder-style Shared Files workspace preview (mock data)"
    },
    {
      id: "credit-usage",
      label: "Credit Usage",
      title: "Credit Usage",
      caption: "Inspect credit and token totals across date ranges, agents, and providers.",
      webp: "./assets/screenshots/macos/credit-usage.webp",
      png: "./assets/screenshots/macos/credit-usage.png",
      width: 1600,
      height: 1108,
      alt: "Foundation for macOS Credit Usage explorer preview (mock data)"
    },
    {
      id: "agents",
      label: "Agents",
      title: "Agents & Controls",
      caption: "Pause or resume agents, pick models, set up local AI, and inspect hardware health.",
      webp: "./assets/screenshots/macos/agents.webp",
      png: "./assets/screenshots/macos/agents.png",
      width: 1600,
      height: 1268,
      alt: "Foundation for macOS Agents workspace and controls preview (mock data)"
    }
  ];

  const IOS_SCREENS = [
    {
      id: "01-home",
      title: "Home",
      caption: "Founder identity, mode, credit summary, and assigned tasks.",
      webp: "./assets/screenshots/ios/01-home.webp",
      png: "./assets/screenshots/ios/01-home.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Home screen preview (mock data)"
    },
    {
      id: "02-ai-chat",
      title: "AI Chat",
      caption: "Direct Founder AI chat with action traces and clickable links.",
      webp: "./assets/screenshots/ios/02-ai-chat.webp",
      png: "./assets/screenshots/ios/02-ai-chat.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS AI Chat preview (mock data)"
    },
    {
      id: "03-ai-chat-confirmation",
      title: "Safety Gate",
      caption: "Destructive commands pause for explicit Allow & Run or Deny confirmation.",
      webp: "./assets/screenshots/ios/03-ai-chat-confirmation.webp",
      png: "./assets/screenshots/ios/03-ai-chat-confirmation.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS destructive action confirmation preview (mock data)"
    },
    {
      id: "08-room-conversation",
      title: "Realtime Rooms",
      caption: "Direct and group rooms with reply quotes, attachments, and read receipts.",
      webp: "./assets/screenshots/ios/08-room-conversation.webp",
      png: "./assets/screenshots/ios/08-room-conversation.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS realtime room conversation preview (mock data)"
    },
    {
      id: "06-task-detail",
      title: "Task Detail",
      caption: "Status banner, specification, attached files, and verification result.",
      webp: "./assets/screenshots/ios/06-task-detail.webp",
      png: "./assets/screenshots/ios/06-task-detail.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Task Detail preview (mock data)"
    },
    {
      id: "10-agent-diagnostics",
      title: "Diagnostics",
      caption: "Live worker health, active status, and Founder recovery controls.",
      webp: "./assets/screenshots/ios/10-agent-diagnostics.webp",
      png: "./assets/screenshots/ios/10-agent-diagnostics.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Agent Diagnostics preview (mock data)"
    },
    {
      id: "11-credit-usage",
      title: "Credit Usage",
      caption: "Credit and token totals across cloud providers and zero-credit local models.",
      webp: "./assets/screenshots/ios/11-credit-usage.webp",
      png: "./assets/screenshots/ios/11-credit-usage.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Credit Usage preview (mock data)"
    },
    {
      id: "13-shared-files",
      title: "Shared Files",
      caption: "Visual file grid with media thumbnails, documents, and direct transfers.",
      webp: "./assets/screenshots/ios/13-shared-files.webp",
      png: "./assets/screenshots/ios/13-shared-files.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Shared Files preview (mock data)"
    }
  ];

  // Mobile Menu
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileNav.classList.remove("is-open");
      mobileNav.hidden = true;
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
      mobileNav.classList.toggle("is-open", !expanded);
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        menuToggle.focus();
      }
    });
  }

  // Accessible Platform Tablist
  function initTablist(containerSelector) {
    const tablist = document.querySelector(containerSelector);
    if (!tablist) return;
    const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));

    function activateTab(tab, moveFocus) {
      tabs.forEach((candidate) => {
        const selected = candidate === tab;
        candidate.setAttribute("aria-selected", String(selected));
        candidate.tabIndex = selected ? 0 : -1;
        const panelId = candidate.getAttribute("aria-controls");
        const panel = panelId ? document.getElementById(panelId) : null;
        if (panel) {
          panel.hidden = !selected;
        }
      });
      if (moveFocus) {
        tab.focus();
      }
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener("click", () => activateTab(tab, false));
      tab.addEventListener("keydown", (event) => {
        let nextIndex = -1;
        if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
        else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
        else if (event.key === "Home") nextIndex = 0;
        else if (event.key === "End") nextIndex = tabs.length - 1;
        if (nextIndex !== -1) {
          event.preventDefault();
          activateTab(tabs[nextIndex], true);
        }
      });
    });
  }

  initTablist("#client-tablist");

  // macOS Stage Switcher
  let activeMacIndex = 0;
  const macSource = document.getElementById("macos-stage-webp");
  const macImg = document.getElementById("macos-stage-img");
  const macTitle = document.getElementById("macos-stage-title");
  const macCaption = document.getElementById("macos-stage-caption");
  const macPills = Array.from(document.querySelectorAll("[data-macos-index]"));

  function selectMacScreen(index) {
    const item = MACOS_SCREENS[index];
    if (!item || !macSource || !macImg || !macTitle || !macCaption) return;
    activeMacIndex = index;
    macSource.srcset = item.webp;
    macImg.src = item.png;
    macImg.alt = item.alt;
    macImg.width = item.width;
    macImg.height = item.height;
    macTitle.textContent = item.title;
    macCaption.textContent = item.caption;
    macPills.forEach((btn, i) => {
      btn.setAttribute("aria-pressed", String(i === index));
    });
  }

  macPills.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-macos-index"));
      if (!Number.isNaN(idx)) selectMacScreen(idx);
    });
  });

  // Lightbox Modal
  const lightbox = document.getElementById("lightbox");
  const lbTitle = document.getElementById("lightbox-title");
  const lbBadge = document.getElementById("lightbox-badge");
  const lbCaption = document.getElementById("lightbox-caption");
  const lbCounter = document.getElementById("lightbox-counter");
  const lbSource = document.getElementById("lightbox-webp");
  const lbImg = document.getElementById("lightbox-img");
  const lbClose = document.getElementById("lightbox-close");
  const lbPrev = document.getElementById("lightbox-prev");
  const lbNext = document.getElementById("lightbox-next");

  let lbCollection = MACOS_SCREENS;
  let lbPlatform = "macOS 0.4.31 · Mock preview";
  let lbIndex = 0;
  let lastTrigger = null;

  function renderLightbox() {
    const item = lbCollection[lbIndex];
    if (!item || !lbSource || !lbImg) return;
    lbSource.srcset = item.webp;
    lbImg.src = item.png;
    lbImg.alt = item.alt;
    lbImg.width = item.width;
    lbImg.height = item.height;
    if (lbTitle) lbTitle.textContent = item.title;
    if (lbBadge) lbBadge.textContent = lbPlatform;
    if (lbCaption) lbCaption.textContent = item.caption;
    if (lbCounter) lbCounter.textContent = `${lbIndex + 1} / ${lbCollection.length}`;
  }

  function openLightbox(platform, index, trigger) {
    if (!lightbox) return;
    lastTrigger = trigger || document.activeElement;
    if (platform === "ios") {
      lbCollection = IOS_SCREENS;
      lbPlatform = "iOS 0.3.27 · Mock preview";
    } else {
      lbCollection = MACOS_SCREENS;
      lbPlatform = "macOS 0.4.31 · Mock preview";
    }
    lbIndex = Math.max(0, Math.min(index, lbCollection.length - 1));
    renderLightbox();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  const macZoomBtn = document.getElementById("macos-stage-zoom");
  if (macZoomBtn) {
    macZoomBtn.addEventListener("click", () => openLightbox("macos", activeMacIndex, macZoomBtn));
  }

  document.querySelectorAll("[data-lightbox-platform]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const platform = trigger.getAttribute("data-lightbox-platform") || "macos";
      const idx = Number(trigger.getAttribute("data-lightbox-index") || "0");
      openLightbox(platform, Number.isNaN(idx) ? 0 : idx, trigger);
    });
  });

  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lbPrev) {
    lbPrev.addEventListener("click", () => {
      lbIndex = (lbIndex - 1 + lbCollection.length) % lbCollection.length;
      renderLightbox();
    });
  }
  if (lbNext) {
    lbNext.addEventListener("click", () => {
      lbIndex = (lbIndex + 1) % lbCollection.length;
      renderLightbox();
    });
  }

  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", (event) => {
      if (lightbox.hidden) return;
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        lbIndex = (lbIndex - 1 + lbCollection.length) % lbCollection.length;
        renderLightbox();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        lbIndex = (lbIndex + 1) % lbCollection.length;
        renderLightbox();
      } else if (event.key === "Tab") {
        const focusables = Array.from(
          lightbox.querySelectorAll("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])")
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  // Copy-to-Clipboard Controls
  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } finally {
      document.body.removeChild(helper);
    }
    return ok;
  }

  document.querySelectorAll("[data-copy-target]").forEach((button) => {
    button.addEventListener("click", async () => {
      const targetId = button.getAttribute("data-copy-target");
      const statusId = button.getAttribute("data-copy-status");
      const targetEl = targetId ? document.getElementById(targetId) : null;
      const statusEl = statusId ? document.getElementById(statusId) : null;
      if (!targetEl) return;

      const text = (targetEl.textContent || "").trim();
      const originalLabel = button.getAttribute("data-label") || button.textContent || "Copy";
      try {
        const copied = await copyText(text);
        if (copied) {
          button.textContent = "Copied";
          if (statusEl) statusEl.textContent = "Copied to clipboard.";
          window.setTimeout(() => {
            button.textContent = originalLabel;
            if (statusEl) statusEl.textContent = "";
          }, 2200);
        } else if (statusEl) {
          statusEl.textContent = "Select the prompt above to copy manually.";
        }
      } catch (_err) {
        if (statusEl) statusEl.textContent = "Select the prompt above to copy manually.";
      }
    });
  });
})();
