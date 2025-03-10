const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");

  // Update aria-expanded attribute
  const isExpanded = navLinks.classList.contains("active");
  menuToggle.setAttribute("aria-expanded", isExpanded);
});

// Close menu when clicking outside
document.addEventListener("click", (event) => {
  if (!event.target.closest(".nav-container")) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// Close menu when window is resized to desktop view
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

// JavaScript to toggle between Sign Up and Login forms
const signupForm = document.querySelector(".signup-form");
const loginForm = document.querySelector(".login-form");
const signupLink = document.getElementById("signup-link");
const loginLink = document.getElementById("login-link");

signupLink.addEventListener("click", (e) => {
  e.preventDefault();
  signupForm.classList.remove("hidden");
  loginForm.classList.add("hidden");
});

loginLink.addEventListener("click", (e) => {
  e.preventDefault();
  loginForm.classList.remove("hidden");
  signupForm.classList.add("hidden");
});