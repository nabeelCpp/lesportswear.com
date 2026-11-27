const header = document.querySelector(".le-site-header");

if (header && window.bootstrap) {
  const navigation = header.querySelector(".le-main-nav");
  const navigationToggle = header.querySelector(".le-header-toggle");
  const sportsToggle = header.querySelector('[data-bs-toggle="dropdown"]');
  const sportsMenu = bootstrap.Dropdown.getOrCreateInstance(sportsToggle);
  const mobileMenu = bootstrap.Collapse.getOrCreateInstance(navigation, { toggle: false });

  navigation.addEventListener("hide.bs.collapse", () => {
    sportsMenu.hide();

    if (navigation.contains(document.activeElement)) {
      navigationToggle.focus();
    }
  });

  header.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (sportsToggle.getAttribute("aria-expanded") === "true") {
      sportsMenu.hide();
      sportsToggle.focus();
      event.preventDefault();
    } else if (navigationToggle.getAttribute("aria-expanded") === "true" && navigationToggle.getClientRects().length) {
      mobileMenu.hide();
      navigationToggle.focus();
      event.preventDefault();
    }
  });
}
