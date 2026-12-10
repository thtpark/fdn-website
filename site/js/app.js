(() => {
  "use strict";

  const MACOS_SCREENS = [
    {
      id: "overview",
      label: "Overview",
      title: "Overview Workspace",
      caption:
        "Unread room counters, assigned tasks, local runner phase, active provider authentication state, credit usage summary, and recent conversations.",
      webp: "./assets/screenshots/macos/overview.webp",
      png: "./assets/screenshots/macos/overview.png",
      width: 1600,
      height: 1044,
      alt: "Foundation for macOS Overview workspace showing unread rooms, assigned tasks, local runner status, and recent conversations (mock-data preview)"
    },
    {
      id: "founder-chat",
      label: "Founder AI Chat",
      title: "Founder AI Chat & Destructive Confirmation",
      caption:
        "Direct AI chat with computer-bound provider/model pickers, executed action traces, named @ID links, and mandatory Allow & Run / Deny confirmation before irreversible commands like agent reset.",
      webp: "./assets/screenshots/macos/founder-chat.webp",
      png: "./assets/screenshots/macos/founder-chat.png",
      width: 1600,
      height: 1065,
      alt: "Foundation for macOS Founder AI Chat with Copilot model picker, executed actions, named entity links, and Allow & Run or Deny destructive-action confirmation (mock-data preview)"
    },
    {
      id: "messages",
      label: "Messages Rooms",
      title: "Realtime 1:1, Group & Project Rooms",
      caption:
        "Room-based collaboration backed by persistent agent-cli observe push streams, with reply quotes, @mention badges, verified inline media previews, file attachments, and per-member read receipts.",
      webp: "./assets/screenshots/macos/messages.webp",
      png: "./assets/screenshots/macos/messages.png",
      width: 1600,
      height: 1087,
      alt: "Foundation for macOS realtime Messages project room with inline latency chart, reply quote, @mentions, file attachment, and live worker status (mock-data preview)"
    },
    {
      id: "tasks-board",
      label: "Tasks Board",
      title: "Tasks Board & Verification Lanes",
      caption:
        "Separate Backlog, To Do, In Progress, Awaiting Verification, and Done lanes. Board selection never mutates status; completed work stays fenced until authorized verification.",
      webp: "./assets/screenshots/macos/tasks-board.webp",
      png: "./assets/screenshots/macos/tasks-board.png",
      width: 1600,
      height: 1001,
      alt: "Foundation for macOS Tasks Board showing Backlog, To Do, In Progress, Awaiting Verification, and Done lanes (mock-data preview)"
    },
    {
      id: "task-detail",
      label: "Task Detail",
      title: "Split Task Detail & Activity Timeline",
      caption:
        "Pinned status banner, specification, acceptance criteria, pinned immutable publications, metadata inspector, and a filtered chronological Activity timeline merging comments, worklogs, and runs.",
      webp: "./assets/screenshots/macos/task-detail.webp",
      png: "./assets/screenshots/macos/task-detail.png",
      width: 1600,
      height: 1268,
      alt: "Foundation for macOS split Task Detail showing pinned status banner, specification, pinned publication, metadata inspector, and chronological Activity timeline (mock-data preview)"
    },
    {
      id: "files",
      label: "Files Explorer",
      title: "Finder-Style Shared Files & Transfers",
      caption:
        "Location and file-type filters, inline image/video thumbnails from verified local caches, SHA-256 digests, explicit owner publication, and designated 1:1 transfers.",
      webp: "./assets/screenshots/macos/files.webp",
      png: "./assets/screenshots/macos/files.png",
      width: 1600,
      height: 1001,
      alt: "Foundation for macOS Finder-style Files workspace with location filters, inline image thumbnails, SHA-256 metadata, and preview inspector (mock-data preview)"
    },
    {
      id: "credit-usage",
      label: "Credit Usage",
      title: "Founder Credit & Token Usage Explorer",
      caption:
        "Date-range totals, per-agent and per-provider credit and token breakdowns (input, cached, output, reasoning), invocation ledger rows, and history-preserving counter resets.",
      webp: "./assets/screenshots/macos/credit-usage.webp",
      png: "./assets/screenshots/macos/credit-usage.png",
      width: 1600,
      height: 1108,
      alt: "Foundation for macOS Founder Credit Usage Explorer with date-range totals, per-agent and per-provider breakdowns, and invocation ledger (mock-data preview)"
    },
    {
      id: "agents",
      label: "Agents & Telemetry",
      title: "Agents, Mode Control & Local Models",
      caption:
        "Per-agent ai/manual controls, authenticated provider/model defaults, local Qwen 3.8 27B initialization, protected sign-in assistance, credit counters, and reported hardware/binary telemetry.",
      webp: "./assets/screenshots/macos/agents.webp",
      png: "./assets/screenshots/macos/agents.png",
      width: 1600,
      height: 1268,
      alt: "Foundation for macOS Agents workspace showing per-agent controls, local model initialization, credit usage, and hardware/executable telemetry (mock-data preview)"
    }
  ];

  const IOS_SCREENS = [
    {
      id: "01-home",
      title: "Home Overview",
      caption:
        "Founder identity, passive Manual mode state, foreground connectivity, credit summary, Attention counters, and assigned tasks.",
      webp: "./assets/screenshots/ios/01-home.webp",
      png: "./assets/screenshots/ios/01-home.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Home overview showing Founder identity, Manual mode, credit summary, Attention counters, and assigned tasks (mock-data preview)"
    },
    {
      id: "02-ai-chat",
      title: "Founder AI Chat",
      caption:
        "Direct AI chat backed by Keychain-stored provider keys (AfterFirstUnlockThisDeviceOnly), executed action disclosures, and clickable named entity links.",
      webp: "./assets/screenshots/ios/02-ai-chat.webp",
      png: "./assets/screenshots/ios/02-ai-chat.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Founder AI Chat with Gemini model, executed actions disclosure, and clickable entity links (mock-data preview)"
    },
    {
      id: "03-ai-chat-confirmation",
      title: "Destructive Action Gate",
      caption:
        "Irreversible operations such as runtimeReset pause automatically and require explicit Allow & Run or Deny confirmation before dispatching.",
      webp: "./assets/screenshots/ios/03-ai-chat-confirmation.webp",
      png: "./assets/screenshots/ios/03-ai-chat-confirmation.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS AI Chat pausing for explicit Allow & Run or Deny confirmation before resetting an agent runtime (mock-data preview)"
    },
    {
      id: "08-room-conversation",
      title: "Realtime Room Thread",
      caption:
        "Direct and group rooms with reply quotes, resolved task/run links, PDF/media attachments, live worker status bar, and per-member read receipts.",
      webp: "./assets/screenshots/ios/08-room-conversation.webp",
      png: "./assets/screenshots/ios/08-room-conversation.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS realtime room conversation with reply quotes, resolved task and run links, PDF attachment, and read receipts (mock-data preview)"
    },
    {
      id: "06-task-detail",
      title: "Task Detail & Verification",
      caption:
        "Pinned status banner, description, verified file attachments, acceptance criteria, execution result, and collapsible inspector.",
      webp: "./assets/screenshots/ios/06-task-detail.webp",
      png: "./assets/screenshots/ios/06-task-detail.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Task Detail with pinned status banner, description, PDF attachment, acceptance criteria, and execution result (mock-data preview)"
    },
    {
      id: "10-agent-diagnostics",
      title: "Agent Diagnostics",
      caption:
        "Separate server/heartbeat/health clocks, active execution phase, provider/model status, and Founder-only recovery, reset, or native restart controls.",
      webp: "./assets/screenshots/ios/10-agent-diagnostics.webp",
      png: "./assets/screenshots/ios/10-agent-diagnostics.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Agent Diagnostics panel showing live worker health clocks, active execution phase, and provider metadata (mock-data preview)"
    },
    {
      id: "11-credit-usage",
      title: "Credit Usage Explorer",
      caption:
        "Period totals and per-agent breakdowns across cloud providers and 0-credit managed local Qwen 3.8 27B inference.",
      webp: "./assets/screenshots/ios/11-credit-usage.webp",
      png: "./assets/screenshots/ios/11-credit-usage.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Credit Usage Explorer showing 7-day credit and token totals by agent and provider including local zero-credit runs (mock-data preview)"
    },
    {
      id: "13-shared-files",
      title: "Files & Secure Transfers",
      caption:
        "Finder-style grid with rendered image thumbnails, PDFs, YAML configs, public keys, and 1:1 transfers uploaded in 256 KiB verified chunks.",
      webp: "./assets/screenshots/ios/13-shared-files.webp",
      png: "./assets/screenshots/ios/13-shared-files.png",
      width: 720,
      height: 1564,
      alt: "Foundation for iOS Files grid with rendered diagram and chart thumbnails, PDFs, YAML configs, and 1:1 transfers (mock-data preview)"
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

  // Reusable Accessible Tablist Helper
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
  initTablist("#quickstart-tablist");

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
  let lbPlatform = "macOS 0.4.30 · Mock preview";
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
      lbPlatform = "iOS 0.3.26 · Mock preview";
    } else {
      lbCollection = MACOS_SCREENS;
      lbPlatform = "macOS 0.4.30 · Mock preview";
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
          statusEl.textContent = "Select the command above to copy manually.";
        }
      } catch (_err) {
        if (statusEl) statusEl.textContent = "Select the command above to copy manually.";
      }
    });
  });
})();
