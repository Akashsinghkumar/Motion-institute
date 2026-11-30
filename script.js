// Mobile Navigation Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    });
  });
}

// 3-Slide Automatic Hero Slider
const heroSlides = document.querySelectorAll(".hero-slide");
const heroDots = document.querySelectorAll(".slider-dot");
const prevSlideBtn = document.querySelector(".slider-prev");
const nextSlideBtn = document.querySelector(".slider-next");
const heroSlider = document.querySelector(".hero-slider");

if (heroSlides.length > 0) {
  let currentSlide = 0;
  let slideTimer;

  const goToSlide = (index) => {
    currentSlide = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, i) => slide.classList.toggle("active", i === currentSlide));
    heroDots.forEach((dot, i) => dot.classList.toggle("active", i === currentSlide));
  };

  const startAutoSlide = () => {
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  };

  if (prevSlideBtn) {
    prevSlideBtn.addEventListener("click", () => {
      goToSlide(currentSlide - 1);
      startAutoSlide();
    });
  }

  if (nextSlideBtn) {
    nextSlideBtn.addEventListener("click", () => {
      goToSlide(currentSlide + 1);
      startAutoSlide();
    });
  }

  heroDots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      goToSlide(i);
      startAutoSlide();
    });
  });

  if (heroSlider) {
    heroSlider.addEventListener("mouseenter", () => clearInterval(slideTimer));
    heroSlider.addEventListener("mouseleave", startAutoSlide);
  }

  startAutoSlide();
}

// Student Testimonials Carousel (5 Fictional Testimonials)
const testimonials = [
  {
    quote: "The structured teaching approach and regular mock tests helped me improve my preparation and confidence.",
    name: "Aarav Sharma",
    detail: "JEE Main Student"
  },
  {
    quote: "The faculty explained difficult concepts clearly and provided helpful guidance throughout my preparation.",
    name: "Ananya Mishra",
    detail: "JEE Advanced Student"
  },
  {
    quote: "Regular revision sessions and sample papers helped me understand my subjects better.",
    name: "Sneha Gupta",
    detail: "Class 10th Student"
  },
  {
    quote: "The learning environment and doubt-solving sessions made my board preparation more effective.",
    name: "Karan Mehta",
    detail: "Class 12th Student"
  },
  {
    quote: "The teachers encouraged me to ask questions and develop a better understanding of every topic.",
    name: "Riya Kapoor",
    detail: "Foundation Student"
  }
];

let activeTestimonial = 0;
const tQuote = document.getElementById("testimonial-text");
const tName = document.getElementById("testimonial-name");
const tDetail = document.getElementById("testimonial-detail");
const prevTestimonial = document.getElementById("prev-testimonial");
const nextTestimonial = document.getElementById("next-testimonial");

if (tQuote && tName && tDetail && prevTestimonial && nextTestimonial) {
  const showTestimonial = (index) => {
    activeTestimonial = (index + testimonials.length) % testimonials.length;
    const item = testimonials[activeTestimonial];
    tQuote.textContent = `“${item.quote}”`;
    tName.textContent = item.name;
    tDetail.textContent = item.detail;
  };

  prevTestimonial.addEventListener("click", () => showTestimonial(activeTestimonial - 1));
  nextTestimonial.addEventListener("click", () => showTestimonial(activeTestimonial + 1));
}

// FAQ Accordion
document.querySelectorAll(".faq-question").forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.closest(".faq-item");
    const isOpen = item.classList.toggle("open");
    btn.querySelector("span").textContent = isOpen ? "−" : "+";
  });
});

// Dynamic Copyright Year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = "2027";
}

// Demo Admission Enquiry Form
const form = document.getElementById("enquiry-form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const note = document.getElementById("form-note");
    if (note) {
      note.textContent = "Thank you! Your demo admission enquiry has been validated. Connect a backend endpoint to receive submissions.";
      note.style.color = "#B90000";
      note.style.fontWeight = "600";
    }
    form.reset();
  });
}

// Logo Preloader (Refresh & Page Change)
const preloader = document.getElementById("preloader");
if (preloader) {
  const hidePreloader = () => preloader.classList.add("hidden");
  const showPreloader = () => preloader.classList.remove("hidden");

  if (document.readyState === "complete") {
    setTimeout(hidePreloader, 500);
  } else {
    window.addEventListener("load", () => setTimeout(hidePreloader, 500));
  }
  setTimeout(hidePreloader, 2200);

  window.addEventListener("pageshow", (event) => {
    if (event.persisted) hidePreloader();
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (!link) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;

    try {
      const targetUrl = new URL(link.href, window.location.href);
      if (targetUrl.origin !== window.location.origin) return;
      if (targetUrl.pathname === window.location.pathname && targetUrl.hash) return;
    } catch {
      return;
    }

    event.preventDefault();
    showPreloader();
    setTimeout(() => {
      window.location.href = link.href;
    }, 280);
  });
}

// Scroll Reveal Animations
const revealTargets = document.querySelectorAll(
  "section, .course-card, .about-course-card, .campus-card, .faculty-card, .why-card, .method-step, .stat-box, .faq-item"
);
if ("IntersectionObserver" in window && revealTargets.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
  );
  revealTargets.forEach((el) => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}
