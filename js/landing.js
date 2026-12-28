const translations = {
  en: {
    navHome: "Home",
    navStore: "Store",
    navLegal: "Legal",
    heroLabel: "INNOVATION STARTS HERE",
    heroTitle: "Building Digital Experiences That Move Businesses Forward.",
    heroDescription: "CoreMind transforms ideas into powerful digital products through thoughtful design, modern engineering, and innovative technology.",
    heroPrimary: "Explore Our Projects",
    heroSecondary: "Visit Our Store",
    servicesKicker: "Our expertise",
    servicesTitle: "What We Do",
    service1Title: "Web Development",
    service1Description: "Fast, accessible, and scalable websites built with clean code and a seamless user experience.",
    service2Title: "UI/UX Design",
    service2Description: "Strategic, intuitive interfaces that turn complex journeys into clear and engaging experiences.",
    service3Title: "Software Solutions",
    service3Description: "Purpose-built software that automates operations, solves real problems, and supports growth.",
    projectsKicker: "Selected work",
    projectsTitle: "Our Projects",
    available: "Available",
    comingSoon: "Coming soon",
    project1Title: "E-Store",
    project2Title: "Project 2",
    project3Title: "Project 3",
    project1Description: "A modern shopping experience for curated digital and lifestyle products.",
    project2Description: "A new CoreMind experience is currently in development.",
    project3Description: "An upcoming digital solution is being carefully crafted.",
    contactKicker: "Start a conversation",
    contactTitle: "Let's Build Something Great Together.",
    contactDescription: "Have an idea or a challenge to solve? Tell us what you are working on and let's create the next step.",
    contactButton: "Start a Project",
    footerDescription: "Thoughtful design and modern engineering for ambitious digital products.",
    privacyPolicy: "Privacy Policy",
    terms: "Terms and Conditions",
    rights: "All rights reserved."
  },
  ar: {
    navHome: "الرئيسية",
    navStore: "المتجر",
    navLegal: "القانونية",
    heroLabel: "الابتكار يبدأ هنا",
    heroTitle: "نبني تجارب رقمية تدفع الأعمال إلى الأمام.",
    heroDescription: "تحوّل كور مايند الأفكار إلى منتجات رقمية قوية عبر تصميم مدروس وهندسة حديثة وتقنيات مبتكرة.",
    heroPrimary: "استكشف مشاريعنا",
    heroSecondary: "زر متجرنا",
    servicesKicker: "خبراتنا",
    servicesTitle: "ماذا نقدم",
    service1Title: "تطوير المواقع",
    service1Description: "مواقع سريعة ومتاحة وقابلة للتوسع مبنية بكود نظيف وتجربة مستخدم سلسة.",
    service2Title: "تصميم واجهات وتجربة المستخدم",
    service2Description: "واجهات استراتيجية وبديهية تحول الرحلات المعقدة إلى تجارب واضحة وجذابة.",
    service3Title: "حلول برمجية",
    service3Description: "برمجيات مصممة خصيصًا لأتمتة العمليات وحل المشكلات الحقيقية ودعم النمو.",
    projectsKicker: "أعمال مختارة",
    projectsTitle: "مشاريعنا",
    available: "متاح",
    comingSoon: "قريبًا",
    project1Title: "المتجر الإلكتروني",
    project2Title: "المشروع 2",
    project3Title: "المشروع 3",
    project1Description: "تجربة تسوق عصرية لمنتجات رقمية وحياتية مختارة بعناية.",
    project2Description: "تجربة كور مايند جديدة قيد التطوير حاليًا.",
    project3Description: "حل رقمي قادم يتم تطويره بعناية.",
    contactKicker: "ابدأ محادثة",
    contactTitle: "لنبن شيئًا رائعًا معًا.",
    contactDescription: "هل لديك فكرة أو تحدٍ ترغب في حلّه؟ أخبرنا بما تعمل عليه ولنبن الخطوة التالية.",
    contactButton: "ابدأ مشروعًا",
    footerDescription: "تصميم مدروس وهندسة حديثة للمنتجات الرقمية الطموحة.",
    privacyPolicy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    rights: "جميع الحقوق محفوظة."
  }
};

function applyLanguage(language) {
  const root = document.documentElement;
  const isArabic = language === "ar";
  root.lang = isArabic ? "ar" : "en";
  root.dir = isArabic ? "rtl" : "ltr";
  localStorage.setItem("coremind-language", language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) {
      element.textContent = translations[language][key];
    }
  });

  document.querySelectorAll(".unavailable").forEach((element) => {
    element.dataset.tooltip = isArabic ? "غير متاح" : "Unavailable";
  });

  document.querySelectorAll(".language-code").forEach((element) => {
    element.textContent = isArabic ? "AR" : "EN";
  });

  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.setAttribute("aria-label", isArabic ? "Switch to English" : "Switch to Arabic");
  });
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("coremind-theme", theme);
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  });
}

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
});

document.querySelectorAll(".language-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    const nextLanguage = document.documentElement.lang === "ar" ? "en" : "ar";
    applyLanguage(nextLanguage);
  });
});

const savedLanguage = localStorage.getItem("coremind-language");
applyLanguage(savedLanguage === "ar" ? "ar" : "en");

document.querySelectorAll(".menu-toggle").forEach((button) => {
  const nav = document.getElementById("primary-navigation");
  button.addEventListener("click", () => {
    const open = button.getAttribute("aria-expanded") === "true";
    button.setAttribute("aria-expanded", String(!open));
    button.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      button.setAttribute("aria-expanded", "false");
      button.setAttribute("aria-label", "Open navigation");
      nav.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
});

const header = document.getElementById("site-header");
let previousScrollY = window.scrollY;
let scrollTicking = false;

function updateHeader() {
  const currentScrollY = Math.max(window.scrollY, 0);
  header.classList.toggle("scrolled", currentScrollY > 8);
  if (currentScrollY > 120 && currentScrollY > previousScrollY + 4) {
    header.classList.add("header-hidden");
  } else if (currentScrollY < previousScrollY - 4 || currentScrollY <= 120) {
    header.classList.remove("header-hidden");
  }
  previousScrollY = currentScrollY;
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeader);
    scrollTicking = true;
  }
}, { passive: true });

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const cursorEffect = document.querySelector(".brand-cursor-effect");
if (cursorEffect && !reducedMotion && window.matchMedia("(pointer: fine)").matches) {
  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let cursorFrame = null;

  function animateCursorEffect() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    cursorEffect.style.left = `${currentX}px`;
    cursorEffect.style.top = `${currentY}px`;
    const distance = Math.abs(targetX - currentX) + Math.abs(targetY - currentY);
    if (distance > 0.25) {
      cursorFrame = window.requestAnimationFrame(animateCursorEffect);
    } else {
      cursorFrame = null;
    }
  }

  function startCursorEffect() {
    if (cursorFrame === null) {
      cursorFrame = window.requestAnimationFrame(animateCursorEffect);
    }
  }

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
    cursorEffect.classList.add("is-visible");
    startCursorEffect();
  }, { passive: true });

  document.documentElement.addEventListener("pointerleave", () => {
    cursorEffect.classList.remove("is-visible");
    if (cursorFrame !== null) {
      window.cancelAnimationFrame(cursorFrame);
      cursorFrame = null;
    }
  });
  document.documentElement.addEventListener("pointerenter", () => {
    cursorEffect.classList.add("is-visible");
    startCursorEffect();
  });

  window.requestAnimationFrame(animateCursorEffect);
}
const revealElements = document.querySelectorAll(".reveal");
if (!reducedMotion && "IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelectorAll(".unavailable").forEach((card) => {
  card.addEventListener("click", (event) => {
    event.preventDefault();
    card.focus();
  });
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      card.focus();
    }
  });
});

document.querySelectorAll("#current-year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});