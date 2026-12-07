(function () {
  "use strict";

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasIO = "IntersectionObserver" in window;

  function onView(nodes, cb, threshold) {
    if (!nodes.length) return;
    if (!hasIO) {
      Array.prototype.forEach.call(nodes, cb);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          io.unobserve(e.target);
          cb(e.target);
        }
      });
    }, { threshold: threshold || 0.5 });
    Array.prototype.forEach.call(nodes, function (n) { io.observe(n); });
  }

  /* Live local time in Kuwait for the telemetry strip */
  var clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kuwait", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
    } catch (e) {
      fmt = null;
    }
    var tickClock = function () {
      var t = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      Array.prototype.forEach.call(clocks, function (c) { c.textContent = t; });
    };
    tickClock();
    window.setInterval(tickClock, 1000);
  }

  if (reduce) return;

  /* Labels decode from random characters when they scroll into view */
  var GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#%";
  function scramble(el) {
    if (el.children.length) return;
    var final = el.textContent;
    var frames = 16;
    var f = 0;
    var timer = window.setInterval(function () {
      f++;
      var shown = Math.floor((f / frames) * final.length);
      var out = "";
      for (var i = 0; i < final.length; i++) {
        var ch = final[i];
        out += i < shown || ch === " " || ch === "·" ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      el.textContent = out;
      if (f >= frames) {
        window.clearInterval(timer);
        el.textContent = final;
      }
    }, 34);
  }
  onView(document.querySelectorAll(".section-head__index, .project__index, [data-scramble]"), scramble, 0.6);

  /* Numbers count up the first time they appear */
  function countUp(el) {
    var node = null;
    for (var i = 0; i < el.childNodes.length; i++) {
      if (el.childNodes[i].nodeType === 3 && /\d/.test(el.childNodes[i].textContent)) {
        node = el.childNodes[i];
        break;
      }
    }
    if (!node) return;
    var m = node.textContent.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)([\s\S]*)$/);
    if (!m) return;
    var pre = m[1];
    var raw = m[2];
    var post = m[3];
    var target = parseFloat(raw.replace(/,/g, ""));
    if (!(target > 1)) return;
    var dec = raw.indexOf(".") > -1 ? raw.split(".")[1].length : 0;
    var comma = raw.indexOf(",") > -1;
    var start = null;
    var dur = 1400;
    el.classList.add("is-counting");
    function frame(now) {
      if (!start) start = now;
      var p = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      var v = target * e;
      var s = v.toFixed(dec);
      if (comma) s = Number(s).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      node.textContent = pre + s + post;
      if (p < 1) window.requestAnimationFrame(frame);
      else {
        node.textContent = pre + raw + post;
        el.classList.remove("is-counting");
      }
    }
    window.requestAnimationFrame(frame);
  }
  onView(document.querySelectorAll(".metric__value, .edu__gpa .value, .step__value"), countUp, 0.6);

  /* Process flowsheets draw their lines in when they come into view */
  var sheets = document.querySelectorAll(".flowsheet");
  Array.prototype.forEach.call(sheets, function (svg) {
    var parts = svg.querySelectorAll(".fs-line, .fs-unit");
    Array.prototype.forEach.call(parts, function (p) {
      if (typeof p.getTotalLength !== "function") return;
      var len;
      try { len = p.getTotalLength(); } catch (e) { return; }
      if (!len) return;
      p.style.strokeDasharray = len + " " + len;
      p.style.strokeDashoffset = len;
      p.dataset.len = len;
    });
    svg.classList.add("is-armed");
  });
  onView(sheets, function (svg) {
    var parts = svg.querySelectorAll(".fs-line, .fs-unit");
    Array.prototype.forEach.call(parts, function (p, i) {
      if (!p.dataset.len) return;
      p.style.transition = "stroke-dashoffset 1.4s cubic-bezier(0.65, 0, 0.35, 1) " + Math.min(i * 22, 900) + "ms";
      p.getBoundingClientRect();
      p.style.strokeDashoffset = "0";
    });
    svg.classList.add("is-drawn");
    window.setTimeout(function () {
      Array.prototype.forEach.call(parts, function (p) {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
        p.style.transition = "";
      });
    }, 2600);
  }, 0.3);
})();
