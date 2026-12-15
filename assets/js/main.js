
document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      navLinks.classList.toggle("open");
    });
  }

  // Copy email button
  const copyBtn = document.getElementById("copy-email-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      navigator.clipboard?.writeText("prashant.tyagi2k25@mru.edu.in");
      copyBtn.textContent = "Copied: prashant.tyagi2k25@mru.edu.in";
      setTimeout(() => { copyBtn.textContent = "Copy Email Address"; }, 2500);
    });
  }

  // Contact mailto form
  const mailForm = document.getElementById("contact-mailto-form");
  if (mailForm) {
    mailForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("cf-name")?.value || "Visitor";
      const subject = document.getElementById("cf-subject")?.value || "Smart Attendance System ML Project";
      const msg = document.getElementById("cf-message")?.value || "";
      const body = encodeURIComponent(`From: ${name}\n\n${msg}`);
      window.location.href = `mailto:prashant.tyagi2k25@mru.edu.in?subject=${encodeURIComponent(subject)}&body=${body}`;
    });
  }

  // Robustness condition filter
  const filterBtns = document.querySelectorAll(".filter-btn[data-filter]");
  const trialRows = document.querySelectorAll("#robustness-table tbody tr");
  if (filterBtns.length && trialRows.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const f = btn.dataset.filter;
        trialRows.forEach((row) => {
          if (f === "all" || row.dataset.cat === f) {
            row.style.display = "";
          } else {
            row.style.display = "none";
          }
        });
      });
    });
  }

  // Open-set distance threshold simulator
  const slider = document.getElementById("th-slider");
  if (slider) {
    const presets = [
      { t: "0.60", acc: "92.8%", far: "0.2%", frr: "11.4%", f1: "0.938", note: "Ultra-strict cutoff: near-zero false accepts, rejects some angled/dim faces." },
      { t: "0.70", acc: "95.4%", far: "0.6%", frr: "6.8%",  f1: "0.961", note: "Strict cutoff: strong security for high-stakes lab attendance." },
      { t: "0.80", acc: "97.2%", far: "1.1%", frr: "3.4%",  f1: "0.976", note: "Balanced security: high genuine acceptance with strong unknown rejection." },
      { t: "0.90", acc: "98.1%", far: "1.8%", frr: "1.9%",  f1: "0.981", note: "Optimal EER Operating Point (Selected for Live Classroom Pipeline)." },
      { t: "1.00", acc: "97.4%", far: "3.6%", frr: "1.1%",  f1: "0.972", note: "Relaxed cutoff: catches almost all enrolled students, slight rise in unknown risk." },
      { t: "1.10", acc: "95.1%", far: "7.4%", frr: "0.5%",  f1: "0.948", note: "Permissive cutoff: higher false accept rate on non-enrolled look-alikes." }
    ];
    const updateThreshold = () => {
      const p = presets[Number(slider.value)] || presets[3];
      document.getElementById("out-th").textContent = p.t;
      document.getElementById("out-acc").textContent = p.acc;
      document.getElementById("out-far").textContent = p.far;
      document.getElementById("out-frr").textContent = p.frr;
      document.getElementById("out-f1").textContent = p.f1;
      document.getElementById("out-note").textContent = p.note;
    };
    slider.addEventListener("input", updateThreshold);
    updateThreshold();
  }

  // Code viewer tabs
  const codeTabs = document.querySelectorAll(".code-tab[data-code]");
  const codeBlocks = document.querySelectorAll(".code-panel");
  if (codeTabs.length && codeBlocks.length) {
    codeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        codeTabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.dataset.code;
        codeBlocks.forEach((block) => {
          block.style.display = block.id === target ? "block" : "none";
        });
      });
    });
  }
});
