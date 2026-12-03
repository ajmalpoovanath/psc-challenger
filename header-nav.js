(() => {
  const resources = document.querySelector(".header-resources");
  const trigger = resources.querySelector("summary");
  const dropdown = resources.querySelector(".resources-dropdown");
  const menu = resources.querySelector(".resources-list");
  const exams = menu.querySelector(".resources-exams");
  const examsToggle = exams.querySelector(".exams-toggle");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let closingAnimation;
  let examsPinned = false;
  let examsCloseTimer;

  function showExams(expanded) {
    examsToggle.setAttribute("aria-expanded", String(expanded));
  }

  exams.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      window.clearTimeout(examsCloseTimer);
      showExams(true);
    }
  });
  exams.addEventListener("pointerleave", () => {
    if (!examsPinned && !exams.contains(document.activeElement)) {
      examsCloseTimer = window.setTimeout(() => showExams(false), 225);
    }
  });
  exams.addEventListener("focusin", () => showExams(true));
  exams.addEventListener("focusout", (event) => {
    if (!examsPinned && !exams.contains(event.relatedTarget)) showExams(false);
  });
  examsToggle.addEventListener("click", () => {
    window.clearTimeout(examsCloseTimer);
    examsPinned = !examsPinned;
    showExams(examsPinned);
  });

  function sizeExamPanel() {
    if (!resources.open) return;
    const space = document.documentElement.clientWidth - dropdown.getBoundingClientRect().right;
    dropdown.style.setProperty("--exam-panel-space", `calc(${space}px - var(--space-4))`);
  }

  resources.addEventListener("toggle", () => {
    if (resources.open) {
      sizeExamPanel();
    } else {
      examsPinned = false;
      showExams(false);
    }
  });
  window.addEventListener("resize", sizeExamPanel);

  function openMenu() {
    closingAnimation?.cancel();
    closingAnimation = null;
    if (resources.open) return;
    resources.open = true;
    if (!motionPreference.matches) {
      menu.animate(
        [
          { opacity: 0, transform: "translate(0.35rem, -0.35rem) scale(0.82)" },
          { opacity: 1, transform: "translate(0) scale(1)" },
        ],
        { duration: 240, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
      );
    }
  }

  function closeMenu() {
    if (!resources.open || closingAnimation) return;
    if (!motionPreference.matches) {
      closingAnimation = menu.animate(
        [
          { opacity: 1, transform: "translate(0) scale(1)" },
          { opacity: 0, transform: "translate(0.35rem, -0.35rem) scale(0.82)" },
        ],
        { duration: 180, easing: "ease-in" },
      );
      closingAnimation.onfinish = () => {
        closingAnimation = null;
        resources.open = false;
      };
      return;
    }
    resources.open = false;
  }

  resources.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      openMenu();
    }
  });

  dropdown.addEventListener("pointerenter", (event) => {
    if (event.pointerType === "mouse") {
      openMenu();
    }
  });

  dropdown.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !examsPinned && !dropdown.contains(document.activeElement)) {
      closeMenu();
    }
  });

  trigger.addEventListener("click", (event) => {
    // A mouse click after hovering keeps the visible dropdown open.
    if (event.pointerType === "mouse" && resources.open) {
      event.preventDefault();
    }
  });

  resources.addEventListener("focusout", (event) => {
    if (!resources.contains(event.relatedTarget)) {
      closeMenu();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (resources.open && !resources.contains(event.target)) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && resources.open) {
      if (resources.contains(document.activeElement)) {
        event.preventDefault();
        trigger.focus();
      }
      closeMenu();
    }
  });
})();
