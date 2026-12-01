document.addEventListener("DOMContentLoaded", () => {
  // this will be my footer 
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const links = document.querySelectorAll(".navbar-nav .nav-link");
  const sections = ["top", "likes", "food", "goal"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  // this will highlight the navigation link in the section that is currently on my screen; this might change if I find it odd
  const setActive = (id) => {
    links.forEach((link) => {
      const isActive = link.getAttribute("href") === "#" + id;
      link.classList.toggle("active", isActive);
      if (isActive) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => observer.observe(s));

  // this will collapse the menu after someone picking a link
  const menu = document.getElementById("navbarSupportedContent");
  links.forEach((link) => {
    link.addEventListener("click", () => {
      if (menu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(menu).hide();
      }
    });
  });
});
