(function () {
  "use strict";

  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Split headline text so it can rise in letter by letter (hero) or word by word (case studies) */
  function splitChars(line) {
    var text = line.textContent;
    line.textContent = "";
    Array.prototype.forEach.call(text, function (ch, i) {
      var c = document.createElement("span");
      c.className = "char";
      c.setAttribute("aria-hidden", "true");
      c.style.setProperty("--i", i);
      c.textContent = ch;
      line.appendChild(c);
    });
  }

  function splitWords(el) {
    var parts = [];
    Array.prototype.forEach.call(el.childNodes, function (n) { parts.push(n); });
    var i = 0;
    el.textContent = "";
    parts.forEach(function (n) {
      if (n.nodeType === 3) {
        n.textContent.split(/(\s+)/).forEach(function (w) {
          if (!w) return;
          if (/^\s+$/.test(w)) { el.appendChild(document.createTextNode(" ")); return; }
          var outer = document.createElement("span");
          outer.className = "word";
          var inner = document.createElement("span");
          inner.className = "word__in";
          inner.style.setProperty("--i", i++);
          inner.textContent = w;
          outer.appendChild(inner);
          el.appendChild(outer);
        });
      } else {
        var o = document.createElement("span");
        o.className = "word";
        var inn = document.createElement("span");
        inn.className = "word__in";
        inn.style.setProperty("--i", i++);
        inn.appendChild(n);
        o.appendChild(inn);
        el.appendChild(o);
      }
    });
  }

  if (!reduce) {
    var h1 = document.querySelector(".hero__title");
    if (h1) h1.setAttribute("aria-label", h1.textContent.trim().replace(/\s+/g, " "));
    Array.prototype.forEach.call(document.querySelectorAll(".hero__title > span"), splitChars);
    var cst = document.querySelector(".cs-title");
    if (cst) splitWords(cst);
  }

  /* Load sequence, with a short boot screen on the first visit to the home page */
  function loaded() {
    window.requestAnimationFrame(function () {
      doc.classList.add("is-loaded");
    });
  }

  function whenFonts(cb) {
    var fired = false;
    var go = function () {
      if (fired) return;
      fired = true;
      cb();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    window.setTimeout(go, 900);
  }

  function seenBoot() {
    try { return window.sessionStorage.getItem("ys-boot") === "1"; } catch (e) { return true; }
  }

  function boot() {
    try { window.sessionStorage.setItem("ys-boot", "1"); } catch (e) {}
    var lines = [
      ["Loading property package", "WILSON"],
      ["Solving THF-water azeotrope", "0.8336 @ 1.013 bar"],
      ["Checking against literature", "\u0394 0.68%"],
      ["Mounting portfolio", "READY"]
    ];
    var el = document.createElement("div");
    el.className = "boot";
    el.setAttribute("aria-hidden", "true");
    var html = '<div class="boot__inner"><div class="boot__head">' +
      '<svg viewBox="0 0 26 26" width="22" height="22"><path d="M4 6.5C9 8 14 14 17.5 19C19 18 20.5 16 22 14.5" fill="none" stroke="#d1e8e2" stroke-width="1.1"/>' +
      '<path d="M4 6.5C4.8 15 9 18.8 17.5 19C19.6 19 21 17 22 14.5" fill="none" stroke="#6fd3c4" stroke-width="1.3"/><circle cx="17.5" cy="19" r="1.9" fill="#c76a30"/></svg>' +
      '<span>YS / Process engineering</span><span class="boot__time"></span></div><ol class="boot__log">';
    lines.forEach(function (l) {
      html += "<li><span>" + l[0] + '</span><i></i><b>' + l[1] + "</b></li>";
    });
    html += '</ol><div class="boot__bar"><span></span></div><p class="boot__skip">Click to skip</p></div>';
    el.innerHTML = html;
    document.body.appendChild(el);
    doc.classList.add("is-booting");

    var items = el.querySelectorAll("li");
    var timers = [];
    var finished = false;
    function finish() {
      if (finished) return;
      finished = true;
      timers.forEach(window.clearTimeout);
      el.classList.add("is-done");
      doc.classList.remove("is-booting");
      loaded();
      window.setTimeout(function () { el.remove(); }, 1400);
    }
    window.requestAnimationFrame(function () { el.classList.add("is-run"); });
    Array.prototype.forEach.call(items, function (li, i) {
      timers.push(window.setTimeout(function () { li.classList.add("is-in"); }, 160 + i * 230));
    });
    timers.push(window.setTimeout(finish, 1500));
    el.addEventListener("click", finish);
    document.addEventListener("keydown", finish, { once: true });
  }

  if (document.querySelector(".hero") && !reduce && !seenBoot()) {
    boot();
    doc.classList.remove("will-boot");
  } else {
    doc.classList.remove("will-boot");
    whenFonts(loaded);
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

  /* Year */
  var year = document.querySelectorAll("[data-year]");
  Array.prototype.forEach.call(year, function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
