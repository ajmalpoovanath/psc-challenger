(() => {
  const resources = document.querySelector(".header-resources");
  const trigger = resources.querySelector("summary");
  const dropdown = resources.querySelector(".resources-dropdown");
  const menu = resources.querySelector(".resources-list");
  const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
  let closeTimer;

  function openMenu() {
    window.clearTimeout(closeTimer);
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
    window.clearTimeout(closeTimer);
    if (!resources.open) return;
    if (!motionPreference.matches) {
      const animation = menu.animate(
        [
          { opacity: 1, transform: "translate(0) scale(1)" },
          { opacity: 0, transform: "translate(0.35rem, -0.35rem) scale(0.82)" },
        ],
        { duration: 180, easing: "ease-in" },
      );
      closeTimer = window.setTimeout(() => {
        resources.open = false;
      }, 180);
      animation.onfinish = () => {
        window.clearTimeout(closeTimer);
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
      window.clearTimeout(closeTimer);
      openMenu();
    }
  });

  dropdown.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse" && !dropdown.contains(document.activeElement)) {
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
