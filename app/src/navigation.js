export function initNavigation(scope = document) {
  const header = scope.querySelector("[data-site-header]");
  const toggle = scope.querySelector("[data-menu-toggle]");
  const links = [...scope.querySelectorAll("[data-site-nav] a")];

  if (!header || !toggle) return () => {};

  const setOpen = (isOpen) => {
    header.classList.toggle("is-menu-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  };

  const onToggle = () => setOpen(!header.classList.contains("is-menu-open"));
  const onLink = () => setOpen(false);

  toggle.addEventListener("click", onToggle);
  links.forEach((link) => link.addEventListener("click", onLink));

  return () => {
    toggle.removeEventListener("click", onToggle);
    links.forEach((link) => link.removeEventListener("click", onLink));
  };
}
