const translations = {
  en: {
    navHome: "Home",
    navStore: "Store",
    navLegal: "Legal",
    privacyPolicy: "Privacy Policy",
    terms: "Terms and Conditions",
    footerDescription: "Thoughtful design and modern engineering for ambitious digital products.",
    rights: "All rights reserved.",
    legalEyebrow: "LEGAL INFORMATION",
    legalTitle: "Privacy and Terms",
    legalIntro: "Clear information about how CoreMind approaches privacy, website use, and responsibilities.",
    privacyTab: "Privacy Policy",
    termsTab: "Terms and Conditions"
  },
  ar: {
    navHome: "الرئيسية",
    navStore: "المتجر",
    navLegal: "القانونية",
    privacyPolicy: "سياسة الخصوصية",
    terms: "الشروط والأحكام",
    footerDescription: "تصميم مدروس وهندسة حديثة للمنتجات الرقمية الطموحة.",
    rights: "جميع الحقوق محفوظة.",
    legalEyebrow: "المعلومات القانونية",
    legalTitle: "الخصوصية والشروط",
    legalIntro: "معلومات واضحة حول كيفية تعامل كور مايند مع الخصوصية واستخدام الموقع والمسؤوليات.",
    privacyTab: "سياسة الخصوصية",
    termsTab: "الشروط والأحكام"
  }
};

const legalContent = {
  en: {
    privacy: [
      ["Introduction", "This placeholder Privacy Policy explains, at a general level, how CoreMind may collect, use, and protect information when you visit or interact with this website."],
      ["Information We Collect", "We may collect basic technical information such as browser type, device information, approximate usage data, and information you voluntarily provide through communication channels."],
      ["How We Use Information", "Information may be used to operate and improve the website, respond to inquiries, understand general usage patterns, maintain security, and provide requested services."],
      ["Data Protection", "CoreMind may apply reasonable organizational and technical safeguards to protect information. No internet transmission or storage system can be guaranteed to be completely secure."],
      ["Third-Party Services", "The website or its services may use trusted third-party providers for hosting, analytics, APIs, or communication. Those providers process information according to their own privacy policies."],
      ["Cookies", "Cookies or similar technologies may be used to remember preferences, support essential functionality, and improve website performance. You can manage cookies through your browser settings."],
      ["Your Rights", "Depending on your location, you may have rights to request access, correction, deletion, restriction, or portability of personal information. Applicable law determines available rights."],
      ["Contact Information", "For questions about this placeholder policy, contact hello@coremind.dev."]
    ],
    terms: [
      ["Introduction", "These placeholder Terms and Conditions govern access to and use of the CoreMind website. By using the website, you agree to these general terms."],
      ["Website Usage", "The website may be used for lawful informational and commercial purposes. You must not interfere with its operation, attempt unauthorized access, or use it in a harmful manner."],
      ["Intellectual Property", "Unless otherwise stated, CoreMind owns or has permission to use the website's text, visual identity, interface elements, and original materials. You may not reuse protected content without permission."],
      ["User Responsibilities", "You are responsible for providing accurate information, protecting any account credentials, complying with applicable law, and respecting the rights of CoreMind and other users."],
      ["Limitation of Liability", "To the fullest extent permitted by law, CoreMind is not liable for indirect, incidental, or consequential losses arising from use of the website or inability to use it."],
      ["Third-Party Links", "The website may contain links to external services. CoreMind does not control or endorse those websites and is not responsible for their content or practices."],
      ["Changes to Terms", "CoreMind may update these terms to reflect changes to the website or legal requirements. Updated terms should be reviewed before you continue using the website."],
      ["Contact Information", "For questions about these placeholder terms, contact hello@coremind.dev."]
    ]
  },
  ar: {
    privacy: [
      ["المقدمة", "تشرح سياسة الخصوصية التجريبية هذه، بمستوى عام، كيف قد تجمع كور مايند المعلومات وتستخدمها وتحميها عند زيارتك للموقع أو تفاعلك معه."],
      ["المعلومات التي نجمعها", "قد نجمع معلومات تقنية أساسية مثل نوع المتصفح والجهاز وبيانات الاستخدام التقريبية والمعلومات التي تقدمها طوعًا عبر قنوات التواصل."],
      ["كيف نستخدم المعلومات", "قد تُستخدم المعلومات لتشغيل الموقع وتحسينه والرد على الاستفسارات وفهم أنماط الاستخدام العامة والحفاظ على الأمان وتقديم الخدمات المطلوبة."],
      ["حماية البيانات", "قد تطبق كور مايند ضمانات تنظيمية وتقنية معقولة لحماية المعلومات. ولا يمكن ضمان الأمان الكامل لأي نظام نقل أو تخزين عبر الإنترنت."],
      ["خدمات الطرف الثالث", "قد يستخدم الموقع مزودي خدمات موثوقين للاستضافة والتحليلات والواجهات البرمجية والتواصل. يخضع تعامل هؤلاء المزودين للمعلومات لسياسات الخصوصية الخاصة بهم."],
      ["ملفات الارتباط", "قد تُستخدم ملفات الارتباط وتقنيات مشابهة لتذكر التفضيلات ودعم الوظائف الأساسية وتحسين أداء الموقع. ويمكنك إدارة ملفات الارتباط من إعدادات المتصفح."],
      ["حقوقك", "اعتمادًا على موقعك، قد يكون لك حق طلب الوصول أو التصحيح أو الحذف أو تقييد المعالجة أو نقل المعلومات الشخصية. تحدد القوانين المطبقة الحقوق المتاحة."],
      ["معلومات التواصل", "للاستفسار عن سياسة الخصوصية التجريبية، تواصل معنا عبر hello@coremind.dev."]
    ],
    terms: [
      ["المقدمة", "تنظم الشروط والأحكام التجريبية هذه الوصول إلى موقع كور مايند واستخدامه. باستخدامك للموقع، فإنك توافق على هذه الشروط العامة."],
      ["استخدام الموقع", "يجوز استخدام الموقع لأغراض إعلامية وتجارية مشروعة. ويجب عدم تعطيل تشغيله أو محاولة الوصول غير المصرح به إليه أو استخدامه بصورة ضارة."],
      ["الملكية الفكرية", "ما لم يُذكر خلاف ذلك، تمتلك كور مايند النصوص والهوية البصرية وعناصر الواجهة والمواد الأصلية للموقع أو حصلت على إذن باستخدامها. لا يجوز إعادة استخدام المحتوى المحمي دون إذن."],
      ["مسؤوليات المستخدم", "أنت مسؤول عن تقديم معلومات دقيقة وحماية بيانات أي حساب والامتثال للقوانين المطبقة واحترام حقوق كور مايند والمستخدمين الآخرين."],
      ["تحديد المسؤولية", "إلى أقصى حد يسمح به القانون، لا تتحمل كور مايند المسؤولية عن الأضرار غير المباشرة أو العرضية أو التبعية الناتجة عن استخدام الموقع أو عدم القدرة على استخدامه."],
      ["روابط الطرف الثالث", "قد يحتوي الموقع على روابط لخدمات خارجية. لا تتحكم كور مايند في هذه المواقع ولا تؤيدها ولا تتحمل مسؤولية محتواها أو ممارساتها."],
      ["تغييرات الشروط", "قد تحدث كور مايند هذه الشروط لتعكس تغييرات في الموقع أو المتطلبات القانونية. ينبغي مراجعة الشروط المحدّثة قبل مواصلة استخدام الموقع."],
      ["معلومات التواصل", "للاستفسار عن هذه الشروط التجريبية، تواصل معنا عبر hello@coremind.dev."]
    ]
  }
};

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("coremind-theme", theme);
  document.querySelectorAll(".theme-toggle").forEach((button) => {
    button.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  });
}

function applyLanguage(language) {
  const isArabic = language === "ar";
  document.documentElement.lang = isArabic ? "ar" : "en";
  document.documentElement.dir = isArabic ? "rtl" : "ltr";
  localStorage.setItem("coremind-language", language);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  document.querySelectorAll(".language-code").forEach((element) => {
    element.textContent = isArabic ? "AR" : "EN";
  });
  document.querySelectorAll(".language-toggle").forEach((button) => {
    button.setAttribute("aria-label", isArabic ? "Switch to English" : "Switch to Arabic");
  });

  renderLegalContent(language);
  document.title = isArabic ? "المعلومات القانونية - كور مايند" : "Legal - CoreMind";
}

function renderLegalContent(language) {
  const content = legalContent[language];

  ["privacy", "terms"].forEach((panelName) => {
    const panel = document.getElementById(`${panelName}-panel`);
    panel.replaceChildren();
    const article = createElement("article", "legal-article");
    content[panelName].forEach(([title, copy]) => {
      article.append(createElement("h2", "legal-section-title", title));
      const paragraph = createElement("p", "legal-section-copy");

      if (copy.includes("hello@coremind.dev")) {
        const [before, email] = copy.split("hello@coremind.dev");
        if (before) paragraph.append(document.createTextNode(before));
        const link = createElement("a", "", email ? "hello@coremind.dev" : "hello@coremind.dev");
        link.href = "mailto:hello@coremind.dev";
        paragraph.append(link);
        if (email) paragraph.append(document.createTextNode(email));
      } else {
        paragraph.textContent = copy;
      }
      article.append(paragraph);
    });
    panel.append(article);
  });
}

const initialLanguage = localStorage.getItem("coremind-language") === "ar" ? "ar" : "en";

document.querySelectorAll(".theme-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  });
});

document.querySelectorAll(".language-toggle").forEach((button) => {
  button.addEventListener("click", () => {
    applyLanguage(document.documentElement.lang === "ar" ? "en" : "ar");
  });
});

const menuButton = document.querySelector(".menu-toggle");
const primaryNavigation = document.getElementById("primary-navigation");
if (menuButton && primaryNavigation) {
  menuButton.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    primaryNavigation.classList.toggle("open", !open);
    document.body.classList.toggle("menu-open", !open);
  });
  primaryNavigation.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      primaryNavigation.classList.remove("open");
      document.body.classList.remove("menu-open");
    });
  });
}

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

const tabs = [
  { name: "privacy", tab: document.getElementById("privacy-tab"), panel: document.getElementById("privacy-panel") },
  { name: "terms", tab: document.getElementById("terms-tab"), panel: document.getElementById("terms-panel") }
];

function activateTab(name, updateHash, focusTab) {
  const active = tabs.find((item) => item.name === name) || tabs[0];
  tabs.forEach((item) => {
    const isActive = item === active;
    item.tab.setAttribute("aria-selected", String(isActive));
    item.tab.tabIndex = isActive ? 0 : -1;
    item.panel.hidden = !isActive;
  });

  if (updateHash && window.location.hash !== `#${active.name}`) {
    window.location.hash = active.name;
  }
  if (focusTab) active.tab.focus();
}

tabs.forEach((item, index) => {
  item.tab.addEventListener("click", () => activateTab(item.name, true, false));
  item.tab.addEventListener("keydown", (event) => {
    const isRTL = document.documentElement.dir === "rtl";
    let nextIndex = null;

    if (event.key === "ArrowRight") nextIndex = isRTL ? index - 1 : index + 1;
    if (event.key === "ArrowLeft") nextIndex = isRTL ? index + 1 : index - 1;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = tabs.length - 1;

    if (nextIndex !== null) {
      event.preventDefault();
      nextIndex = (nextIndex + tabs.length) % tabs.length;
      activateTab(tabs[nextIndex].name, true, true);
    }
  });
});

function syncTabWithHash() {
  const hashName = window.location.hash === "#terms" ? "terms" : "privacy";
  activateTab(hashName, false, false);
}

window.addEventListener("hashchange", syncTabWithHash);

document.getElementById("current-year").textContent = new Date().getFullYear();
applyTheme(document.documentElement.dataset.theme);
applyLanguage(initialLanguage);
syncTabWithHash();
if (!window.location.hash) {
  window.history.replaceState(null, "", "#privacy");
}