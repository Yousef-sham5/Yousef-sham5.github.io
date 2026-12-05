/* Data figures, drawn from each project's published tables */
(function () {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var C = {
    teal: "#2c9f92",
    copper: "#c47e4e",
    neutral: "#8a9c96",
    surface: "#131b1a"
  };
  var MINUS = "−";

  /* ------------------------------------------------------------------ */
  /* Formatting                                                          */
  /* ------------------------------------------------------------------ */

  function fixed(v, d) {
    var s = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    return (v < 0 ? MINUS : "") + s;
  }

  function signed(v, d) {
    var s = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
    if (Number(s.replace(/,/g, "")) === 0) return s;
    return (v > 0 ? "+" : MINUS) + s;
  }

  function hour(h) {
    return (h < 10 ? "0" : "") + h + ":00";
  }

  /* ------------------------------------------------------------------ */
  /* Datasets                                                            */
  /* ------------------------------------------------------------------ */

  var P = [1.013, 1.5, 2, 3, 4, 5, 6, 7, 8];
  var PLABEL = ["1.013", "1.5", "2", "3", "4", "5", "6", "7", "8"];
  var XAZ = [0.8336, 0.8052, 0.7822, 0.7467, 0.72, 0.6975, 0.6775, 0.6625, 0.649];
  var TAZ = [64.07, 76.07, 85.45, 99.6, 110.35, 119.13, 126.6, 133.13, 138.96];

  var Q17 = [4174, 4274, 4359, 3226, 3296, 3362, 3429, 3472, 3514];
  var RR17 = [2, 2, 2, 1, 1, 1, 1, 1, 1];
  var Q25 = [3015, 3082, 2831, 2908, 2968, 3025, 3083, 3120, 3155];
  var RR25 = [1, 1, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75, 0.75];

  var HOURS = [];
  for (var h = 0; h < 24; h++) HOURS.push(h);
  var GAP_O3 = [-2.39, -2.37, -2.3, -2.2, -2.21, -1.95, -1.36, -0.88, -0.48, -0.36, -0.76, -1.05, -1.35, -1.63, -1.99, -2.57, -3.04, -2.98, -2.64, -2.15, -1.97, -2.14, -2.03, -2.91];
  var GAP_NO2 = [0.79, 0.98, 0.92, 0.91, 1.22, 1.15, 0.62, 0.43, 0.52, 0.56, 0.7, 0.9, 1.08, 1.24, 1.34, 1.61, 1.69, 1.77, 1.51, 0.98, 0.7, 0.72, 0.65, 0.66];
  var GAP_OX = [-1.6, -1.39, -1.37, -1.29, -0.99, -0.8, -0.74, -0.45, 0.05, 0.2, -0.07, -0.15, -0.27, -0.39, -0.65, -0.96, -1.35, -1.21, -1.13, -1.17, -1.27, -1.42, -1.38, -2.25];
  var OX_LO = [-2.02, -1.73, -1.71, -1.62, -1.3, -1.1, -1.07, -0.79, -0.33, -0.18, -0.46, -0.62, -0.86, -1.04, -1.3, -1.58, -1.94, -1.71, -1.56, -1.56, -1.67, -1.81, -1.78, -2.71];
  var OX_HI = [-1.25, -1.06, -1.07, -1, -0.7, -0.52, -0.43, -0.14, 0.38, 0.52, 0.27, 0.26, 0.28, 0.19, -0.1, -0.39, -0.82, -0.8, -0.76, -0.83, -0.93, -1.06, -1.02, -1.85];

  var YEARS = ["2021", "2022", "2023", "2024", "2025"];
  var NO2_Y = [[1.221, 0.537, 2.008], [0.65, 0.208, 1.4], [1.458, 0.933, 2.025], [1.358, 0.8, 2.075], [0.733, 0.167, 1.45]];
  var O3_Y = [[-1.133, -1.543, -0.833], [-1.133, -1.439, -0.867], [-0.267, -0.767, 0], [-0.667, -1.2, -0.3], [-1.133, -1.517, -0.889]];

  function zip(xs, ys, extra) {
    return xs.map(function (x, i) {
      var p = { x: x, y: ys[i], i: i };
      if (extra) extra(p, i);
      return p;
    });
  }

  var SPECS = {
    "thf-azeotrope": {
      type: "line",
      aspect: 0.56,
      minH: 260,
      maxH: 380,
      margin: { t: 34, r: 24, b: 44, l: 52 },
      x: { domain: [0.6, 8.4], ticks: [1, 2, 3, 4, 5, 6, 7, 8], ticksNarrow: [1, 2, 4, 6, 8], format: function (v) { return String(v); }, title: "Pressure (bar)", snap: 0.3 },
      y: { domain: [0.62, 0.86], ticks: [0.65, 0.7, 0.75, 0.8, 0.85], format: function (v) { return v.toFixed(2); }, title: "Azeotrope, x THF" },
      series: [
        {
          id: "wilson", name: "Wilson model (DWSIM)", color: C.teal, legend: "line", dots: true,
          data: zip(P, XAZ, function (p, i) { p.t = TAZ[i]; p.label = PLABEL[i]; })
        },
        {
          id: "ref", name: "Published (Aspen Plus, NRTL)", color: C.copper, legend: "dot", line: false, dots: true, r: 5,
          data: [{ x: 1.0, y: 0.829, label: "1.0" }, { x: 8.0, y: 0.655, label: "8.0" }]
        }
      ],
      labels: [
        { series: "wilson", index: 0, text: "83.4 mol%", dx: 12, dy: -12, anchor: "start" },
        { series: "wilson", index: 8, text: "64.9 mol%", dx: -10, dy: 18, anchor: "end" }
      ],
      tip: function (x, hits) {
        var rows = [];
        var title = "";
        hits.forEach(function (hit) {
          if (hit.series.id === "wilson") {
            title = hit.point.label + " bar";
            rows.push({ color: C.teal, value: hit.point.y.toFixed(4), name: "Wilson, T " + hit.point.t.toFixed(2) + " °C" });
          } else {
            if (!title) title = hit.point.label + " bar";
            rows.push({ color: C.copper, value: hit.point.y.toFixed(3), name: "Published at " + hit.point.label + " bar" });
          }
        });
        return { title: title, rows: rows };
      },
      table: {
        head: ["Pressure (bar)", "x THF, Wilson", "T (°C), Wilson", "x THF, published"],
        num: [false, true, true, true],
        rows: P.map(function (p, i) {
          var ref = i === 0 ? "0.829 (1.0 bar)" : i === 8 ? "0.655 (8.0 bar)" : "";
          return [PLABEL[i], XAZ[i].toFixed(4), TAZ[i].toFixed(2), ref];
        })
      },
      aria: "Line chart. The Wilson-model azeotrope composition falls from 0.8336 mole fraction THF at 1.013 bar to 0.6490 at 8 bar. Published values of 0.829 at 1.0 bar and 0.655 at 8.0 bar sit within 1 percent."
    },

    "thf-duty": {
      type: "line",
      aspect: 0.56,
      minH: 260,
      maxH: 380,
      margin: { t: 34, r: 24, b: 44, l: 60 },
      x: { domain: [0.6, 8.4], ticks: [1, 2, 3, 4, 5, 6, 7, 8], ticksNarrow: [1, 2, 4, 6, 8], format: function (v) { return String(v); }, title: "Pressure (bar)", snap: 0.5 },
      y: { domain: [2000, 4600], ticks: [2000, 2500, 3000, 3500, 4000, 4500], format: function (v) { return v.toLocaleString("en-US"); }, title: "Reboiler duty (kW)" },
      series: [
        {
          id: "n17", name: "17 stages", color: C.copper, legend: "line", dots: true,
          data: zip(P, Q17, function (p, i) { p.rr = RR17[i]; p.label = PLABEL[i]; })
        },
        {
          id: "n25", name: "25 stages", color: C.teal, legend: "line", dots: true,
          data: zip(P, Q25, function (p, i) { p.rr = RR25[i]; p.label = PLABEL[i]; })
        }
      ],
      highlight: { series: "n25", index: 2, text: "2,831 kW at 2 bar, RR 0.75", dx: 0, dy: 30, anchor: "middle" },
      tip: function (x, hits) {
        var title = hits.length ? hits[0].point.label + " bar" : "";
        return {
          title: title,
          rows: hits.map(function (hit) {
            return { color: hit.series.color, value: hit.point.y.toLocaleString("en-US") + " kW", name: hit.series.name + ", RR " + hit.point.rr };
          })
        };
      },
      table: {
        head: ["Pressure (bar)", "17 stages: RR", "17 stages: duty (kW)", "25 stages: RR", "25 stages: duty (kW)"],
        num: [false, true, true, true, true],
        key: 2,
        rows: P.map(function (p, i) {
          return [PLABEL[i], String(RR17[i]), Q17[i].toLocaleString("en-US"), String(RR25[i]), Q25[i].toLocaleString("en-US")];
        })
      },
      aria: "Line chart of reboiler duty at the smallest grid reflux ratio that reaches 99.9 percent of the top-purity plateau. With 25 stages, duty is lowest at 2 bar, 2,831 kilowatts. With 17 stages, duty ranges from 3,226 to 4,359 kilowatts."
    },

    "aqs-hourly": {
      type: "line",
      aspect: 0.56,
      minH: 270,
      maxH: 400,
      margin: { t: 34, r: 58, b: 44, l: 44 },
      x: { domain: [0, 23], ticks: [0, 6, 12, 18, 23], format: function (v) { return hour(v); }, title: "Hour of day (local)", snap: 0.6 },
      y: { domain: [-3.4, 2.2], ticks: [-3, -2, -1, 0, 1, 2], format: function (v) { return signed(v, 0); }, title: "Gap (ppb)", zero: true },
      series: [
        {
          id: "no2", name: "NO₂", color: C.neutral, legend: "line", width: 1.5,
          data: zip(HOURS, GAP_NO2)
        },
        {
          id: "o3", name: "Ozone", color: C.copper, legend: "line",
          data: zip(HOURS, GAP_O3)
        },
        {
          id: "ox", name: "Ox (O₃ + NO₂)", short: "Ox", color: C.teal, legend: "line", band: true,
          data: zip(HOURS, GAP_OX, function (p, i) { p.lo = OX_LO[i]; p.hi = OX_HI[i]; })
        }
      ],
      endLabels: true,
      tip: function (x, hits) {
        return {
          title: hour(x) + ", Ship Channel minus Houston other",
          rows: hits.slice().reverse().map(function (hit) {
            return { color: hit.series.color, value: signed(hit.point.y, 2) + " ppb", name: hit.series.name };
          })
        };
      },
      table: {
        head: ["Hour", "NO₂ gap (ppb)", "Ozone gap (ppb)", "Ox gap (ppb)", "Ox 95% range"],
        num: [false, true, true, true, true],
        rows: HOURS.map(function (h, i) {
          return [hour(h), signed(GAP_NO2[i], 2), signed(GAP_O3[i], 2), signed(GAP_OX[i], 2), fixed(OX_LO[i], 2) + " to " + fixed(OX_HI[i], 2)];
        })
      },
      aria: "Line chart of the hourly gap between Ship Channel and other Houston monitors. NO2 is higher near the channel at every hour. Ozone is lower at every hour, by up to 3.04 ppb at 16:00. The Ox gap, ozone plus NO2, sits much closer to zero."
    },

    "aqs-years": {
      type: "dotci",
      aspect: 0.5,
      minH: 260,
      maxH: 360,
      margin: { t: 34, r: 16, b: 44, l: 44 },
      categories: YEARS,
      y: { domain: [-2, 2.4], ticks: [-2, -1, 0, 1, 2], format: function (v) { return signed(v, 0); }, title: "Same-day difference (ppb)", zero: true },
      series: [
        { id: "no2", name: "NO₂", color: C.teal, legend: "range", data: NO2_Y },
        { id: "o3", name: "Ozone", color: C.copper, legend: "range", data: O3_Y }
      ],
      tip: function (i) {
        return {
          title: YEARS[i] + ", median day",
          rows: [
            { color: C.teal, value: signed(NO2_Y[i][0], 2) + " ppb", name: "NO₂, 95% range " + fixed(NO2_Y[i][1], 2) + " to " + fixed(NO2_Y[i][2], 2) },
            { color: C.copper, value: signed(O3_Y[i][0], 2) + " ppb", name: "Ozone, 95% range " + fixed(O3_Y[i][1], 2) + " to " + fixed(O3_Y[i][2], 2) }
          ]
        };
      },
      table: {
        head: ["Year", "NO₂ median (ppb)", "NO₂ 95% range", "Ozone median (ppb)", "Ozone 95% range"],
        num: [false, true, true, true, true],
        rows: YEARS.map(function (y, i) {
          return [y, signed(NO2_Y[i][0], 2), fixed(NO2_Y[i][1], 2) + " to " + fixed(NO2_Y[i][2], 2), signed(O3_Y[i][0], 2), fixed(O3_Y[i][1], 2) + " to " + fixed(O3_Y[i][2], 2)];
        })
      },
      aria: "Dot chart with 95 percent block-bootstrap ranges. In every year from 2021 to 2025, the median same-day NO2 difference between Ship Channel and other Houston monitors is positive, from 0.65 to 1.46 ppb, and the ozone difference is negative, from minus 0.27 to minus 1.13 ppb."
    },

    "aqs-ox-share": {
      type: "bar",
      margin: { t: 8, r: 64, b: 36, l: 0 },
      rowH: 58,
      x: { domain: [0, 100], ticks: [0, 25, 50, 75, 100], format: function (v) { return v + "%"; } },
      color: C.teal,
      rows: [
        { name: "Main site groups", value: 52.1 },
        { name: "Without Harvard Street", value: 98.6 },
        { name: "Without hours after the NO₂ method change", value: 63.4 },
        { name: "Without Deer Park #2 after its move", value: 54.1 }
      ],
      tip: function (row) {
        return { title: row.name, rows: [{ color: C.teal, value: row.value.toFixed(1) + "%", name: "of the ozone gap closed by Ox" }] };
      },
      table: {
        head: ["Check", "Share of ozone gap closed"],
        num: [false, true],
        rows: [["Main site groups", "52.1%"], ["Without Harvard Street", "98.6%"], ["Without hours after the NO₂ method change", "63.4%"], ["Without Deer Park #2 after its move", "54.1%"]]
      },
      aria: "Bar chart. Adding NO2 back to ozone closes 52.1 percent of the Ship Channel ozone gap with the main site groups, 98.6 percent without Harvard Street, 63.4 percent without hours after the NO2 method change, and 54.1 percent without Deer Park number 2 after its move."
    }
  };

  /* ------------------------------------------------------------------ */
  /* Helpers                                                             */
  /* ------------------------------------------------------------------ */

  function make(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    if (attrs) for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function html(tag, cls, parent, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    if (parent) parent.appendChild(n);
    return n;
  }

  function scale(d0, d1, r0, r1) {
    return function (v) {
      return r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
    };
  }

  function crisp(v) {
    return Math.round(v) + 0.5;
  }

  function text(parent, x, y, str, cls, anchor, baseline) {
    var t = make("text", { x: x, y: y, class: cls || "tick-label", "text-anchor": anchor || "start" }, parent);
    if (baseline) t.setAttribute("dominant-baseline", baseline);
    t.textContent = str;
    return t;
  }

  function linePath(pts, sx, sy) {
    return pts.map(function (p, i) {
      return (i ? "L" : "M") + sx(p.x).toFixed(2) + " " + sy(p.y).toFixed(2);
    }).join("");
  }

  function bandPath(pts, sx, sy) {
    var top = pts.map(function (p, i) {
      return (i ? "L" : "M") + sx(p.x).toFixed(2) + " " + sy(p.hi).toFixed(2);
    }).join("");
    var bottom = pts.slice().reverse().map(function (p) {
      return "L" + sx(p.x).toFixed(2) + " " + sy(p.lo).toFixed(2);
    }).join("");
    return top + bottom + "Z";
  }

  /* ------------------------------------------------------------------ */
  /* Chart                                                               */
  /* ------------------------------------------------------------------ */

  function Chart(block, spec) {
    this.block = block;
    this.spec = spec;
    this.drawn = false;
    this.active = -1;
    this.setup();
  }

  Chart.prototype.setup = function () {
    var spec = this.spec;
    var block = this.block;
    block.innerHTML = "";

    if (spec.series && spec.series.length > 1) {
      var legend = html("ul", "legend", block);
      legend.setAttribute("aria-hidden", "true");
      spec.series.forEach(function (s) {
        var li = html("li", "", legend);
        var key = html("span", "", li);
        if (s.legend === "dot") {
          key.className = "legend__dot";
          key.style.background = s.color;
        } else if (s.legend === "range") {
          key.className = "legend__range";
          key.style.color = s.color;
        } else {
          key.className = "legend__line";
          key.style.background = s.color;
          if (s.width && s.width < 2) key.style.height = "1.5px";
        }
        html("span", "", li, s.name);
      });
      var withBand = spec.series.filter(function (s) { return s.band; })[0];
      if (withBand) {
        var bli = html("li", "", legend);
        var bkey = html("span", "legend__band", bli);
        bkey.style.background = withBand.color;
        bkey.style.opacity = "0.3";
        html("span", "", bli, (withBand.short || withBand.name) + " 95% range");
      }
    }

    this.el = html("div", "chart", block);
    this.el.setAttribute("tabindex", "0");
    this.el.setAttribute("role", "img");
    this.el.setAttribute("aria-label", spec.aria);
    this.tip = html("div", "chart-tip", null);
    this.tip.setAttribute("aria-hidden", "true");

    if (spec.table && !block.hasAttribute("data-notable")) {
      var details = html("details", "data-table", block);
      html("summary", "", details, "View data");
      var wrap = html("div", "table-wrap", details);
      var table = html("table", "table", wrap);
      var thead = html("thead", "", table);
      var tr = html("tr", "", thead);
      spec.table.head.forEach(function (h, i) {
        var th = html("th", spec.table.num[i] ? "num" : "", tr, h);
        th.setAttribute("scope", "col");
      });
      var tbody = html("tbody", "", table);
      spec.table.rows.forEach(function (r, ri) {
        var row = html("tr", spec.table.key === ri ? "is-key" : "", tbody);
        r.forEach(function (c, i) {
          html("td", spec.table.num[i] ? "num" : "", row, c);
        });
      });
    }

    this.bind();
    this.render();
  };

  Chart.prototype.size = function () {
    var w = Math.max(280, Math.round(this.el.getBoundingClientRect().width));
    var spec = this.spec;
    var h;
    if (spec.type === "bar") {
      h = spec.margin.t + spec.margin.b + spec.rows.length * spec.rowH;
    } else {
      h = Math.round(Math.min(spec.maxH, Math.max(spec.minH, w * spec.aspect)));
    }
    return { w: w, h: h };
  };

  Chart.prototype.render = function () {
    var dims = this.size();
    this.w = dims.w;
    this.h = dims.h;
    this.el.innerHTML = "";
    this.el.style.height = dims.h + "px";
    this.svg = make("svg", { width: dims.w, height: dims.h, viewBox: "0 0 " + dims.w + " " + dims.h, "aria-hidden": "true", focusable: "false" }, this.el);
    this.el.appendChild(this.tip);

    if (this.spec.type === "line") this.renderLine();
    else if (this.spec.type === "dotci") this.renderDotCI();
    else if (this.spec.type === "bar") this.renderBar();

    if (this.drawn) this.finish(false);
    else this.prepare();
  };

  Chart.prototype.axesY = function (sy, x0, x1) {
    var spec = this.spec;
    var g = make("g", { class: "grid" }, this.svg);
    var ax = make("g", { class: "axis" }, this.svg);
    spec.y.ticks.forEach(function (t) {
      if (!(spec.y.zero && t === 0)) {
        make("line", { x1: x0, x2: x1, y1: crisp(sy(t)), y2: crisp(sy(t)) }, g);
      }
      text(ax, x0 - 10, sy(t), spec.y.format(t), "tick-label", "end", "middle");
    });
    if (spec.y.title) text(ax, 0, 12, spec.y.title, "axis-title", "start");
    if (spec.y.zero) {
      make("line", { class: "zero", x1: x0, x2: x1, y1: crisp(sy(0)), y2: crisp(sy(0)) }, this.svg);
    }
  };

  Chart.prototype.renderLine = function () {
    var spec = this.spec;
    var m = spec.margin;
    var w = this.w;
    var h = this.h;
    var narrow = w < 480;
    var mr = spec.endLabels && narrow ? 46 : m.r;
    var sx = scale(spec.x.domain[0], spec.x.domain[1], m.l, w - mr);
    var sy = scale(spec.y.domain[0], spec.y.domain[1], h - m.b, m.t);
    this.sx = sx;
    this.sy = sy;
    var svg = this.svg;

    this.axesY(sy, m.l, w - mr);

    var ax = make("g", { class: "axis" }, svg);
    var ticks = spec.x.ticks;
    if (narrow && spec.x.ticksNarrow) ticks = spec.x.ticksNarrow;
    else if (narrow && ticks.length > 6) ticks = ticks.filter(function (t, i) { return i % 2 === 0; });
    ticks.forEach(function (t) {
      text(ax, sx(t), h - m.b + 20, spec.x.format(t), "tick-label", "middle");
    });
    if (!spec.y.zero) {
      make("line", { class: "zero", x1: m.l, x2: w - mr, y1: crisp(h - m.b), y2: crisp(h - m.b) }, svg);
    }
    if (spec.x.title) text(ax, w - mr, h - 4, spec.x.title, "axis-title", "end");

    var self = this;
    this.lines = [];
    this.dots = [];
    this.hover = [];

    spec.series.forEach(function (s) {
      if (s.band) {
        make("path", { class: "series-band", d: bandPath(s.data, sx, sy), fill: s.color }, svg);
      }
    });

    spec.series.forEach(function (s) {
      if (s.line !== false) {
        var p = make("path", { class: "series-line", d: linePath(s.data, sx, sy), stroke: s.color }, svg);
        if (s.width) p.setAttribute("stroke-width", s.width);
        self.lines.push(p);
      }
    });

    spec.series.forEach(function (s) {
      if (s.dots) {
        s.data.forEach(function (pt) {
          var c = make("circle", { class: "dot", cx: sx(pt.x), cy: sy(pt.y), r: s.r || 4, fill: s.color }, svg);
          self.dots.push(c);
        });
      }
    });

    if (spec.labels) {
      spec.labels.forEach(function (l) {
        var s = spec.series.filter(function (q) { return q.id === l.series; })[0];
        var pt = s.data[l.index];
        var t = text(svg, sx(pt.x) + l.dx, sy(pt.y) + l.dy, l.text, "direct-label direct-label--strong", l.anchor, "middle");
        self.dots.push(t);
      });
    }

    if (spec.highlight) {
      var hl = spec.highlight;
      var hs = spec.series.filter(function (q) { return q.id === hl.series; })[0];
      var hp = hs.data[hl.index];
      var ring = make("circle", { cx: sx(hp.x), cy: sy(hp.y), r: 9, fill: "none", stroke: "#ffcb9a", "stroke-width": 1 }, svg);
      make("line", { class: "annot-line", x1: sx(hp.x), x2: sx(hp.x), y1: sy(hp.y) + 10, y2: sy(hp.y) + hl.dy - 12 }, svg);
      var ht = text(svg, sx(hp.x) + hl.dx, sy(hp.y) + hl.dy, hl.text, "direct-label direct-label--strong", narrow ? "start" : hl.anchor, "middle");
      if (narrow) ht.setAttribute("x", sx(hp.x) - 10);
      self.dots.push(ring, ht);
    }

    if (spec.endLabels) {
      var ends = spec.series.map(function (s) {
        var last = s.data[s.data.length - 1];
        return { s: s, y: sy(last.y) };
      }).sort(function (a, b) { return a.y - b.y; });
      for (var i = 1; i < ends.length; i++) {
        if (ends[i].y - ends[i - 1].y < 15) ends[i].y = ends[i - 1].y + 15;
      }
      ends.forEach(function (e) {
        var t = text(svg, w - mr + 10, e.y, e.s.short || e.s.name, "direct-label", "start", "middle");
        self.dots.push(t);
      });
    }

    // hover layer
    this.cross = make("line", { class: "crosshair", x1: 0, x2: 0, y1: m.t, y2: h - m.b }, svg);
    spec.series.forEach(function (s) {
      var c = make("circle", { class: "hover-dot", r: 5, fill: s.color, stroke: C.surface, "stroke-width": 2, cx: -20, cy: -20 }, svg);
      self.hover.push(c);
    });

    var xs = [];
    spec.series.forEach(function (s) {
      s.data.forEach(function (p) {
        if (xs.indexOf(p.x) === -1) xs.push(p.x);
      });
    });
    xs.sort(function (a, b) { return a - b; });
    if (spec.series[0].data.length) {
      xs = spec.series[0].data.map(function (p) { return p.x; });
    }
    this.xs = xs;
    this.plot = { x0: m.l, x1: w - mr, y0: m.t, y1: h - m.b };
  };

  Chart.prototype.showLine = function (idx) {
    var spec = this.spec;
    var x = this.xs[idx];
    var sx = this.sx;
    var sy = this.sy;
    var self = this;
    var hits = [];
    this.cross.setAttribute("x1", crisp(sx(x)));
    this.cross.setAttribute("x2", crisp(sx(x)));
    spec.series.forEach(function (s, si) {
      var best = null;
      var bd = Infinity;
      s.data.forEach(function (p) {
        var d = Math.abs(p.x - x);
        if (d < bd) { bd = d; best = p; }
      });
      var c = self.hover[si];
      if (best && bd <= (spec.x.snap || 0.5)) {
        c.setAttribute("cx", sx(best.x));
        c.setAttribute("cy", sy(best.y));
        c.style.display = "";
        hits.push({ series: s, point: best });
      } else {
        c.style.display = "none";
      }
    });
    var content = spec.tip(x, hits);
    this.fillTip(content, sx(x), this.plot.y0);
  };

  Chart.prototype.renderDotCI = function () {
    var spec = this.spec;
    var m = spec.margin;
    var w = this.w;
    var h = this.h;
    var svg = this.svg;
    var n = spec.categories.length;
    var bw = (w - m.l - m.r) / n;
    var sy = scale(spec.y.domain[0], spec.y.domain[1], h - m.b, m.t);
    var cx = function (i) { return m.l + bw * (i + 0.5); };
    var off = Math.min(12, bw * 0.12);
    this.sy = sy;
    this.cx = cx;
    this.bw = bw;
    var self = this;

    this.bandHi = make("rect", { x: 0, y: m.t, width: bw, height: h - m.b - m.t, fill: "rgba(209,232,226,0.035)", opacity: 0 }, svg);
    this.axesY(sy, m.l, w - m.r);

    var ax = make("g", { class: "axis" }, svg);
    spec.categories.forEach(function (c, i) {
      text(ax, cx(i), h - m.b + 20, c, "tick-label", "middle");
    });

    this.dots = [];
    spec.series.forEach(function (s, si) {
      var dx = si === 0 ? -off : off;
      s.data.forEach(function (d, i) {
        var x = cx(i) + dx;
        var l = make("line", { class: "ci dot--x", x1: x, x2: x, y1: sy(d[1]), y2: sy(d[2]), stroke: s.color }, svg);
        var c = make("circle", { class: "dot dot--x", cx: x, cy: sy(d[0]), r: 4.5, fill: s.color }, svg);
        l.setAttribute("data-i", i);
        c.setAttribute("data-i", i);
        self.dots.push(l, c);
      });
    });

    this.xs = spec.categories.map(function (c, i) { return i; });
    this.plot = { x0: m.l, x1: w - m.r, y0: m.t, y1: h - m.b };
  };

  Chart.prototype.showDotCI = function (idx) {
    this.bandHi.setAttribute("x", this.cx(idx) - this.bw / 2);
    this.bandHi.setAttribute("opacity", 1);
    var all = this.svg.querySelectorAll(".dot--x");
    for (var i = 0; i < all.length; i++) {
      all[i].classList.toggle("is-dim", Number(all[i].getAttribute("data-i")) !== idx);
    }
    this.fillTip(this.spec.tip(idx), this.cx(idx) + this.bw * 0.28, this.plot.y0);
  };

  Chart.prototype.renderBar = function () {
    var spec = this.spec;
    var m = spec.margin;
    var w = this.w;
    var h = this.h;
    var svg = this.svg;
    var sx = scale(spec.x.domain[0], spec.x.domain[1], m.l, w - m.r);
    var g = make("g", { class: "grid" }, svg);
    var ax = make("g", { class: "axis" }, svg);
    spec.x.ticks.forEach(function (t) {
      make("line", { x1: crisp(sx(t)), x2: crisp(sx(t)), y1: m.t, y2: h - m.b }, g);
      text(ax, sx(t), h - m.b + 20, spec.x.format(t), "tick-label", t === 0 ? "start" : t === 100 ? "end" : "middle");
    });
    var self = this;
    this.dots = [];
    this.bars = [];
    spec.rows.forEach(function (r, i) {
      var y0 = m.t + i * spec.rowH;
      var lbl = text(svg, m.l, y0 + 14, r.name, "direct-label", "start", "middle");
      var bh = 12;
      var by = y0 + 26;
      var bx = sx(0);
      var bwid = Math.max(4, sx(r.value) - bx);
      var rad = 4;
      var d = "M" + bx + " " + by + "H" + (bx + bwid - rad) + "Q" + (bx + bwid) + " " + by + " " + (bx + bwid) + " " + (by + rad) +
        "V" + (by + bh - rad) + "Q" + (bx + bwid) + " " + (by + bh) + " " + (bx + bwid - rad) + " " + (by + bh) + "H" + bx + "Z";
      var bar = make("path", { class: "bar", d: d, fill: spec.color }, svg);
      bar.style.transformOrigin = bx + "px " + (by + bh / 2) + "px";
      var val = text(svg, bx + bwid + 10, by + bh / 2, r.value.toFixed(0) + "%", "direct-label direct-label--strong", "start", "middle");
      self.bars.push(bar);
      self.dots.push(lbl, val);
    });
    this.xs = spec.rows.map(function (r, i) { return i; });
    this.rowY = function (i) { return m.t + i * spec.rowH; };
    this.plot = { x0: m.l, x1: w - m.r, y0: m.t, y1: h - m.b };
    this.sxBar = sx;
  };

  Chart.prototype.showBar = function (idx) {
    var r = this.spec.rows[idx];
    for (var i = 0; i < this.bars.length; i++) {
      this.bars[i].style.opacity = i === idx ? "1" : "0.45";
    }
    this.fillTip(this.spec.tip(r), Math.min(this.sxBar(r.value) + 16, this.w - 200), this.rowY(idx) + 34);
  };

  Chart.prototype.fillTip = function (content, x, y) {
    var tip = this.tip;
    tip.innerHTML = "";
    if (content.title) html("div", "chart-tip__title", tip, content.title);
    content.rows.forEach(function (r) {
      var row = html("div", "chart-tip__row", tip);
      var key = html("span", "chart-tip__key", row);
      key.style.background = r.color;
      html("span", "chart-tip__value", row, r.value);
      html("span", "chart-tip__name", row, r.name);
    });
    var tw = tip.offsetWidth;
    var left = x + 16;
    if (left + tw > this.w) left = x - 16 - tw;
    if (left < 0) left = Math.max(0, Math.min(this.w - tw, x - tw / 2));
    tip.style.transform = "";
    tip.style.left = left + "px";
    tip.style.top = y + "px";
  };

  Chart.prototype.show = function (idx) {
    if (idx < 0 || idx >= this.xs.length) return;
    this.active = idx;
    this.el.classList.add("is-hover");
    if (this.spec.type === "line") this.showLine(idx);
    else if (this.spec.type === "dotci") this.showDotCI(idx);
    else this.showBar(idx);
  };

  Chart.prototype.hide = function () {
    this.active = -1;
    this.el.classList.remove("is-hover");
    if (this.bandHi) this.bandHi.setAttribute("opacity", 0);
    if (this.bars) this.bars.forEach(function (b) { b.style.opacity = ""; });
    var dim = this.svg ? this.svg.querySelectorAll(".is-dim") : [];
    for (var i = 0; i < dim.length; i++) dim[i].classList.remove("is-dim");
  };

  Chart.prototype.indexAt = function (evt) {
    var rect = this.el.getBoundingClientRect();
    var px = evt.clientX - rect.left;
    var py = evt.clientY - rect.top;
    var spec = this.spec;
    if (spec.type === "bar") {
      var i = Math.floor((py - spec.margin.t) / spec.rowH);
      return i >= 0 && i < spec.rows.length ? i : -1;
    }
    if (px < this.plot.x0 - 16 || px > this.plot.x1 + 16) return -1;
    if (spec.type === "dotci") {
      return Math.max(0, Math.min(this.xs.length - 1, Math.floor((px - this.plot.x0) / this.bw)));
    }
    var best = 0;
    var bd = Infinity;
    for (var k = 0; k < this.xs.length; k++) {
      var d = Math.abs(this.sx(this.xs[k]) - px);
      if (d < bd) { bd = d; best = k; }
    }
    return best;
  };

  Chart.prototype.bind = function () {
    var self = this;
    var el = this.el;
    var move = function (e) {
      var i = self.indexAt(e);
      if (i === -1) self.hide();
      else if (i !== self.active) self.show(i);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerdown", move);
    el.addEventListener("pointerleave", function () { self.hide(); });
    el.addEventListener("focus", function () { self.show(self.active === -1 ? 0 : self.active); });
    el.addEventListener("blur", function () { self.hide(); });
    el.addEventListener("keydown", function (e) {
      var i = self.active === -1 ? 0 : self.active;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        self.show(Math.min(self.xs.length - 1, i + 1));
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        self.show(Math.max(0, i - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        self.show(0);
      } else if (e.key === "End") {
        e.preventDefault();
        self.show(self.xs.length - 1);
      } else if (e.key === "Escape") {
        self.hide();
      }
    });
  };

  /* Draw-in on first view */
  Chart.prototype.prepare = function () {
    (this.lines || []).forEach(function (p) {
      var len = p.getTotalLength();
      p.style.strokeDasharray = len + " " + len;
      p.style.strokeDashoffset = len;
    });
    (this.dots || []).forEach(function (d) { d.style.opacity = "0"; });
    (this.bars || []).forEach(function (b) { b.style.transform = "scaleX(0)"; });
    var bands = this.svg.querySelectorAll(".series-band");
    for (var i = 0; i < bands.length; i++) bands[i].style.opacity = "0";
  };

  Chart.prototype.finish = function (animate) {
    this.drawn = true;
    var dur = animate ? 1 : 0;
    (this.lines || []).forEach(function (p) {
      if (dur) {
        p.classList.add("is-drawing");
        // force layout before changing the offset
        p.getBoundingClientRect();
        p.style.strokeDashoffset = "0";
        window.setTimeout(function () {
          p.style.strokeDasharray = "";
          p.classList.remove("is-drawing");
        }, 1700);
      } else {
        p.style.strokeDasharray = "";
        p.style.strokeDashoffset = "";
      }
    });
    var fade = function (n, delay) {
      if (dur) {
        n.style.transition = "opacity 0.8s cubic-bezier(0.2,0.7,0.2,1) " + delay + "ms";
      }
      n.style.opacity = "";
    };
    (this.dots || []).forEach(function (d, i) { fade(d, 500 + Math.min(i, 20) * 25); });
    (this.bars || []).forEach(function (b, i) {
      if (dur) b.style.transition = "transform 1.2s cubic-bezier(0.2,0.7,0.2,1) " + i * 90 + "ms, opacity 0.3s";
      b.style.transform = "";
    });
    var bands = this.svg.querySelectorAll(".series-band");
    for (var i = 0; i < bands.length; i++) fade(bands[i], 700);
  };

  /* ------------------------------------------------------------------ */
  /* Boot                                                                */
  /* ------------------------------------------------------------------ */

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var charts = [];
  var blocks = document.querySelectorAll("[data-chart]");

  Array.prototype.forEach.call(blocks, function (block) {
    var spec = SPECS[block.getAttribute("data-chart")];
    if (!spec) return;
    var chart = new Chart(block, spec);
    charts.push(chart);
  });

  if (!charts.length) return;

  if (!reduce && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var chart = charts.filter(function (c) { return c.el === entry.target; })[0];
        if (chart && !chart.drawn) chart.finish(true);
        io.unobserve(entry.target);
      });
    }, { threshold: 0.35 });
    charts.forEach(function (c) { io.observe(c.el); });
  } else {
    charts.forEach(function (c) { c.finish(false); });
  }

  var timer;
  var lastW = window.innerWidth;
  window.addEventListener("resize", function () {
    if (window.innerWidth === lastW) return;
    lastW = window.innerWidth;
    window.clearTimeout(timer);
    timer = window.setTimeout(function () {
      charts.forEach(function (c) {
        c.hide();
        c.render();
      });
    }, 150);
  });
})();
