// Core content lives in index.html; these controls progressively enhance it.
const topicCards = [...document.querySelectorAll("#topicsGrid .topic-card")];
const filterButtons = [...document.querySelectorAll(".filter-btn")];
const topicsStatus = document.getElementById("topicsStatus");

function filterTopics(category, announce = true) {
  let visibleCount = 0;
  topicCards.forEach(card => {
    const categories = (card.dataset.categories || "").split(/\s+/);
    card.hidden = category !== "all" && !categories.includes(category);
    if (!card.hidden) visibleCount += 1;
  });
  filterButtons.forEach(button => {
    const active = button.dataset.filter === category;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  if (announce && topicsStatus) {
    topicsStatus.textContent = `${visibleCount} of ${topicCards.length} topics shown.`;
  }
}

filterButtons.forEach(button => {
  button.addEventListener("click", () => filterTopics(button.dataset.filter));
});
const filterBar = document.querySelector(".filter-bar");
if (filterBar && topicCards.length && filterButtons.length) {
  filterTopics("all", false);
  filterBar.hidden = false;
}

document.querySelectorAll("[data-jump-cat]").forEach(link => {
  link.addEventListener("click", () => filterTopics(link.dataset.jumpCat));
});

const navToggle = document.getElementById("navToggle");
const sectionNav = document.getElementById("sectionNav");
if (navToggle && sectionNav) {
  function setNavOpen(open) {
    sectionNav.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.textContent = open ? "Close" : "Menu";
  }
  navToggle.addEventListener("click", () => {
    setNavOpen(navToggle.getAttribute("aria-expanded") !== "true");
  });
  sectionNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => setNavOpen(false));
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      setNavOpen(false);
      navToggle.focus();
    }
  });
  navToggle.hidden = false;
  navToggle.closest(".top-inner").classList.add("nav-ready");
  navToggle.closest(".top-bar").classList.add("nav-ready");
}

const infoModal = document.getElementById("infoModal");
const sealButton = document.getElementById("sealToggleBtn");
const closeModalButton = document.getElementById("closeModalBtn");
if (infoModal && sealButton && closeModalButton && typeof infoModal.showModal === "function") {
  let modalOpener;
  sealButton.addEventListener("click", () => {
    modalOpener = document.activeElement;
    infoModal.showModal();
    document.body.classList.add("modal-open");
    closeModalButton.focus();
  });
  closeModalButton.addEventListener("click", () => infoModal.close());
  infoModal.addEventListener("click", event => {
    if (event.target === infoModal) infoModal.close();
  });
  infoModal.addEventListener("keydown", event => {
    if (event.key !== "Tab") return;
    const controls = [...infoModal.querySelectorAll(
      "button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex='-1'])"
    )].filter(control => control.getClientRects().length > 0);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (!first) {
      event.preventDefault();
      return;
    }
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
  // Native dialog supplies Escape handling and keeps the background inert.
  infoModal.addEventListener("close", () => {
    document.body.classList.remove("modal-open");
    if (modalOpener?.isConnected) modalOpener.focus({ preventScroll: true });
  });
  sealButton.hidden = false;
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

const CFP_SUMMARY = [
  "IEEE CBMS 2027 Special Track: Continual and Adaptive Learning for Biomedical Signals and Medical AI",
  "Focus: Affective BCIs, EEG, and cross-subject/cross-session robustness.",
  "Submission deadline: 20 Jan 2027 (23:59 AoE) | Notification: 5 Mar 2027 | Camera-ready: 15 Mar 2027",
  "IEEE two-column PDF (English, single-anonymous — include authors & affiliations).",
  "Regular: up to 6 pages (max +2 extra pages with fee); short: up to 4 pages; poster: up to 2 pages.",
  "Conference: 23–25 Jun 2027, Rome, Italy (in person).",
  "Submission portal (EasyChair now open): https://2027.cbms-conference.org/copia-di-journal-special-issue",
  "Track selection: Special Tracks -> Continual and Adaptive Learning for Biomedical Signals and Medical AI",
  "Track website: https://cbms2027-cal-bci.github.io/",
  "Official track listing: https://2027.cbms-conference.org/special-tracks-1",
  "Official CFP: https://2027.cbms-conference.org/call-for-papers",
  "Track enquiries: huanglibo@ict.ac.cn",
  "Dates and submission details are subject to official conference announcements."
].join("\n");

function fallbackCopy(text) {
  const previousFocus = document.activeElement;
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.cssText = "position:fixed;top:0;left:0;opacity:0;";
  document.body.appendChild(textarea);
  textarea.select();
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch (error) {
    copied = false;
  } finally {
    textarea.remove();
    if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  }
  showToast(copied ? "CFP summary copied!" : "Copy unavailable. Use Download CFP to save the call for papers.");
}

const copyCfpButton = document.getElementById("copyCfpBtn");
if (copyCfpButton) {
  copyCfpButton.addEventListener("click", async () => {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(CFP_SUMMARY);
        showToast("CFP summary copied!");
        return;
      } catch (error) {
        // A denied clipboard permission can still allow the user-gesture fallback.
      }
    }
    fallbackCopy(CFP_SUMMARY);
  });
  copyCfpButton.hidden = false;
}

// 自动更新日期卡片状态
(() => {
  const cards = [
    ...document.querySelectorAll("#dates .date-card[data-end]")
  ];
  if (!cards.length) return;

  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Rome",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  });

  function updateDateCards() {
    const parts = Object.fromEntries(
      formatter.formatToParts(new Date())
        .map(({ type, value }) => [type, value])
    );
    const today = `${parts.year}-${parts.month}-${parts.day}`;

    // 第一个日期尚未过去的节点标绿
    const current = cards.find(card => today <= card.dataset.end);

    cards.forEach(card => {
      card.classList.toggle("is-past", today > card.dataset.end);
      card.classList.toggle("is-current", card === current);

      if (card === current) {
        card.setAttribute("aria-current", "step");
      } else {
        card.removeAttribute("aria-current");
      }
    });
  }

  updateDateCards();
  setInterval(updateDateCards, 60000);

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateDateCards();
  });
})();