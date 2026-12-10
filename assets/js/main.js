(function () {
  "use strict";

  var doc = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };

  /* ------------------------------------------------------------------
     Text splitting
     ------------------------------------------------------------------ */

  function splitWords(el) {
    var parts = [];
    each(el.childNodes, function (n) { parts.push(n); });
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

  /* Letters start spread out from the centre and blurred, then glide in and sharpen */
  function splitChars(line, startIndex) {
    var text = line.textContent;
    var i = startIndex || 0;
    line.textContent = "";
    Array.prototype.forEach.call(text, function (ch) {
      var c = document.createElement("span");
      c.className = "ch";
      c.style.setProperty("--k", i++);
      c.textContent = ch === " " ? " " : ch;
      line.appendChild(c);
    });
    return i;
  }

  function spread(el, k) {
    var chars = el.querySelectorAll(".ch");
    if (!chars.length) return;
    var r = el.getBoundingClientRect();
    var mid = r.left + r.width / 2;
    var max = r.width / 2 || 1;
    each(chars, function (c) {
      var cr = c.getBoundingClientRect();
      var off = cr.left + cr.width / 2 - mid;
      c.style.setProperty("--dx", (off * k).toFixed(1) + "px");
      c.style.setProperty("--o", Math.round(Math.abs(off) / max * 520) + "ms");
    });
  }

  var heroTitle = document.querySelector(".hero__title");
  if (heroTitle && !reduce) {
    var n = 0;
    each(heroTitle.children, function (line) { n = splitChars(line, n); });
  }

  var sectionTitles = document.querySelectorAll(".section-title");
  if (!reduce) {
    each(sectionTitles, function (t) {
      t.setAttribute("aria-label", t.textContent.trim());
      splitChars(t, 0);
      each(t.querySelectorAll(".ch"), function (c) { c.setAttribute("aria-hidden", "true"); });
      t.classList.add("is-assembling");
    });
    var cst = document.querySelector(".cs-title");
    if (cst) splitWords(cst);
  }

  /* ------------------------------------------------------------------
     Load sequence, with a boot screen on the first visit to the home page
     ------------------------------------------------------------------ */

  function loaded() {
    window.requestAnimationFrame(function () {
      doc.classList.add("is-loaded");
    });
  }

  function whenFonts(cb, max) {
    var fired = false;
    var go = function () {
      if (fired) return;
      fired = true;
      cb();
    };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go);
    window.setTimeout(go, max || 900);
  }

  function settle(el) {
    if (el) el.classList.add("is-settled");
  }

  function playTitle(el, delay) {
    if (!el) return;
    spread(el, 0.55);
    el.classList.add("is-assembling");
    el.style.setProperty("--sd", (delay || 0) + "ms");
    el.getBoundingClientRect();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { el.classList.add("is-in"); });
    });
    window.setTimeout(function () { settle(el); }, (delay || 0) + 2700);
  }

  /* The name fills the content width on one line (two stacked lines on phones) */
  function fitTitle(el) {
    if (!el) return;
    var box = el.parentNode;
    var cs = window.getComputedStyle(box);
    var avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "100px";
    var spans = el.children;
    var stacked = window.getComputedStyle(el).flexDirection === "column";
    var w = 0;
    for (var i = 0; i < spans.length; i++) {
      var sw = spans[i].getBoundingClientRect().width;
      w = stacked ? Math.max(w, sw) : w + sw;
    }
    if (!stacked) w += parseFloat(window.getComputedStyle(el).columnGap || "0") * (spans.length - 1);
    if (w > 0) el.style.fontSize = (100 * avail / w * 0.998).toFixed(2) + "px";
  }

  if (heroTitle) {
    fitTitle(heroTitle);
    var fitTimer = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(fitTimer);
      fitTimer = window.setTimeout(function () { fitTitle(heroTitle); }, 120);
    });
  }

  function boot() {
    try { window.sessionStorage.setItem("ys-boot", "1"); } catch (e) {}

    var el = document.createElement("div");
    el.className = "boot";
    el.setAttribute("aria-hidden", "true");
    el.innerHTML =
      '<div class="container boot__meta"><span>Yousef Shamsaldeen<br>Data and chemical engineering</span>' +
      '<span>Kuwait<br>29.38&deg; N 47.98&deg; E</span>' +
      '<span>Loading<br><b data-boot-pct>0</b>%</span></div>';

    fitTitle(heroTitle);
    settle(heroTitle);
    var rect = heroTitle.getBoundingClientRect();

    /* The name starts in the middle of the screen, then rises to its place in the hero */
    var name = heroTitle.cloneNode(true);
    name.removeAttribute("id");
    name.removeAttribute("aria-label");
    name.classList.add("boot__name");
    name.style.left = rect.left + "px";
    name.style.top = rect.top + "px";
    name.style.width = rect.width + "px";
    var startY = (window.innerHeight - rect.height) / 2 - rect.top;
    name.style.transform = "translateY(" + startY.toFixed(1) + "px)";

    var rule = document.createElement("i");
    rule.className = "boot__rule";
    rule.style.left = rect.left + "px";
    rule.style.width = rect.width + "px";
    rule.style.top = ((window.innerHeight + rect.height) / 2 + Math.max(18, rect.height * 0.22)).toFixed(1) + "px";
    el.appendChild(rule);

    document.body.appendChild(el);
    document.body.appendChild(name);
    doc.classList.add("is-booting");

    var pct = el.querySelector("[data-boot-pct]");
    var t0 = null;
    var finished = false;
    var DUR = 2100;

    function count(now) {
      if (finished) return;
      if (!t0) t0 = now;
      var p = Math.min(1, (now - t0) / DUR);
      var e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      pct.textContent = String(Math.round(e * 100));
      if (p < 1) window.requestAnimationFrame(count);
    }
    window.requestAnimationFrame(count);
    playTitle(name, 140);
    window.requestAnimationFrame(function () { el.classList.add("is-run"); });

    function finish() {
      if (finished) return;
      finished = true;
      pct.textContent = "100";
      settle(name);
      el.classList.add("is-done");
      name.style.transition = "transform 1.45s cubic-bezier(0.76, 0, 0.24, 1) 0.12s";
      name.getBoundingClientRect();
      name.style.transform = "none";
      doc.classList.remove("will-boot");
      loaded();
      window.setTimeout(function () {
        doc.classList.remove("is-booting");
        name.remove();
      }, 1650);
      window.setTimeout(function () { el.remove(); }, 1800);
    }
    var timer = window.setTimeout(finish, DUR + 250);
    el.addEventListener("click", function () { window.clearTimeout(timer); finish(); });
    document.addEventListener("keydown", function () { window.clearTimeout(timer); finish(); }, { once: true });
  }

  whenFonts(function () {
    each(sectionTitles, function (t) { spread(t, 0.5); });
  }, 1500);
  each(sectionTitles, function (t) {
    t.addEventListener("mouseenter", function () {
      if (!t.classList.contains("is-visible")) return;
      t.classList.remove("is-waving");
      t.getBoundingClientRect();
      t.classList.add("is-waving");
    });
    t.addEventListener("animationend", function (e) {
      if (e.target === t.lastElementChild) t.classList.remove("is-waving");
    });
  });

  /* Validation log beside the skills title: checks print one by one */
  var vlog = document.querySelector("[data-vlog]");
  if (vlog) {
    var lines = vlog.querySelectorAll("li");
    var status = vlog.querySelector("[data-vlog-status]");
    var run = function () {
      vlog.classList.add("is-run");
      var total = reduce ? 0 : lines.length * 420 + 700;
      window.setTimeout(function () {
        if (status) status.textContent = lines.length + " checks, done";
        vlog.classList.add("is-done");
      }, total);
    };
    if (reduce || !("IntersectionObserver" in window)) run();
    else {
      var vio = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { run(); vio.disconnect(); }
      }, { threshold: 0.35 });
      vio.observe(vlog);
    }
  }

  var canBoot = heroTitle && !reduce && doc.classList.contains("will-boot") && (window.scrollY || 0) < 10;
  if (canBoot) {
    whenFonts(boot, 1200);
  } else {
    doc.classList.remove("will-boot");
    whenFonts(function () {
      fitTitle(heroTitle);
      playTitle(heroTitle, 120);
      loaded();
    });
  }

  /* ------------------------------------------------------------------
     Header state
     ------------------------------------------------------------------ */

  var nav = document.querySelector(".nav");
  var ticking = false;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("is-scrolled", y > 24);
    scrub();
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(onScroll);
      ticking = true;
    }
  }, { passive: true });

  /* ------------------------------------------------------------------
     Full-screen menu
     ------------------------------------------------------------------ */

  var toggle = document.querySelector(".nav__toggle");
  var menu = document.getElementById("menu");

  function setMenu(open) {
    doc.classList.toggle("nav-open", open);
    if (toggle) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    if (menu) {
      menu.setAttribute("aria-hidden", open ? "false" : "true");
      if (open) menu.removeAttribute("inert");
      else menu.setAttribute("inert", "");
    }
  }

  if (toggle && menu) {
    setMenu(false);
    toggle.addEventListener("click", function () {
      setMenu(!doc.classList.contains("nav-open"));
    });

    var pvs = menu.querySelectorAll(".menu__pv");
    function showPreview(key) {
      each(pvs, function (p) { p.classList.toggle("is-active", p.getAttribute("data-pv") === key); });
    }
    each(menu.querySelectorAll(".menu__link"), function (a) {
      var key = a.getAttribute("data-pv");
      a.addEventListener("mouseenter", function () { showPreview(key); });
      a.addEventListener("focus", function () { showPreview(key); });
    });

    menu.addEventListener("click", function (e) {
      var a = e.target.closest("a");
      if (!a) return;
      var href = a.getAttribute("href") || "";
      if (href.charAt(0) === "#") {
        var target = document.getElementById(href.slice(1));
        if (target) {
          e.preventDefault();
          setMenu(false);
          window.setTimeout(function () {
            target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
            if (window.history && history.replaceState) history.replaceState(null, "", href);
          }, reduce ? 0 : 520);
          return;
        }
      }
      setMenu(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && doc.classList.contains("nav-open")) {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  /* ------------------------------------------------------------------
     Scroll reveal
     ------------------------------------------------------------------ */

  var reveals = document.querySelectorAll("[data-reveal]");
  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var repeat = entry.target.hasAttribute("data-repeat");
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (!repeat) io.unobserve(entry.target);
        } else if (repeat && entry.boundingClientRect.top > 0) {
          entry.target.classList.remove("is-visible");
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    each(reveals, function (el) { io.observe(el); });
  } else {
    each(reveals, function (el) { el.classList.add("is-visible"); });
  }

  /* ------------------------------------------------------------------
     About: words light up as the paragraph scrolls through the viewport
     ------------------------------------------------------------------ */

  var scrubEl = document.querySelector("[data-scrub]");
  var scrubWords = [];
  if (scrubEl && !reduce) {
    var words = scrubEl.textContent.split(/\s+/);
    scrubEl.setAttribute("aria-label", scrubEl.textContent);
    scrubEl.textContent = "";
    words.forEach(function (w, i) {
      var s = document.createElement("span");
      s.className = "w";
      s.setAttribute("aria-hidden", "true");
      s.textContent = w;
      scrubEl.appendChild(s);
      if (i < words.length - 1) scrubEl.appendChild(document.createTextNode(" "));
      scrubWords.push(s);
    });
  }

  function scrub() {
    if (!scrubWords.length) return;
    var r = scrubEl.getBoundingClientRect();
    var vh = window.innerHeight;
    var start = vh * 0.88;
    var end = vh * 0.38;
    var p = (start - r.top) / (start - end + r.height * 0.6);
    p = Math.max(0, Math.min(1, p));
    var lit = Math.round(p * scrubWords.length);
    for (var i = 0; i < scrubWords.length; i++) {
      scrubWords[i].classList.toggle("is-lit", i < lit);
    }
  }
  onScroll();

  /* ------------------------------------------------------------------
     Sand-grain stipple: a dotted dune shaped like a two-peaked distribution
     ------------------------------------------------------------------ */

  function rng(seed) {
    return function () {
      seed |= 0;
      seed = (seed + 0x6d2b79f5) | 0;
      var t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  var STIPPLE = {
    hero: {
      seed: 7,
      peaks: [[0.8, 0.19, 0.6], [0.4, 0.16, 0.3], [0.06, 0.1, 0.1]],
      base: 0.03,
      density: 0.075,
      decay: 0.12,
      rgb: "209,232,226",
      alpha: 0.42
    },
    skills: {
      seed: 11,
      peaks: [[0.42, 0.25, 0.6], [0.82, 0.13, 0.16]],
      base: 0.02,
      density: 0.085,
      decay: 0.22,
      rgb: "209,232,226",
      alpha: 0.5
    },
    footer: {
      seed: 23,
      peaks: [[0.22, 0.16, 0.55], [0.66, 0.22, 0.4]],
      base: 0.06,
      density: 0.09,
      decay: 0.2,
      rgb: "209,232,226",
      alpha: 0.36
    }
  };

  function drawStipple(cv) {
    var cfg = STIPPLE[cv.getAttribute("data-stipple")];
    if (!cfg) return;
    var w = cv.clientWidth;
    var h = cv.clientHeight;
    if (!w || !h) return;
    if (cv._w === w && cv._h === h) return;
    cv._w = w;
    cv._h = h;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    cv.width = Math.round(w * dpr);
    cv.height = Math.round(h * dpr);
    var ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    var rand = rng(cfg.seed);

    function crest(u) {
      var v = cfg.base;
      for (var k = 0; k < cfg.peaks.length; k++) {
        var pk = cfg.peaks[k];
        var z = (u - pk[0]) / pk[1];
        v += pk[2] * Math.exp(-z * z);
      }
      return h * (1 - Math.min(0.96, v));
    }

    var total = Math.round(w * h * cfg.density);
    var decayPx = h * cfg.decay;
    for (var i = 0; i < total; i++) {
      var x = rand() * w;
      var y = rand() * h;
      var c = crest(x / w);
      if (y < c) continue;
      var d = y - c;
      var p = 0.92 * Math.exp(-d / decayPx) + 0.05;
      p *= 0.82 + 0.18 * Math.sin(x * 0.045 + y * 0.11);
      if (rand() > p) continue;
      var a = cfg.alpha * (0.35 + 0.65 * Math.exp(-d / (decayPx * 1.4)));
      var r = 0.45 + rand() * 0.6;
      ctx.fillStyle = "rgba(" + cfg.rgb + "," + a.toFixed(3) + ")";
      ctx.fillRect(x, y, r * 2, r * 2);
    }
  }

  var stipples = document.querySelectorAll("canvas[data-stipple]");
  if (stipples.length) {
    if ("IntersectionObserver" in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) {
            drawStipple(e.target);
            sio.unobserve(e.target);
          }
        });
      }, { rootMargin: "300px 0px" });
      each(stipples, function (cv) { sio.observe(cv); });
    } else {
      each(stipples, drawStipple);
    }
    var rz = null;
    window.addEventListener("resize", function () {
      window.clearTimeout(rz);
      rz = window.setTimeout(function () {
        each(stipples, function (cv) { if (cv._w) drawStipple(cv); });
      }, 220);
    });
  }

  /* ------------------------------------------------------------------
     Active section in the menu and the case-study contents
     ------------------------------------------------------------------ */

  function spy(linkSelector) {
    var links = Array.prototype.slice.call(document.querySelectorAll(linkSelector));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var map = {};
    var sections = [];
    links.forEach(function (a) {
      var hash = (a.getAttribute("href") || "").split("#")[1];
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
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting; });
      var next = null;
      for (var i = 0; i < sections.length; i++) {
        if (visible[sections[i].id]) { next = sections[i].id; break; }
      }
      if (next === current) return;
      current = next;
      links.forEach(function (a) { a.classList.remove("is-active"); });
      if (next && map[next]) map[next].forEach(function (a) { a.classList.add("is-active"); });
    }, { rootMargin: "-40% 0px -55% 0px", threshold: 0 });
    sections.forEach(function (s) { obs.observe(s); });
  }
  spy(".menu__link[href^='#']");
  spy(".toc a");

  /* ------------------------------------------------------------------
     Figure lightbox
     ------------------------------------------------------------------ */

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
    each(zoomables, function (z) {
      z.addEventListener("click", function () {
        var source = z.querySelector("img");
        img.src = z.getAttribute("data-zoom");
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
  each(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
