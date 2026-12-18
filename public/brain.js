function nlHash(x, y, z) {
  var h = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453;
  return h - Math.floor(h);
}
function nlNoise(x, y, z) {
  var ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  var fx = x - ix, fy = y - iy, fz = z - iz;
  var ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy), uz = fz * fz * (3 - 2 * fz);
  function g(a, b, c) { return nlHash(ix + a, iy + b, iz + c) * 2 - 1; }
  var x00 = g(0,0,0) + (g(1,0,0) - g(0,0,0)) * ux, x10 = g(0,1,0) + (g(1,1,0) - g(0,1,0)) * ux;
  var x01 = g(0,0,1) + (g(1,0,1) - g(0,0,1)) * ux, x11 = g(0,1,1) + (g(1,1,1) - g(0,1,1)) * ux;
  var y0 = x00 + (x10 - x00) * uy, y1 = x01 + (x11 - x01) * uy;
  return y0 + (y1 - y0) * uz;
}
function nlFolds(x, y, z) {
  // sulci = zero crossings of two octaves of noise
  var wx = nlNoise(x * 2 + 1, y * 2, z * 2) * 0.35, wy = nlNoise(x * 2, y * 2 + 5, z * 2) * 0.35;
  var n = nlNoise(x * 6.2 + wx * 4 + 7, y * 6.2 + wy * 4, z * 6.2) * 0.7 + nlNoise(x * 9, y * 9 + 3, z * 9) * 0.3;
  var a = Math.min(1, Math.abs(n) * 4.2);
  return Math.sin(a * 1.5708);
}
function nlCerebrumR(x, y, z) {
  var a = 0.86, b = y > 0 ? 0.80 : 0.52, c = z > 0 ? 1.08 : 1.16;
  var r = 1 / Math.sqrt((x / a) * (x / a) + (y / b) * (y / b) + (z / c) * (z / c));
  // temporal lobe bulge
  var dx = Math.abs(x) - 0.72, dy = y + 0.38, dz = z - 0.1;
  r *= 1 + 0.16 * Math.exp(-(dx * dx + dy * dy * 2 + dz * dz) * 5);
  // undercut between temporal and frontal
  r *= 1 - 0.08 * Math.exp(-((y + 0.45) * (y + 0.45) * 30 + (z - 0.55) * (z - 0.55) * 12));
  // longitudinal fissure
  if (y > -0.2) r *= 1 - 0.13 * Math.exp(-(x / 0.045) * (x / 0.045)) * Math.min(1, (y + 0.2) * 3);
  // sylvian fissure on the sides
  var sy = y - (-0.08 + 0.32 * (-z));
  if (z < 0.75 && z > -0.45) r *= 1 - 0.07 * Math.exp(-sy * sy * 160) * Math.min(1, Math.abs(x) * 2.2);
  var px = x * r, py = y * r, pz = z * r;
  var f = nlFolds(px, py, pz);
  return { r: r * (0.94 + 0.06 * f), f: f };
}
function nlBuildBrain() {
  var pts = [], P = [], N = [], C = [], K = [];
  function push(px, py, pz, nx, ny, nz, cav, kind) {
    P.push(px, py, pz); var l = Math.hypot(nx, ny, nz) || 1; N.push(nx / l, ny / l, nz / l); C.push(cav); K.push(kind);
  }
  function surfPoint(fn, d) {
    var s = fn(d[0], d[1], d[2]); return [d[0] * s.r, d[1] * s.r, d[2] * s.r, s.f];
  }
  function sample(fn, count, kind, filter) {
    var ga = Math.PI * (3 - Math.sqrt(5)), e = 0.004;
    for (var i = 0; i < count; i++) {
      var y = 1 - (i + 0.5) / count * 2, rad = Math.sqrt(1 - y * y), th = ga * i;
      var d = [Math.cos(th) * rad, y, Math.sin(th) * rad];
      var p = surfPoint(fn, d);
      if (filter && !filter(p)) continue;
      // tangents
      var t1 = Math.abs(d[1]) < 0.9 ? [d[2], 0, -d[0]] : [0, d[2], -d[1]];
      var l1 = Math.hypot(t1[0], t1[1], t1[2]); t1 = [t1[0] / l1, t1[1] / l1, t1[2] / l1];
      var t2 = [d[1] * t1[2] - d[2] * t1[1], d[2] * t1[0] - d[0] * t1[2], d[0] * t1[1] - d[1] * t1[0]];
      function nd(v) { var q = [d[0] + v[0] * e, d[1] + v[1] * e, d[2] + v[2] * e]; var l = Math.hypot(q[0], q[1], q[2]); return surfPoint(fn, [q[0] / l, q[1] / l, q[2] / l]); }
      var a = nd(t1), b = nd(t2);
      var u = [a[0] - p[0], a[1] - p[1], a[2] - p[2]], w = [b[0] - p[0], b[1] - p[1], b[2] - p[2]];
      var n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
      if (n[0] * d[0] + n[1] * d[1] + n[2] * d[2] < 0) n = [-n[0], -n[1], -n[2]];
      push(p[0], p[1], p[2], n[0], n[1], n[2], p[3], kind);
    }
  }
  sample(nlCerebrumR, 160000, 0);
  // cerebellum
  var cb = function (x, y, z) {
    var r = 1 / Math.sqrt((x / 0.7) * (x / 0.7) + (y / 0.36) * (y / 0.36) + (z / 0.44) * (z / 0.44));
    var py = y * r, pz = z * r;
    var stri = 0.5 + 0.5 * Math.sin((py * 0.8 - pz * 0.6) * 120);
    r *= 1 - 0.1 * Math.exp(-(x / 0.05) * (x / 0.05));
    return { r: r * (0.97 + 0.03 * stri), f: stri };
  };
  var cbn = 30000, ga = Math.PI * (3 - Math.sqrt(5));
  var cbFn = function (x, y, z) { return cb(x, y, z); };
  var start = P.length;
  sample(cbFn, cbn, 1);
  for (var i = start; i < P.length; i += 3) { P[i] += 0; P[i + 1] += -0.4; P[i + 2] += -0.66; }
  // brainstem
  for (var j = 0; j < 9000; j++) {
    var t = j / 9000, ang = ga * j;
    var yy = -0.25 - t * 0.7, rr = 0.17 - t * 0.04 + 0.04 * Math.exp(-((t - 0.25) * (t - 0.25)) * 60);
    var zz = -0.32 - t * 0.12;
    var nx = Math.cos(ang), nz = Math.sin(ang);
    push(nx * rr, yy, zz + nz * rr, nx, 0.1, nz, 1, 2);
  }
  // hide inner parts of cerebellum/brainstem that sit inside cerebrum
  var keepP = [], keepN = [], keepC = [], keepK = [];
  for (var k = 0; k < K.length; k++) {
    var x = P[k * 3], y = P[k * 3 + 1], z = P[k * 3 + 2];
    if (K[k] > 0) {
      var l = Math.hypot(x, y, z) || 1, s = nlCerebrumR(x / l, y / l, z / l).r;
      if (l < s * 0.985) continue;
    }
    keepP.push(x, y, z); keepN.push(N[k * 3], N[k * 3 + 1], N[k * 3 + 2]); keepC.push(C[k]); keepK.push(K[k]);
  }
  var n = keepK.length;
  // sparks: random cerebrum points that fire
  var sparks = [];
  for (var s2 = 0; s2 < 70; s2++) { var idx = Math.floor(nlHash(s2, 3.1, 9.7) * n); if (keepK[idx] === 0) sparks.push({ i: idx, ph: nlHash(s2, 1, 2) * 6.28, sp: 1.5 + nlHash(s2, 5, 5) * 2.5 }); }
  return { P: new Float32Array(keepP), N: new Float32Array(keepN), C: new Float32Array(keepC), K: new Uint8Array(keepK), n: n, sparks: sparks };
}
function nlRender(brain, img, zb, W, H, ry, rx, zoom, t) {
  var data = img.data;
  data.fill(0); zb.fill(-1e9);
  var cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx);
  var scale = Math.min(W, H) * 0.36 * zoom, ox = W / 2, oy = H / 2 - H * 0.02;
  var P = brain.P, N = brain.N, C = brain.C, K = brain.K, n = brain.n;
  var lx = -0.45, ly = 0.6, lz = 0.66;
  for (var i = 0; i < n; i++) {
    var x = P[i * 3], y = P[i * 3 + 1] + 0.15, z = P[i * 3 + 2];
    // rotate Y then X
    var x1 = x * cy + z * sy, z1 = -x * sy + z * cy;
    var y2 = y * cx - z1 * sx, z2 = y * sx + z1 * cx;
    var nx = N[i * 3], ny = N[i * 3 + 1], nz = N[i * 3 + 2];
    var nx1 = nx * cy + nz * sy, nz1 = -nx * sy + nz * cy;
    var ny2 = ny * cx - nz1 * sx, nz2 = ny * sx + nz1 * cx;
    if (nz2 < -0.15) continue;
    var px = (ox + x1 * scale) | 0, py = (oy - y2 * scale) | 0;
    if (px < 0 || py < 0 || px >= W - 1 || py >= H - 1) continue;
    var dif = Math.max(0, nx1 * lx + ny2 * ly + nz2 * lz);
    var rim = 1 - Math.abs(nz2); rim = rim * rim * rim;
    var cav = K[i] === 2 ? 1 : C[i];
    var spec = Math.pow(Math.max(0, (nx1 * lx + ny2 * ly + (nz2 + 1) * lz) / 1.6), 24);
    var hue = (z + 1.2) / 2.4; // front cyan, back violet
    var r0 = 34 + (139 - 34) * (1 - hue), g0 = 211 + (92 - 211) * (1 - hue), b0 = 238 + (246 - 238) * (1 - hue);
    if (K[i] === 1) { r0 = 167; g0 = 139; b0 = 250; }
    if (K[i] === 2) { r0 = 120; g0 = 160; b0 = 255; }
    var lum = (0.2 + 0.7 * dif) * (0.22 + 0.78 * cav);
    var R = r0 * lum + 170 * rim * (0.6 + 0.4 * (1 - hue)) + 255 * spec * 0.22;
    var G = g0 * lum + 90 * rim + 255 * spec * 0.22;
    var B = b0 * lum + 255 * rim + 255 * spec * 0.22;
    for (var dy = 0; dy < 2; dy++) for (var dx = 0; dx < 2; dx++) {
      var o = (py + dy) * W + px + dx;
      if (z2 > zb[o]) {
        zb[o] = z2; var q = o * 4;
        data[q] = R > 255 ? 255 : R; data[q + 1] = G > 255 ? 255 : G; data[q + 2] = B > 255 ? 255 : B; data[q + 3] = 255;
      }
    }
  }
  // sparks projected (returned for overlay drawing)
  var out = [];
  for (var s = 0; s < brain.sparks.length; s++) {
    var sp = brain.sparks[s], j = sp.i;
    var X = P[j * 3], Y = P[j * 3 + 1] + 0.15, Z = P[j * 3 + 2];
    var X1 = X * cy + Z * sy, Z1 = -X * sy + Z * cy;
    var Y2 = Y * cx - Z1 * sx, Z2 = Y * sx + Z1 * cx;
    var NX = N[j * 3], NZ = N[j * 3 + 2], NY = N[j * 3 + 1];
    var NZ1 = -NX * sy + NZ * cy, NZ2 = NY * sx + NZ1 * cx;
    if (NZ2 < 0.1) continue;
    var a = Math.max(0, Math.sin(t * sp.sp + sp.ph)); a = a * a * a * a;
    if (a < 0.05) continue;
    out.push([ox + X1 * scale, oy - Y2 * scale, a]);
  }
  return out;
}
if (typeof module !== 'undefined') module.exports = { nlBuildBrain: nlBuildBrain, nlRender: nlRender };
