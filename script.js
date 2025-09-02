// craeting variables
let nav = document.querySelector("nav");
let hamburger = document.querySelector(".hamburger");

// craete a functipon
function toggleMenu() {
  nav.classList.toggle("active");
}
// craete an eventlistener
hamburger.addEventListener("click", toggleMenu);
