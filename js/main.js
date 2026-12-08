const TOPICS = [
  { id: 1, cats: ["continual"], label: "Continual & Adaptive", text: "Continual, lifelong, class-incremental, and online learning for biomedical signals and medical AI" },
  { id: 2, cats: ["bci"], label: "Affective BCI & EEG", text: "Affective BCIs, EEG-based emotion or affect recognition, and adaptive neurotechnology" },
  { id: 3, cats: ["continual", "bci"], label: "Cross-Subject / Session", text: "Cross-subject, cross-session, cross-device, and cross-site adaptation and evaluation" },
  { id: 4, cats: ["bci", "trustworthy"], label: "Robust Representation", text: "Robust representation learning under inter-patient variability, noisy signals, and limited labels" },
  { id: 5, cats: ["continual"], label: "Concept Drift & Retention", text: "Concept drift, nonstationarity, knowledge retention, rehearsal, and distillation" },
  { id: 6, cats: ["continual", "trustworthy"], label: "Foundation Models", text: "Adaptive foundation models and parameter-efficient learning for medical applications" },
  { id: 7, cats: ["bci", "trustworthy"], label: "Multimodal & Clinical", text: "Multimodal learning (EEG, ECG, imaging, clinical data), clinical assistive applications, and occupational workload monitoring" },
  { id: 8, cats: ["continual", "trustworthy"], label: "Closed-Loop Wearables", text: "Calibration-efficient, personalized, and genuinely online (closed-loop) evaluations with lightweight models for wearable devices" },
  { id: 9, cats: ["trustworthy"], label: "Uncertainty & Safety", text: "Uncertainty quantification, selective abstention for safety-critical decisions, explainability, privacy, and clinical validation" }
];

const PC_MEMBERS = [
  { name: "Zhulin An", aff: "Chinese Academy of Sciences, China", area: "Continual Learning, Efficient AI", url: "https://oldoc.github.io/" },

  { name: "Adrian Bors", aff: "University of York, UK", area: "Image Processing, AI", url: "https://www.cs.york.ac.uk/people/adrian" },
  { name: "Marco Cascio", aff: "Link Campus University, Italy", area: "Affective BCI & Medical AI", url: "https://www.unilink.it/en/university/teaching-staff/marco-cascio" },
  { name: "Carlo Centofanti", aff: "University of L'Aquila, Italy", area: "Affective BCI & Medical AI", url: "https://www.carlocentofanti.it/" },
  { name: "Andrea D'Ascenzo", aff: "Gran Sasso Science Institute, Italy", area: "Affective BCI & Medical AI", url: "https://www.gssi.it/people/post-doc/post-doc-computer-science/item/25895-d-ascenzo-andrea" },
  { name: "Lu Gan", aff: "Brunel University of London, UK", area: "Signal Processing, Compressed Sensing", url: "https://www.brunel.ac.uk/people/lu-gan" },
  { name: "Lingyue Hu", aff: "Guangzhou City Polytechnic, China", area: "Biomedical Signal Processing" },
  { name: "Yuxin Lin", aff: "Shantou University, China", area: "Medical Image Analysis", url: "https://scholar.google.com/citations?user=mS3uZkwAAAAJ&hl=zh-CN" },
  { name: "Steve Ling", aff: "University of Technology Sydney, Australia", area: "Medical Imaging, AI", url: "https://profiles.uts.edu.au/Steve.Ling" },
  { name: "Xialei Liu", aff: "Nankai University, China", area: "Continual Learning, Adaptive Learning", url: "https://mmcheng.net/xliu/" },
  { name: "Giulia Pieramico", aff: "University of Chieti-Pescara, Italy", area: "Affective BCI & Medical AI", url: "https://www.ingeo.unich.it/home-pieramico-giulia-10244" },
  { name: "Matteo Polsinelli", aff: "Università degli Studi Internazionali di Roma, Italy", area: "Affective BCI & Medical AI", url: "https://scholar.google.com/citations?user=qW7uO24AAAAJ&hl=it" },
  { name: "Domenico Voso", aff: "University of Chieti-Pescara, Italy", area: "Affective BCI & Medical AI", url: "https://www.dnisc.unich.it/visualizza.php?type=gruppo&id=16443" },
  { name: "Liyuan Wang", aff: "Tsinghua University, China", area: "Continual Learning, NeuroAI", url: "https://lywang3081.github.io/" },
  { name: "Fei Yang", aff: "Nankai University, China", area: "Computer Vision, AI", url: "https://cc.nankai.edu.cn/2021/0323/c13621a550002/page.htm" },
  { name: "Xiaoben Zheng", aff: "Guangdong Ocean University, China", area: "Brain-Computer Interface", url: "https://www.researchgate.net/scientific-contributions/Xiao-Ben-Zheng-2210964811" },
  { name: "Xueling Zhou", aff: "Dongguan University of Technology, China", area: "Signal Processing", url: "https://www.researchgate.net/profile/Xueling-Zhou" },
];

function renderTopics(filter = "all") {
  const grid = document.getElementById("topicsGrid");
  if (!grid) return;
  grid.innerHTML = "";
  TOPICS.forEach((t, idx) => {
    const match = filter === "all" || t.cats.includes(filter);
    const card = document.createElement("article");
    card.className = "topic-card" + (match ? "" : " hidden");
    card.innerHTML = `
      <div>
        <div class="topic-index">TOPIC 0${idx + 1}</div>
        <div class="topic-title">${t.text}</div>
      </div>
      <span class="topic-cat">${t.label}</span>
    `;
    grid.appendChild(card);
  });
}

function renderPC() {
  const grid = document.getElementById("pcGrid");
  if (!grid) return;
  grid.innerHTML = PC_MEMBERS.map(m => `
    <div class="pc-item">
      <b>${m.url ? `<a href="${m.url}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline;text-underline-offset:3px;">${m.name} ↗</a>` : m.name}</b>
      <div class="aff">${m.aff}</div>
      <div class="area">${m.area}</div>
    </div>
  `).join("");
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
}

function openModal(title, html) {
  const modal = document.getElementById("infoModal");
  const titleEl = document.getElementById("modalTitle");
  const bodyEl = document.getElementById("modalBody");
  if (!modal || !titleEl || !bodyEl) return;
  titleEl.textContent = title;
  bodyEl.innerHTML = html;
  modal.classList.add("open");
}

function closeModal() {
  const modal = document.getElementById("infoModal");
  if (modal) modal.classList.remove("open");
}

// Render content immediately
renderTopics("all");
renderPC();

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    renderTopics(btn.dataset.filter);
  });
});

document.querySelectorAll("[data-jump-cat]").forEach(el => {
  el.addEventListener("click", () => {
    const cat = el.dataset.jumpCat;
    const targetBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
    if (targetBtn) targetBtn.click();
  });
});

const sealBtn = document.getElementById("sealToggleBtn");
if (sealBtn) {
  sealBtn.addEventListener("click", () => {
    openModal("Rome Colosseum · IEEE CBMS 2027", `
      <p style="font-size:0.94rem;color:var(--soft);line-height:1.6;">Hosted in <strong>Rome, Italy</strong> (23–25 June 2027), the 40th IEEE International Symposium on Computer-Based Medical Systems Special Track draws visual inspiration from the <strong>Colosseum's enduring travertine arcades</strong>—symbolizing how continual and adaptive medical AI systems retain clinical knowledge and remain resilient across evolving patients, devices, and environments.</p>
    `);
  });
}

const copyCfpBtn = document.getElementById("copyCfpBtn");
if (copyCfpBtn) {
  copyCfpBtn.addEventListener("click", () => {
    const summary = "IEEE CBMS 2027 Special Track: Continual and Adaptive Learning for Biomedical Signals and Medical AI (Focus: Affective BCIs, EEG, Cross-Subject Robustness). Dates: Paper submission 20 Jan 2027 | Notification 5 Mar 2027 | Camera-ready 15 Mar 2027 | Conference 23-25 Jun 2027, Rome, Italy. Info: https://2027.cbms-conference.org/call-for-papers";
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summary).then(() => showToast("CFP summary copied!")).catch(() => fallbackCopy(summary));
    } else {
      fallbackCopy(summary);
    }
  });
}

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); showToast("CFP summary copied!"); } catch (e) { showToast("Copy failed"); }
  document.body.removeChild(ta);
}

const closeModalBtn = document.getElementById("closeModalBtn");
if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);

const infoModal = document.getElementById("infoModal");
if (infoModal) {
  infoModal.addEventListener("click", (e) => {
    if (e.target.id === "infoModal") closeModal();
  });
}