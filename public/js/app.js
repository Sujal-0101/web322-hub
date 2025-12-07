document.addEventListener("DOMContentLoaded", () => {
  const sections = Array.from(document.querySelectorAll(".class-section"));
  const sidebarItems = Array.from(
    document.querySelectorAll("#classList li[data-class-id]")
  );
  const searchInput = document.getElementById("searchInput");
  const backToTop = document.getElementById("backToTop");
  const completedCountEl = document.getElementById("completedCount");
  const progressFill = document.getElementById("progressFill");
  const resetProgressBtn = document.getElementById("resetProgress");
  const themeToggle = document.getElementById("themeToggle");

  /* ---------- THEME TOGGLE ---------- */

  const THEME_KEY = "web322-theme";
  function applyTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light");
      if (themeToggle) themeToggle.textContent = "☀️";
    } else {
      document.body.classList.remove("light");
      if (themeToggle) themeToggle.textContent = "🌙";
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const newTheme =
        document.body.classList.contains("light") === true ? "dark" : "light";
      localStorage.setItem(THEME_KEY, newTheme);
      applyTheme(newTheme);
    });
  }

  /* ---------- CODE COPY BUTTONS ---------- */

  const codeBlocks = document.querySelectorAll("pre code");
  codeBlocks.forEach((code) => {
    const btn = document.createElement("button");
    btn.className = "copy-btn";
    btn.type = "button";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      const text = code.innerText;
      try {
        await navigator.clipboard.writeText(text);
        btn.textContent = "Copied!";
        btn.classList.add("copied");
        setTimeout(() => {
          btn.textContent = "Copy";
          btn.classList.remove("copied");
        }, 1200);
      } catch (e) {
        console.error("Copy failed", e);
      }
    });
    code.parentElement.appendChild(btn);
  });

  /* ---------- PROGRESS TRACKING ---------- */

  const PROGRESS_KEY = "web322-completed-classes";

  function loadCompleted() {
    try {
      const raw = localStorage.getItem(PROGRESS_KEY);
      if (!raw) return new Set();
      return new Set(JSON.parse(raw));
    } catch {
      return new Set();
    }
  }

  function saveCompleted(set) {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(set)));
  }

  const completedSet = loadCompleted();

  function updateProgressUI() {
    const total = 27;
    const completed = completedSet.size;
    if (completedCountEl) completedCountEl.textContent = completed;
    if (progressFill) {
      const pct = (completed / total) * 100;
      progressFill.style.width = pct + "%";
    }

    // sidebar checkmarks
    sidebarItems.forEach((item) => {
      const id = item.dataset.classId;
      if (completedSet.has(id)) {
        item.classList.add("completed");
      } else {
        item.classList.remove("completed");
      }
    });

    // buttons
    sections.forEach((sec) => {
      const id = sec.dataset.classId;
      const btn = sec.querySelector(".mark-complete-btn");
      if (!btn) return;
      if (completedSet.has(id)) {
        btn.classList.add("completed");
        btn.textContent = "Completed ✔";
      } else {
        btn.classList.remove("completed");
        btn.textContent = "Mark complete";
      }
    });
  }

  sections.forEach((sec) => {
    const id = sec.dataset.classId;
    const btn = sec.querySelector(".mark-complete-btn");
    if (!btn || !id) return;

    btn.addEventListener("click", () => {
      if (completedSet.has(id)) {
        completedSet.delete(id);
      } else {
        completedSet.add(id);
      }
      saveCompleted(completedSet);
      updateProgressUI();
    });
  });

  if (resetProgressBtn) {
    resetProgressBtn.addEventListener("click", () => {
      completedSet.clear();
      saveCompleted(completedSet);
      updateProgressUI();
    });
  }

  updateProgressUI();

  /* ---------- SEARCH ---------- */

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value.toLowerCase().trim();

      sections.forEach((sec) => {
        const text = sec.innerText.toLowerCase();
        if (!q || text.includes(q)) {
          sec.style.display = "";
        } else {
          sec.style.display = "none";
        }
      });
    });
  }

  /* ---------- SCROLL SPY & BACK TO TOP ---------- */

  function onScroll() {
    const y = window.scrollY;
    if (y > 200) {
      backToTop && backToTop.classList.add("show");
    } else {
      backToTop && backToTop.classList.remove("show");
    }

    let currentId = null;
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= 100 && rect.bottom >= 100) {
        currentId = sec.dataset.classId;
      }
    });

    if (currentId) {
      sidebarItems.forEach((item) => {
        if (item.dataset.classId === currentId) {
          item.classList.add("active");
        } else {
          item.classList.remove("active");
        }
      });
    }
  }

  document.addEventListener("scroll", onScroll);
  onScroll();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
});
