const toggle = document.getElementById("theme-toggle");
toggle.onclick = () => {
  document.body.classList.toggle("dark");
};
const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.querySelector(".mobile-menu");

menuBtn.onclick = () => {
  mobileMenu.style.display =
    mobileMenu.style.display === "flex" ? "none" : "flex";
};
