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
    /* centre on the letters themselves, not the full-width box */
    var lo = Infinity, hi = -Infinity, rects = [];
    each(chars, function (c) {
      var cr = c.getBoundingClientRect();
      rects.push(cr);
      lo = Math.min(lo, cr.left);
      hi = Math.max(hi, cr.right);
    });
    var mid = (lo + hi) / 2;
    var max = (hi - lo) / 2 || 1;
    each(chars, function (c, i) {
      var off = rects[i].left + rects[i].width / 2 - mid;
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
      t.classList.add("is-rising");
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
    spread(el, window.innerWidth < 700 ? -0.12 : 0.55);
    el.classList.add("is-assembling");
    el.style.setProperty("--sd", (delay || 0) + "ms");
    el.getBoundingClientRect();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { el.classList.add("is-in"); });
    });
    window.setTimeout(function () { settle(el); }, (delay || 0) + 2700);
  }

  /* The name fills the content width on one line (two stacked lines on phones) */
  /* CSS sizes the name. On wide screens this only fine-tunes it to fill the
     line, and any measurement that lands far from the CSS size is ignored. */
  function fitTitle(el) {
    if (!el) return;
    el.style.fontSize = "";
    if (window.getComputedStyle(el).flexDirection === "column") return;
    var cssSize = parseFloat(window.getComputedStyle(el).fontSize);
    var box = el.parentNode;
    var cs = window.getComputedStyle(box);
    var avail = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    el.style.fontSize = "100px";
    var w = 0;
    for (var i = 0; i < el.children.length; i++) w += el.children[i].scrollWidth;
    w += parseFloat(window.getComputedStyle(el).columnGap || "0") * (el.children.length - 1);
    var fit = w > 0 ? 100 * avail / w * 0.998 : 0;
    if (!(fit > 0) || !(cssSize > 0) || Math.abs(fit / cssSize - 1) > 0.12) {
      el.style.fontSize = "";
      return;
    }
    el.style.fontSize = fit.toFixed(2) + "px";
  }

  if (heroTitle) {
    fitTitle(heroTitle);
    if (document.fonts && document.fonts.load) {
      document.fonts.load('400 100px "Gloock"').then(function () { fitTitle(heroTitle); });
    }
    var fitTimer = null;
    var fitW = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === fitW) return;
      fitW = window.innerWidth;
      window.clearTimeout(fitTimer);
      fitTimer = window.setTimeout(function () { fitTitle(heroTitle); }, 120);
    });
  }

  function boot() {
    try { window.sessionStorage.setItem("ys-boot", "1"); } catch (e) {}

    var el = document.createElement("div");
    el.className = "boot";
    el.setAttribute("aria-hidden", "true");
    var cols = "";
    for (var ci = 0; ci < 8; ci++) cols += '<i style="--c:' + Math.floor(Math.abs(ci - 3.5)) + '"></i>';
    el.innerHTML =
      '<div class="boot__cols">' + cols + '</div>' +
      '<div class="container boot__meta"><span>Yousef Shamsaldeen<br>Data and chemical engineering</span>' +
      '<span>Based in<br>Kuwait</span>' +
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
    /* When the name stacks (mobile), match the widest line and sit under it, not under the title box */
    var lineL = Infinity, lineR = -Infinity;
    each(heroTitle.children, function (sp) {
      var r = sp.getBoundingClientRect();
      if (r.width) { lineL = Math.min(lineL, r.left); lineR = Math.max(lineR, r.right); }
    });
    var stackedName = window.getComputedStyle(heroTitle).flexDirection === "column" && lineR > lineL;
    rule.style.left = (stackedName ? lineL : rect.left) + "px";
    rule.style.width = (stackedName ? lineR - lineL : rect.width) + "px";
    rule.style.top = ((window.innerHeight + rect.height) / 2 + Math.max(18, rect.height * 0.22)).toFixed(1) + "px";
    el.appendChild(rule);

    var bloom = document.createElement("i");
    bloom.className = "boot__bloom";
    bloom.style.setProperty("--by", "50%");
    el.insertBefore(bloom, el.children[1]);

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
      rule.style.setProperty("--p", e.toFixed(4));
      if (p < 1) window.requestAnimationFrame(count);
    }
    window.requestAnimationFrame(count);
    playTitle(name, 140);
    window.setTimeout(function () { name.classList.add("is-flash"); }, 1650);
    window.requestAnimationFrame(function () { el.classList.add("is-run"); });

    function finish() {
      if (finished) return;
      finished = true;
      pct.textContent = "100";
      rule.style.setProperty("--p", "1");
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
      window.setTimeout(function () { el.remove(); }, 1700);
    }
    var timer = window.setTimeout(finish, DUR + 250);
    el.addEventListener("click", function () { window.clearTimeout(timer); finish(); });
    document.addEventListener("keydown", function () { window.clearTimeout(timer); finish(); }, { once: true });
  }

  var canBoot = heroTitle && !reduce && doc.classList.contains("will-boot") && (window.scrollY || 0) < 10;
  if (canBoot) {
    var booted = false;
    var go = function () { if (!booted) { booted = true; boot(); } };
    if (document.fonts && document.fonts.load) document.fonts.load('400 100px "Gloock"').then(go, go);
    window.setTimeout(go, 2500);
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
    }, window.innerWidth < 960
      ? { threshold: 0, rootMargin: "0px 0px 12% 0px" }
      : { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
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
    var rzW = window.innerWidth;
    window.addEventListener("resize", function () {
      if (window.innerWidth === rzW) return;
      rzW = window.innerWidth;
      window.clearTimeout(rz);
      rz = window.setTimeout(function () {
        each(stipples, function (cv) { if (cv._w) drawStipple(cv); });
      }, 220);
    });
  }

  /* ------------------------------------------------------------------
     Skills graphic: a dot grid where a scatter lights up and a fitted
     line draws through it; the cursor brightens nearby dots
     ------------------------------------------------------------------ */

  var viz = document.querySelector("[data-skills-viz]");
  if (viz) {
    var vctx = viz.getContext("2d");
    var vw = 0, vh = 0, cols = 0, rows = 0, gap = 14;
    var pts = [], fit = null, t0v = null, playing = false, mouse = null, vraf = 0;
    var vr = rng(5);

    function vLayout() {
      var w = viz.clientWidth, h = viz.clientHeight;
      if (!w || !h) return false;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      vw = w; vh = h;
      viz.width = Math.round(w * dpr);
      viz.height = Math.round(h * dpr);
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cols = Math.floor(w / gap);
      rows = Math.floor(h / gap);
      var ox = (w - (cols - 1) * gap) / 2, oy = (h - (rows - 1) * gap) / 2;
      vr = rng(5);
      pts = [];
      var seen = {};
      for (var i = 0; i < 46; i++) {
        var u = 0.08 + vr() * 0.84;
        var noise = (vr() + vr() + vr() - 1.5) * 0.16;
        var v = 0.2 + 0.58 * u + noise;
        var c = Math.round(u * (cols - 1)), r = Math.round((1 - Math.max(0.04, Math.min(0.96, v))) * (rows - 1));
        if (seen[c + "," + r]) continue;
        seen[c + "," + r] = 1;
        pts.push({ x: ox + c * gap, y: oy + r * gap, u: u });
      }
      pts.sort(function (a, b) { return a.u - b.u; });
      var n = pts.length, sx = 0, sy = 0, sxx = 0, sxy = 0;
      pts.forEach(function (p) { sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; });
      var m = (n * sxy - sx * sy) / (n * sxx - sx * sx);
      var b = (sy - m * sx) / n;
      var res = 0;
      pts.forEach(function (p) { res += Math.pow(p.y - (m * p.x + b), 2); });
      fit = { m: m, b: b, s: Math.sqrt(res / n), ox: ox, oy: oy };
      return true;
    }

    function vDraw(now) {
      var el = t0v === null ? 99 : (now - t0v) / 1000;
      vctx.clearRect(0, 0, vw, vh);
      var i, j, x, y, d, a;
      for (i = 0; i < cols; i++) {
        for (j = 0; j < rows; j++) {
          x = fit.ox + i * gap; y = fit.oy + j * gap;
          a = 0.09;
          if (mouse) {
            d = Math.hypot(x - mouse.x, y - mouse.y);
            if (d < 110) a += 0.32 * (1 - d / 110);
          }
          vctx.fillStyle = "rgba(209,232,226," + a.toFixed(3) + ")";
          vctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      var p = Math.max(0, Math.min(1, (el - 0.9) / 1.3));
      var e = 1 - Math.pow(1 - p, 3);
      var x0 = fit.ox, x1 = fit.ox + (cols - 1) * gap, xe = x0 + (x1 - x0) * e;
      if (e > 0) {
        var band = fit.s * 1.6;
        vctx.fillStyle = "rgba(44,159,146,0.07)";
        vctx.beginPath();
        vctx.moveTo(x0, fit.m * x0 + fit.b - band);
        vctx.lineTo(xe, fit.m * xe + fit.b - band);
        vctx.lineTo(xe, fit.m * xe + fit.b + band);
        vctx.lineTo(x0, fit.m * x0 + fit.b + band);
        vctx.closePath();
        vctx.fill();
      }
      pts.forEach(function (pt, k) {
        var q = Math.max(0, Math.min(1, (el - k * 0.018) / 0.5));
        if (!q) return;
        var near = mouse ? Math.max(0, 1 - Math.hypot(pt.x - mouse.x, pt.y - mouse.y) / 90) : 0;
        vctx.fillStyle = "rgba(111,211,196," + (0.85 * q).toFixed(3) + ")";
        vctx.beginPath();
        vctx.arc(pt.x, pt.y, 2.1 + near * 1.4 + (1 - q) * 3, 0, Math.PI * 2);
        vctx.fill();
      });
      if (e > 0) {
        vctx.strokeStyle = "#c76a30";
        vctx.lineWidth = 2;
        vctx.lineCap = "round";
        vctx.beginPath();
        vctx.moveTo(x0, fit.m * x0 + fit.b);
        vctx.lineTo(xe, fit.m * xe + fit.b);
        vctx.stroke();
      }
      if (playing && el < 2.4) vraf = window.requestAnimationFrame(vDraw);
      else playing = false;
    }

    function vRender() {
      window.cancelAnimationFrame(vraf);
      vraf = window.requestAnimationFrame(vDraw);
    }

    var vStart = function () {
      if (!vLayout()) return;
      if (reduce) { t0v = null; vRender(); return; }
      t0v = performance.now();
      playing = true;
      vRender();
    };
    if ("IntersectionObserver" in window) {
      var vio2 = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { vStart(); vio2.disconnect(); }
      }, { threshold: 0.4 });
      vio2.observe(viz);
    } else vStart();

    viz.addEventListener("pointermove", function (ev) {
      var r = viz.getBoundingClientRect();
      mouse = { x: ev.clientX - r.left, y: ev.clientY - r.top };
      if (!playing && fit) vRender();
    });
    viz.addEventListener("pointerleave", function () {
      mouse = null;
      if (!playing && fit) vRender();
    });
    window.addEventListener("resize", function () {
      if (!fit) return;
      if (viz._lw === window.innerWidth) return;
      viz._lw = window.innerWidth;
      window.clearTimeout(viz._rz);
      viz._rz = window.setTimeout(function () { if (vLayout() && !playing) vRender(); }, 200);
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

  /* ------------------------------------------------------------------
     Resume viewer: opens in place, the sheet slides in diagonally.
     Phones keep the normal link, since mobile browsers show only the
     first page of a PDF inside a frame.
     ------------------------------------------------------------------ */

  var resumeLinks = document.querySelectorAll("a[data-resume]");
  var touchOnly = window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches;
  if (resumeLinks.length && !touchOnly) {
    var rv = null, rvFrame = null, rvOpener = null;
    var pdf = resumeLinks[0].getAttribute("href");

    function buildViewer() {
      rv = document.createElement("div");
      rv.className = "rv";
      rv.setAttribute("role", "dialog");
      rv.setAttribute("aria-modal", "true");
      rv.setAttribute("aria-label", "Resume");
      rv.innerHTML =
        '<div class="rv__backdrop"></div>' +
        '<div class="rv__sheet">' +
        '<div class="rv__bar"><span>Yousef Shamsaldeen, Resume</span>' +
        '<div class="rv__actions"><a class="link link--muted" href="' + pdf + '" download>Download</a>' +
        '<a class="link link--muted" href="' + pdf + '" target="_blank" rel="noopener">Open in new tab</a>' +
        '<button class="rv__close" type="button" aria-label="Close resume">' +
        '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 2l8 8M10 2 2 10"/></svg></button></div></div>' +
        '<iframe title="Resume of Yousef Shamsaldeen"></iframe></div>';
      document.body.appendChild(rv);
      rvFrame = rv.querySelector("iframe");
      rv.querySelector(".rv__backdrop").addEventListener("click", closeViewer);
      rv.querySelector(".rv__close").addEventListener("click", closeViewer);
    }

    function openViewer(e) {
      e.preventDefault();
      if (!rv) buildViewer();
      if (!rvFrame.getAttribute("src")) rvFrame.setAttribute("src", pdf + "#view=FitH&navpanes=0");
      rvOpener = e.currentTarget;
      if (doc.classList.contains("nav-open")) setMenu(false);
      doc.classList.add("rv-open");
      rv.classList.remove("is-settled");
      rv.getBoundingClientRect();
      rv.classList.add("is-open");
      window.clearTimeout(rv._t);
      rv._t = window.setTimeout(function () { rv.classList.add("is-settled"); }, 900);
      window.setTimeout(function () { rv.querySelector(".rv__close").focus(); }, 300);
    }

    function closeViewer() {
      if (!rv || !rv.classList.contains("is-open")) return;
      window.clearTimeout(rv._t);
      rv.classList.remove("is-settled");
      rv.classList.remove("is-open");
      doc.classList.remove("rv-open");
      if (rvOpener) rvOpener.focus();
    }

    each(resumeLinks, function (a) { a.addEventListener("click", openViewer); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeViewer();
    });
  }

  /* Year */
  each(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
