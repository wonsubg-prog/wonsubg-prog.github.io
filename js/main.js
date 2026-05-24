(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var hero = document.getElementById("hero");
  var navToggle = document.querySelector(".nav-toggle");
  var mobileNav = document.getElementById("mobile-nav");
  var navLinks = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("section[id]");

  var slides = document.querySelectorAll(".hero-slide");
  var dots = document.querySelectorAll(".carousel-dot");
  var prevBtn = document.querySelector(".carousel-arrow-prev");
  var nextBtn = document.querySelector(".carousel-arrow-next");

  var currentSlide = 0;
  var carouselTimer = null;
  var CAROUSEL_INTERVAL = 6000;

  function setHeaderState() {
    if (!header || !hero) return;

    var scrollY = window.scrollY;
    var heroBottom = hero.offsetHeight;
    var isOverHero = scrollY < heroBottom - header.offsetHeight;

    header.classList.toggle("is-over-hero", isOverHero);
    header.classList.toggle("is-scrolled", scrollY > 24 && !isOverHero);
    header.classList.toggle("is-solid", scrollY > 24 && isOverHero);
  }

  function closeMobileNav() {
    if (!navToggle || !mobileNav) return;

    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "메뉴 열기");
    mobileNav.hidden = true;
  }

  function openMobileNav() {
    if (!navToggle || !mobileNav) return;

    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "메뉴 닫기");
    mobileNav.hidden = false;
  }

  function toggleMobileNav() {
    if (!navToggle) return;

    var isOpen = navToggle.getAttribute("aria-expanded") === "true";
    if (isOpen) {
      closeMobileNav();
    } else {
      openMobileNav();
    }
  }

  function updateActiveNav() {
    var scrollPos = window.scrollY + header.offsetHeight + 80;
    var currentId = "hero";

    sections.forEach(function (section) {
      if (section.offsetTop <= scrollPos) {
        currentId = section.id;
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      var isActive = href === "#" + currentId;
      link.classList.toggle("is-active", isActive);
    });
  }

  function goToSlide(index) {
    if (!slides.length) return;

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach(function (slide, i) {
      slide.classList.toggle("is-active", i === currentSlide);
    });

    dots.forEach(function (dot, i) {
      var isActive = i === currentSlide;
      dot.classList.toggle("is-active", isActive);
      dot.setAttribute("aria-selected", isActive ? "true" : "false");
    });
  }

  function nextSlide() {
    goToSlide(currentSlide + 1);
  }

  function prevSlide() {
    goToSlide(currentSlide - 1);
  }

  function startCarousel() {
    stopCarousel();
    carouselTimer = window.setInterval(nextSlide, CAROUSEL_INTERVAL);
  }

  function stopCarousel() {
    if (carouselTimer) {
      window.clearInterval(carouselTimer);
      carouselTimer = null;
    }
  }

  function resetCarouselTimer() {
    startCarousel();
  }

  if (navToggle) {
    navToggle.addEventListener("click", toggleMobileNav);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      closeMobileNav();
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      prevSlide();
      resetCarouselTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      nextSlide();
      resetCarouselTimer();
    });
  }

  dots.forEach(function (dot, index) {
    dot.addEventListener("click", function () {
      goToSlide(index);
      resetCarouselTimer();
    });
  });

  if (hero) {
    hero.addEventListener("mouseenter", stopCarousel);
    hero.addEventListener("mouseleave", startCarousel);
    hero.addEventListener("focusin", stopCarousel);
    hero.addEventListener("focusout", startCarousel);
  }

  window.addEventListener("scroll", function () {
    setHeaderState();
    updateActiveNav();
  }, { passive: true });

  window.addEventListener("resize", function () {
    if (window.innerWidth >= 768) {
      closeMobileNav();
    }
    setHeaderState();
  });

  setHeaderState();
  updateActiveNav();
  startCarousel();
})();
