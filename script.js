const hamburgerBtn = document.getElementById("hamburgerBtn");
const navMenu = document.getElementById("navMenu");

hamburgerBtn.addEventListener("click", function () {
    navMenu.classList.toggle("show");
});

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentSlide = 0;
let slideInterval;

function showSlide(index) {
    const carouselWrapper = document.getElementById("carouselWrapper");

    carouselWrapper.style.transform = `translateX(-${index * 100}%)`;

    dots.forEach(function (dot) {
        dot.classList.remove("active");
    });

    dots[index].classList.add("active");

    currentSlide = index;
}

function nextSlide() {
    let newIndex = currentSlide + 1;

    if (newIndex >= slides.length) {
        newIndex = 0;
    }

    showSlide(newIndex);
}

function prevSlide() {
    let newIndex = currentSlide - 1;

    if (newIndex < 0) {
        newIndex = slides.length - 1;
    }

    showSlide(newIndex);
}

function startAutoSlide() {
    slideInterval = setInterval(nextSlide, 3000);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

nextBtn.addEventListener("click", function () {
    nextSlide();
    resetAutoSlide();
});

prevBtn.addEventListener("click", function () {
    prevSlide();
    resetAutoSlide();
});

dots.forEach(function (dot) {
    dot.addEventListener("click", function () {
        const index = Number(dot.dataset.index);
        showSlide(index);
        resetAutoSlide();
    });
});

startAutoSlide();