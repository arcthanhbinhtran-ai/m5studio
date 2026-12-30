/* Logic trang Học SketchUp: tiến độ, 9 bài tương tác. Cần su3d.js, su-mini.js, data/hoc-su-mau.js */
(function () {
  "use strict";
  var $ = function (s, g) { return (g || document).querySelector(s); }, $$ = function (s, g) { return Array.prototype.slice.call((g || document).querySelectorAll(s)); };
  var MAU = window.M5_SU_MAU, View = SU3D.View;

  /* ---------- Tiến độ ---------- */
  var KHOA = "m5-hoc-sketchup", luu = {};
  try { luu = JSON.parse(localStorage.getItem(KHOA)) || {}; } catch (e) {}
  function ghi() { try { localStorage.setItem(KHOA, JSON.stringify(luu)); } catch (e) {} }
  function xong(id, bo) { if (bo) delete luu[id]; else if (luu[id]) return; else luu[id] = 1; ghi(); veTienDo(); }
  function veTienDo() {
    var ds = $$("[data-nv]"), n = 0;
    ds.forEach(function (x) { var ok = !!luu[x.dataset.nv]; if (ok) n++; if (x.type === "checkbox") x.checked = ok; else x.classList.toggle("xong", ok); });
    $$(".nv").forEach(function (o) { var t = false; $$("li", o).forEach(function (l) { var la = !t && !luu[l.dataset.nv]; l.classList.toggle("toi", la); if (la) t = true; }); });
    $("#tdSo").textContent = n + "/" + ds.length; $("#tdThanh").style.width = (n / ds.length * 100) + "%";
    $$(".bai").forEach(function (b) { var a = $$("[data-nv]", b), d = a.filter(function (x) { return luu[x.dataset.nv]; }).length, l = $('#dsBai a[href="#' + b.id + '"]'); if (l) { $("small", l).textContent = d + "/" + a.length; l.classList.toggle("du", d === a.length); } });
  }
  function tb(el, s, sai) { el = typeof el === "string" ? $(el) : el; el.textContent = s; el.classList.toggle("sai", !!sai); }
  function seg(sel, fn) { var g = $(sel); g.addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; chonSeg(sel, b.dataset.v); fn(b.dataset.v); }); }
  function chonSeg(sel, v) { $$("button", $(sel)).forEach(function (b) { b.classList.toggle("on", b.dataset.v === v); b.setAttribute("aria-pressed", b.dataset.v === v); }); }

  /* ---------- Chuyển bài ---------- */
  var bai = $$(".bai"), mo = {}, dang = 0, KT = {};
  $("#dsBai").innerHTML = bai.map(function (b, i) { return '<a href="#' + b.id + '"><span>' + (i + 1) + "</span><span>" + b.dataset.ten + "</span><small></small></a>"; }).join("");
  function moBai() {
    var i = Math.max(0, bai.findIndex(function (b) { return "#" + b.id === location.hash; })); dang = i;
    bai.forEach(function (b, j) { b.classList.toggle("on", i === j); });
    $$("#dsBai a").forEach(function (a, j) { a.classList.toggle("on", i === j); if (i === j) { a.setAttribute("aria-current", "page"); var d = $("#dsBai"); d.scrollLeft = a.offsetLeft - d.offsetLeft - 16; } else a.removeAttribute("aria-current"); });
    $("#baiTruoc").style.visibility = i ? "" : "hidden"; $("#baiSau").style.visibility = i < bai.length - 1 ? "" : "hidden";
    if (i < bai.length - 1) $("#baiSau").textContent = "Bài " + (i + 2) + ": " + bai[i + 1].dataset.ten;
    if (!mo[i]) { mo[i] = 1; if (KT[i + 1]) KT[i + 1](); }
  }
  function sang(d) { location.hash = bai[dang + d].id; window.scrollTo(0, 0); }
  $("#baiTruoc").onclick = function () { sang(-1); }; $("#baiSau").onclick = function () { sang(1); };
  /* Video buổi dạy: chỉ tải YouTube khi bấm, chuyển bài thì tắt */
  function tatVideo() { $$(".lop").forEach(function (l) { var m = $(".man", l); if (m.hidden) return; m.innerHTML = ""; m.hidden = true; $$("a.on", l).forEach(function (x) { x.classList.remove("on"); x.removeAttribute("aria-current"); }); }); }
  $$(".lop ul").forEach(function (u) {
    u.addEventListener("click", function (e) {
      var a = e.target.closest("a"); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); tatVideo();
      var m = $(".man", u.parentNode), f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.v + "?start=" + a.dataset.tu + "&end=" + a.dataset.den + "&autoplay=1&rel=0&playsinline=1&hl=vi";
      f.title = $("span", a).textContent; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true; f.referrerPolicy = "strict-origin-when-cross-origin";
      m.appendChild(f); m.hidden = false; a.classList.add("on"); a.setAttribute("aria-current", "true"); m.scrollIntoView({ block: "center" });
    });
  });
  window.addEventListener("hashchange", tatVideo);
  window.addEventListener("hashchange", moBai);
  document.addEventListener("change", function (e) { if (e.target.matches && e.target.matches("input[type=checkbox][data-nv]")) xong(e.target.dataset.nv, !e.target.checked); });
  $$(".hoi").forEach(function (h) {
    h.addEventListener("click", function (e) {
      var b = e.target.closest("button"); if (!b) return; var ok = b.dataset.d === "1";
      $$("button", h).forEach(function (x) { x.classList.remove("dung", "sai"); }); b.classList.add(ok ? "dung" : "sai");
      tb($(".tb", h), ok ? "Đúng." : "Chưa đúng, thử lại.", !ok); if (ok) xong(h.dataset.nvHoi);
    });
  });

  /* ---------- Mô hình xuất từ SketchUp ---------- */
  var VL = [[[.965, .96, .945], 0], [[.88, .865, .83], 1], [[.33, .29, .26], 2], [[.6, .58, .55], 3], [[.2, .195, .195], 0]];
  function tuSU(s, w) {
    return { mat: s.f.map(function (f, i) { return { t: f[4], n: [f[1], f[2], f[3]], c: VL[f[0]][0], k: VL[f[0]][1], id: i }; }), net: [{ e: s.e, w: w || 1.3 }] };
  }
  function dich(a, v) { return a.map(function (x, i) { return x + v[i % 3]; }); }
  function hop(x0, y0, z0, x1, y1, z1, c, id, bien) {
    var P = [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]];
    if (bien) P = P.map(bien); return khoiDinh(P, c, id);
  }
  function phap(a, b, c) { var u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(n[0], n[1], n[2]) || 1; return [n[0] / l, n[1] / l, n[2] / l]; }
  function khoiDinh(P, c, id) {
    var F = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], e = [];
    E.forEach(function (x) { e.push.apply(e, P[x[0]].concat(P[x[1]])); });
    return { mat: F.map(function (f) { var a = P[f[0]], b = P[f[1]], d = P[f[2]], g = P[f[3]]; return { t: [].concat(a, b, d, a, d, g), n: phap(a, b, d), c: c, id: id }; }), e: e };
  }

  /* ================= Bài 1 ================= */
  KT[1] = function () {
    var V = new View($("#cv1"), { truc: false }), m = tuSU(MAU.buoc[7]); V.pitch = 18; V.yaw = -50; V.kieu = "shaded";
    function c(n) { return $('input[name="tl-net"][value="' + n + '"]').checked; }
    function ve() {
      var e = MAU.buoc[7].e, net = [];
      if (c("edges")) net.push({ e: e, w: 1.2 }); if (c("profiles")) net.push({ e: e, w: 3.6 }); if (c("depth")) net.push({ e: e, w: 2.6 });
      if (c("ext") || c("end")) { var x = [], q = []; for (var i = 0; i < e.length; i += 6) { var d = [e[i + 3] - e[i], e[i + 4] - e[i + 1], e[i + 5] - e[i + 2]], L = Math.hypot(d[0], d[1], d[2]) || 1, o = [0, 1, 2]; o = o.map(function (k) { return d[k] / L; }); [[0, -1], [3, 1]].forEach(function (s) { var p = [e[i + s[0]], e[i + s[0] + 1], e[i + s[0] + 2]]; x.push.apply(x, p.concat(p.map(function (v, k) { return v + o[k] * 260 * s[1]; }))); q.push.apply(q, p.concat(p.map(function (v, k) { return v - o[k] * 160 * s[1]; }))); }); } if (c("ext")) net.push({ e: x, w: 1.2 }); if (c("end")) net.push({ e: q, w: 5 }); }
      V.dat(m.mat, net);
      var n = ["profiles", "depth", "ext", "end"].filter(c).length, aa = parseInt($("#tl-aa").value, 10), nang = n + (aa > 8 ? 2 : aa > 4 ? 1 : 0) + ($("#tl-max").checked ? 2 : 0);
      $("#tlMay").textContent = "Xoay mô hình: " + (nang < 2 ? "nhẹ." : nang < 4 ? "hơi nặng với file lớn." : "nặng, file lớn sẽ giật.");
    }
    ve(); V.vua(true, 1.02); $("#bai-1").addEventListener("change", ve);
    $("#tlSoat").onclick = function () {
      var t = $('input[name="tl-tem"]:checked'), loi = [];
      if (t && t.value === "mm") xong("1-tem"); else loi.push("Template: chọn đơn vị Millimeters để kích thước khớp bản vẽ.");
      if (c("edges") && !["profiles", "depth", "ext", "end"].some(c)) xong("1-net"); else loi.push(c("edges") ? "Nét: chỉ để lại Edges, bỏ các mục còn lại." : "Nét: cần bật Edges, không thì khối mất hết nét.");
      var aa = parseInt($("#tl-aa").value, 10);
      if (aa >= 4 && !$("#tl-max").checked) xong("1-gl"); else { if (aa < 4) loi.push("OpenGL: chọn từ 4x để nét bớt răng cưa. Số càng lớn, file càng lag."); if ($("#tl-max").checked) loi.push("OpenGL: tắt Use maximum texture size."); }
      var o = $("#tlTb"); o.classList.toggle("sai", !!loi.length);
      o.innerHTML = loi.length ? "<ul><li>" + loi.join("</li><li>") + "</li></ul>" : "Đúng hết. Giờ chỉnh y như vậy trong SketchUp của bạn.";
    };
  };

  /* ---------- Phím cho hai khung thao tác ---------- */
  var khungPhim = {};
  document.addEventListener("keydown", function (e) {
    var k = khungPhim[dang + 1]; if (!k || /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName)) return;
    if (!k.hop.matches(":hover") && !k.hop.contains(document.activeElement)) return;
    if (e.target.tagName === "BUTTON" && (e.key === " " || e.key === "Enter") && !k.may.go) return;
    if (k.may.phim(e)) e.preventDefault();
  });
  document.addEventListener("keyup", function (e) { var k = khungPhim[dang + 1]; if (k && k.may.phimNha) k.may.phimNha(e); });
  function gan(hop, may, lenh) {
    khungPhim[dang + 1] = { hop: hop, may: may };
    $(".tools", hop).addEventListener("click", function (e) { var b = e.target.closest("button"); if (!b) return; if (b.dataset.cu) may.congCu(b.dataset.cu); else lenh[b.dataset.lenh](); });
    var o = $(".vcb input", hop); o.addEventListener("focus", function () { o.select(); });
    $(".vcb", hop).addEventListener("submit", function (e) { e.preventDefault(); may.nhapSo(o.value); });
  }
  function giao(hop) {
    return {
      cv: $("canvas", hop), tb: function (s) { $(".tb-dong", hop).textContent = s; },
      vcb: function (nh, s, go) { var o = $(".vcb input", hop); $(".vcb .nhan", hop).textContent = nh; if (document.activeElement !== o || !s) o.value = s; o.classList.toggle("go", go); },
      khiCongCu: function (c) { $$(".tools [data-cu]", hop).forEach(function (b) { b.classList.toggle("on", b.dataset.cu === c); b.setAttribute("aria-pressed", b.dataset.cu === c); }); }
    };
  }

  /* ================= Bài 2 ================= */
  KT[2] = function () {
    var hop = $("#bv2"), g = giao(hop), Khoi = SU_MINI.Khoi, UV = SU_MINI.UV;
    function gan1(a, b) { return Math.abs(a - b) < 1; }
    function thung(K, p) { // mặt đã đẩy thủng: hai bên mặt đều rỗng ở giữa ô
      var w = UV(p.a), q = [0, 0, 0]; q[w[0]] = (p.u0 + p.u1) / 2; q[w[1]] = (p.v0 + p.v1) / 2;
      return [-300, -100, 100, 300].every(function (d) { q[p.a] = p.c + d; return !K.dac(q[0], q[1], q[2]); });
    }
    function cua(p) { return p.a !== 2 && gan1(p.u1 - p.u0, 900) && gan1(p.v1 - p.v0, 2200) && p.v0 < 1; }
    function xet(m, viec) {
      var K = m.K, ps = K.pat;
      if (ps.some(function (p) { var a = p.u1 - p.u0, b = p.v1 - p.v0; return p.a === 2 && Math.abs(p.c) < 1 && (gan1(a, 4000) && gan1(b, 5000) || gan1(a, 5000) && gan1(b, 4000)); })) xong("2-r");
      if (viec === "P" && Math.abs(K.vol - 66) < .01) xong("2-p");
      if (ps.some(function (p) { var a = p.u1 - p.u0, b = p.v1 - p.v0; return p.a === 2 && p.c > 1 && gan1(Math.min(a, b), 3600) && gan1(Math.max(a, b), 4600); })) xong("2-f");
      if (viec === "P" && K.vol > 11 && K.vol < 13.4 && luu["2-f"]) xong("2-k");
      if (ps.some(cua)) xong("2-c"); if (ps.some(function (p) { return cua(p) && thung(K, p); })) xong("2-x");
      if (ps.some(function (p) { return p.a !== 2 && p.v0 >= 100 && (p.u1 - p.u0) * (p.v1 - p.v0) > 2e5 && thung(K, p); })) xong("2-s");
      viecToi();
    }
    g.khiDoi = xet; var m = new SU_MINI.May(g);
    function mau(k) { // trạng thái chuẩn sau bước k, dùng cho nút Làm hộ
      var K = new Khoi(); function v(f) { K.dung(); return K.vung.find(f); }
      K.pat.push({ a: 2, c: 0, to: true, u0: 0, u1: 4000, v0: 0, v1: 5000 }); if (k > 0) K.day(v(function () { return true; }), 3300);
      if (k > 1) K.pat.push({ a: 2, c: 3300, to: false, u0: 200, u1: 3800, v0: 200, v1: 4800 }); if (k > 2) K.day(v(function (r) { return r.a === 2 && r.u0 === 200; }), -3200);
      if (k > 3) K.pat.push({ a: 1, c: 0, to: false, u0: 1500, u1: 2400, v0: 0, v1: 2200 }); if (k > 4) K.day(v(function (r) { return r.a === 1 && r.c === 0 && r.u0 === 1500; }), -200);
      if (k > 5) { K.pat.push({ a: 0, c: 4000, to: false, u0: 1700, u1: 3300, v0: 900, v1: 2200 }); K.day(v(function (r) { return r.a === 0 && r.c === 4000 && r.u0 === 1700; }), -200); }
      return K.chup();
    }
    var li = $$("#nv2 li");
    function viecToi() {
      var i = li.findIndex(function (l) { return !luu[l.dataset.nv]; }), o = $("#gv2");
      if (i < 0) { o.innerHTML = "<p>Xong cả căn phòng. Bấm Vẽ lại để tự dựng một căn khác, hoặc sang bài tiếp theo.</p>"; return; }
      o.innerHTML = "<p>Việc tiếp theo: " + li[i].innerHTML + "</p><button class='btn small' title='Đưa mô hình về trạng thái đã làm xong bước này'>Làm hộ bước này</button>";
      $("button", o).onclick = function () { m.huy(); m.lui.push(m.K.chup()); m.K.nap(mau(i)); m.cuoi = null; m.capNhat(); m.V.vua(); xong(li[i].dataset.nv); m.tb("Đã làm hộ. Bấm Hoàn tác nếu muốn tự thử lại."); viecToi(); };
    }
    gan(hop, m, { vua: function () { m.V.vua(); }, undo: function () { m.undo(); }, xoa: function () { m.xoaHet(); m.congCu("R"); m.tb("Mặt đất trống. Vẽ mặt đầu tiên."); } });
    m.congCu("R"); viecToi(); window.__may2 = m;
  };

  /* ================= Bài 3 ================= */
  KT[3] = function () {
    var DS = [["Vẽ đường thẳng", "L"], ["Vẽ mặt chữ nhật làm nền", "R"], ["Vẽ hình tròn làm chân cột", "C"], ["Kéo mặt nền lên thành khối", "P"], ["Tạo viền cách đều quanh mặt", "F"], ["Dời ghế sang chỗ khác", "M"], ["Xoay cánh cửa 45 độ", "Q"], ["Phóng to khối theo tỉ lệ", "S"], ["Đo khoảng cách, kẻ đường gióng", "T"], ["Đổ vật liệu lên mặt", "B"], ["Xoá một nét thừa", "E"], ["Xoay góc nhìn", "O"], ["Dời màn hình, không xoay", "H"], ["Tạo component từ vật đang chọn", "G"], ["Quay về công cụ chọn", "Space"], ["Thu toàn bộ mô hình vào màn hình", "Shift+Z"]];
    var TEN = { L: "Line", R: "Rectangle", C: "Circle", P: "Push/Pull", F: "Offset", M: "Move", Q: "Rotate", S: "Scale", T: "Tape Measure", B: "Paint Bucket", E: "Eraser", O: "Orbit", H: "Pan", G: "Make Component", Space: "Select", "Shift+Z": "Zoom Extents" };
    var ph = $("#chPhim"), cau = [], i = -1, dung = 0, khoa = true;
    ph.innerHTML = DS.map(function (d) { return '<button data-k="' + d[1] + '">' + d[1] + "</button>"; }).sort().join("");
    function ky() { $("#chKy").textContent = luu.ky == null ? "Cao nhất: chưa có" : "Cao nhất: " + luu.ky + "/10"; } ky();
    function ve() { $("#chCau").textContent = "Câu " + (i + 1) + "/10"; $("#chDiem").textContent = "Đúng " + dung; $("#chDe").textContent = cau[i][0]; $("#chTb").textContent = ""; $$("button", ph).forEach(function (b) { b.className = ""; }); khoa = false; }
    function traLoi(k) {
      if (khoa || i < 0) return; khoa = true; var d = cau[i][1], ok = k === d; if (ok) dung++;
      $$("button", ph).forEach(function (b) { if (b.dataset.k === d) b.className = "dung"; else if (b.dataset.k === k) b.className = "sai"; });
      $("#chDiem").textContent = "Đúng " + dung; $("#chTb").textContent = (ok ? "Đúng: " : "Phím đúng là ") + d + ", " + TEN[d] + ".";
      setTimeout(function () {
        if (++i < 10) return ve(); i = -1; khoa = true; $("#chDe").textContent = "Đúng " + dung + "/10"; $("#chTb").textContent = dung >= 9 ? "Tay đã quen phím." : "Chơi lại lượt nữa, mỗi lượt câu hỏi một khác.";
        if (luu.ky == null || dung > luu.ky) { luu.ky = dung; ghi(); } ky(); xong("3-choi"); if (dung >= 9) xong("3-9"); $("#chBat").hidden = false; $("#chBat").textContent = "Chơi lại";
      }, ok ? 650 : 1700);
    }
    $("#chBat").onclick = function () { cau = DS.slice(); for (var j = cau.length - 1; j > 0; j--) { var r = Math.floor(Math.random() * (j + 1)), t = cau[j]; cau[j] = cau[r]; cau[r] = t; } i = 0; dung = 0; this.hidden = true; this.blur(); ve(); };
    ph.onclick = function (e) { var b = e.target.closest("button"); if (b) { b.blur(); traLoi(b.dataset.k); } };
    document.addEventListener("keydown", function (e) {
      if (dang !== 2 || i < 0 || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
      var k = e.key === " " ? "Space" : e.key.length === 1 ? (e.shiftKey && e.key.toLowerCase() === "z" ? "Shift+Z" : e.key.toUpperCase()) : null;
      if (!k) return; e.preventDefault(); traLoi(k);
    });
  };

  /* ================= Bài 4 ================= */
  KT[4] = function () {
    /* a. dính hình */
    var V = new View($("#cv4a"), {}), nh = "0", thay = {}; V.kieu = "shaded"; V.yaw = -60; V.pitch = 20; V.tam = [2000, 700, 1200]; V.dist = 13000;
    function veA() {
      var d = +$("#k4").value, A = hop(0, 0, 0, 2000, 1500, 1800, [.96, .955, .94], 0, function (p) { return [p[0], p[1], p[2] + d]; });
      var B = hop(2000, 0, 0, 4000, 1500, 1100, [.8, .78, .74], 1, function (p) { return nh === "0" && p[0] === 2000 ? [p[0], p[1], p[2] + d] : p; });
      V.dat(A.mat.concat(B.mat), [{ e: A.e.concat(B.e), w: 1.4 }]);
      if (d > 400) { thay[nh] = 1; tb("#tb4", nh === "0" ? "Khối bên phải bị kéo méo theo, vì hai khối dùng chung nét." : "Khối bên phải đứng yên. Mỗi group là một khối riêng.", nh === "0"); if (thay[0] && thay[1]) xong("4-g"); }
    }
    $("#k4").oninput = veA; seg("#g4", function (v) { nh = v; veA(); }); veA();

    /* b. component */
    var hopE = $("#bv4"), g = giao(hopE), D0 = { defs: [{ lung: 500, mau: "#8a6a4a" }], ds: [{ d: 0, x: 0, y: 0, r: 0, s: 1 }] };
    function hex(h) { return [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16) / 255; }); }
    var m = { S: JSON.parse(JSON.stringify(D0)), cu: "M", copy: false, chon: null, viec: null, lui: [], cuoi: null, go: "" };
    m.V = new View(g.cv, { touch: "none", phimRieng: true, daiTruc: 30000, xuong: function (x, y) { return m.xuong(x, y); }, re: function (x, y) { m.re(x, y); }, len: function (x, y) { m.len(x, y); }, huy: function () { m.huy(); } });
    m.V.kieu = "shaded"; m.V.yaw = -62; m.V.pitch = 26; m.V.tam = [1800, 300, 300]; m.V.dist = 9500;
    m.ghe = function (it, id, mo) {
      var df = m.S.defs[it.d], c = hex(df.mau), dam = c.map(function (v) { return v * .75; }), a = it.r * Math.PI / 180, co = Math.cos(a), si = Math.sin(a), mat = [], e = [];
      function b(p) { var x = p[0] * it.s, y = p[1] * it.s; return [it.x + x * co - y * si, it.y + x * si + y * co, p[2] * it.s]; }
      [[-225, -225, 400, 225, 225, 450, c], [-225, 175, 450, 225, 225, 450 + df.lung, c], [-225, -225, 0, -185, -185, 400, dam], [185, -225, 0, 225, -185, 400, dam], [-225, 185, 0, -185, 225, 400, dam], [185, 185, 0, 225, 225, 400, dam]].forEach(function (h) { var k = hop(h[0], h[1], h[2], h[3], h[4], h[5], h[6], id, b); mat = mat.concat(k.mat); e = e.concat(k.e); });
      if (mo) mat.forEach(function (f) { f.c = f.c.concat(.45); }); return { mat: mat, e: e };
    };
    m.ve = function () {
      var mat = [], e = [], es = []; m.S.ds.forEach(function (it, i) { var k = m.ghe(it, i); mat = mat.concat(k.mat); e = e.concat(k.e); if (i === m.chon) es = k.e; });
      m.V.dat(mat, [{ e: e, w: 1.1 }]); var pn = es.length ? [{ e: es, c: [.15, .35, .95], w: 2 }] : [], pm = [], v = m.viec;
      if (v && v.moi) { var q = m.ghe(v.moi, 0, true); pm = q.mat; pn.push({ e: q.e, c: [.84, .23, .2], w: 1.4 }); if (v.truc) pn.push({ e: [v.cu.x, v.cu.y, 0, v.moi.x, v.moi.y, 0], c: v.truc, w: 3 }); }
      m.V.datPhu(pm, pn);
      var s = $("#sua4"), it = m.chon == null ? null : m.S.ds[m.chon]; s.hidden = !it || !!v;
      if (it) { var df = m.S.defs[it.d], n = m.S.ds.filter(function (o) { return o.d === it.d; }).length; $("#s4ten").textContent = "Ghe#" + (it.d + 1) + ", " + n + " bản"; $("#s4lung").value = df.lung; $("#s4mau").value = df.mau; }
    };
    m.nho = function () { m.lui.push(JSON.stringify(m.S)); if (m.lui.length > 60) m.lui.shift(); };
    m.vcb = function (s) { g.vcb({ M: "Length", Q: "Angle", S: "Scale" }[m.cu] || "Measurements", m.go || (s == null ? "" : s), !!m.go); };
    m.batCopy = function (v) { m.copy = v; var b = $('[data-lenh="copy"]', hopE); b.classList.toggle("on", v); b.setAttribute("aria-pressed", v); if (m.cu === "M") g.tb(v ? "Move đang ở chế độ copy (con trỏ có dấu +)." : "Move thường, không copy."); m.ve(); };
    m.congCu = function (c) { m.huy(); m.cu = c; g.khiCongCu(c); m.vcb(); g.tb({ " ": "Bấm vào ghế để chọn.", M: "Bấm vào ghế, rê theo trục, gõ số rồi Enter. Ctrl để copy.", Q: "Bấm vào ghế rồi gõ góc, ví dụ 90.", S: "Bấm vào ghế rồi gõ hệ số, ví dụ 1.5.", O: "Kéo để xoay góc nhìn." }[c]); };
    m.huy = function () { m.viec = null; m.go = ""; m.vcb(); m.ve(); };
    m.nen = function (x, y, z) { var r = m.V.tia(x, y); if (Math.abs(r.d[2]) < 1e-5) return null; var k = (z - r.o[2]) / r.d[2]; return k < 0 && m.V.cam !== "ortho" ? null : [r.o[0] + r.d[0] * k, r.o[1] + r.d[1] * k]; };
    m.xuong = function (x, y) {
      if (m.cu === "O") return false; m.keo = [x, y]; m.moiBat = false; if (m.viec) return true;
      var h = m.V.chon(x, y); if (!h) { if (m.cu === " ") { m.chon = null; m.ve(); return false; } g.tb("Bấm trúng vào một cái ghế."); return false; }
      m.chon = h.id; if (m.cu === " ") { m.ve(); g.tb("Đã chọn. Sửa ở bảng góc phải: mọi bản cùng component đổi theo."); return true; }
      var it = m.S.ds[h.id]; m.viec = { i: h.id, z: h.p[2], p: [h.p[0], h.p[1]], y: y, cu: Object.assign({}, it), moi: Object.assign({}, it), hg: [1, 0] }; m.moiBat = true; m.ve(); return true;
    };
    m.re = function (x, y) {
      var v = m.viec; if (!v) return; var p = m.nen(x, y, m.cu === "Q" ? 0 : v.z); if (!p && m.cu !== "S") return;
      if (m.cu === "M") {
        var dx = p[0] - v.p[0], dy = p[1] - v.p[1]; v.truc = null; if (Math.hypot(dx, dy) < 30) return;
        if (Math.abs(dy) < Math.abs(dx) * .22) { dy = 0; v.truc = [.84, .1, .1]; } else if (Math.abs(dx) < Math.abs(dy) * .22) { dx = 0; v.truc = [.1, .6, .2]; }
        var L = Math.round(Math.hypot(dx, dy) / 50) * 50, l = Math.hypot(dx, dy); v.hg = [dx / l, dy / l]; v.moi.x = v.cu.x + v.hg[0] * L; v.moi.y = v.cu.y + v.hg[1] * L; v.L = L; m.vcb(String(L));
      } else if (m.cu === "Q") {
        var a = Math.atan2(p[1] - v.cu.y, p[0] - v.cu.x) * 180 / Math.PI; if (v.a0 == null) { v.a0 = a; return; } var d = Math.round((((a - v.a0) % 360 + 540) % 360 - 180) / 15) * 15; v.L = d; v.moi.r = v.cu.r + d; m.vcb(String(d));
      } else { var s = Math.max(.2, Math.round(Math.exp((v.y - y) / 160) * 10) / 10); v.L = s; v.moi.s = v.cu.s * s; m.vcb(String(s)); }
      m.ve();
    };
    m.len = function (x, y) { if (!m.viec) return; if (m.moiBat && Math.hypot(x - m.keo[0], y - m.keo[1]) <= 7) return; m.re(x, y); m.chot(); };
    m.chot = function () {
      var v = m.viec; if (!v || !v.L || (m.cu === "S" && v.L === 1)) return; m.nho(); m.go = "";
      if (m.cu === "M" && m.copy) { m.S.ds.push(v.moi); m.cuoi = { src: v.i, dau: m.S.ds.length - 1, dx: v.moi.x - v.cu.x, dy: v.moi.y - v.cu.y }; if (Math.abs(v.L - 800) < 1) xong("4-m"); g.tb("Đã copy. Gõ x5 rồi Enter để nhân tiếp, hoặc /4 để chia đều."); }
      else { m.S.ds[v.i] = v.moi; m.cuoi = null; if (m.cu === "Q" && Math.abs(Math.abs(v.L) - 90) < .01) xong("4-q"); g.tb({ M: "Đã dời ghế.", Q: "Đã xoay " + v.L + " độ.", S: "Đã scale. Scale một bản không làm đổi các bản khác." }[m.cu]); }
      m.viec = null; m.vcb(String(v.L)); m.ve();
    };
    m.nhapSo = function (s) {
      s = String(s).trim().toLowerCase(); m.go = ""; var n = s.match(/^[x*]\s*(\d+)$/) || s.match(/^(\d+)\s*x$/), c = s.match(/^\/\s*(\d+)$/), v = m.viec, k = m.cuoi;
      if (n || c) {
        if (!k) { g.tb("Copy một bản trước, rồi mới gõ " + s + "."); m.vcb(); return; } var so = Math.min(50, +(n || c)[1]); if (so < 1) return; m.nho();
        m.S.ds.splice(k.dau); var goc = m.S.ds[k.src]; for (var i = 1; i <= so; i++) { var t = c ? i / so : i; m.S.ds.push(Object.assign({}, goc, { x: goc.x + k.dx * t, y: goc.y + k.dy * t })); }
        g.tb(c ? "Đã chia đều thành " + so + " khoảng." : "Đã nhân thành " + so + " bản copy."); if (n && so >= 5) xong("4-x"); m.chon = null; m.ve(); m.vua(); return;
      }
      var f = parseFloat(s.replace(",", ".")); if (!isFinite(f) || Math.abs(f) > 50000) { g.tb("Gõ một số, ví dụ 800."); m.vcb(); return; }
      if (!v && m.cu === "M" && k && f > 0) { var l = Math.hypot(k.dx, k.dy); m.nho(); m.S.ds.splice(k.dau + 1); var o = m.S.ds[k.src], z = m.S.ds[k.dau]; k.dx *= f / l; k.dy *= f / l; z.x = o.x + k.dx; z.y = o.y + k.dy; if (Math.abs(f - 800) < 1) xong("4-m"); g.tb("Đã sửa khoảng copy thành " + f + "."); m.ve(); return; }
      if (!v) { g.tb(m.cu === "M" || m.cu === "Q" || m.cu === "S" ? "Bấm vào một ghế trước, rồi gõ số." : "Chọn Move, Rotate hoặc Scale trước."); m.vcb(); return; }
      if (m.cu === "M") { v.moi.x = v.cu.x + v.hg[0] * f; v.moi.y = v.cu.y + v.hg[1] * f; } else if (m.cu === "Q") v.moi.r = v.cu.r + f; else if (f > .05 && f < 20) v.moi.s = v.cu.s * f; else { g.tb("Hệ số từ 0.1 đến 20."); return; }
      v.L = f; m.chot();
    };
    m.vua = function () { m.V.vua(false, 1); };
    m.undo = function () { if (m.viec) return m.huy(); if (!m.lui.length) { g.tb("Không còn gì để hoàn tác."); return; } m.S = JSON.parse(m.lui.pop()); m.cuoi = null; m.chon = null; m.ve(); g.tb("Đã hoàn tác một bước."); };
    m.unique = function () {
      if (m.chon == null) { g.tb("Chọn một ghế trước, rồi bấm Make Unique."); return; } var it = m.S.ds[m.chon];
      if (m.S.ds.filter(function (o) { return o.d === it.d; }).length < 2) { g.tb("Ghế này đã là component riêng."); return; }
      m.nho(); m.S.defs.push(Object.assign({}, m.S.defs[it.d])); it.d = m.S.defs.length - 1; m.cuoi = null; m.ve(); g.tb("Đã tách thành Ghe#" + (it.d + 1) + ". Đổi màu để thấy khác biệt.");
    };
    m.phim = function (e) {
      if (e.key === "Control") { m._ctrl = !e.repeat || m._ctrl; return false; } m._ctrl = false;
      if (e.ctrlKey || e.metaKey) { if (e.key.toLowerCase() === "z") { m.undo(); return true; } return false; } if (e.altKey) return false; var k = e.key;
      if (/^[0-9.,x*\/-]$/i.test(k)) { m.go += k.toLowerCase(); m.vcb(); return true; } if (k === "Backspace" && m.go) { m.go = m.go.slice(0, -1); m.vcb(); return true; }
      if (k === "Enter" && m.go) { m.nhapSo(m.go); return true; } if (k === "Escape") { m.huy(); return true; } if (e.shiftKey && k.toLowerCase() === "z") { m.vua(); return true; }
      k = k === " " ? k : k.toUpperCase(); if (k.length === 1 && " MQSO".indexOf(k) >= 0) { m.congCu(k); return true; } return false;
    };
    m.phimNha = function (e) { if (e.key === "Control" && m._ctrl) { m._ctrl = false; if (m.cu === "M") m.batCopy(!m.copy); } };
    var dangSua = false;
    function sua(k, val) { if (m.chon == null) return; if (!dangSua) { m.nho(); dangSua = true; } var it = m.S.ds[m.chon], n = m.S.ds.filter(function (o) { return o.d === it.d; }).length; m.S.defs[it.d][k] = val; m.ve(); if (n > 1) xong("4-e"); else if (m.S.ds.length > 1) { if (it.d > 0) xong("4-u"); } g.tb(n > 1 ? "Cả " + n + " bản cùng đổi." : "Chỉ ghế này đổi."); }
    $("#s4lung").oninput = function () { sua("lung", +this.value); }; $("#s4mau").oninput = function () { sua("mau", this.value); };
    ["#s4lung", "#s4mau"].forEach(function (s) { $(s).onchange = function () { dangSua = false; }; });
    gan(hopE, m, { copy: function () { if (m.cu !== "M") m.congCu("M"); m.batCopy(!m.copy); }, unique: m.unique, undo: m.undo });
    m.congCu("M"); m.ve(); window.__may4 = m;
  };

  /* ================= Bài 5 ================= */
  KT[5] = function () {
    var B = [["Rectangle", "R", "Vẽ nền 4000 × 5000.", "Bấm gốc toạ độ, gõ 4000,5000 rồi Enter."], ["Push/Pull", "P", "Kéo nền lên 2700.", "Rê lên mặt cho sáng, bấm, gõ 2700 rồi Enter."], ["Line", "L", "Vẽ nét nóc giữa mặt trên.", "Rê tới giữa cạnh trước, chờ hiện Midpoint, nối sang Midpoint cạnh sau."], ["Move", "M", "Nhấc nét nóc lên 1700.", "Chọn nét nóc, Move theo trục xanh dương. Nhấn phím mũi tên lên để khoá trục."], ["Rectangle, Push/Pull", "R P", "Vẽ cửa 900 × 2200, đẩy vào 200.", "Vẽ trên tường trước, sát chân tường, cách mép trái 1550."], ["Make Group, vẽ ống khói", "R P", "Group phần nhà, rồi dựng ống khói 700 × 700.", "Bấm ba lần vào nhà, chuột phải, Make Group. Ống khói vẽ ngoài group, cao 2700."], ["Rectangle, Push/Pull", "R P", "Thêm mũ ống khói nhô ra 100, dày 220.", "Mũ là một group riêng nằm trên ống khói."], ["Paint Bucket", "B", "Đổ vật liệu tường, mái, ống khói, cửa.", "Mỗi vật liệu một tên dễ hiểu để sau này chọn nhanh bằng Select, All with same Material."]];
    var V = new View($("#cv5"), {}), i = 0, xem = {}; V.tam = [2000, 2500, 2100]; V.dist = 17500; V.yaw = -58; V.pitch = 24;
    $("#b5cham").innerHTML = B.map(function (b, k) { return '<button data-i="' + k + '" aria-label="Bước ' + (k + 1) + '">' + (k + 1) + "</button>"; }).join("");
    function ve() {
      var s = tuSU(MAU.buoc[i]); V.dat(s.mat, s.net); var cu = {}, moi = [], e = MAU.buoc[i].e, k;
      if (i) { var p = MAU.buoc[i - 1].e; for (k = 0; k < p.length; k += 6) cu[p.slice(k, k + 6).join()] = 1; }
      if (i !== 7) for (k = 0; k < e.length; k += 6) if (!cu[e.slice(k, k + 6).join()]) moi.push.apply(moi, e.slice(k, k + 6)); // tô đỏ nét vừa thêm
      V.datPhu([], moi.length ? [{ e: moi, c: [.84, .23, .2, .85], w: 2 }] : []);
      $("#b5chu").innerHTML = "<b>Bước " + (i + 1) + ". " + B[i][2] + "</b><p>" + B[i][1].split(" ").map(function (x) { return "<kbd>" + x + "</kbd>"; }).join(" ") + " " + B[i][0] + "</p><p>" + B[i][3] + "</p>";
      $$("#b5cham button").forEach(function (b, k) { b.classList.toggle("on", k === i); }); $("#b5lui").disabled = !i; $("#b5toi").disabled = i === 7;
      xem[i] = 1; if (Object.keys(xem).length === 8) xong("5-xem");
    }
    $("#b5lui").onclick = function () { if (i) { i--; ve(); } }; $("#b5toi").onclick = function () { if (i < 7) { i++; ve(); } };
    $("#b5cham").onclick = function (e) { var b = e.target.closest("button"); if (b) { i = +b.dataset.i; ve(); } }; ve();
  };

  /* ================= Bài 6 ================= */
  KT[6] = function () {
    var G = { iso: [-55, 30], top: [-90, 90], front: [-90, 0], right: [0, 0], back: [90, 0], left: [180, 0] }, dao = false, vw = "iso", s = tuSU(MAU.buoc[7]);
    var V = new View($("#cv6"), { khiXoay: function () { vw = ""; chonSeg("#s6view", ""); xet(); } });
    V.tam = [2050, 2500, 2400]; V.dist = 19500; V.yaw = -55; V.pitch = 30;
    function giaoTuyen(y) { // nét cắt đỏ: giao của tam giác với mặt phẳng y
      var e = []; s.mat.forEach(function (f) { var t = f.t; for (var i = 0; i < t.length; i += 9) { var q = []; for (var k = 0; k < 3; k++) { var a = t.slice(i + k * 3, i + k * 3 + 3), b = t.slice(i + (k + 1) % 3 * 3, i + (k + 1) % 3 * 3 + 3); if ((a[1] - y) * (b[1] - y) < 0) { var u = (y - a[1]) / (b[1] - a[1]); q.push([a[0] + (b[0] - a[0]) * u, y, a[2] + (b[2] - a[2]) * u]); } } if (q.length === 2) e.push.apply(e, q[0].concat(q[1])); } }); return e;
    }
    function cat() {
      var y = +$("#s6vt").value + .5, on = $("#s6cat").checked; V.cat = on ? (dao ? [0, 1, 0, y] : [0, -1, 0, -y]) : null;
      V.dat(s.mat, s.net); var e = on ? giaoTuyen(y) : []; V.datPhu([], on ? [{ e: e, c: [.84, .23, .2], w: 4 }, { e: [-400, y, -100, 4500, y, -100, 4500, y, -100, 4500, y, 5600, 4500, y, 5600, -400, y, 5600, -400, y, 5600, -400, y, -100], c: [.93, .44, .38], w: 1.5 }] : []); xet();
    }
    function xet() {
      if (V.cam === "ortho" && vw === "front") xong("6-md"); if (V.cam === "2p" && V.pitch > 5 && V.pitch < 75) xong("6-2p");
      if (V.kieu === "xray") xong("6-xr"); if (V.kieu === "mono") xong("6-mo"); if ($("#s6cat").checked && dao) xong("6-cat");
    }
    seg("#s6cam", function (v) { V.cam = v; if (v === "2p" && V.pitch > 60) V.den({ pitch: 30 }); V.ve(); xet(); });
    seg("#s6view", function (v) { vw = v; V.den({ yaw: G[v][0], pitch: G[v][1] }); xet(); });
    seg("#s6kieu", function (v) { V.kieu = v; V.ve(); xet(); });
    $("#s6cat").onchange = cat; $("#s6vt").oninput = function () { $("#s6cat").checked = true; cat(); }; $("#s6dao").onclick = function () { $("#s6cat").checked = true; dao = !dao; cat(); };
    chonSeg("#s6view", "iso"); cat(); window.__v6 = V;
  };

  /* ================= Bài 7 ================= */
  KT[7] = function () {
    var V = new View($("#cv7"), {}), op = "none", tt = "th"; V.kieu = "shaded"; V.tam = [1100, 900, 900]; V.dist = 9500; V.yaw = -48; V.pitch = 32;
    // file xuất ghi lần lượt từng group: hộp 6 mặt / 12 nét, trụ 34 mặt / 64 nét
    var CHU = { none: "Hai khối kín: hộp 6,00 m³ và trụ 2,60 m³, đang chồng lên nhau.", union: "Union: gộp thành một khối 7,20 m³.", intersect: "Intersect: chỉ còn phần giao nhau, 1,40 m³.", subtract_th: "Subtract: trụ là dao cắt và biến mất. Hộp còn 4,60 m³.", subtract_ht: "Subtract: hộp là dao cắt và biến mất. Trụ còn 1,20 m³.", trim_th: "Trim: trụ cắt hộp nhưng trụ vẫn còn. Bật Tách rời để nhìn rõ.", trim_ht: "Trim: hộp cắt trụ nhưng hộp vẫn còn. Bật Tách rời để nhìn rõ." };
    function ve() {
      var k = op === "subtract" || op === "trim" ? op + "_" + tt : op, d = MAU.solid[k], s = tuSU(d), nf = 0, ne = 0;
      if (k === "none" || k === "trim_ht") { nf = 6; ne = 12; } else if (k === "trim_th") { nf = 34; ne = d.dauTru || 64; }
      if ($("#s7tach").checked && nf) { var v = k === "trim_th" ? [2300, 0, 0] : [-2600, 0, 0]; s.mat.forEach(function (f, i) { if (i < nf) f.t = dich(f.t, v); }); s.net[0].e = dich(d.e.slice(0, ne * 6), v).concat(d.e.slice(ne * 6)); }
      s.mat.forEach(function (f) { f.k = 0; }); V.dat(s.mat, s.net); tb("#tb7", CHU[k]);
      if (k === "subtract_th") xong("7-sub"); if (k === "trim_th") xong("7-trim"); if (k === "intersect") xong("7-int");
    }
    seg("#s7op", function (v) { op = v; ve(); }); seg("#s7tt", function (v) { tt = v; ve(); }); $("#s7tach").onchange = function () { ve(); V.vua(); }; ve(); V.vua(true, .9);
  };

  /* ================= Bài 8 ================= */
  function catTai(P) { // tam giác hoá đa giác đơn (ngược kim đồng hồ)
    var I = P.map(function (_, i) { return i; }), T = [], an = 0; function cr(a, b, c) { return (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); }
    while (I.length > 3 && an++ < 999) for (var i = 0; i < I.length; i++) { var a = P[I[(i + I.length - 1) % I.length]], b = P[I[i]], c = P[I[(i + 1) % I.length]]; if (cr(a, b, c) <= 0) continue; if (I.some(function (k) { var p = P[k]; return p !== a && p !== b && p !== c && cr(a, b, p) >= 0 && cr(b, c, p) >= 0 && cr(c, a, p) >= 0; })) continue; T.push(I[(i + I.length - 1) % I.length], I[i], I[(i + 1) % I.length]); I.splice(i, 1); break; }
    return T.concat(I);
  }
  KT[8] = function () {
    var ho = []; for (var i = 0; i < 28; i++) ho.push([10 + 6 * Math.cos(i / 28 * 6.2832), 7 + 4 * Math.sin(i / 28 * 6.2832)]);
    var DS = [{ p: [[0, 0], [40, 0], [40, 28], [0, 28]], h: 0, c: [.62, .7, .5] }, { p: [[3, 16], [15, 16], [15, 25], [3, 25]], h: 7, c: [.9, .88, .84], ho: 2 }, { p: [[20, 15], [37, 15], [37, 25], [29, 25], [29, 20], [20, 20]], h: 4, c: [.85, .74, .6], ho: 3 }, { p: ho, h: .12, c: [.5, .68, .76], ho: 9 }, { p: [[17, 0], [19, 0], [19, 11], [40, 11], [40, 13], [17, 13]], h: .15, c: [.6, .59, .58] }, { p: [[23, 2], [36, 2], [36, 9], [23, 9]], h: .35, c: [.8, .72, .62], ho: 0 }];
    var V = new View($("#cv8"), { xuong: bam, daiTruc: 50000 }), noi = {}, sai = 0, che = 0, cao = 0; V.cam = "ortho"; V.kieu = "shaded"; V.yaw = -90; V.pitch = 90; V.tam = [20000, 14000, 0]; V.dist = 62000;
    function diemHo(o) { var a = o.p[o.ho], b = o.p[(o.ho + 1) % o.p.length], nho = o.p.length > 10, k = nho ? 0 : .5 - .8 / Math.hypot(b[0] - a[0], b[1] - a[1]), t = function (s) { return [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s]; }; return [t(k), t(1 - k)]; }
    function ve() {
      var mat = [], e = [], phu = [];
      DS.forEach(function (o, n) {
        var h = che === 2 ? o.h * cao : 0, z = (n ? h * 1000 + (h ? 0 : 0) : 0);
        o.p.forEach(function (a, i) {
          var b = o.p[(i + 1) % o.p.length], w = [[a, b]]; if (o.ho === i && !noi[n]) { var d = diemHo(o); w = [[a, d[0]], [d[1], b]]; if (sai > 2) phu.push(vong((d[0][0] + d[1][0]) / 2, (d[0][1] + d[1][1]) / 2)); }
          w.forEach(function (x) { e.push(x[0][0] * 1000, x[0][1] * 1000, 0, x[1][0] * 1000, x[1][1] * 1000, 0); if (z) e.push(x[0][0] * 1000, x[0][1] * 1000, z, x[1][0] * 1000, x[1][1] * 1000, z); });
          if (z) { var A = [a[0] * 1000, a[1] * 1000, 0], B = [b[0] * 1000, b[1] * 1000, 0], C = [B[0], B[1], z], D = [A[0], A[1], z]; mat.push({ t: [].concat(A, B, C, A, C, D), n: phap(A, B, C), c: o.c }); if (o.p.length < 10) e.push.apply(e, A.concat(D)); }
        });
        if (che) { var t = []; catTai(o.p).forEach(function (i) { t.push(o.p[i][0] * 1000, o.p[i][1] * 1000, n ? z + (z ? 0 : 6) : -20); }); mat.push({ t: t, n: [0, 0, 1], c: che === 2 ? o.c : [.95, .95, .935] }); }
      });
      V.dat(mat, [{ e: e, w: 1.4, c: [.08, .08, .08] }]); V.datPhu([], phu);
    }
    function vong(x, y) { var e = []; for (var i = 0; i < 24; i++) { var a = i / 24 * 6.2832, b = (i + 1) / 24 * 6.2832; e.push((x + Math.cos(a)) * 1000, (y + Math.sin(a)) * 1000, 0, (x + Math.cos(b)) * 1000, (y + Math.sin(b)) * 1000, 0); } return { e: e, c: [.84, .23, .2], w: 2.5 }; }
    function con() { return DS.filter(function (o, n) { return o.ho != null && !noi[n]; }).length; }
    function bam(x, y) {
      if (che) return false; var trung = false;
      DS.forEach(function (o, n) { if (o.ho == null || noi[n]) return; var d = diemHo(o), p = V.chieu([(d[0][0] + d[1][0]) * 500, (d[0][1] + d[1][1]) * 500, 0]); if (Math.hypot(p[0] - x, p[1] - y) < 22) { noi[n] = 1; trung = true; } });
      if (trung) { if (!con()) { xong("8-ho"); tb("#tb8", "Mọi nét đã kín. Bấm Tạo mặt."); } else tb("#tb8", "Đã nối. Còn " + con() + " chỗ hở."); ve(); return true; }
      sai++; if (sai === 3) { ve(); tb("#tb8", "Mình khoanh đỏ các chỗ hở còn lại cho dễ thấy."); } return false;
    }
    $("#s8mat").onclick = function () { if (con()) { tb("#tb8", "Chưa tạo được mặt: còn " + con() + " chỗ hở nét.", true); return; } if (che) return; che = 1; ve(); xong("8-mat"); tb("#tb8", "Nét kín thì có mặt ngay. Bấm Kéo khối."); };
    $("#s8khoi").onclick = function () {
      if (!che) { tb("#tb8", "Chưa có mặt để kéo. Tạo mặt trước.", true); return; } if (che === 2) return; che = 2; V.cam = "persp"; V.dist = 78000; V.den({ yaw: -60, pitch: 38 }); var t0 = performance.now();
      (function b(t) { cao = Math.max(.001, Math.min(1, (t - t0) / 800)); ve(); if (cao < 1) requestAnimationFrame(b); })(t0); xong("8-khoi"); tb("#tb8", "Mỗi màu một loại. Tiếp theo: chuột phải, Select, All with same Material, rồi Make Group từng màu.");
    };
    $("#s8lai").onclick = function () { noi = {}; sai = 0; che = 0; cao = 0; V.cam = "ortho"; V.dist = 62000; V.den({ yaw: -90, pitch: 90 }); ve(); tb("#tb8", "Có 4 chỗ hở."); }; ve();
    window.__v8 = { V: V, ds: DS, ho: diemHo };

    var B = ["Trong CAD: chia layer, đóng kín nét, hạn chế spline, có khung bản vẽ", "Import vào SketchUp, đơn vị milimét", "Dọn nét thừa, nét hở bằng Edge Tools", "Tạo mặt bằng Face Finder", "Kéo khối bằng Push/Pull hoặc Joint Push Pull", "Tô màu phân biệt từng loại", "Tách group theo màu bằng Select, All with same Material"], T = [3, 0, 5, 2, 6, 1, 4], ol = $("#xep8");
    function xep(l) { ol.innerHTML = T.map(function (k, i) { return "<li" + (l && k !== i ? ' class="lech"' : "") + "><span>" + B[k] + '</span><button data-i="' + i + '" data-d="-1" aria-label="Đưa lên"' + (i ? "" : " disabled") + '>↑</button><button data-i="' + i + '" data-d="1" aria-label="Đưa xuống"' + (i < T.length - 1 ? "" : " disabled") + ">↓</button></li>"; }).join(""); }
    ol.onclick = function (e) { var b = e.target.closest("button"); if (!b) return; var i = +b.dataset.i, j = i + +b.dataset.d, t = T[i]; T[i] = T[j]; T[j] = t; xep(); var n = $('button[data-i="' + j + '"][data-d="' + b.dataset.d + '"]', ol); if (n && !n.disabled) n.focus(); };
    $("#xep8soat").onclick = function () { var l = T.filter(function (k, i) { return k !== i; }).length; xep(true); tb("#xep8tb", l ? "Còn " + l + " bước lệch chỗ (vạch cam)." : "Đúng quy trình.", l); if (!l) xong("8-tt"); }; xep();
  };

  /* ================= Bài 9 ================= */
  KT[9] = function () {
    var W = 100, H = 64, V = new View($("#cv9"), { daiTruc: 120000 }), kieu = "net"; V.tam = [50000, 32000, 4000]; V.dist = 185000; V.yaw = -62; V.pitch = 36; V.kieu = "shaded";
    function h(x, y) { function g(a, b, s, k) { return k * Math.exp(-((x - a) * (x - a) + (y - b) * (y - b)) / (2 * s * s)); } return 4 + g(38, 40, 13, 15) + g(68, 26, 15, 11) + g(12, 10, 12, 5) - g(55, 60, 12, 4) + 1.2 * Math.sin(x / 9) * Math.cos(y / 8); }
    function trong(x, y) { var a = Math.atan2(y - 34, (x - 50) * .8), r = Math.hypot((x - 50) * .8, y - 34); return r < 19 + 3 * Math.sin(3 * a) + 2 * Math.cos(5 * a); }
    var dm = []; (function () { // đồng mức: marching squares
      var N = 100, M = 64; for (var L = 2; L < 22; L += 2) for (var i = 0; i < N; i++) for (var j = 0; j < M; j++) {
        var P = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(function (p) { var x = p[0] * W / N, y = p[1] * H / M; return [x, y, h(x, y)]; }), q = [];
        for (var k = 0; k < 4; k++) { var a = P[k], b = P[(k + 1) % 4]; if ((a[2] - L) * (b[2] - L) < 0) { var t = (L - a[2]) / (b[2] - a[2]); q.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } }
        for (k = 0; k + 1 < q.length; k += 2) dm.push(q[k][0], q[k][1], q[k + 1][0], q[k + 1][1], L);
      }
    })();
    var ranh = []; (function () { var p = null, d = null; for (var i = 0; i <= 90; i++) { var a = i / 90 * 6.28318, r = 19 + 3 * Math.sin(3 * a) + 2 * Math.cos(5 * a), q = [50 + r * Math.cos(a) / .8, 34 + r * Math.sin(a)]; if (p) ranh.push([p, q]); p = q; } })();
    function ve() {
      var cao = +$("#t9cao").value / 100, n = +$("#t9luoi").value, e = [], mat = [], net = [], dem = 0;
      for (var i = 0; i < dm.length; i += 5) { var z = dm[i + 4] * cao * 1000 + (kieu === "net" ? 0 : 60); e.push(dm[i] * 1000, dm[i + 1] * 1000, z, dm[i + 2] * 1000, dm[i + 3] * 1000, z); }
      net.push({ e: e, w: kieu === "net" ? 1.6 : 1, c: kieu === "net" ? [.1, .1, .1] : [.1, .1, .1, .45] });
      if (kieu !== "net") {
        var tr = { t: [], nn: [], n: [0, 0, 1], c: [.4, .62, .3] }, ng = { t: [], nn: [], n: [0, 0, 1], c: [.78, .78, .75] }, le = [];
        var P = function (x, y) { return [x * 1000, y * 1000, h(x, y) * cao * 1000]; }, Nn = function (x, y) { var a = (h(x + .5, y) - h(x - .5, y)) * cao, b = (h(x, y + .5) - h(x, y - .5)) * cao, l = Math.hypot(a, b, 1); return [-a / l, -b / l, 1 / l]; };
        var o = function (x0, y0, x1, y1, G) { var A = [x0, y0], B = [x1, y0], C = [x1, y1], D = [x0, y1]; [A, B, C, A, C, D].forEach(function (p) { G.t.push.apply(G.t, P(p[0], p[1])); G.nn.push.apply(G.nn, Nn(p[0], p[1])); }); le.push.apply(le, P(x0, y0).concat(P(x1, y0), P(x0, y0), P(x0, y1))); dem++; };
        var tho = kieu === "gop" ? Math.max(4, Math.round(n / 4)) : n, k = Math.round(n / tho), m = Math.max(3, Math.round(tho * H / W));
        for (i = 0; i < tho; i++) for (var j = 0; j < m; j++) {
          var x0 = i * W / tho, y0 = j * H / m, dx = W / tho, dy = H / m;
          var tg = kieu === "gop" && [0, .25, .5, .75, 1].some(function (u) { return [0, .25, .5, .75, 1].some(function (v) { return trong(x0 + dx * u, y0 + dy * v); }); });
          if (tg) for (var a = 0; a < k; a++) for (var b = 0; b < k; b++) { var xx = x0 + a * dx / k, yy = y0 + b * dy / k; o(xx, yy, xx + dx / k, yy + dy / k, trong(xx + dx / k / 2, yy + dy / k / 2) ? tr : ng); }
          else o(x0, y0, x0 + dx, y0 + dy, kieu === "gop" ? ng : tr);
        }
        mat = [tr, ng].filter(function (g) { return g.t.length; }); net.push({ e: le, w: .8, c: [.05, .12, .05, .5] });
        if (kieu === "gop") { var r = []; ranh.forEach(function (s) { r.push(s[0][0] * 1000, s[0][1] * 1000, h(s[0][0], s[0][1]) * cao * 1000 + 150, s[1][0] * 1000, s[1][1] * 1000, h(s[1][0], s[1][1]) * cao * 1000 + 150); }); net.push({ e: r, w: 3, c: [.84, .23, .2] }); }
        var day = n * Math.max(3, Math.round(n * H / W));
        tb("#tb9", kieu === "gop" ? "Gộp: " + dem + " mặt, nếu mịn toàn bộ là " + day + ". Trong ranh (nét đỏ) vẫn chi tiết." : "Lưới có " + dem + " mặt. " + (n < 32 ? "Còn gãy, tăng mật độ." : "Đã mịn, nhưng file nặng dần theo số mặt."));
      } else tb("#tb9", cao < .05 ? "Đồng mức từ CAD đang nằm phẳng. Kéo thanh cao độ để nâng." : cao < .95 ? "Mỗi đường lên một cao độ, cách nhau 2 m. Kéo tới hết." : "Đủ cao độ. Bấm Tạo lưới.");
      if (cao > .95) { xong("9-cao"); if (kieu === "luoi" && n >= 32) xong("9-luoi"); if (kieu === "gop" && n >= 32) xong("9-gop"); }
      else if (kieu !== "net" && cao < .05) tb("#tb9", "Lưới phẳng lì vì đồng mức chưa có cao độ. Đây là lỗi hay gặp nhất với TopoShaper.", true);
      V.dat(mat, net);
    }
    $("#t9cao").oninput = ve; $("#t9luoi").oninput = ve; seg("#t9kieu", function (v) { kieu = v; ve(); }); ve();

    /* SubD Catmull–Clark */
    var Q = new View($("#cv9b"), { truc: false }), muc = 0, luoi = "quad"; Q.kieu = "shaded"; Q.tam = [0, 0, 5000]; Q.dist = 27000; Q.pitch = 14;
    function goc() {
      var van = +$("#q9van").value * Math.PI / 180, eo = +$("#q9eo").value / 100, v = [], f = [], T = 5;
      for (var i = 0; i <= T; i++) { var u = i / T, r = 2300 * (1 + (eo - 1) * Math.sin(u * Math.PI)) * (1 - .25 * u); for (var k = 0; k < 4; k++) { var a = van * u + k * Math.PI / 2 + Math.PI / 4; v.push([Math.cos(a) * r * 1.35, Math.sin(a) * r, u * 10000]); } }
      for (i = 0; i < T; i++) for (k = 0; k < 4; k++) f.push([i * 4 + k, i * 4 + (k + 1) % 4, i * 4 + 4 + (k + 1) % 4, i * 4 + 4 + k]); f.push([3, 2, 1, 0], [T * 4, T * 4 + 1, T * 4 + 2, T * 4 + 3]);
      if (luoi === "tri") { var g = []; f.forEach(function (q) { g.push([q[0], q[1], q[2]], [q[0], q[2], q[3]]); }); f = g; } return { v: v, f: f };
    }
    function tb3(ds) { var s = [0, 0, 0]; ds.forEach(function (p) { s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; }); return s.map(function (x) { return x / ds.length; }); }
    function sub(m) {
      var v = m.v, F = m.f.map(function (f) { return tb3(f.map(function (i) { return v[i]; })); }), E = {}, key = function (a, b) { return a < b ? a + "_" + b : b + "_" + a; };
      m.f.forEach(function (f, n) { f.forEach(function (a, i) { var b = f[(i + 1) % f.length], k = key(a, b); (E[k] = E[k] || { a: a, b: b, f: [] }).f.push(n); }); });
      var ra = [], quanh = v.map(function () { return { f: [], m: [] }; }); m.f.forEach(function (f, n) { f.forEach(function (i) { quanh[i].f.push(F[n]); }); });
      for (var k in E) { var e = E[k], g = tb3([v[e.a], v[e.b]]); quanh[e.a].m.push(g); quanh[e.b].m.push(g); }
      v.forEach(function (p, i) { var q = quanh[i], n = q.f.length, a = tb3(q.f), b = tb3(q.m); ra.push(p.map(function (x, k) { return (a[k] + 2 * b[k] + (n - 3) * x) / n; })); });
      var f0 = ra.length; F.forEach(function (p) { ra.push(p); }); for (k in E) { e = E[k]; e.i = ra.length; ra.push(tb3([v[e.a], v[e.b], F[e.f[0]], F[e.f[1]]])); }
      var ff = []; m.f.forEach(function (f, n) { f.forEach(function (a, i) { ff.push([a, E[key(a, f[(i + 1) % f.length])].i, f0 + n, E[key(a, f[(i + f.length - 1) % f.length])].i]); }); }); return { v: ra, f: ff };
    }
    var coQuad = false;
    function veQ() {
      var g = goc(), m = g, i; for (i = 0; i < muc; i++) m = sub(m); var nv = m.v.map(function () { return [0, 0, 0]; }), t = [], nn = [], e = [];
      var fn = m.f.map(function (f) { var n = phap(m.v[f[0]], m.v[f[1]], m.v[f[2]]); if (f.length === 4) { var b = phap(m.v[f[0]], m.v[f[2]], m.v[f[3]]); n = n.map(function (x, k) { return x + b[k]; }); } f.forEach(function (j) { nv[j] = nv[j].map(function (x, k) { return x + n[k]; }); }); return n; });
      m.f.forEach(function (f, q) { (f.length === 4 ? [0, 1, 2, 0, 2, 3] : [0, 1, 2]).forEach(function (j) { t.push.apply(t, m.v[f[j]]); nn.push.apply(nn, muc > 1 ? nv[f[j]] : fn[q]); }); f.forEach(function (a, j) { var b = f[(j + 1) % f.length]; if (a < b) e.push.apply(e, m.v[a].concat(m.v[b])); }); });
      var kg = []; g.f.forEach(function (f) { f.forEach(function (a, j) { var b = f[(j + 1) % f.length]; if (a < b) kg.push.apply(kg, g.v[a].concat(g.v[b])); }); });
      Q.dat([{ t: t, nn: nn, n: [0, 0, 1], c: [.93, .92, .9] }], [{ e: e, w: muc > 1 ? .8 : 1.4, c: [.1, .1, .1, muc > 1 ? .55 : 1] }]); Q.datPhu([], muc ? [{ e: kg, w: 1, c: [.84, .23, .2, .55] }] : []);
      if (luoi === "quad" && muc >= 2) { xong("9-sub"); coQuad = true; } if (luoi === "tri" && muc >= 1) xong("9-tri");
      tb("#tb9b", (luoi === "quad" ? "Lưới quad, " : "Lưới tam giác, ") + m.f.length + " mặt. " + (muc === 0 ? "Đây là khối lowpoly gốc." : luoi === "quad" ? "Dòng lưới chạy đều theo thân tháp. Nét đỏ là khối gốc." : "Lưới lệch và dồn về đường chéo, mặt cong dễ lồi lõm."));
    }
    $("#q9van").oninput = veQ; $("#q9eo").oninput = veQ; seg("#q9muc", function (v) { muc = +v; veQ(); }); seg("#q9luoi", function (v) { luoi = v; veQ(); }); veQ();
  };

  veTienDo(); moBai();
})();
