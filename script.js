// Image Slider
let slideIndex = 0;
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove("active");
    if (i === index) slide.classList.add("active");
  });
}

function nextSlide() { slideIndex = (slideIndex + 1) % slides.length; showSlide(slideIndex); }
function prevSlide() { slideIndex = (slideIndex - 1 + slides.length) % slides.length; showSlide(slideIndex); }

let autoSlide = setInterval(nextSlide, 4000);

next.addEventListener("click", () => { nextSlide(); resetAuto(); });
prev.addEventListener("click", () => { prevSlide(); resetAuto(); });

function resetAuto() { clearInterval(autoSlide); autoSlide = setInterval(nextSlide, 4000); }

// Mobile Menu Toggle
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
menuToggle.addEventListener("click", () => { menu.classList.toggle("show"); });

// Dropdown Toggle on Mobile
const dropdownParents = document.querySelectorAll(".has-dropdown");
dropdownParents.forEach(parent => {
  parent.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      dropdownParents.forEach(p => { if (p !== parent) p.classList.remove("open"); });
      parent.classList.toggle("open");
    }
  });
});
