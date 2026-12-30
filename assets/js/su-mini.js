/* SketchUp mini: Rectangle, Push/Pull, Offset trên lưới khối vuông góc.
   Khối = chuỗi lệnh cộng / trừ hộp, nên khoét cửa, khoét phòng đều đúng hình học. */
(function () {
  "use strict";
  var EPS = .5;
  function UV(a) { return a === 0 ? [1, 2] : a === 1 ? [0, 2] : [0, 1]; }
  function so(v) { return Math.round(v).toLocaleString("vi-VN").replace(/\./g, ""); }

  function Khoi() { this.ops = []; this.pat = []; }
  Khoi.prototype = {
    chup: function () { return JSON.stringify([this.ops, this.pat]); },
    nap: function (s) { var d = JSON.parse(s); this.ops = d[0]; this.pat = d[1]; },
    dac: function (x, y, z) {
      var r = false;
      for (var i = 0; i < this.ops.length; i++) { var o = this.ops[i], b = o.b; if (x > b[0] && x < b[1] && y > b[2] && y < b[3] && z > b[4] && z < b[5]) r = o.c; }
      return r;
    },
    dung: function () {
      var me = this, C = [[], [], []];
      this.ops.forEach(function (o) { for (var i = 0; i < 6; i++) C[i >> 1].push(o.b[i]); });
      this.pat.forEach(function (p) { var w = UV(p.a); C[p.a].push(p.c); C[w[0]].push(p.u0, p.u1); C[w[1]].push(p.v0, p.v1); });
      C = C.map(function (l) { l.sort(function (a, b) { return a - b; }); return l.filter(function (v, i) { return !i || v - l[i - 1] > EPS; }); });
      this.C = C;
      var n = C.map(function (l) { return Math.max(0, l.length - 1); }), occ = new Uint8Array(n[0] * n[1] * n[2]), vol = 0;
      function mid(a, i) { return (C[a][i] + C[a][i + 1]) / 2; }
      for (var x = 0; x < n[0]; x++) for (var y = 0; y < n[1]; y++) for (var z = 0; z < n[2]; z++) if (me.dac(mid(0, x), mid(1, y), mid(2, z))) {
        occ[(x * n[1] + y) * n[2] + z] = 1; vol += (C[0][x + 1] - C[0][x]) * (C[1][y + 1] - C[1][y]) * (C[2][z + 1] - C[2][z]);
      }
      this.vol = vol / 1e9;
      function O(q) { return q[0] < 0 || q[1] < 0 || q[2] < 0 || q[0] >= n[0] || q[1] >= n[1] || q[2] >= n[2] ? 0 : occ[(q[0] * n[1] + q[1]) * n[2] + q[2]]; }
      var vung = [];
      for (var a = 0; a < 3; a++) {
        var w = UV(a), U = C[w[0]], V = C[w[1]], nu = U.length - 1, nv = V.length - 1;
        for (var i = 0; i < C[a].length; i++) {
          var c = C[a][i], ps = me.pat.filter(function (p) { return p.a === a && Math.abs(p.c - c) < EPS; }), K = {};
          for (var u = 0; u < nu; u++) for (var v = 0; v < nv; v++) {
            var q = [0, 0, 0]; q[w[0]] = u; q[w[1]] = v; q[a] = i - 1; var s0 = O(q); q[a] = i; var s1 = O(q), k = 0;
            if (s0 !== s1) k = s0 ? 1 : -1;
            else if (!s0) { var mu = (U[u] + U[u + 1]) / 2, mv = (V[v] + V[v + 1]) / 2; if (ps.some(function (p) { return p.to && mu > p.u0 && mu < p.u1 && mv > p.v0 && mv < p.v1; })) k = 2; }
            if (k) K[u + "," + v] = k;
          }
          var vach = function (du, pos, m) { // có nét vẽ chia mặt tại đây không
            return ps.some(function (p) { return du ? ((Math.abs(p.u0 - pos) < EPS || Math.abs(p.u1 - pos) < EPS) && m > p.v0 && m < p.v1) : ((Math.abs(p.v0 - pos) < EPS || Math.abs(p.v1 - pos) < EPS) && m > p.u0 && m < p.u1); });
          };
          var xet = {};
          for (var key in K) if (!xet[key]) {
            var R = { id: vung.length, a: a, c: c, k: K[key], s: K[key] === -1 ? -1 : 1, o: [], bien: [] }, st = [key]; xet[key] = 1;
            while (st.length) {
              var e = st.pop().split(","), eu = +e[0], ev = +e[1];
              R.o.push([U[eu], U[eu + 1], V[ev], V[ev + 1]]);
              [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (h) {
                var ku = eu + h[0], kv = ev + h[1], kk = ku + "," + kv, du = h[0] !== 0, pos = du ? U[eu + (h[0] > 0 ? 1 : 0)] : V[ev + (h[1] > 0 ? 1 : 0)], m = du ? (V[ev] + V[ev + 1]) / 2 : (U[eu] + U[eu + 1]) / 2;
                if (K[kk] === R.k && !vach(du, pos, m)) { if (!xet[kk]) { xet[kk] = 1; st.push(kk); } }
                else R.bien.push(du ? [pos, V[ev], pos, V[ev + 1]] : [U[eu], pos, U[eu + 1], pos]);
              });
            }
            R.u0 = Math.min.apply(0, R.o.map(function (o) { return o[0]; })); R.u1 = Math.max.apply(0, R.o.map(function (o) { return o[1]; }));
            R.v0 = Math.min.apply(0, R.o.map(function (o) { return o[2]; })); R.v1 = Math.max.apply(0, R.o.map(function (o) { return o[3]; }));
            R.dt = R.o.reduce(function (s, o) { return s + (o[1] - o[0]) * (o[3] - o[2]); }, 0);
            R.cn = Math.abs(R.dt - (R.u1 - R.u0) * (R.v1 - R.v0)) < 10;
            vung.push(R);
          }
        }
      }
      this.vung = vung; return this;
    },
    day: function (R, d) {
      var me = this, w = UV(R.a), s = R.s;
      var them = R.k === 2 || d > 0, D = d * s;
      R.o.forEach(function (o) {
        var b = [0, 0, 0, 0, 0, 0]; b[w[0] * 2] = o[0]; b[w[0] * 2 + 1] = o[1]; b[w[1] * 2] = o[2]; b[w[1] * 2 + 1] = o[3];
        b[R.a * 2] = Math.min(R.c, R.c + D); b[R.a * 2 + 1] = Math.max(R.c, R.c + D); me.ops.push({ c: them, b: b });
      });
      if (R.k === 2) this.pat.forEach(function (p) { if (p.a === R.a && Math.abs(p.c - R.c) < EPS && p.u0 < R.u1 && p.u1 > R.u0 && p.v0 < R.v1 && p.v1 > R.v0) p.to = false; });
    },
    /* bề dày nhỏ nhất phía sau mặt: Push/Pull vào trong không vượt quá mức này */
    day_max: function (R) {
      var me = this, w = UV(R.a), min = 1e9, L = this.C[R.a];
      R.o.forEach(function (o) {
        var p = [0, 0, 0]; p[w[0]] = (o[0] + o[1]) / 2; p[w[1]] = (o[2] + o[3]) / 2; var i = L.findIndex(function (v) { return Math.abs(v - R.c) < EPS; }), t = 0;
        while (true) { var j = R.s > 0 ? i - 1 : i; if (j < 0 || j >= L.length - 1) break; p[R.a] = (L[j] + L[j + 1]) / 2; if (!me.dac(p[0], p[1], p[2])) break; t += L[j + 1] - L[j]; i -= R.s; }
        min = Math.min(min, t);
      });
      return min;
    }
  };

  function diem(a, c, u, v) { var w = UV(a), p = [0, 0, 0]; p[a] = c; p[w[0]] = u; p[w[1]] = v; return p; }
  function tamGiac(a, c, o, s) {
    var A = diem(a, c, o[0], o[2]), B = diem(a, c, o[1], o[2]), D = diem(a, c, o[1], o[3]), E = diem(a, c, o[0], o[3]);
    var xuoi = (a === 1 ? -1 : 1) * s > 0; return xuoi ? [].concat(A, B, D, A, D, E) : [].concat(A, D, B, A, E, D);
  }
  function vien(a, c, u0, u1, v0, v1) { var A = diem(a, c, u0, v0), B = diem(a, c, u1, v0), D = diem(a, c, u1, v1), E = diem(a, c, u0, v1); return [].concat(A, B, B, D, D, E, E, A); }

  /* giao: {cv, vcb, tb, khiDoi(may, viec), khiCongCu(ten)} */
  function May(giao) {
    var me = this; this.g = giao; this.K = new Khoi().dung(); this.cu = "R"; this.lui = []; this.go = ""; this.viec = null; this.chonR = null; this.cuoi = null;
    this.V = new SU3D.View(giao.cv, {
      touch: "none", phimRieng: true, daiTruc: 40000,
      cheDo: function () { return me.cu === "H" ? "pan" : "xoay"; },
      xuong: function (x, y) { return me.xuong(x, y); }, re: function (x, y, e) { me.re(x, y, e); }, len: function (x, y) { me.len(x, y); }, huy: function () { me.huy(); }
    });
    this.V.dist = 22000; this.V.tam = [2000, 2500, 800]; this.V.pitch = 32; this.V.kieu = "shaded";
    this.capNhat();
  }
  May.prototype = {
    capNhat: function () {
      this.K.dung();
      var W = [.965, .96, .945], me = this, mat = [], net = [];
      this.K.vung.forEach(function (R) {
        var n = [0, 0, 0]; n[R.a] = R.s; var t = [], e = [];
        R.o.forEach(function (o) { t.push.apply(t, tamGiac(R.a, R.c, o, R.s)); if (R.k === 2) t.push.apply(t, tamGiac(R.a, R.c, o, -R.s)); });
        R.bien.forEach(function (b) { e.push.apply(e, diem(R.a, R.c, b[0], b[1]).concat(diem(R.a, R.c, b[2], b[3]))); });
        mat.push({ t: t, n: n, c: W, id: R.id }); net.push({ e: e, w: 1.4 });
      });
      this.V.dat(mat, net); this.phu();
    },
    vungTai: function (x, y) { var h = this.V.chon(x, y); return h ? { R: this.K.vung[h.id], p: h.p } : null; },
    matDat: function (x, y) { var r = this.V.tia(x, y); if (Math.abs(r.d[2]) < 1e-6) return null; var k = -r.o[2] / r.d[2]; return k > 0 ? [r.o[0] + r.d[0] * k, r.o[1] + r.d[1] * k, 0] : null; },
    giaoMat: function (x, y, a, c) { var r = this.V.tia(x, y); if (Math.abs(r.d[a]) < 1e-6) return null; var k = (c - r.o[a]) / r.d[a]; return [r.o[0] + r.d[0] * k, r.o[1] + r.d[1] * k, r.o[2] + r.d[2] * k]; },
    bat: function (v, truc) {
      var b = Math.round(v / 100) * 100, d = Math.abs(v - b) + 25;
      (this.K.C[truc] || []).forEach(function (q) { if (Math.abs(q - v) < d) { b = q; d = Math.abs(q - v); } });
      return b;
    },
    congCu: function (c) { this.huy(); this.cu = c; this.chonR = c === " " ? this.chonR : null; if (this.g.khiCongCu) this.g.khiCongCu(c); this.vcb(); this.phu(); },
    huy: function () { this.viec = null; this.go = ""; this.re0 = null; this.vcb(); this.phu(); },
    tb: function (s) { if (this.g.tb) this.g.tb(s); },
    vcb: function (s) {
      var nh = { R: "Dimensions", P: "Distance", F: "Distance" }[this.cu] || "Measurements";
      this.g.vcb(nh, this.go || (s == null ? "" : s), !!this.go);
    },
    xuong: function (x, y) {
      if (this.cu === "O" || this.cu === "H") return false;
      this.keo = [x, y]; this.moiBat = false;
      if (this.viec) return true;
      var h = this.vungTai(x, y);
      if (this.cu === " ") { this.chonR = h ? h.R.id : null; this.phu(); this.tb(h ? "Face: " + (h.R.dt / 1e6).toFixed(2).replace(".", ",") + " m²" + (h.R.cn ? " (" + so(h.R.u1 - h.R.u0) + " × " + so(h.R.v1 - h.R.v0) + ")" : "") : "Chưa chọn gì. Bấm vào một mặt."); return !!h; }
      if (this.cu === "R") {
        var a = 2, c = 0, p, s = 1; if (h) { a = h.R.a; c = h.R.c; p = h.p; s = h.R.k === 2 ? 1 : h.R.s; } else p = this.matDat(x, y);
        if (!p) { this.tb("Bấm xuống mặt đất hoặc lên một mặt."); return true; }
        var w = UV(a); this.viec = { a: a, c: c, to: !h || h.R.k === 2, u: this.bat(p[w[0]], w[0]), v: this.bat(p[w[1]], w[1]), s: s };
        this.viec.u1 = this.viec.u; this.viec.v1 = this.viec.v; this.moiBat = true;
        this.tb("Kéo hoặc bấm góc đối diện. Có thể gõ 4000,5000 rồi Enter."); this.phu(); return true;
      }
      if (!h) { this.tb(this.cu === "P" ? "Push/Pull cần một mặt. Rê chuột lên mặt cho nó sáng lên rồi bấm." : "Offset cần một mặt. Bấm vào mặt."); return true; }
      if (this.cu === "F" && !h.R.cn) { this.tb("Bản mini chỉ Offset được mặt chữ nhật. SketchUp thật thì Offset được mọi hình."); return true; }
      this.viec = { R: h.R, p: h.p, d: 0 }; this.moiBat = true;
      this.tb(this.cu === "P" ? "Kéo mặt lên hoặc đẩy vào. Gõ số rồi Enter để chính xác." : "Kéo vào trong mặt. Gõ số rồi Enter."); this.phu(); return true;
    },
    re: function (x, y) {
      var v = this.viec; this.chuot = [x, y];
      if (!v) { var h = (this.cu === "P" || this.cu === "F") ? this.vungTai(x, y) : null, id = h ? h.R.id : null; if (id !== this.re0) { this.re0 = id; this.phu(); } return; }
      if (this.cu === "R") {
        var p = this.giaoMat(x, y, v.a, v.c); if (!p) return; var w = UV(v.a);
        v.u1 = this.bat(p[w[0]], w[0]); v.v1 = this.bat(p[w[1]], w[1]);
        if (v.a !== 2 && v.c !== null) v.v1 = Math.max(0, v.v1);
        this.vcb(so(Math.abs(v.u1 - v.u)) + "; " + so(Math.abs(v.v1 - v.v)));
      } else if (this.cu === "P") {
        var r = this.V.tia(x, y), n = [0, 0, 0]; n[v.R.a] = v.R.s; var b = r.d[0] * n[0] + r.d[1] * n[1] + r.d[2] * n[2], m = 1 - b * b; if (m < 1e-4) return;
        var o = [v.p[0] - r.o[0], v.p[1] - r.o[1], v.p[2] - r.o[2]], od = o[0] * r.d[0] + o[1] * r.d[1] + o[2] * r.d[2], on = o[0] * n[0] + o[1] * n[1] + o[2] * n[2], t = (b * od - on) / m;
        v.d = (this.bat(v.R.c + t * v.R.s, v.R.a) - v.R.c) * v.R.s; if (v.R.k !== 2) v.d = Math.max(v.d, -this.K.day_max(v.R));
        this.vcb(so(Math.abs(v.d)));
      } else {
        var q = this.giaoMat(x, y, v.R.a, v.R.c); if (!q) return; var z = UV(v.R.a), R = v.R, d = Math.min(q[z[0]] - R.u0, R.u1 - q[z[0]], q[z[1]] - R.v0, R.v1 - q[z[1]]);
        v.d = Math.max(0, Math.min(Math.round(d / 50) * 50, Math.min(R.u1 - R.u0, R.v1 - R.v0) / 2 - 50)); this.vcb(so(v.d));
      }
      this.phu();
    },
    len: function (x, y) {
      if (!this.viec) return; var xa = Math.hypot(x - this.keo[0], y - this.keo[1]) > 7;
      if (this.moiBat && !xa) return;           // bấm – thả – rê – bấm, như SketchUp
      this.re(x, y); this.chot();
    },
    chot: function () {
      var v = this.viec; if (!v) return;
      if (this.cu === "R") { var du = v.u1 - v.u, dv = v.v1 - v.v; if (Math.abs(du) < 1 || Math.abs(dv) < 1) return; this.lam("R", { a: v.a, c: v.c, to: v.to, u: v.u, v: v.v, du: du, dv: dv }); }
      else { if (!v.d) return; this.lam(this.cu, { R: v.R, d: v.d }); }
    },
    lam: function (loai, t) {
      this.lui.push(this.K.chup()); if (this.lui.length > 60) this.lui.shift();
      if (loai === "R") { this.K.pat.push({ a: t.a, c: t.c, to: t.to, u0: Math.min(t.u, t.u + t.du), u1: Math.max(t.u, t.u + t.du), v0: Math.min(t.v, t.v + t.dv), v1: Math.max(t.v, t.v + t.dv) }); }
      else if (loai === "P") this.K.day(t.R, t.d);
      else { var R = t.R; this.K.pat.push({ a: R.a, c: R.c, to: R.k === 2, u0: R.u0 + t.d, u1: R.u1 - t.d, v0: R.v0 + t.d, v1: R.v1 - t.d }); }
      this.cuoi = { loai: loai, t: t }; this.viec = null; this.go = ""; this.re0 = null; this.capNhat();
      this.vcb(loai === "R" ? so(Math.abs(t.du)) + "; " + so(Math.abs(t.dv)) : so(Math.abs(t.d)));
      this.tb({ R: "Đã vẽ mặt chữ nhật. Gõ số khác rồi Enter nếu muốn sửa kích thước ngay.", P: "Đã Push/Pull. Gõ số khác rồi Enter nếu muốn sửa.", F: "Đã Offset." }[loai]);
      if (this.g.khiDoi) this.g.khiDoi(this, loai);
    },
    undo: function () { if (this.viec) { this.huy(); return; } if (!this.lui.length) { this.tb("Không còn gì để hoàn tác."); return; } this.K.nap(this.lui.pop()); this.cuoi = null; this.chonR = null; this.capNhat(); this.vcb(); this.tb("Đã hoàn tác một bước."); if (this.g.khiDoi) this.g.khiDoi(this, "undo"); },
    xoaHet: function () { this.lui.push(this.K.chup()); this.K.nap("[[],[]]"); this.cuoi = null; this.viec = null; this.chonR = null; this.capNhat(); this.vcb(); if (this.g.khiDoi) this.g.khiDoi(this, "xoa"); },
    nhapSo: function (chu) {
      chu = String(chu).trim(); if (!chu) return; var he = /cm/i.test(chu) ? 10 : /[\d\s]m$/i.test(chu) && !/mm/i.test(chu) ? 1000 : 1;
      var cap = this.cu === "R" ? chu.split(/[;,x×\s]+/i).filter(function (s) { return /\d/.test(s); }) : [chu.replace(",", ".")];
      var s = cap.map(function (q) { return parseFloat(q) * he; }); this.go = "";
      if (this.cu === "R") {
        if (s.length < 2 || !(s[0] > 0 && s[1] > 0) || Math.max(s[0], s[1]) > 100000) { this.tb("Rectangle cần hai số dương, ví dụ 4000,5000"); this.vcb(); return; }
        var v = this.viec, L = this.cuoi;
        if (v) { this.lam("R", { a: v.a, c: v.c, to: v.to, u: v.u, v: v.v, du: s[0] * (v.u1 < v.u ? -1 : 1), dv: s[1] * (v.v1 < v.v ? -1 : 1) }); }
        else if (L && L.loai === "R") { var t = Object.assign({}, L.t); t.du = s[0] * Math.sign(t.du); t.dv = s[1] * Math.sign(t.dv); this.K.nap(this.lui.pop()); this.lam("R", t); }
        else this.tb("Bấm điểm đầu của hình chữ nhật trước, rồi gõ số.");
      } else if (this.cu === "P" || this.cu === "F") {
        var d = s[0]; if (!isFinite(d) || !d || Math.abs(d) > 100000) { this.tb("Gõ một số khác 0, ví dụ 3300"); this.vcb(); return; }
        var w = this.viec, c = this.cuoi, R, dau;
        if (w) { R = w.R; dau = w.d < 0 ? -1 : 1; } else if (c && c.loai === this.cu) { R = c.t.R; dau = Math.sign(c.t.d); this.K.nap(this.lui.pop()); this.K.dung(); } else { this.tb("Bấm vào một mặt trước, rồi gõ số."); this.vcb(); return; }
        d *= dau;
        if (this.cu === "P" && R.k !== 2) { var mx = this.K.day_max(R); if (d < -mx) { this.tb("Mặt này chỉ đẩy vào được tối đa " + so(mx) + "."); d = -mx; } }
        if (this.cu === "F" && (d < 0 || d * 2 >= Math.min(R.u1 - R.u0, R.v1 - R.v0))) { this.tb("Khoảng Offset quá lớn so với mặt."); this.huy(); this.capNhat(); return; }
        this.lam(this.cu, { R: R, d: d });
      } else this.tb("Chọn công cụ R, P hoặc F rồi mới gõ số.");
    },
    phim: function (e) {
      if (e.ctrlKey || e.metaKey) { if (e.key.toLowerCase() === "z") { this.undo(); return true; } return false; }
      if (e.altKey) return false; var k = e.key;
      if (/^[0-9.,;]$/.test(k)) { this.go += k; this.vcb(); return true; }
      if (k === "Backspace" && this.go) { this.go = this.go.slice(0, -1); this.vcb(); return true; }
      if (k === "Enter") { if (this.go) { this.nhapSo(this.go); return true; } return false; }
      if (k === "Escape") { this.huy(); this.tb("Đã huỷ thao tác."); return true; }
      if (e.shiftKey && k.toLowerCase() === "z") { this.V.vua(); return true; }
      k = k === " " ? " " : k.toUpperCase();
      if ("RPFOH ".indexOf(k) >= 0 && k.length === 1) { this.congCu(k); return true; }
      return false;
    },
    phu: function () {
      if (!this.V) return; var mat = [], net = [], D = [.84, .23, .2], me = this, v = this.viec;
      function sang(id, c) { var R = me.K.vung[id]; if (!R) return; var t = []; R.o.forEach(function (o) { t.push.apply(t, tamGiac(R.a, R.c, o, R.s)); }); mat.push({ t: t, n: [0, 0, 1], c: c }); }
      if (!v && this.re0 != null) sang(this.re0, [.2, .42, .95, .28]);
      if (this.chonR != null && this.cu === " ") sang(this.chonR, [.2, .42, .95, .4]);
      if (v && this.cu === "R" && (v.u1 !== v.u || v.v1 !== v.v)) {
        var o = [Math.min(v.u, v.u1), Math.max(v.u, v.u1), Math.min(v.v, v.v1), Math.max(v.v, v.v1)];
        mat.push({ t: tamGiac(v.a, v.c, o, 1).concat(tamGiac(v.a, v.c, o, -1)), n: [0, 0, 1], c: D.concat(.18) }); net.push({ e: vien(v.a, v.c, o[0], o[1], o[2], o[3]), c: D, w: 2 });
      } else if (v && v.R) {
        sang(v.R.id, [.2, .42, .95, .25]); var R = v.R;
        if (this.cu === "P" && v.d) {
          var c1 = R.c + v.d * R.s, e = [];
          R.bien.forEach(function (b) { var A = diem(R.a, c1, b[0], b[1]), B = diem(R.a, c1, b[2], b[3]), A0 = diem(R.a, R.c, b[0], b[1]); e.push.apply(e, A.concat(B, A0, A)); });
          var t = []; R.o.forEach(function (q) { t.push.apply(t, tamGiac(R.a, c1, q, 1).concat(tamGiac(R.a, c1, q, -1))); });
          mat.push({ t: t, n: [0, 0, 1], c: D.concat(.2) }); net.push({ e: e, c: D, w: 2 });
        }
        if (this.cu === "F" && v.d) net.push({ e: vien(R.a, R.c, R.u0 + v.d, R.u1 - v.d, R.v0 + v.d, R.v1 - v.d), c: D, w: 2 });
      }
      this.V.datPhu(mat, net);
    }
  };
  window.SU_MINI = { May: May, Khoi: Khoi, UV: UV };
})();
