const header = document.querySelector("header");
const menuButton = document.querySelector(".icons");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar .link");

if (header && menuButton && navbar) {
  const closeMenu = () => {
    header.classList.remove("nav-open");
    navbar.classList.remove("is-open");
    menuButton.classList.remove("is-open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu de navegacion");
  };

  const openMenu = () => {
    header.classList.add("nav-open");
    navbar.classList.add("is-open");
    menuButton.classList.add("is-open");
    menuButton.setAttribute("aria-expanded", "true");
    menuButton.setAttribute("aria-label", "Cerrar menu de navegacion");
  };

  menuButton.addEventListener("click", () => {
    const isOpen = navbar.classList.contains("is-open");

    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach(link => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}
