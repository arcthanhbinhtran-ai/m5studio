/* SU3D - khung nhìn 3D kiểu SketchUp, tự viết bằng WebGL, không cần thư viện ngoài.
   Toạ độ mm, trục Z hướng lên như SketchUp. */
(function () {
  "use strict";
  var VS = "attribute vec3 p,n;attribute vec4 c;attribute float k;uniform mat4 M;varying vec3 vp,vn;varying vec4 vc;varying float vk;" +
    "void main(){vp=p;vn=n;vc=c;vk=k;gl_Position=M*vec4(p,1.);}";
  var FS = "precision highp float;varying vec3 vp,vn;varying vec4 vc;varying float vk;uniform float S;uniform vec4 C;uniform float Con;" +
    "float ln(float v,float s,float w){float f=mod(v,s);return step(f,w);}" +
    "void main(){if(Con>.5&&dot(C.xyz,vp)>C.w)discard;vec3 n=normalize(vn);bool bk=!gl_FrontFacing;if(bk)n=-n;" +
    "float l=.72+.28*dot(n,normalize(vec3(.35,-.55,.75)));vec3 c=vc.rgb;float a=vc.a;" +
    "if(S==2.){c=bk?vec3(.6,.66,.72):vec3(.97);}" +
    "else if(S==4.){c=vec3(.97);l=1.;}" +
    "else if(S==0.){" +
      "if(vk==1.&&abs(n.z)<.5)c*=1.-.22*ln(vp.z,220.,18.);" +
      "if(vk==2.){float r=floor(vp.z/190.);c*=1.-.45*max(ln(vp.z,190.,22.),ln(vp.y+r*150.,300.,18.));c*=1.+.18*fract(sin(r*12.9+floor((vp.y+r*150.)/300.)*78.2)*437.);}" +
      "if(vk==3.){float r=floor(vp.z/130.);float u=abs(n.x)>.5?vp.y:vp.x;c*=1.-.28*max(ln(vp.z,130.,14.),ln(u+r*120.,240.,14.));}}" +
    "if(S==3.){a=.32;c=mix(c,vec3(.8,.86,.9),.6);}" +
    "gl_FragColor=vec4(c*l*a,a);}";
  var VE = "attribute vec3 a,b;attribute vec3 q;attribute vec4 c;uniform mat4 M;uniform vec2 R;uniform float B;varying vec4 vc;varying vec3 vp;" +
    "void main(){vec4 A=M*vec4(a,1.),D=M*vec4(b,1.);float e=1e-2;if(A.w<e&&D.w>e){A=mix(D,A,(D.w-e)/(D.w-A.w));}else if(D.w<e&&A.w>e){D=mix(A,D,(A.w-e)/(A.w-D.w));}" +
    "vec2 s=(D.xy/D.w-A.xy/A.w)*R;float L=length(s);s=L>0.?s/L:vec2(1.,0.);vec4 P=q.x<.5?A:D;P.xy+=(vec2(-s.y,s.x)*q.y+s*(q.x*2.-1.)*.5)*q.z/R*P.w;P.z-=B*P.w;vc=c;vp=q.x<.5?a:b;gl_Position=P;}";
  var FE = "precision highp float;varying vec4 vc;varying vec3 vp;uniform vec4 C;uniform float Con;void main(){if(Con>.5&&dot(C.xyz,vp)>C.w+1.)discard;gl_FragColor=vec4(vc.rgb*vc.a,vc.a);}";

  function prog(gl, v, f) {
    var p = gl.createProgram();
    [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].forEach(function (x) {
      var s = gl.createShader(x[0]); gl.shaderSource(s, x[1]); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      gl.attachShader(p, s);
    });
    gl.linkProgram(p);
    return p;
  }
  function mul(a, b) {
    var o = new Float64Array(16);
    for (var c = 0; c < 4; c++) for (var r = 0; r < 4; r++) for (var k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
    return o;
  }
  function inv(m) {
    var a = [], i, j, k;
    for (i = 0; i < 4; i++) { a[i] = []; for (j = 0; j < 4; j++) { a[i][j] = m[j * 4 + i]; a[i][j + 4] = i === j ? 1 : 0; } }
    for (i = 0; i < 4; i++) {
      var p = i; for (j = i + 1; j < 4; j++) if (Math.abs(a[j][i]) > Math.abs(a[p][i])) p = j;
      var t = a[i]; a[i] = a[p]; a[p] = t;
      var d = a[i][i]; for (k = 0; k < 8; k++) a[i][k] /= d;
      for (j = 0; j < 4; j++) if (j !== i) { var f = a[j][i]; for (k = 0; k < 8; k++) a[j][k] -= f * a[i][k]; }
    }
    var o = new Float64Array(16);
    for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) o[j * 4 + i] = a[i][j + 4];
    return o;
  }
  function ap(m, p) {
    var w = m[3] * p[0] + m[7] * p[1] + m[11] * p[2] + m[15];
    return [(m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12]) / w, (m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13]) / w, (m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]) / w];
  }
  var KIEU = { texture: 0, shaded: 1, mono: 2, xray: 3, hidden: 4 };
  var RAD = Math.PI / 180;

  /* opt: truc (vẽ trục), choDung(e,x,y) trả true nếu công cụ nhận sự kiện, touch */
  function View(cv, opt) {
    var me = this; opt = opt || {};
    this.cv = cv; this.opt = opt;
    this.yaw = -55; this.pitch = 28; this.dist = 14000; this.tam = [2000, 2500, 1500]; this.cam = "persp"; this.kieu = "texture"; this.cat = null;
    this.mat = []; this.net = []; this.phu = { mat: [], net: [] };
    var gl = this.gl = cv.getContext("webgl", { antialias: true, alpha: false, preserveDrawingBuffer: !!opt.giuAnh });
    if (!gl) { this.hong = true; return; }
    this._khoiTao();
    cv.addEventListener("webglcontextlost", function (e) { e.preventDefault(); });
    cv.addEventListener("webglcontextrestored", function () { me._khoiTao(); me._nap(); me.ve(); });
    cv.tabIndex = 0;
    cv.style.touchAction = opt.touch || "pan-y";
    new ResizeObserver(function () { me.ve(); }).observe(cv);
    this._dieuKhien();
  }
  View.prototype = {
    _khoiTao: function () {
      var gl = this.gl;
      this.P = prog(gl, VS, FS); this.E = prog(gl, VE, FE);
      this.bf = gl.createBuffer(); this.be = gl.createBuffer(); this.bpf = gl.createBuffer(); this.bpe = gl.createBuffer();
    },
    /* mat: [{t:[x,y,z..], n:[..] hoặc nn:[..mỗi đỉnh], c:[r,g,b,(a)], k:hoạ tiết, id}], net: [{e:[x1,y1,z1,x2..], c, w}] */
    dat: function (mat, net) { this.mat = mat; this.net = net; this._nap(); this.ve(); },
    datPhu: function (mat, net) { this.phu = { mat: mat || [], net: net || [] }; this._nap(true); this.ve(); },
    _nap: function (chiPhu) {
      if (this.hong) return;
      var gl = this.gl;
      function fa(ds) {
        var n = 0; ds.forEach(function (f) { n += f.t.length / 3; });
        var a = new Float32Array(n * 11), o = 0;
        ds.forEach(function (f) {
          for (var i = 0; i < f.t.length; i += 3) {
            var nn = f.nn ? [f.nn[i], f.nn[i + 1], f.nn[i + 2]] : f.n;
            a[o++] = f.t[i]; a[o++] = f.t[i + 1]; a[o++] = f.t[i + 2]; a[o++] = nn[0]; a[o++] = nn[1]; a[o++] = nn[2];
            a[o++] = f.c[0]; a[o++] = f.c[1]; a[o++] = f.c[2]; a[o++] = f.c[3] == null ? 1 : f.c[3]; a[o++] = f.k || 0;
          }
        });
        return a;
      }
      function ed(ds) {
        var n = 0; ds.forEach(function (f) { n += f.e.length / 6; });
        var a = new Float32Array(n * 6 * 13), o = 0, G = [[0, -1], [0, 1], [1, 1], [0, -1], [1, 1], [1, -1]];
        var dpr = Math.min(window.devicePixelRatio || 1, 2);
        ds.forEach(function (f) {
          var c = f.c || [.1, .1, .1], w = (f.w || 1.2) * dpr;
          for (var i = 0; i < f.e.length; i += 6) for (var g = 0; g < 6; g++) {
            for (var j = 0; j < 6; j++) a[o++] = f.e[i + j];
            a[o++] = G[g][0]; a[o++] = G[g][1]; a[o++] = w; a[o++] = c[0]; a[o++] = c[1]; a[o++] = c[2]; a[o++] = c[3] == null ? 1 : c[3];
          }
        });
        return a;
      }
      var d;
      if (!chiPhu) {
        d = fa(this.mat); gl.bindBuffer(gl.ARRAY_BUFFER, this.bf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); this.nf = d.length / 11;
        var net = this.net;
        if (this.opt.truc !== false) {
          var L = this.opt.daiTruc || 60000;
          net = net.concat([{ e: [0, 0, 0, L, 0, 0], c: [.84, .1, .1], w: 1 }, { e: [0, 0, 0, 0, L, 0], c: [.1, .6, .2], w: 1 }, { e: [0, 0, 0, 0, 0, L], c: [.15, .3, .9], w: 1 }]);
        }
        d = ed(net); gl.bindBuffer(gl.ARRAY_BUFFER, this.be); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); this.ne = d.length / 13;
      }
      d = fa(this.phu.mat); gl.bindBuffer(gl.ARRAY_BUFFER, this.bpf); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); this.npf = d.length / 11;
      d = ed(this.phu.net); gl.bindBuffer(gl.ARRAY_BUFFER, this.bpe); gl.bufferData(gl.ARRAY_BUFFER, d, gl.DYNAMIC_DRAW); this.npe = d.length / 13;
    },
    huong: function () {
      var y = this.yaw * RAD, p = this.pitch * RAD, cp = Math.cos(p), sp = Math.sin(p), cy = Math.cos(y), sy = Math.sin(y);
      return { b: [cp * cy, cp * sy, sp], r: [-sy, cy, 0], u: [-sp * cy, -sp * sy, cp] };
    },
    maTran: function () {
      var w = this.cv.clientWidth || 1, h = this.cv.clientHeight || 1, as = w / h, D = this.dist, t = this.tam;
      var o = this.huong(), b = o.b, r = o.r, u = o.u, f = 1 / Math.tan(16 * RAD), s = 0;
      if (as < 1) f *= as;
      var eye = [t[0] + b[0] * D, t[1] + b[1] * D, t[2] + b[2] * D];
      if (this.cam === "2p" && Math.abs(this.pitch) < 80) {
        var y = this.yaw * RAD; b = [Math.cos(y), Math.sin(y), 0]; u = [0, 0, 1];
        s = f * (t[2] - eye[2]) / (D * Math.cos(this.pitch * RAD));
      }
      var dot = function (a, c) { return a[0] * c[0] + a[1] * c[1] + a[2] * c[2]; };
      var V = [r[0], u[0], b[0], 0, r[1], u[1], b[1], 0, r[2], u[2], b[2], 0, -dot(r, eye), -dot(u, eye), -dot(b, eye), 1];
      var P, n = D / 60, fa = D * 6 + 40000;
      if (this.cam === "ortho") { var k = f / D; n = -fa; P = [k / as, 0, 0, 0, 0, k, 0, 0, 0, 0, -2 / (fa - n), 0, 0, 0, -(fa + n) / (fa - n), 1]; }
      else P = [f / as, 0, 0, 0, 0, f, 0, 0, 0, s, -(fa + n) / (fa - n), -1, 0, 0, -2 * fa * n / (fa - n), 0];
      return mul(P, V);
    },
    ve: function () {
      var me = this; if (this._cho || this.hong) return;
      this._cho = true;
      requestAnimationFrame(function () { me._cho = false; me._ve(); });
    },
    _ve: function () {
      var gl = this.gl, cv = this.cv, dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = Math.round(cv.clientWidth * dpr), h = Math.round(cv.clientHeight * dpr);
      if (!w || !h) return;
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      gl.viewport(0, 0, w, h);
      var bg = this.opt.nen || [.796, .8, .784]; gl.clearColor(bg[0], bg[1], bg[2], 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      var M = new Float32Array(this.M = this.maTran()), xr = this.kieu === "xray", me = this;
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      function mat(buf, n, S) {
        if (!n) return; gl.useProgram(me.P); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        [["p", 3, 0], ["n", 3, 12], ["c", 4, 24], ["k", 1, 40]].forEach(function (x) { var l = gl.getAttribLocation(me.P, x[0]); if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, x[1], gl.FLOAT, false, 44, x[2]); } });
        gl.uniformMatrix4fv(gl.getUniformLocation(me.P, "M"), false, M); gl.uniform1f(gl.getUniformLocation(me.P, "S"), S);
        gl.uniform1f(gl.getUniformLocation(me.P, "Con"), me.cat ? 1 : 0); gl.uniform4fv(gl.getUniformLocation(me.P, "C"), me.cat || [0, 0, 0, 0]);
        gl.drawArrays(gl.TRIANGLES, 0, n);
      }
      function net(buf, n, bias) {
        if (!n) return; gl.useProgram(me.E); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        [["a", 3, 0], ["b", 3, 12], ["q", 3, 24], ["c", 4, 36]].forEach(function (x) { var l = gl.getAttribLocation(me.E, x[0]); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, x[1], gl.FLOAT, false, 52, x[2]); });
        gl.uniformMatrix4fv(gl.getUniformLocation(me.E, "M"), false, M); gl.uniform2f(gl.getUniformLocation(me.E, "R"), w, h); gl.uniform1f(gl.getUniformLocation(me.E, "B"), bias);
        gl.uniform1f(gl.getUniformLocation(me.E, "Con"), me.cat ? 1 : 0); gl.uniform4fv(gl.getUniformLocation(me.E, "C"), me.cat || [0, 0, 0, 0]);
        gl.drawArrays(gl.TRIANGLES, 0, n);
      }
      var bias = this.cam === "ortho" ? .0002 : .00022;
      if (xr) gl.disable(gl.DEPTH_TEST); else gl.enable(gl.DEPTH_TEST);
      gl.depthFunc(gl.LEQUAL);
      mat(this.bf, this.nf, KIEU[this.kieu]); net(this.be, this.ne, bias);
      gl.depthMask(false); gl.disable(gl.DEPTH_TEST); mat(this.bpf, this.npf, 1); net(this.bpe, this.npe, 0); gl.depthMask(true);
      if (this.sauVe) this.sauVe();
    },
    chieu: function (p) { var q = ap(this.maTran(), p); return [(q[0] + 1) / 2 * this.cv.clientWidth, (1 - q[1]) / 2 * this.cv.clientHeight]; },
    tia: function (x, y) {
      var I = inv(this.maTran()), X = x / this.cv.clientWidth * 2 - 1, Y = 1 - y / this.cv.clientHeight * 2;
      var a = ap(I, [X, Y, -1]), b = ap(I, [X, Y, 1]), d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(d[0], d[1], d[2]);
      return { o: a, d: [d[0] / L, d[1] / L, d[2] / L] };
    },
    chon: function (x, y) {
      var R = this.tia(x, y), o = R.o, d = R.d, kq = null;
      this.mat.forEach(function (f) {
        var t = f.t;
        for (var i = 0; i < t.length; i += 9) {
          var e1 = [t[i + 3] - t[i], t[i + 4] - t[i + 1], t[i + 5] - t[i + 2]], e2 = [t[i + 6] - t[i], t[i + 7] - t[i + 1], t[i + 8] - t[i + 2]];
          var p = [d[1] * e2[2] - d[2] * e2[1], d[2] * e2[0] - d[0] * e2[2], d[0] * e2[1] - d[1] * e2[0]], det = e1[0] * p[0] + e1[1] * p[1] + e1[2] * p[2];
          if (Math.abs(det) < 1e-9) continue;
          var s = [o[0] - t[i], o[1] - t[i + 1], o[2] - t[i + 2]], u = (s[0] * p[0] + s[1] * p[1] + s[2] * p[2]) / det; if (u < -1e-6 || u > 1 + 1e-6) continue;
          var q = [s[1] * e1[2] - s[2] * e1[1], s[2] * e1[0] - s[0] * e1[2], s[0] * e1[1] - s[1] * e1[0]], v = (d[0] * q[0] + d[1] * q[1] + d[2] * q[2]) / det; if (v < -1e-6 || u + v > 1 + 1e-6) continue;
          var k = (e2[0] * q[0] + e2[1] * q[1] + e2[2] * q[2]) / det;
          if (k > 0 && (!kq || k < kq.k)) kq = { k: k, f: f, id: f.id, p: [o[0] + d[0] * k, o[1] + d[1] * k, o[2] + d[2] * k] };
        }
      });
      return kq;
    },
    /* Zoom Extents */
    vua: function (nhay, le) {
      var lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9], co = false;
      function q(t) { for (var i = 0; i < t.length; i++) { co = true; lo[i % 3] = Math.min(lo[i % 3], t[i]); hi[i % 3] = Math.max(hi[i % 3], t[i]); } }
      this.mat.forEach(function (f) { q(f.t); }); this.net.forEach(function (f) { q(f.e); });
      if (!co) { lo = [0, 0, 0]; hi = [5000, 5000, 2500]; }
      var R = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2;
      this.den({ tam: [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], dist: Math.max(1500, R / Math.sin(16 * RAD) * (le || 1)) }, nhay);
    },
    /* chuyển camera mượt */
    den: function (dich, nhay) {
      var me = this, a = { yaw: this.yaw, pitch: this.pitch, dist: this.dist, tam: this.tam.slice() }, t0 = performance.now();
      if (dich.yaw != null) { var dy = ((dich.yaw - a.yaw) % 360 + 540) % 360 - 180; dich.yaw = a.yaw + dy; }
      var ma = this._ma = (this._ma || 0) + 1;
      if (nhay || window.matchMedia("(prefers-reduced-motion:reduce)").matches) { for (var k in dich) this[k] = dich[k]; this.ve(); return; }
      (function b(t) {
        if (ma !== me._ma) return;
        var s = Math.max(0, Math.min(1, (t - t0) / 380)); var e = 1 - Math.pow(1 - s, 3);
        ["yaw", "pitch", "dist"].forEach(function (k) { if (dich[k] != null) me[k] = a[k] + (dich[k] - a[k]) * e; });
        if (dich.tam) me.tam = a.tam.map(function (v, i) { return v + (dich.tam[i] - v) * e; });
        me.ve(); if (s < 1) requestAnimationFrame(b);
      })(t0);
    },
    _dieuKhien: function () {
      var me = this, cv = this.cv, ds = {}, kieu = null, tr = null, nhip = null;
      function xy(e) { var r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
      function xoay(dx, dy) { me._ma = (me._ma || 0) + 1; me.yaw -= dx * .4; me.pitch = Math.max(-20, Math.min(90, me.pitch + dy * .4)); me.ve(); if (me.opt.khiXoay) me.opt.khiXoay(); }
      function pan(dx, dy) { me._ma = (me._ma || 0) + 1; var o = me.huong(), k = me.dist * Math.tan(16 * RAD) * 2 / cv.clientHeight / Math.min(1, cv.clientWidth / cv.clientHeight); me.tam = me.tam.map(function (v, i) { return v - o.r[i] * dx * k + o.u[i] * dy * k; }); me.ve(); }
      this.xoay = xoay; this.pan = pan;
      cv.addEventListener("contextmenu", function (e) { e.preventDefault(); });
      cv.addEventListener("pointerdown", function (e) {
        cv.focus({ preventScroll: true }); ds[e.pointerId] = xy(e); tr = xy(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {}
        var n = Object.keys(ds).length;
        if (n === 2) { if (kieu === "cu" && me.opt.huy) me.opt.huy(); kieu = "hai"; nhip = null; return; }
        if (e.button === 1 || e.button === 2) { e.preventDefault(); kieu = e.shiftKey ? "pan" : "xoay"; return; }
        kieu = me.opt.xuong && me.opt.xuong(tr[0], tr[1], e) ? "cu" : (me.opt.cheDo && me.opt.cheDo() === "pan" ? "pan" : "xoay");
      });
      cv.addEventListener("pointermove", function (e) {
        var p = xy(e);
        if (!ds[e.pointerId]) { if (me.opt.re) me.opt.re(p[0], p[1], e); return; }
        ds[e.pointerId] = p;
        if (kieu === "hai") {
          var k = Object.keys(ds); if (k.length < 2) return; var a = ds[k[0]], b = ds[k[1]], d = Math.hypot(a[0] - b[0], a[1] - b[1]), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
          if (nhip) { me.dist = Math.max(800, Math.min(400000, me.dist * nhip.d / d)); xoay(m[0] - nhip.m[0], m[1] - nhip.m[1]); }
          nhip = { d: d, m: m }; return;
        }
        if (kieu === "cu") { if (me.opt.re) me.opt.re(p[0], p[1], e); }
        else if (kieu === "xoay") xoay(p[0] - tr[0], p[1] - tr[1]);
        else if (kieu === "pan") pan(p[0] - tr[0], p[1] - tr[1]);
        tr = p;
      });
      function len(e) {
        if (!ds[e.pointerId]) return; var p = xy(e); delete ds[e.pointerId];
        if (kieu === "cu" && e.type === "pointerup" && me.opt.len) me.opt.len(p[0], p[1], e);
        if (!Object.keys(ds).length) kieu = null;
      }
      cv.addEventListener("pointerup", len); cv.addEventListener("pointercancel", len);
      cv.addEventListener("wheel", function (e) {
        if (document.activeElement !== cv && !e.ctrlKey) return;   // chưa bấm vào khung thì vẫn cuộn trang
        e.preventDefault(); me._ma = (me._ma || 0) + 1; me.dist = Math.max(800, Math.min(400000, me.dist * Math.exp(e.deltaY * .0012))); me.ve();
      }, { passive: false });
      if (!this.opt.phimRieng) cv.addEventListener("keydown", function (e) {
        var d = { ArrowLeft: [-20, 0], ArrowRight: [20, 0], ArrowUp: [0, -20], ArrowDown: [0, 20] }[e.key];
        if (d) { e.preventDefault(); xoay(d[0], d[1]); }
      });
    }
  };
  window.SU3D = { View: View };
})();
