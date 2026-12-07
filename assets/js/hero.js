/* Hero figure: THF-water Txy envelopes (Wilson, DWSIM) at nine pressures */
(function () {
  "use strict";

  var root = document.querySelector("[data-txy]");
  if (!root) return;

  var TXY = [{"p":1.013,"b":[99.98,82.2,75.36,72.1,70.29,69.19,68.46,67.95,67.57,67.29,67.08,66.9,66.76,66.64,66.54,66.45,66.38,66.31,66.25,66.19,66.14,66.09,66.04,66,65.96,65.92,65.88,65.84,65.8,65.77,65.73,65.7,65.66,65.63,65.59,65.56,65.52,65.49,65.46,65.42,65.39,65.36,65.32,65.29,65.25,65.22,65.19,65.15,65.12,65.08,65.05,65.01,64.98,64.94,64.91,64.87,64.84,64.8,64.76,64.73,64.69,64.66,64.62,64.59,64.55,64.52,64.48,64.45,64.41,64.38,64.35,64.32,64.28,64.25,64.23,64.2,64.17,64.15,64.13,64.11,64.09,64.08,64.07,64.07,64.07,64.08,64.09,64.11,64.14,64.18,64.23,64.29,64.37,64.47,64.58,64.73,64.9,65.1,65.34,65.63,65.98],"d":[99.98,99.7,99.41,99.13,98.84,98.56,98.27,97.97,97.67,97.38,97.07,96.77,96.46,96.15,95.84,95.52,95.2,94.88,94.55,94.23,93.89,93.56,93.22,92.87,92.53,92.18,91.82,91.47,91.1,90.74,90.37,89.99,89.61,89.23,88.84,88.44,88.04,87.64,87.23,86.81,86.39,85.97,85.53,85.1,84.65,84.2,83.74,83.27,82.8,82.32,81.83,81.34,80.83,80.32,79.8,79.26,78.72,78.17,77.61,77.03,76.45,75.85,75.25,74.62,73.99,73.34,72.68,72,71.3,70.59,69.86,69.12,68.36,67.59,66.82,66.08,65.46,65,64.67,64.43,64.27,64.16,64.1,64.07,64.07,64.1,64.15,64.22,64.3,64.4,64.51,64.62,64.75,64.88,65.03,65.17,65.33,65.48,65.65,65.81,65.98]},{"p":1.5,"b":[111.37,94.91,88.1,84.73,82.82,81.63,80.83,80.27,79.87,79.55,79.31,79.12,78.95,78.82,78.71,78.61,78.52,78.44,78.37,78.3,78.24,78.18,78.13,78.08,78.03,77.98,77.94,77.89,77.85,77.81,77.76,77.72,77.68,77.64,77.6,77.56,77.52,77.49,77.45,77.41,77.37,77.33,77.29,77.25,77.21,77.18,77.14,77.1,77.06,77.02,76.98,76.94,76.9,76.86,76.83,76.79,76.75,76.71,76.67,76.63,76.6,76.56,76.52,76.49,76.45,76.42,76.38,76.35,76.32,76.28,76.25,76.22,76.2,76.17,76.15,76.13,76.11,76.09,76.08,76.07,76.07,76.07,76.07,76.08,76.1,76.12,76.16,76.2,76.26,76.32,76.4,76.5,76.61,76.75,76.91,77.1,77.32,77.58,77.88,78.24,78.65],"d":[111.37,111.07,110.77,110.47,110.16,109.85,109.54,109.23,108.91,108.59,108.27,107.94,107.61,107.28,106.95,106.61,106.27,105.92,105.58,105.23,104.87,104.51,104.15,103.78,103.41,103.04,102.66,102.28,101.89,101.5,101.11,100.71,100.3,99.89,99.48,99.06,98.63,98.2,97.76,97.32,96.87,96.42,95.96,95.49,95.02,94.54,94.05,93.56,93.05,92.54,92.02,91.5,90.96,90.42,89.86,89.3,88.72,88.14,87.54,86.94,86.32,85.69,85.05,84.39,83.72,83.04,82.35,81.64,80.92,80.19,79.45,78.72,78.04,77.47,77.03,76.7,76.46,76.29,76.17,76.1,76.07,76.07,76.09,76.14,76.21,76.3,76.4,76.51,76.63,76.77,76.91,77.06,77.22,77.38,77.55,77.73,77.91,78.09,78.27,78.46,78.65]},{"p":2,"b":[120.24,104.72,97.99,94.56,92.58,91.33,90.49,89.9,89.46,89.13,88.86,88.65,88.48,88.33,88.2,88.09,87.99,87.91,87.83,87.75,87.69,87.62,87.56,87.51,87.45,87.4,87.35,87.3,87.25,87.2,87.16,87.11,87.07,87.02,86.98,86.93,86.89,86.85,86.81,86.76,86.72,86.68,86.64,86.59,86.55,86.51,86.47,86.42,86.38,86.34,86.3,86.26,86.22,86.18,86.14,86.1,86.06,86.02,85.98,85.94,85.9,85.86,85.83,85.79,85.76,85.72,85.69,85.66,85.63,85.6,85.57,85.55,85.52,85.5,85.49,85.47,85.46,85.45,85.45,85.45,85.46,85.47,85.49,85.51,85.55,85.59,85.64,85.71,85.79,85.88,85.98,86.11,86.26,86.43,86.63,86.86,87.12,87.43,87.79,88.2,88.67],"d":[120.24,119.93,119.61,119.29,118.97,118.64,118.32,117.99,117.65,117.32,116.98,116.64,116.29,115.94,115.59,115.24,114.88,114.52,114.15,113.78,113.41,113.03,112.65,112.27,111.88,111.49,111.09,110.69,110.28,109.87,109.46,109.04,108.61,108.18,107.75,107.31,106.86,106.41,105.95,105.49,105.02,104.54,104.06,103.57,103.08,102.57,102.06,101.54,101.02,100.48,99.94,99.39,98.83,98.26,97.68,97.09,96.5,95.89,95.27,94.64,93.99,93.34,92.67,92,91.31,90.61,89.9,89.19,88.48,87.79,87.18,86.68,86.3,86.01,85.79,85.64,85.53,85.47,85.45,85.46,85.49,85.55,85.62,85.72,85.83,85.95,86.08,86.23,86.38,86.54,86.71,86.89,87.07,87.26,87.45,87.64,87.84,88.05,88.25,88.46,88.67]},{"p":3,"b":[133.57,119.34,112.77,109.29,107.23,105.91,105.02,104.38,103.9,103.53,103.23,103,102.8,102.64,102.49,102.37,102.25,102.16,102.06,101.98,101.9,101.83,101.76,101.69,101.63,101.57,101.51,101.46,101.4,101.35,101.29,101.24,101.19,101.14,101.09,101.04,100.99,100.94,100.89,100.84,100.8,100.75,100.7,100.65,100.61,100.56,100.52,100.47,100.42,100.38,100.34,100.29,100.25,100.21,100.16,100.12,100.08,100.04,100,99.96,99.93,99.89,99.86,99.82,99.79,99.76,99.73,99.71,99.68,99.66,99.64,99.63,99.62,99.61,99.6,99.6,99.6,99.61,99.63,99.65,99.68,99.71,99.76,99.81,99.87,99.95,100.04,100.14,100.26,100.39,100.55,100.73,100.93,101.16,101.43,101.73,102.07,102.45,102.89,103.39,103.96],"d":[133.57,133.23,132.89,132.55,132.2,131.85,131.5,131.14,130.78,130.42,130.06,129.69,129.32,128.95,128.57,128.19,127.8,127.41,127.02,126.62,126.22,125.82,125.41,125,124.58,124.16,123.73,123.3,122.87,122.43,121.98,121.53,121.08,120.62,120.15,119.68,119.2,118.72,118.23,117.73,117.23,116.72,116.21,115.69,115.16,114.62,114.07,113.52,112.96,112.39,111.81,111.23,110.63,110.03,109.42,108.79,108.16,107.52,106.86,106.2,105.53,104.85,104.17,103.48,102.8,102.14,101.54,101.02,100.61,100.29,100.04,99.86,99.73,99.65,99.61,99.6,99.63,99.68,99.75,99.84,99.95,100.08,100.22,100.37,100.53,100.7,100.88,101.07,101.27,101.47,101.68,101.89,102.11,102.33,102.55,102.78,103.01,103.25,103.48,103.72,103.96]},{"p":4,"b":[143.66,130.31,123.9,120.41,118.31,116.95,116.02,115.34,114.83,114.44,114.12,113.87,113.66,113.48,113.32,113.19,113.07,112.96,112.86,112.77,112.68,112.6,112.52,112.45,112.38,112.32,112.25,112.19,112.13,112.07,112.01,111.95,111.9,111.84,111.79,111.73,111.68,111.63,111.57,111.52,111.47,111.42,111.37,111.32,111.27,111.22,111.17,111.13,111.08,111.03,110.99,110.94,110.9,110.86,110.81,110.77,110.73,110.69,110.66,110.62,110.59,110.55,110.52,110.49,110.47,110.44,110.42,110.4,110.38,110.37,110.36,110.35,110.35,110.35,110.36,110.37,110.39,110.42,110.45,110.49,110.54,110.59,110.66,110.74,110.83,110.94,111.06,111.19,111.35,111.52,111.72,111.94,112.19,112.47,112.79,113.15,113.55,114,114.51,115.09,115.74],"d":[143.66,143.31,142.95,142.59,142.22,141.85,141.48,141.11,140.73,140.35,139.97,139.58,139.19,138.79,138.39,137.99,137.59,137.18,136.76,136.34,135.92,135.5,135.07,134.63,134.19,133.75,133.3,132.85,132.39,131.93,131.46,130.99,130.51,130.03,129.54,129.04,128.54,128.03,127.52,127,126.47,125.94,125.4,124.85,124.29,123.73,123.16,122.58,122,121.4,120.8,120.19,119.57,118.94,118.31,117.66,117.01,116.35,115.68,115.01,114.33,113.67,113.02,112.42,111.91,111.48,111.13,110.86,110.66,110.52,110.42,110.37,110.35,110.37,110.41,110.48,110.58,110.69,110.82,110.96,111.12,111.29,111.47,111.66,111.86,112.07,112.28,112.5,112.73,112.96,113.2,113.44,113.68,113.93,114.18,114.44,114.69,114.95,115.21,115.47,115.74]},{"p":5,"b":[151.9,139.2,132.93,129.45,127.33,125.94,124.97,124.27,123.74,123.33,123,122.73,122.51,122.32,122.15,122.01,121.88,121.76,121.65,121.56,121.46,121.38,121.3,121.22,121.14,121.07,121,120.94,120.87,120.81,120.75,120.69,120.62,120.57,120.51,120.45,120.39,120.34,120.28,120.23,120.18,120.12,120.07,120.02,119.97,119.92,119.87,119.82,119.77,119.73,119.68,119.64,119.59,119.55,119.51,119.47,119.43,119.39,119.36,119.33,119.3,119.27,119.24,119.21,119.19,119.17,119.16,119.14,119.14,119.13,119.13,119.13,119.14,119.15,119.17,119.2,119.23,119.27,119.32,119.38,119.44,119.52,119.61,119.71,119.83,119.96,120.11,120.28,120.46,120.67,120.91,121.17,121.46,121.79,122.15,122.56,123.02,123.53,124.1,124.74,125.46],"d":[151.9,151.53,151.15,150.77,150.39,150.01,149.62,149.23,148.84,148.44,148.04,147.63,147.22,146.81,146.4,145.98,145.56,145.13,144.7,144.26,143.82,143.38,142.93,142.48,142.03,141.56,141.1,140.63,140.15,139.67,139.18,138.69,138.19,137.69,137.18,136.66,136.14,135.62,135.08,134.54,134,133.44,132.88,132.31,131.74,131.16,130.56,129.97,129.36,128.75,128.13,127.5,126.86,126.22,125.57,124.91,124.25,123.58,122.92,122.27,121.65,121.08,120.59,120.18,119.86,119.6,119.41,119.27,119.18,119.14,119.13,119.15,119.21,119.28,119.39,119.51,119.64,119.8,119.97,120.15,120.34,120.55,120.76,120.98,121.21,121.45,121.69,121.93,122.19,122.44,122.7,122.97,123.23,123.5,123.78,124.05,124.33,124.61,124.89,125.17,125.46]},{"p":6,"b":[158.9,146.73,140.58,137.12,134.98,133.57,132.58,131.85,131.3,130.88,130.54,130.26,130.03,129.83,129.65,129.5,129.37,129.24,129.13,129.03,128.93,128.84,128.75,128.67,128.59,128.52,128.45,128.38,128.31,128.24,128.17,128.11,128.05,127.98,127.92,127.86,127.81,127.75,127.69,127.64,127.58,127.53,127.47,127.42,127.37,127.32,127.27,127.22,127.17,127.12,127.08,127.04,126.99,126.95,126.91,126.87,126.84,126.8,126.77,126.74,126.71,126.69,126.67,126.65,126.63,126.62,126.61,126.6,126.6,126.6,126.61,126.62,126.64,126.67,126.7,126.73,126.78,126.84,126.9,126.97,127.06,127.16,127.27,127.39,127.53,127.68,127.86,128.05,128.27,128.51,128.78,129.07,129.41,129.77,130.18,130.64,131.14,131.7,132.33,133.03,133.8],"d":[158.9,158.51,158.13,157.74,157.34,156.94,156.54,156.14,155.73,155.32,154.9,154.49,154.06,153.64,153.21,152.77,152.34,151.89,151.45,151,150.54,150.09,149.62,149.16,148.68,148.21,147.72,147.24,146.74,146.25,145.74,145.24,144.72,144.2,143.68,143.15,142.61,142.06,141.51,140.96,140.39,139.82,139.25,138.66,138.07,137.47,136.87,136.25,135.63,135,134.37,133.73,133.08,132.43,131.77,131.11,130.46,129.81,129.2,128.63,128.13,127.72,127.38,127.11,126.91,126.76,126.67,126.61,126.6,126.62,126.67,126.75,126.85,126.97,127.12,127.28,127.45,127.64,127.84,128.05,128.27,128.5,128.74,128.99,129.24,129.5,129.76,130.03,130.31,130.58,130.86,131.15,131.44,131.72,132.02,132.31,132.61,132.9,133.2,133.5,133.8]},{"p":7,"b":[165.03,153.29,147.25,143.81,141.66,140.23,139.21,138.47,137.91,137.47,137.12,136.84,136.59,136.39,136.21,136.05,135.91,135.78,135.67,135.56,135.46,135.36,135.27,135.19,135.1,135.03,134.95,134.88,134.8,134.74,134.67,134.6,134.53,134.47,134.41,134.35,134.29,134.23,134.17,134.11,134.06,134,133.94,133.89,133.84,133.79,133.74,133.69,133.64,133.6,133.55,133.51,133.47,133.43,133.39,133.35,133.32,133.29,133.26,133.23,133.21,133.19,133.17,133.16,133.15,133.14,133.13,133.13,133.14,133.15,133.17,133.19,133.22,133.25,133.3,133.35,133.41,133.47,133.55,133.64,133.75,133.86,133.99,134.13,134.29,134.47,134.67,134.89,135.13,135.4,135.7,136.03,136.4,136.81,137.25,137.75,138.3,138.91,139.58,140.33,141.16],"d":[165.03,164.63,164.23,163.82,163.42,163.01,162.59,162.18,161.76,161.34,160.91,160.48,160.04,159.6,159.16,158.71,158.26,157.81,157.35,156.89,156.42,155.95,155.47,154.99,154.5,154.01,153.52,153.02,152.51,152,151.48,150.96,150.43,149.9,149.36,148.81,148.26,147.7,147.14,146.57,145.99,145.4,144.81,144.21,143.61,143,142.38,141.75,141.12,140.48,139.84,139.19,138.53,137.88,137.23,136.59,135.96,135.38,134.86,134.41,134.05,133.75,133.52,133.35,133.23,133.16,133.13,133.14,133.18,133.25,133.35,133.47,133.61,133.77,133.94,134.13,134.34,134.55,134.78,135.02,135.26,135.52,135.78,136.05,136.32,136.6,136.88,137.17,137.46,137.76,138.06,138.36,138.66,138.97,139.28,139.59,139.9,140.22,140.53,140.85,141.16]},{"p":8,"b":[170.49,159.12,153.18,149.76,147.61,146.15,145.13,144.37,143.8,143.35,142.99,142.7,142.45,142.24,142.05,141.89,141.74,141.61,141.49,141.38,141.27,141.17,141.08,140.99,140.91,140.83,140.75,140.67,140.6,140.53,140.45,140.39,140.32,140.25,140.19,140.13,140.06,140,139.94,139.88,139.83,139.77,139.72,139.66,139.61,139.56,139.51,139.46,139.42,139.37,139.33,139.29,139.25,139.21,139.17,139.14,139.11,139.08,139.05,139.03,139.01,138.99,138.98,138.97,138.97,138.96,138.97,138.97,138.99,139.01,139.03,139.06,139.1,139.15,139.2,139.26,139.33,139.42,139.51,139.61,139.73,139.86,140.01,140.17,140.35,140.55,140.77,141.02,141.29,141.59,141.91,142.28,142.68,143.11,143.6,144.13,144.72,145.37,146.09,146.89,147.77],"d":[170.49,170.08,169.67,169.26,168.84,168.42,168,167.57,167.14,166.7,166.26,165.82,165.38,164.93,164.47,164.01,163.55,163.09,162.61,162.14,161.66,161.18,160.69,160.19,159.7,159.19,158.69,158.17,157.65,157.13,156.6,156.06,155.52,154.98,154.43,153.87,153.3,152.73,152.15,151.57,150.98,150.38,149.78,149.17,148.56,147.93,147.3,146.67,146.03,145.38,144.73,144.08,143.43,142.78,142.15,141.55,141,140.51,140.09,139.75,139.48,139.28,139.13,139.03,138.98,138.96,138.99,139.04,139.13,139.24,139.37,139.52,139.69,139.88,140.08,140.3,140.53,140.77,141.02,141.28,141.54,141.82,142.1,142.38,142.68,142.97,143.28,143.58,143.89,144.2,144.52,144.84,145.16,145.48,145.8,146.13,146.45,146.78,147.11,147.44,147.77]}];

  var AZ = [
    { p: "1.013", x: 0.8336, t: 64.07 },
    { p: "1.5", x: 0.8052, t: 76.07 },
    { p: "2", x: 0.7822, t: 85.45 },
    { p: "3", x: 0.7467, t: 99.6 },
    { p: "4", x: 0.72, t: 110.35 },
    { p: "5", x: 0.6975, t: 119.13 },
    { p: "6", x: 0.6775, t: 126.6 },
    { p: "7", x: 0.6625, t: 133.13 },
    { p: "8", x: 0.649, t: 138.96 }
  ];

  var NS = "http://www.w3.org/2000/svg";
  var X_DOMAIN = [0, 1];
  var T_DOMAIN = [55, 178];
  var X_TICKS = [0, 0.2, 0.4, 0.6, 0.8, 1];
  var T_TICKS = [60, 90, 120, 150];
  var N = TXY[0].b.length;

  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var stage = root.querySelector(".txy");
  var out = {
    p: root.querySelector("[data-txy-p]"),
    x: root.querySelector("[data-txy-x]"),
    t: root.querySelector("[data-txy-t]")
  };

  var svg, sx, sy, W, H, M;
  var nodes = {};
  var state = 0;
  var index = 0;
  var dir = 1;
  var phase = "hold";
  var phaseStart = 0;
  var running = false;
  var visible = true;
  var raf = 0;
  var swapped = true;
  var HOLD = 1700;
  var MORPH = 1300;

  function make(tag, attrs, parent) {
    var n = document.createElementNS(NS, tag);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  function scale(d0, d1, r0, r1) {
    return function (v) {
      return r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);
    };
  }

  function curveAt(s, key) {
    var i0 = Math.max(0, Math.min(TXY.length - 1, Math.floor(s)));
    var i1 = Math.min(TXY.length - 1, i0 + 1);
    var f = s - i0;
    var a = TXY[i0][key];
    var b = TXY[i1][key];
    var res = new Array(N);
    for (var i = 0; i < N; i++) res[i] = a[i] + (b[i] - a[i]) * f;
    return res;
  }

  function azAt(s) {
    var i0 = Math.max(0, Math.min(AZ.length - 1, Math.floor(s)));
    var i1 = Math.min(AZ.length - 1, i0 + 1);
    var f = s - i0;
    return {
      x: AZ[i0].x + (AZ[i1].x - AZ[i0].x) * f,
      t: AZ[i0].t + (AZ[i1].t - AZ[i0].t) * f
    };
  }

  function pathFrom(arr) {
    var d = "";
    for (var i = 0; i < arr.length; i++) {
      d += (i ? "L" : "M") + sx(i / (N - 1)).toFixed(2) + " " + sy(arr[i]).toFixed(2);
    }
    return d;
  }

  function lensFrom(b, d) {
    var p = pathFrom(d);
    for (var i = b.length - 1; i >= 0; i--) {
      p += "L" + sx(i / (N - 1)).toFixed(2) + " " + sy(b[i]).toFixed(2);
    }
    return p + "Z";
  }

  function build() {
    var rect = stage.getBoundingClientRect();
    W = Math.max(280, Math.round(rect.width));
    H = Math.max(240, Math.round(rect.height));
    var small = W < 420;
    M = { t: small ? 40 : 48, r: small ? 14 : 22, b: small ? 40 : 46, l: small ? 38 : 48 };

    stage.innerHTML = "";
    svg = make("svg", {
      width: W,
      height: H,
      viewBox: "0 0 " + W + " " + H,
      "aria-hidden": "true",
      focusable: "false"
    }, stage);

    sx = scale(X_DOMAIN[0], X_DOMAIN[1], M.l, W - M.r);
    sy = scale(T_DOMAIN[0], T_DOMAIN[1], H - M.b, M.t);

    var defs = make("defs", {}, svg);
    var glow = make("radialGradient", { id: "txy-glow" }, defs);
    make("stop", { offset: "0%", "stop-color": "#c76a30", "stop-opacity": "0.35" }, glow);
    make("stop", { offset: "45%", "stop-color": "#c76a30", "stop-opacity": "0.14" }, glow);
    make("stop", { offset: "100%", "stop-color": "#c76a30", "stop-opacity": "0" }, glow);
    var lens = make("linearGradient", { id: "txy-lens", x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
    make("stop", { offset: "0%", "stop-color": "#6fd3c4", "stop-opacity": "0.16" }, lens);
    make("stop", { offset: "100%", "stop-color": "#116466", "stop-opacity": "0.04" }, lens);
    var scanG = make("linearGradient", { id: "txy-scan", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
    make("stop", { offset: "0%", "stop-color": "#6fd3c4", "stop-opacity": "0" }, scanG);
    make("stop", { offset: "85%", "stop-color": "#6fd3c4", "stop-opacity": "0.10" }, scanG);
    make("stop", { offset: "100%", "stop-color": "#6fd3c4", "stop-opacity": "0.55" }, scanG);
    var clip = make("clipPath", { id: "txy-plot" }, defs);
    make("rect", { x: M.l, y: M.t, width: W - M.l - M.r, height: H - M.t - M.b }, clip);

    var grid = make("g", {}, svg);
    T_TICKS.forEach(function (t) {
      make("line", {
        x1: M.l, x2: W - M.r, y1: Math.round(sy(t)) + 0.5, y2: Math.round(sy(t)) + 0.5,
        stroke: "rgba(209,232,226,0.07)", "stroke-width": 1
      }, grid);
      var lbl = make("text", {
        x: M.l - 10, y: sy(t), "text-anchor": "end", "dominant-baseline": "middle",
        "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11, fill: "#7a8d87"
      }, grid);
      lbl.textContent = t;
    });
    X_TICKS.forEach(function (x) {
      make("line", {
        x1: Math.round(sx(x)) + 0.5, x2: Math.round(sx(x)) + 0.5, y1: M.t, y2: H - M.b,
        stroke: "rgba(209,232,226,0.05)", "stroke-width": 1
      }, grid);
      var lbl = make("text", {
        x: sx(x), y: H - M.b + 20, "text-anchor": "middle",
        "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11, fill: "#7a8d87"
      }, grid);
      lbl.textContent = x === 0 || x === 1 ? String(x) : x.toFixed(1);
    });
    make("line", {
      x1: M.l, x2: W - M.r, y1: H - M.b + 0.5, y2: H - M.b + 0.5,
      stroke: "rgba(209,232,226,0.28)", "stroke-width": 1
    }, grid);

    var yt = make("text", {
      x: M.l - 10, y: M.t - 18, "text-anchor": "start",
      "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11, fill: "#7a8d87",
      "letter-spacing": "0.04em"
    }, grid);
    yt.textContent = "T (°C)";
    var xt = make("text", {
      x: W - M.r, y: H - 6, "text-anchor": "end",
      "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11, fill: "#7a8d87",
      "letter-spacing": "0.04em"
    }, grid);
    xt.textContent = "x, y THF (mole fraction)";

    // Static family of all nine pressures
    var ghosts = make("g", { class: "txy-ghosts" }, svg);
    TXY.forEach(function (c) {
      make("path", { d: pathFrom(c.d), fill: "none", stroke: "rgba(209,232,226,0.09)", "stroke-width": 1 }, ghosts);
      make("path", { d: pathFrom(c.b), fill: "none", stroke: "rgba(111,211,196,0.12)", "stroke-width": 1 }, ghosts);
    });

    // Active envelope
    nodes.lens = make("path", { fill: "url(#txy-lens)" }, svg);
    nodes.dew = make("path", {
      fill: "none", stroke: "#d1e8e2", "stroke-width": 1.5, "stroke-linejoin": "round", "stroke-opacity": 0.9
    }, svg);
    nodes.bubble = make("path", {
      fill: "none", stroke: "#6fd3c4", "stroke-width": 2, "stroke-linejoin": "round"
    }, svg);

    nodes.guideX = make("line", { stroke: "rgba(199,106,48,0.35)", "stroke-width": 1, "stroke-dasharray": "2 4" }, svg);
    nodes.guideY = make("line", { stroke: "rgba(199,106,48,0.35)", "stroke-width": 1, "stroke-dasharray": "2 4" }, svg);
    nodes.glow = make("circle", { r: small ? 26 : 34, fill: "url(#txy-glow)" }, svg);
    nodes.dot = make("circle", { r: 4.5, fill: "#c76a30", stroke: "#0b1110", "stroke-width": 2 }, svg);

    // Key
    var key = make("g", { transform: "translate(" + (M.l + 14) + "," + (M.t + 16) + ")" }, svg);
    var items = [
      { t: "Bubble point", c: "#6fd3c4", type: "line", w: 2 },
      { t: "Dew point", c: "#d1e8e2", type: "line", w: 1.5 },
      { t: "Azeotrope", c: "#c76a30", type: "dot" }
    ];
    items.forEach(function (it, i) {
      var g = make("g", { transform: "translate(0," + i * 18 + ")" }, key);
      if (it.type === "line") {
        make("line", { x1: 0, x2: 16, y1: 0, y2: 0, stroke: it.c, "stroke-width": it.w }, g);
      } else {
        make("circle", { cx: 8, cy: 0, r: 3.5, fill: it.c }, g);
      }
      var tx = make("text", {
        x: 24, y: 0, "dominant-baseline": "middle",
        "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11, fill: "#a9bcb6"
      }, g);
      tx.textContent = it.t;
    });

    // radar-style scan across the plot
    nodes.scan = make("rect", { x: M.l - 90, y: M.t, width: 90, height: H - M.t - M.b, fill: "url(#txy-scan)",
      "clip-path": "url(#txy-plot)", opacity: reduce ? 0 : 1 }, svg);

    // probe: crosshair that reads the current bubble and dew curves
    var mono = { "font-family": "IBM Plex Mono, monospace", "font-size": small ? 10 : 11 };
    nodes.probe = make("g", { opacity: 0, "pointer-events": "none" }, svg);
    nodes.pv = make("line", { y1: M.t, y2: H - M.b, stroke: "rgba(209,232,226,0.45)", "stroke-width": 1 }, nodes.probe);
    nodes.ph = make("line", { x1: M.l, x2: W - M.r, stroke: "rgba(111,211,196,0.28)", "stroke-width": 1, "stroke-dasharray": "2 4" }, nodes.probe);
    nodes.pd = make("circle", { r: 3.5, fill: "#d1e8e2", stroke: "#0b1110", "stroke-width": 2 }, nodes.probe);
    nodes.pb = make("circle", { r: 4.5, fill: "#6fd3c4", stroke: "#0b1110", "stroke-width": 2 }, nodes.probe);
    nodes.plg = make("g", {}, nodes.probe);
    nodes.plbg = make("rect", { width: small ? 128 : 150, height: small ? 54 : 60, rx: 2, fill: "rgba(11,17,16,0.92)",
      stroke: "rgba(111,211,196,0.4)", "stroke-width": 1 }, nodes.plg);
    nodes.pl = [0, 1, 2].map(function (i) {
      return make("text", Object.assign({ x: 10, y: (small ? 16 : 18) + i * (small ? 15 : 17), fill: i === 0 ? "#e4efeb" : "#a9bcb6" }, mono), nodes.plg);
    });

    draw(state);
  }

  var probeX = null;

  function updateProbe() {
    if (probeX === null || !nodes.probe) return;
    var i = Math.round(probeX * (N - 1));
    var b = curveAt(state, "b")[i];
    var d = curveAt(state, "d")[i];
    var x = sx(i / (N - 1));
    nodes.pv.setAttribute("x1", x);
    nodes.pv.setAttribute("x2", x);
    nodes.ph.setAttribute("y1", sy(b));
    nodes.ph.setAttribute("y2", sy(b));
    nodes.pb.setAttribute("cx", x);
    nodes.pb.setAttribute("cy", sy(b));
    nodes.pd.setAttribute("cx", x);
    nodes.pd.setAttribute("cy", sy(d));
    nodes.pl[0].textContent = "x THF  " + (i / (N - 1)).toFixed(2);
    nodes.pl[1].textContent = "T bub  " + b.toFixed(1) + " \u00b0C";
    nodes.pl[2].textContent = "T dew  " + d.toFixed(1) + " \u00b0C";
    var bw = parseFloat(nodes.plbg.getAttribute("width"));
    var lx = x + 14 + bw > W - M.r ? x - 14 - bw : x + 14;
    nodes.plg.setAttribute("transform", "translate(" + lx + "," + (M.t + 34) + ")");
  }

  function onProbe(e) {
    var r = stage.getBoundingClientRect();
    var px = e.clientX - r.left;
    if (px < M.l || px > W - M.r) {
      probeX = null;
      nodes.probe.setAttribute("opacity", 0);
      return;
    }
    probeX = (px - M.l) / (W - M.l - M.r);
    nodes.probe.setAttribute("opacity", 1);
    updateProbe();
  }

  stage.addEventListener("pointermove", onProbe);
  stage.addEventListener("pointerdown", onProbe);
  stage.addEventListener("pointerleave", function () {
    probeX = null;
    if (nodes.probe) nodes.probe.setAttribute("opacity", 0);
  });

  function draw(s) {
    var b = curveAt(s, "b");
    var d = curveAt(s, "d");
    var az = azAt(s);
    nodes.bubble.setAttribute("d", pathFrom(b));
    nodes.dew.setAttribute("d", pathFrom(d));
    nodes.lens.setAttribute("d", lensFrom(b, d));
    var cx = sx(az.x);
    var cy = sy(az.t);
    nodes.dot.setAttribute("cx", cx);
    nodes.dot.setAttribute("cy", cy);
    nodes.glow.setAttribute("cx", cx);
    nodes.glow.setAttribute("cy", cy);
    nodes.guideX.setAttribute("x1", cx);
    nodes.guideX.setAttribute("x2", cx);
    nodes.guideX.setAttribute("y1", cy + 6);
    nodes.guideX.setAttribute("y2", H - M.b);
    nodes.guideY.setAttribute("x1", M.l);
    nodes.guideY.setAttribute("x2", cx - 6);
    nodes.guideY.setAttribute("y1", cy);
    nodes.guideY.setAttribute("y2", cy);
    updateProbe();
  }

  function setReadout(i) {
    var a = AZ[i];
    if (!out.p) return;
    out.p.textContent = a.p + " bar";
    out.x.textContent = a.x.toFixed(4);
    out.t.textContent = a.t.toFixed(2) + " °C";
    var hp = document.querySelector("[data-hud-p]");
    var hx = document.querySelector("[data-hud-x]");
    if (hp) hp.textContent = a.p;
    if (hx) hx.textContent = a.x.toFixed(4);
    root.classList.remove("is-switching");
  }

  function ease(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function tick(now) {
    if (!running) return;
    if (nodes.scan) {
      var span = W - M.l - M.r + 90;
      nodes.scan.setAttribute("x", M.l - 90 + ((now % 6500) / 6500) * span);
    }
    if (!phaseStart) phaseStart = now;
    var el = now - phaseStart;

    if (phase === "hold") {
      if (el >= HOLD) {
        if (index + dir > AZ.length - 1 || index + dir < 0) dir = -dir;
        phase = "morph";
        phaseStart = now;
        swapped = false;
        root.classList.add("is-switching");
      }
    } else {
      var f = Math.min(1, el / MORPH);
      state = index + dir * ease(f);
      draw(state);
      if (!swapped && f >= 0.5) {
        swapped = true;
        setReadout(index + dir);
      }
      if (f >= 1) {
        index += dir;
        state = index;
        phase = "hold";
        phaseStart = now;
      }
    }
    raf = window.requestAnimationFrame(tick);
  }

  function start() {
    if (running || reduce || !visible || document.hidden) return;
    running = true;
    phaseStart = 0;
    raf = window.requestAnimationFrame(tick);
  }

  function stop() {
    running = false;
    window.cancelAnimationFrame(raf);
  }

  build();
  setReadout(0);

  var resizeTimer;
  if ("ResizeObserver" in window) {
    var lastW = 0;
    new ResizeObserver(function (entries) {
      var w = Math.round(entries[0].contentRect.width);
      if (w === lastW) return;
      lastW = w;
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(build, 120);
    }).observe(stage);
  }

  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start();
      else stop();
    }, { threshold: 0.05 }).observe(root);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop();
    else start();
  });

  window.setTimeout(start, 1400);
})();
