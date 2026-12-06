(function () {
  "use strict";

  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Load sequence */
  function loaded() {
    window.requestAnimationFrame(function () {
      doc.classList.add("is-loaded");
    });
  }
  if (document.fonts && document.fonts.ready) {
    var done = false;
    var go = function () {
      if (done) return;
      done = true;
      loaded();
    };
    document.fonts.ready.then(go);
    window.setTimeout(go, 900);
  } else {
    loaded();
  }

  /* Navigation state */
  var nav = document.querySelector(".nav");
  var progress = document.querySelector(".progress");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("is-scrolled", y > 24);
    if (progress) {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
    }
    ticking = false;
  }

  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });
  onScroll();

  /* Mobile menu */
  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    doc.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (menu) menu.setAttribute("aria-hidden", open ? "false" : "true");
    if (menu) {
      if (open) menu.removeAttribute("inert");
      else menu.setAttribute("inert", "");
    }
  }

  if (toggle && menu) {
    setMenu(false);
    toggle.addEventListener("click", function () {
      setMenu(!doc.classList.contains("nav-open"));
    });
    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.classList.contains("nav-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth > 960 && doc.classList.contains("nav-open")) setMenu(false);
    });
  }

  /* Scroll reveal */
  var reveals = document.querySelectorAll("[data-reveal]");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    Array.prototype.forEach.call(reveals, function (el) {
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(reveals, function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Active section in nav and table of contents */
  function spy(linkSelector) {
    var links = Array.prototype.slice.call(document.querySelectorAll(linkSelector));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    var sections = [];
    links.forEach(function (a) {
      var hash = a.getAttribute("href").split("#")[1];
      var target = hash && document.getElementById(hash);
      if (target) {
        map[hash] = map[hash] || [];
        map[hash].push(a);
        if (sections.indexOf(target) === -1) sections.push(target);
      }
    });
    var current = null;
    var visible = {};
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible[entry.target.id] = entry.isIntersecting;
      });
      var next = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) {
          next = sections[i].id;
          break;
        }
      }
      if (next === current) return;
      current = next;
      links.forEach(function (a) {
        a.classList.remove("is-active");
      });
      if (next && map[next]) {
        map[next].forEach(function (a) {
          a.classList.add("is-active");
        });
      }
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (s) {
      obs.observe(s);
    });
  }

  spy(".nav__link[href*='#']");
  spy(".toc a");

  /* Figure lightbox */
  var zoomables = document.querySelectorAll("[data-zoom]");
  if (zoomables.length) {
    var box = document.createElement("div");
    box.className = "lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Enlarged figure");
    var img = document.createElement("img");
    img.alt = "";
    var close = document.createElement("button");
    close.className = "lightbox__close";
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    box.appendChild(img);
    box.appendChild(close);
    document.body.appendChild(box);
    var opener = null;

    var shut = function () {
      box.classList.remove("is-open");
      doc.style.overflow = "";
      if (opener) opener.focus();
    };

    Array.prototype.forEach.call(zoomables, function (z) {
      z.addEventListener("click", function () {
        var src = z.getAttribute("data-zoom");
        var source = z.querySelector("img");
        img.src = src;
        img.alt = source ? source.alt : "";
        opener = z;
        box.classList.add("is-open");
        doc.style.overflow = "hidden";
        close.focus();
      });
    });
    box.addEventListener("click", shut);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("is-open")) shut();
    });
  }

  /* Soft light that follows the cursor across figure panels */
  if (window.matchMedia && window.matchMedia("(hover: hover)").matches) {
    var lit = document.querySelectorAll(".panel, .report-card");
    Array.prototype.forEach.call(lit, function (el) {
      el.addEventListener("pointermove", function (e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty("--mx", (e.clientX - r.left) + "px");
        el.style.setProperty("--my", (e.clientY - r.top) + "px");
      });
    });
  }

  /* Year */
  var year = document.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(year, function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
