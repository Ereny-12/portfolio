(function () {
  "use strict";

  /* ---------- header state ---------- */
  var header = document.getElementById("site-header");
  function onScroll() {
    if (window.scrollY > 8) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("nav");
  function closeNav() {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  }
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.tagName === "A") closeNav();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeNav();
  });

  /* ---------- scroll spy ---------- */
  var links = Array.prototype.slice.call(nav.querySelectorAll("a"));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          a.classList.toggle("is-active", a.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px", threshold: 0 });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ---------- reveal on scroll ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- project screen galleries ---------- */
  var galleries = {
    raff: [
      { src: "img/raff-hover.jpg", cap: "RAFF — catalogue with quick-add" },
      { src: "img/raff-en-dark.jpg", cap: "RAFF — English, dark theme" },
      { src: "img/raff-ar-dark.jpg", cap: "RAFF — Arabic, dark theme" },
      { src: "img/raff-ar-light.jpg", cap: "RAFF — Arabic, light theme" }
    ],
    evently: [
      { src: "img/evently-home-en.jpg", cap: "Evently — home, English" },
      { src: "img/evently-home-ar.jpg", cap: "Evently — home, Arabic (RTL)" },
      { src: "img/evently-create-event.jpg", cap: "Evently — create event" },
      { src: "img/evently-login.jpg", cap: "Evently — login" },
      { src: "img/evently-dark.jpg", cap: "Evently — login, dark theme" }
    ],
    movies: [
      { src: "img/movies-login.jpg", cap: "movies_app — login" },
      { src: "img/movies-register.jpg", cap: "movies_app — create account" },
      { src: "img/movies-profile.jpg", cap: "movies_app — update profile" }
    ],
    islami: [
      { src: "img/islami-hadith.jpg", cap: "Islami — hadith screen" }
    ]
  };

  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbCap = document.getElementById("lb-cap");
  var lbClose = document.getElementById("lb-close");
  var lbPrev = document.getElementById("lb-prev");
  var lbNext = document.getElementById("lb-next");
  var current = [];
  var index = 0;
  var lastFocus = null;

  function render() {
    var item = current[index];
    lbImg.src = item.src;
    lbImg.alt = item.cap;
    lbCap.textContent = item.cap + (current.length > 1 ? "  ·  " + (index + 1) + "/" + current.length : "");
    var many = current.length > 1;
    lbPrev.hidden = !many;
    lbNext.hidden = !many;
  }
  function openGallery(name) {
    if (!galleries[name]) return;
    current = galleries[name];
    index = 0;
    lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
    render();
    lbClose.focus();
  }
  function closeGallery() {
    lb.hidden = true;
    lbImg.removeAttribute("src");
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }
  function step(dir) {
    if (current.length < 2) return;
    index = (index + dir + current.length) % current.length;
    render();
  }

  Array.prototype.forEach.call(document.querySelectorAll("[data-gallery]"), function (btn) {
    btn.addEventListener("click", function () { openGallery(btn.getAttribute("data-gallery")); });
  });
  lbClose.addEventListener("click", closeGallery);
  lbPrev.addEventListener("click", function () { step(-1); });
  lbNext.addEventListener("click", function () { step(1); });
  lb.addEventListener("click", function (e) {
    if (e.target === lb || e.target.classList.contains("lb-figure")) closeGallery();
  });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") closeGallery();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });

  /* ---------- contact form -> mailto ---------- */
  var form = document.getElementById("contact-form");
  var ADDRESS = "erenyg52@gmail.com";
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var fName = form.elements["name"];
    var fEmail = form.elements["email"];
    var fMessage = form.elements["message"];
    var name = fName.value.trim();
    var email = fEmail.value.trim();
    var message = fMessage.value.trim();
    if (!name || !email || !message) {
      [fName, fEmail, fMessage].forEach(function (f) {
        if (!f.value.trim()) f.style.borderColor = "#f4611a";
      });
      return;
    }
    var subject = "Portfolio enquiry from " + name;
    var body = message + "\n\n— " + name + "\n" + email;
    window.location.href =
      "mailto:" + ADDRESS +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
  });
})();
