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

// Student Portal (Login, Registration & Dashboard)
document.querySelectorAll("[data-toggle-pass]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const input = document.getElementById(btn.getAttribute("data-toggle-pass"));
    if (!input) return;
    const isHidden = input.type === "password";
    input.type = isHidden ? "text" : "password";
    btn.textContent = isHidden ? "Hide" : "Show";
  });
});

const portalTabs = document.querySelectorAll("[data-portal-tab]");
const loginForm = document.getElementById("student-login-form");
const registerForm = document.getElementById("student-register-form");
const portalAuth = document.getElementById("portal-auth");
const studentDashboard = document.getElementById("student-dashboard");

if (portalTabs.length && loginForm && registerForm) {
  portalTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      portalTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      const target = tab.getAttribute("data-portal-tab");
      loginForm.style.display = target === "signin" ? "block" : "none";
      registerForm.style.display = target === "register" ? "block" : "none";
    });
  });
}

// Real Neon Auth (Managed Better Auth) + Student Portal
const NEON_AUTH_URL = "https://ep-ancient-frog-bens4i67.neonauth.c-9.us-east-2.aws.neon.tech/neondb/auth";

async function neonAuthRequest(path, method = "GET", body = null) {
  const options = {
    method,
    credentials: "include",
    headers: { "Content-Type": "application/json" }
  };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(`${NEON_AUTH_URL}${path}`, options);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || data.error || `Auth request failed (${res.status})`);
  }
  return data;
}

function renderStudentDashboard(student) {
  if (!portalAuth || !studentDashboard) return;
  portalAuth.style.display = "none";
  studentDashboard.classList.add("active");
  studentDashboard.classList.add("visible");
  const welcome = document.getElementById("dash-welcome");
  const meta = document.getElementById("dash-meta");
  if (welcome) welcome.textContent = `Welcome, ${student.name || "Student"}`;
  if (meta) meta.textContent = `${student.email ? student.email + " · " : ""}Roll No: ${student.roll} · ${student.batch}`;
}

async function restoreNeonSession() {
  if (!studentDashboard) return;
  try {
    const data = await neonAuthRequest("/get-session", "GET");
    if (data && data.user) {
      const savedMeta = JSON.parse(sessionStorage.getItem("motionStudentSession") || "{}");
      renderStudentDashboard({
        name: data.user.name || savedMeta.name || data.user.email.split("@")[0],
        email: data.user.email,
        roll: savedMeta.roll || "MI-2027-" + String(data.user.id || "0412").slice(-4).toUpperCase(),
        batch: savedMeta.batch || "JEE Main + Advanced (2027)"
      });
      return;
    }
  } catch {}
  try {
    const savedStudent = sessionStorage.getItem("motionStudentSession");
    if (savedStudent) renderStudentDashboard(JSON.parse(savedStudent));
  } catch {}
}

restoreNeonSession();

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!loginForm.reportValidity()) return;
    const email = document.getElementById("login-id").value.trim();
    const password = document.getElementById("login-pass").value;
    const msg = document.getElementById("login-msg");
    const btn = document.getElementById("login-submit-btn");
    if (btn) btn.disabled = true;
    if (msg) msg.textContent = "Signing in...";
    try {
      const data = await neonAuthRequest("/sign-in/email", "POST", { email, password });
      const user = (data && data.user) || {};
      const student = {
        name: user.name || email.split("@")[0],
        email: user.email || email,
        roll: "MI-2027-" + String(user.id || "0412").slice(-4).toUpperCase(),
        batch: "JEE Main + Advanced (2027)"
      };
      try { sessionStorage.setItem("motionStudentSession", JSON.stringify(student)); } catch {}
      if (msg) msg.textContent = "";
      renderStudentDashboard(student);
    } catch (err) {
      if (msg) msg.textContent = err.message || "Invalid email or password.";
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!registerForm.reportValidity()) return;
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const batch = document.getElementById("reg-batch").value;
    const password = document.getElementById("reg-pass").value;
    const msg = document.getElementById("register-msg");
    const btn = document.getElementById("reg-submit-btn");
    if (btn) btn.disabled = true;
    if (msg) msg.textContent = "Creating account...";
    try {
      const data = await neonAuthRequest("/sign-up/email", "POST", { email, password, name });
      const user = (data && data.user) || {};
      const student = {
        name: user.name || name,
        email: user.email || email,
        roll: "MI-2027-" + String(user.id || Math.floor(1000 + Math.random() * 9000)).slice(-4).toUpperCase(),
        batch
      };
      try { sessionStorage.setItem("motionStudentSession", JSON.stringify(student)); } catch {}
      if (msg) msg.textContent = "";
      renderStudentDashboard(student);
    } catch (err) {
      if (msg) msg.textContent = err.message || "Could not create account. Please try again.";
    } finally {
      if (btn) btn.disabled = false;
    }
  });
}

const demoLoginBtn = document.getElementById("demo-login-btn");
if (demoLoginBtn) {
  demoLoginBtn.addEventListener("click", () => {
    const student = {
      name: "Aarav Sharma",
      email: "aarav.demo@motioninstitute.in",
      roll: "MI-2027-0412",
      batch: "JEE Main + Advanced (2027)"
    };
    try { sessionStorage.setItem("motionStudentSession", JSON.stringify(student)); } catch {}
    renderStudentDashboard(student);
  });
}

const forgotPassBtn = document.getElementById("forgot-pass-btn");
if (forgotPassBtn) {
  forgotPassBtn.addEventListener("click", () => {
    const msg = document.getElementById("login-msg");
    if (msg) msg.textContent = "Contact campus desk at +91 98765 43210 or register a new student account in Activate Portal.";
  });
}

const logoutBtn = document.getElementById("logout-btn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", async () => {
    try { await neonAuthRequest("/sign-out", "POST", {}); } catch {}
    try { sessionStorage.removeItem("motionStudentSession"); } catch {}
    if (studentDashboard) studentDashboard.classList.remove("active");
    if (portalAuth) portalAuth.style.display = "";
  });
}

document.querySelectorAll(".dpp-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    btn.textContent = "Demo Ready ✓";
  });
});

const homeLoginForm = document.getElementById("home-login-form");
if (homeLoginForm) {
  homeLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!homeLoginForm.reportValidity()) return;
    const email = document.getElementById("home-login-id").value.trim();
    const password = document.getElementById("home-login-pass").value;
    const msg = document.getElementById("home-login-msg");
    if (msg) msg.textContent = "Signing in...";
    try {
      const data = await neonAuthRequest("/sign-in/email", "POST", { email, password });
      const user = (data && data.user) || {};
      const student = {
        name: user.name || email.split("@")[0],
        email: user.email || email,
        roll: "MI-2027-" + String(user.id || "0412").slice(-4).toUpperCase(),
        batch: "JEE Main + Advanced (2027)"
      };
      try { sessionStorage.setItem("motionStudentSession", JSON.stringify(student)); } catch {}
      window.location.href = "login.html";
    } catch (err) {
      if (msg) msg.textContent = err.message || "Invalid email or password.";
    }
  });
}

// Course Checkout & Payment Section
const COURSES_CATALOG = {
  "jee-main": {
    name: "JEE Main Coaching",
    duration: "1 Year",
    eligibility: "Class 11th, 12th & Passed",
    fee: 65000,
    includes: ["Physics, Chemistry & Mathematics Lectures", "Printed Modules + 180+ DPPs", "24 NTA-Pattern CBT Mock Tests", "Daily Faculty Doubt Counters"]
  },
  "jee-advanced": {
    name: "JEE Advanced Coaching",
    duration: "1 Year",
    eligibility: "JEE Aspirants",
    fee: 85000,
    includes: ["Advanced Problem-Solving & Ranker Sheets", "Paper 1 & Paper 2 CBT Test Series", "20-Year PYQ Archives", "1-on-1 IIT Mentor Guidance"]
  },
  "jee-combo": {
    name: "JEE Main + Advanced",
    duration: "2 Years",
    eligibility: "Class 11th Moving Students",
    fee: 145000,
    includes: ["Complete Class 11 & 12 PCM Syllabus", "40+ Major & Minor Mock Tests", "Board + JEE Integrated Support", "Personal Progress Tracking"]
  },
  "class-10": {
    name: "Class 10th Board Coaching",
    duration: "1 Year",
    eligibility: "Mathematics, Science & English",
    fee: 25000,
    includes: ["Complete NCERT & Board Syllabus", "Chapter-Wise Notes & Worksheets", "15 Full Board Sample Paper Tests", "Weekly Parent Progress Report"]
  },
  "class-12": {
    name: "Class 12th Board Coaching",
    duration: "1 Year",
    eligibility: "Physics, Chemistry & Mathematics",
    fee: 35000,
    includes: ["Numerical & Derivation Mastery", "Board PYQ & Case-Study Banks", "Pre-Board Mock Test Series", "Practical & Viva Preparation"]
  },
  "foundation": {
    name: "Foundation Program",
    duration: "1 Year",
    eligibility: "Class 8th to 10th",
    fee: 20000,
    includes: ["School + Olympiad (IOQM / NSEJS)", "Concept Workbooks & Labs", "Logical Reasoning Drills", "Monthly Diagnostic Reviews"]
  },
  "jee-dropper": {
    name: "JEE Dropper Program",
    duration: "1 Year",
    eligibility: "Class 12th Passed",
    fee: 75000,
    includes: ["Fast-Track Complete PCM Revision", "30+ Full-Syllabus CBT Mock Tests", "Daily Practice & Doubt Clinics", "Dedicated Error-Analysis Mentor"]
  }
};

const checkoutSelect = document.getElementById("checkout-course");
const checkoutDetails = document.getElementById("checkout-course-details");
const checkoutForm = document.getElementById("checkout-form");
let activeDiscountPct = 0;
let activePayMethod = "upi";

function formatINR(num) {
  return "₹" + num.toLocaleString("en-IN");
}

function updateCheckoutSummary() {
  if (!checkoutSelect) return;
  const course = COURSES_CATALOG[checkoutSelect.value] || COURSES_CATALOG["jee-main"];
  if (checkoutDetails) {
    checkoutDetails.innerHTML = `
      <p><strong>${course.name}</strong> · ${course.duration}</p>
      <p>Eligibility / Subjects: ${course.eligibility}</p>
      <ul class="catalog-list">${course.includes.map((item) => `<li>${item}</li>`).join("")}</ul>
    `;
  }
  const discount = Math.round((course.fee * activeDiscountPct) / 100);
  const total = course.fee - discount;
  const sumFee = document.getElementById("sum-fee");
  const sumDiscount = document.getElementById("sum-discount");
  const sumTotal = document.getElementById("sum-total");
  if (sumFee) sumFee.textContent = formatINR(course.fee);
  if (sumDiscount) sumDiscount.textContent = `- ${formatINR(discount)}`;
  if (sumTotal) sumTotal.textContent = formatINR(total);
}

if (checkoutSelect) {
  const params = new URLSearchParams(window.location.search);
  const preselected = params.get("course");
  if (preselected && COURSES_CATALOG[preselected]) {
    checkoutSelect.value = preselected;
  }
  updateCheckoutSummary();
  checkoutSelect.addEventListener("change", updateCheckoutSummary);
}

const applyPromoBtn = document.getElementById("apply-promo-btn");
if (applyPromoBtn) {
  applyPromoBtn.addEventListener("click", () => {
    const codeInput = document.getElementById("promo-code");
    const msg = document.getElementById("checkout-msg");
    const code = (codeInput ? codeInput.value : "").trim().toUpperCase();
    if (code === "MOST20") {
      activeDiscountPct = 20;
      if (msg) msg.textContent = "Promo MOST20 applied: 20% scholarship discount unlocked!";
    } else if (code === "SCHOLAR50") {
      activeDiscountPct = 50;
      if (msg) msg.textContent = "Promo SCHOLAR50 applied: 50% merit scholarship unlocked!";
    } else {
      activeDiscountPct = 0;
      if (msg) msg.textContent = "Invalid code. Try MOST20 (20% off) or SCHOLAR50 (50% off).";
    }
    updateCheckoutSummary();
  });
}

document.querySelectorAll("[data-pay-method]").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-pay-method]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activePayMethod = btn.getAttribute("data-pay-method");
    ["upi", "card", "netbanking"].forEach((m) => {
      const panel = document.getElementById(`pay-fields-${m}`);
      if (panel) panel.style.display = m === activePayMethod ? "block" : "none";
    });
  });
});

if (checkoutForm) {
  checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!checkoutForm.reportValidity()) return;
    const course = COURSES_CATALOG[checkoutSelect.value] || COURSES_CATALOG["jee-main"];
    const discount = Math.round((course.fee * activeDiscountPct) / 100);
    const total = course.fee - discount;
    const studentName = document.getElementById("pay-student-name").value.trim();
    const txnId = "MI-TXN-" + Math.floor(100000 + Math.random() * 900000);
    const rollNo = "MI-2027-" + Math.floor(1000 + Math.random() * 9000);

    const receiptBox = document.getElementById("payment-receipt");
    const receiptDetails = document.getElementById("receipt-details");
    if (receiptBox && receiptDetails) {
      receiptDetails.innerHTML = `
        <div><strong>Transaction ID:</strong> ${txnId}</div>
        <div><strong>Student:</strong> ${studentName} (${rollNo})</div>
        <div><strong>Course:</strong> ${course.name} (${course.duration})</div>
        <div><strong>Payment Mode:</strong> ${activePayMethod.toUpperCase()}</div>
        <div><strong>Amount Paid:</strong> ${formatINR(total)} · <strong>Status:</strong> PAID</div>
      `;
      receiptBox.classList.add("active");
    }

    const msg = document.getElementById("checkout-msg");
    if (msg) msg.textContent = `Enrollment confirmed for ${course.name}! Your Student Portal is now active.`;

    const enrolledList = document.getElementById("enrolled-courses-list");
    if (enrolledList) {
      const li = document.createElement("li");
      li.innerHTML = `<div><strong>${course.name}</strong><br><small>Txn #${txnId} · ${formatINR(total)}</small></div><span class="dash-badge">Enrolled ✓</span>`;
      enrolledList.prepend(li);
    }

    const student = { name: studentName, roll: rollNo, batch: `${course.name} (${course.duration})` };
    try { sessionStorage.setItem("motionStudentSession", JSON.stringify(student)); } catch {}
    renderStudentDashboard(student);
  });
}
