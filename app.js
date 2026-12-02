/* NabungYuk v1.0.0 | © 2026 Glacia Rosariana Eden, Nur Lisa Eriyanti, Nixy Ayndine Liona | Supported by: mrk29 */
(function () {
  "use strict";
  var C = window.NC, I = window.NI;
  var VERSI = "1.0.0", KEY = "nabungyuk:v1";
  var FORM = "https://docs.google.com/forms/d/e/1FAIpQLSf5K59P_kV6HXW7yqahJCWZ7IhMzu3pfnGdcFztNLd0a3-5eA/viewform?usp=pp_url&entry.474512860={v}&entry.1828892893={p}";
  var LAMPU = "https://mrk29-feb.github.io/lampu-pindar/", MODALOGI = "https://mrk29-feb.github.io/modalogi/";
  var KREDIT = "© 2026 Glacia Rosariana Eden, Nur Lisa Eriyanti, Nixy Ayndine Liona";
  var FAKTA = [
    "Tabungan di bank dijamin LPS sampai Rp2 miliar per nasabah per bank, selama bunganya nggak melebihi bunga penjaminan LPS.",
    "Patokan 50/30/20: 50% buat kebutuhan, 30% buat keinginan, 20% buat tabungan. Nggak harus persis, yang penting ada porsinya.",
    "Dana darurat idealnya 3 sampai 6 kali pengeluaran bulanan. Fungsinya biar kejadian mendadak nggak bikin kamu ngutang.",
    "Bunga pindar konsumtif paling tinggi 0,3% per hari. Kedengarannya kecil, tapi kalau setahun setara 109,5%.",
    "Paylater itu tetap utang. Kalau telat bayar, catatannya masuk SLIK OJK dan bisa ngaruh ke pengajuan kredit kamu nanti.",
    "Janji untung besar, pasti, dan tanpa risiko adalah ciri investasi bodong. Cek dulu legalitasnya di situs resmi OJK.",
    "Pisahin rekening tabungan dari rekening harian. Uang yang nggak kelihatan tiap hari lebih jarang kepakai.",
    "Setor dulu pas uang masuk, baru belanja. Kalau nunggu sisa di akhir bulan, biasanya sisanya nggak ada.",
    "Harga barang bisa naik dari waktu ke waktu. Buat target yang lama, cek ulang harganya tiap beberapa bulan.",
    "Nabung sedikit tapi rutin lebih gampang dijaga daripada nabung besar tapi jarang."
  ];
  var RAYA = { 25: "Seperempat jalan! Awal yang mantap.", 50: "Setengah jalan! {t} udah separuh jadi milikmu.", 75: "Tinggal dikit lagi. Tiga perempatnya udah kamu kumpulin.", 100: "Kekumpul! {t} sekarang bisa kamu wujudin." };
  var KARTU = { 0: "Langkah pertama", 25: "Seperempat jalan", 50: "Setengah jalan", 75: "Tinggal dikit lagi", 100: "Kesampaian!" };

  /* ---------- Ikon ---------- */
  var IC = {
    home: '<path d="M5 12H3l9-9 9 9h-2"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"/><path d="M9 21v-6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v6"/>',
    award: '<circle cx="12" cy="9" r="6"/><path d="M12 15l3.4 5.9 1.6-3.2 3.6.2-3.4-5.9"/><path d="M6.8 12l-3.4 5.9 3.6-.2 1.6 3.2 3.4-5.9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    back: '<path d="M15 6l-6 6 6 6"/>', x: '<path d="M18 6L6 18M6 6l12 12"/>', plus: '<path d="M12 5v14M5 12h14"/>',
    ext: '<path d="M12 6H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/><path d="M11 13l9-9M15 4h5v5"/>',
    coin: '<circle cx="12" cy="12" r="8"/><path d="M12 8v8M9.5 10.5c0-1 1-1.5 2.5-1.5s2.5.6 2.5 1.6c0 2.4-5 1.2-5 3.6 0 1 1 1.8 2.5 1.8s2.5-.6 2.5-1.5"/>',
    out: '<path d="M12 4v12M7 11l5 5 5-5"/><path d="M5 20h14"/>', share: '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.3 10.8l7.4-3.6M8.3 13.2l7.4 3.6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="M13.5 6.5l4 4"/>', cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M16 3v4M8 3v4M4 11h16"/>',
    chev: '<path d="M9 6l6 6-6 6"/>', arch: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>'
  };
  function ic(n) { return '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + IC[n] + "</svg>"; }

  /* ---------- Penyimpanan ---------- */
  function today() {
    try { var d = localStorage.getItem("nabungyuk:debugToday"); if (d) return d; } catch (e) {}
    return C.todayStr();
  }
  function fresh() { return { versiData: 1, profil: null, target: [], fakta: [], faktaIdx: 0, maafTerakhir: null, cadanganTerakhir: null, cadanganTunda: null, dibuat: today(), banner: { tutup: 0, tutupTgl: null } }; }
  function load() {
    try { var raw = localStorage.getItem(KEY); if (raw) { var d = JSON.parse(raw); if (d && d.versiData) return Object.assign(fresh(), d); } } catch (e) {}
    return fresh();
  }
  var S = load();
  var saveFailNotified = false;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { if (!saveFailNotified) { saveFailNotified = true; toast("Datamu belum kesimpan. Coba cek ruang penyimpanan HP atau mode browsernya."); } }
  }

  /* ---------- Util ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function rp(n) { return C.fmtRp(n); }
  function payday() { return S.profil && S.profil.gajian ? S.profil.gajian : null; }
  function aktif() { return S.target.filter(function (t) { return t.status === "aktif"; }); }
  function byId(id) { for (var i = 0; i < S.target.length; i++) if (S.target[i].id === id) return S.target[i]; return null; }
  function kat(k) { for (var i = 0; i < I.KATEGORI.length; i++) if (I.KATEGORI[i].key === k) return I.KATEGORI[i]; return I.KATEGORI[7]; }
  function ill(t, size, stage) { return I.svg(t.kategori, stage == null ? I.stageOf(C.persen(t)) : stage, t.ikon, size); }
  function isStandalone() { return (window.matchMedia && matchMedia("(display-mode: standalone)").matches) || navigator.standalone === true; }
  function isIOS() { return /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1); }
  function device() {
    var u = navigator.userAgent;
    var os = /Android/.test(u) ? "Android" : /iPhone|iPad|iPod/.test(u) || isIOS() ? "iOS" : /Windows/.test(u) ? "Windows" : /Mac OS X/.test(u) ? "macOS" : /Linux/.test(u) ? "Linux" : "Lainnya";
    var br = /SamsungBrowser/.test(u) ? "Samsung Internet" : /Edg\//.test(u) ? "Edge" : /OPR\//.test(u) ? "Opera" : /Firefox|FxiOS/.test(u) ? "Firefox" : /CriOS|Chrome/.test(u) ? "Chrome" : /Safari/.test(u) ? "Safari" : "Lainnya";
    return os + ", " + br + (isStandalone() ? " (terpasang)" : "");
  }
  function track(name) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: location.host + "/event/" + name, title: name, event: true }); } catch (e) {}
  }
  var toastTimer;
  function toast(msg) {
    var el = document.getElementById("toast"); el.textContent = msg; el.classList.add("on");
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { el.classList.remove("on"); }, 3200);
  }
  function digits(v) { var d = String(v || "").replace(/\D/g, ""); return d ? parseInt(d, 10) : 0; }
  function moneyInput(key, val, ph) {
    return '<input class="money" inputmode="numeric" autocomplete="off" data-money="' + key + '" value="' + (val ? rp(val) : "") + '" placeholder="' + (ph || "Rp0") + '">';
  }
  function plusDays(n) { return C.addDays(today(), n); }

  /* ---------- State UI ---------- */
  var ui = { view: "home", step: 1, draft: null, detail: null, sheet: null, err: {}, onb: 1, onbData: {} };
  var deferredPrompt = null, swWaiting = null;

  function go(view, extra) {
    ui.view = view; ui.err = {};
    if (extra) Object.keys(extra).forEach(function (k) { ui[k] = extra[k]; });
    if (view !== "home") try { history.pushState({ v: view }, ""); } catch (e) {}
    render(); window.scrollTo(0, 0);
  }
  function openSheet(type, data) {
    ui.sheet = { type: type, data: data || {} }; ui.err = {};
    try { history.pushState({ s: type }, ""); } catch (e) {}
    renderSheet();
  }
  function closeSheet(silent) { ui.sheet = null; renderSheet(); if (!silent) render(); }
  window.addEventListener("popstate", function () {
    if (ui.sheet) { closeSheet(); return; }
    if (ui.view === "buat" && ui.step > 1) { ui.step--; render(); try { history.pushState({}, ""); } catch (e) {} return; }
    if (ui.view !== "home") { ui.view = ui.view === "detail" || ui.view === "buat" || ui.view === "komit" ? "home" : "home"; render(); }
  });

  /* ---------- Kartu maaf ---------- */
  function prosesMaaf() {
    var pakai = false, t0 = today();
    aktif().forEach(function (t) {
      C.missed(t, payday(), t0).forEach(function (w) {
        if (C.maafTersedia(S.maafTerakhir, w.end)) { t.maaf = (t.maaf || []).concat([w.end]); S.maafTerakhir = w.end; pakai = true; }
      });
    });
    if (pakai) { save(); setTimeout(function () { toast("Kartu maaf kepakai. Streakmu aman kali ini."); }, 600); }
  }

  /* ---------- Render utama ---------- */
  var root = document.getElementById("app");
  function header(back) {
    var left = back ? '<button class="back" data-a="' + back + '">' + ic("back") + "Kembali</button>" : '<div class="brand">' + I.SYMBOL + "NabungYuk</div>";
    var right = S.profil ? '<button class="hai" data-a="tab-menu">Hai, ' + esc(S.profil.nama) + "</button>" : "";
    return '<header class="top">' + left + right + "</header>";
  }
  function nav() {
    var t = ui.view;
    function b(v, n, l) { return '<button class="' + (t === v ? "on" : "") + '" data-a="tab-' + v + '">' + ic(n) + l + "</button>"; }
    return '<nav class="nav"><div>' + b("home", "home", "Beranda") + b("capai", "award", "Pencapaian") + b("menu", "menu", "Menu") + "</div></nav>";
  }
  function render() {
    var h = "", withNav = false;
    if (!S.profil) h = viewOnb();
    else if (ui.view === "buat") h = viewBuat();
    else if (ui.view === "komit") h = viewKomit();
    else if (ui.view === "detail") h = viewDetail();
    else if (ui.view === "capai") { h = viewCapai(); withNav = true; }
    else if (ui.view === "menu") { h = viewMenu(); withNav = true; }
    else { ui.view = "home"; h = viewHome(); withNav = true; }
    root.className = withNav ? "" : "no-nav";
    root.innerHTML = h + (withNav ? nav() : "");
  }

  /* ---------- Pembuka (L1-L3) ---------- */
  function viewOnb() {
    var d = ui.onbData, s = ui.onb, h = '<header class="top"><div class="brand">' + I.SYMBOL + "NabungYuk</div></header>";
    h += '<div class="steps"><i class="on"></i><i class="' + (s >= 2 ? "on" : "") + '"></i><i class="' + (s >= 3 ? "on" : "") + '"></i></div>';
    if (s === 1) {
      h += '<div class="empty" style="padding-top:10px">' + I.svg("lainnya", 3, "⭐", 180) + "</div>";
      h += "<h1>Hai! Kenalan dulu, yuk</h1>";
      h += '<div class="field"><label for="fNama">Panggil kamu siapa?</label><input type="text" id="fNama" data-k="nama" maxlength="15" autocomplete="given-name" placeholder="Nama panggilan" value="' + esc(d.nama || "") + '">' + (ui.err.nama ? '<p class="err">' + ui.err.nama + "</p>" : "") + "</div>";
      h += '<button class="btn primary block" data-a="onb-next">Lanjut</button>';
    } else if (s === 2) {
      h += "<h1>Biar nggak salah paham</h1>";
      h += '<div class="note" style="margin:18px 4px"><p>NabungYuk nggak nyimpen uangmu. Uangnya tetap di rekening, dompet digital, atau celenganmu sendiri. Di sini kamu bikin rencana, nyatet setoran, dan mantau progresnya.</p><p style="margin:0">Semua datamu cuma ada di HP ini. Kami nggak bisa lihat isinya.</p></div>';
      h += '<button class="btn primary block" data-a="onb-next">Oke, ngerti</button>';
    } else {
      h += "<h1>Kapan biasanya kamu pegang uang?</h1>";
      var opt = '<option value="">Nggak tentu</option>';
      for (var i = 1; i <= 31; i++) opt += '<option value="' + i + '"' + (+d.gajian === i ? " selected" : "") + ">Tanggal " + i + "</option>";
      h += '<div class="field"><label for="fGaji">Tanggal gajian atau kiriman</label><select id="fGaji" data-k="gajian">' + opt + "</select></div>";
      h += '<div class="field"><label>Pemasukan per bulan (boleh dikosongin)</label>' + moneyInput("pemasukan", d.pemasukan) + '<p class="help">Buat ngecek rencana nabungmu masih masuk akal atau nggak.</p></div>';
      h += '<button class="btn primary block" data-a="onb-next">Mulai</button>';
    }
    return h;
  }

  /* ---------- Beranda (L4) ---------- */
  function viewHome() {
    var h = header(), a = aktif(), t0 = today();
    if (swWaiting) h += '<div class="banner lav"><div style="flex:1">Ada versi baru NabungYuk.<div class="acts2"><button data-a="update">Perbarui</button></div></div></div>';
    if (a.length === 0) {
      h += '<div class="empty">' + I.svg("lainnya", 1, "✨", 200) + "<h1>Mau nabung buat apa, " + esc(S.profil.nama) + "?</h1><p class=\"muted\">Bikin target pertamamu. Nggak sampai semenit kok.</p>";
      h += '<button class="btn primary block" data-a="buat">Bikin target</button></div>';
      return h;
    }
    h += installBanner() + backupBanner();
    var tot = 0; a.forEach(function (t) { tot += C.terkumpul(t); });
    h += '<div class="total"><span class="muted">Total terkumpul</span><b>' + rp(tot) + "</b></div>";
    a.forEach(function (t, i) {
      var w = C.windows(t, payday(), t0), last = w[w.length - 1];
      var kelewat = last && !last.ok && (t.maaf || []).indexOf(last.end) < 0;
      var pct = C.persen(t);
      h += '<button class="tcard note ' + (i === 1 ? "alt" : i === 2 ? "alt2" : "") + '" data-a="detail" data-id="' + t.id + '">' + ill(t, 76);
      h += '<div><div class="tname">' + esc(t.nama) + '</div><div class="bar"><i style="width:' + pct.toFixed(1) + '%"></i></div>';
      h += '<div class="small">' + rp(C.terkumpul(t)) + " dari " + rp(t.harga) + "</div>";
      h += '<div class="tiny">' + (pct >= 100 ? "Udah kekumpul" : "Kira-kira tercapai " + C.fmtBulan(C.proyeksi(t, payday(), t0))) + '</div>';
      if (pct < 100) h += '<div style="margin-top:6px"><span class="pill ' + (kelewat ? "warn" : "") + '">' + (kelewat ? "Ada setoran kelewat" : "Sesuai rencana") + "</span></div>";
      h += "</div></button>";
    });
    h += '<button class="fab" data-a="buat">' + ic("plus") + "Target baru</button>";
    return h;
  }
  function installBanner() {
    if (isStandalone() || !S.target.length || S.banner.tutup >= 2) return "";
    if (S.banner.tutup === 1 && S.banner.tutupTgl && C.daysBetween(S.banner.tutupTgl, today()) < 3) return "";
    if (deferredPrompt) return '<div class="banner"><div style="flex:1">Pasang NabungYuk di layar HP, biar bisa dibuka tanpa internet dan datamu lebih awet.<div class="acts2"><button data-a="install">Pasang</button><button data-a="install-no">Nanti aja</button></div></div></div>';
    if (isIOS()) return '<div class="banner"><div style="flex:1">Biar datamu lebih awet, pasang NabungYuk di layar HP: ketuk ikon Bagikan, lalu pilih Tambah ke Layar Utama.<div class="acts2"><button data-a="install-no">Nanti aja</button></div></div></div>';
    return "";
  }
  function backupBanner() {
    if (!S.target.length) return "";
    var t0 = today(), ref = S.cadanganTerakhir || S.dibuat;
    if (C.daysBetween(ref, t0) < 30) return "";
    if (S.cadanganTunda && C.daysBetween(S.cadanganTunda, t0) < 7) return "";
    return '<div class="banner peach"><div style="flex:1">Udah sebulan sejak cadangan terakhir. Simpan sekarang?<div class="acts2"><button data-a="backup">Simpan cadangan</button><button data-a="backup-no">Nanti aja</button></div></div></div>';
  }

  /* ---------- Buat target (L5-L8) ---------- */
  function newDraft() { return { kategori: null, nama: "", namaEdit: false, ikon: I.IKON[0], harga: 0, awal: 0, pengeluaran: 0, bulanDarurat: 3, mode: "A", setor: 0, frek: "bulan", tenggat: "", pilihB: null }; }
  function draftK(d) { return Math.max(0, (d.kategori === "darurat" ? d.pengeluaran * d.bulanDarurat : d.harga) - d.awal); }
  function draftHarga(d) { return d.kategori === "darurat" ? d.pengeluaran * d.bulanDarurat : d.harga; }

  function viewBuat() {
    var d = ui.draft, s = ui.step, h = header("buat-back");
    h += '<div class="steps">' + [1, 2, 3, 4].map(function (i) { return '<i class="' + (i <= s ? "on" : "") + '"></i>'; }).join("") + "</div>";
    if (s === 1) {
      h += "<h1>Nabung buat apa?</h1><div class=\"kgrid\">";
      I.KATEGORI.forEach(function (k) { h += '<button class="kbtn ' + (d.kategori === k.key ? "on" : "") + '" data-a="pilih-kat" data-v="' + k.key + '">' + I.svg(k.key, 4, k.key === "lainnya" ? "🎁" : null, 64) + "<span>" + k.label + "</span></button>"; });
      h += "</div>";
    } else if (s === 2) h += stepDetail(d);
    else if (s === 3) h += stepMode(d);
    else h += stepHasil(d);
    return h;
  }
  function stepDetail(d) {
    var h = "<h1>" + esc(kat(d.kategori).label) + "</h1>", e = ui.err;
    h += '<div class="field"><label for="fTn">Namanya</label><input type="text" id="fTn" data-k="nama" maxlength="30" value="' + esc(d.nama) + '">' + (e.nama ? '<p class="err">' + e.nama + "</p>" : "") + "</div>";
    if (d.kategori === "lainnya") {
      h += '<div class="field"><span class="lbl">Pilih ikonnya</span><div class="igrid">' + I.IKON.map(function (x) { return '<button class="' + (d.ikon === x ? "on" : "") + '" data-a="pilih-ikon" data-v="' + x + '">' + x + "</button>"; }).join("") + "</div></div>";
    }
    if (d.kategori === "darurat") {
      h += '<div class="field"><label>Pengeluaranmu sebulan kira-kira berapa?</label>' + moneyInput("pengeluaran", d.pengeluaran) + (e.harga ? '<p class="err">' + e.harga + "</p>" : "") + "</div>";
      h += '<div class="field"><span class="lbl">Mau siapin buat berapa bulan?</span><div class="seg"><button class="' + (d.bulanDarurat === 3 ? "on" : "") + '" data-a="darurat-bln" data-v="3">3 bulan</button><button class="' + (d.bulanDarurat === 6 ? "on" : "") + '" data-a="darurat-bln" data-v="6">6 bulan</button></div><p class="help">Patokan umum: 3 bulan kalau masih sendiri, 6 bulan kalau ada yang kamu tanggung.</p></div>';
      if (d.pengeluaran) h += '<div class="status info" id="daruratHasil">Target dana daruratmu: <b>' + rp(draftHarga(d)) + "</b></div>";
    } else {
      h += '<div class="field"><label>Harganya berapa?</label>' + moneyInput("harga", d.harga) + '<p class="help">Cek harga di toko atau marketplace dulu, terus tulis di sini.</p>' + (e.harga ? '<p class="err">' + e.harga + "</p>" : "") + "</div>";
    }
    h += '<div class="field"><label>Udah ada tabungan buat ini?</label>' + moneyInput("awal", d.awal) + '<p class="help">Isi uang yang udah kamu sisihin khusus buat target ini. Belum ada? Tulis 0.</p>' + (e.awal ? '<p class="err">' + e.awal + "</p>" : "") + "</div>";
    h += '<button class="btn primary block" data-a="step-next">Lanjut</button>';
    return h;
  }
  function stepMode(d) {
    var h = "<h1>Kamu lebih pas yang mana?</h1>", e = ui.err;
    h += '<button class="opt ' + (d.mode === "A" ? "on" : "") + '" data-a="mode" data-v="A"><b>Aku bisa setor segini</b><span>Nanti kami hitung kapan kesampaiannya.</span></button>';
    h += '<button class="opt ' + (d.mode === "B" ? "on" : "") + '" data-a="mode" data-v="B"><b>Aku butuh di tanggal tertentu</b><span>Nanti kami hitung harus setor berapa.</span></button>';
    if (d.mode === "A") {
      h += '<div class="field"><label>Setor berapa?</label>' + moneyInput("setor", d.setor) + '<div class="seg" style="margin-top:10px">' + ["hari", "minggu", "bulan"].map(function (f) { return '<button class="' + (d.frek === f ? "on" : "") + '" data-a="frek" data-v="' + f + '">Tiap ' + f + "</button>"; }).join("") + "</div>" + (e.setor ? '<p class="err">' + e.setor + "</p>" : "") + "</div>";
    } else {
      h += '<div class="field"><label for="fTgl">Kapan kamu butuh?</label><input type="date" id="fTgl" data-k="tenggat" min="' + plusDays(1) + '" value="' + esc(d.tenggat) + '">' + (e.tenggat ? '<p class="err">' + e.tenggat + "</p>" : "") + "</div>";
    }
    h += '<button class="btn primary block" data-a="step-next">Lihat hasilnya</button>';
    return h;
  }
  function simNominal(n) {
    var step = n >= 200000 ? 50000 : n >= 20000 ? 5000 : 1000, out = [];
    [0.6, 1.2, 1.5].forEach(function (f) { var v = Math.max(10000, Math.round(n * f / step) * step); if (v !== n && out.indexOf(v) < 0) out.push(v); });
    return out;
  }
  function totalBulananLain(exceptId) {
    var s = 0; aktif().forEach(function (t) { if (t.id !== exceptId && C.persen(t) < 100) s += C.toMonthly(t.setor, t.frek); }); return s;
  }
  function planFromDraft(d) {
    var K = draftK(d), t0 = today(), anchor = +t0.slice(8, 10);
    if (K <= 0) return { K: 0, date: t0, setor: d.setor || 100000, frek: d.frek || "bulan" };
    if (d.mode === "A") { var p = C.planA(K, d.setor, d.frek, payday(), t0, anchor); return { K: K, n: p.n, date: p.date, setor: d.setor, frek: d.frek }; }
    var b = C.planB(K, d.tenggat, t0), pick = d.pilihB && b[d.pilihB] ? d.pilihB : b.bulan ? "bulan" : b.minggu ? "minggu" : "hari";
    d.pilihB = pick;
    return { K: K, b: b, date: d.tenggat, setor: b[pick].nominal, frek: pick };
  }
  function stepHasil(d) {
    var p = planFromDraft(d), h = "", nm = esc(d.nama), t0 = today();
    h += '<div class="hero">' + I.svg(d.kategori, 0, d.ikon, 180) + "</div>";
    if (p.K <= 0) {
      h += '<div class="hasil"><div class="big">Uangnya udah cukup! Kamu bisa langsung wujudin ' + nm + ".</div></div>";
    } else if (d.mode === "A") {
      h += '<div class="hasil"><div class="big">Kalau setor ' + rp(d.setor) + " " + C.frekLabel(d.frek) + ", " + nm + " kesampaian sekitar " + C.fmtBulan(p.date) + '.</div><p style="margin:8px 0 0">Itu ' + p.n + " kali setor lagi.</p></div>";
      var sims = simNominal(d.setor);
      if (sims.length) {
        h += '<h2 style="font-size:17px;margin-top:18px">Coba nominal lain</h2><div class="chips">';
        sims.forEach(function (v) { var q = C.planA(p.K, v, d.frek, payday(), t0, +t0.slice(8, 10)); h += '<button class="chip" data-a="sim" data-v="' + v + '">' + rp(v) + ": " + C.durasi(C.daysBetween(t0, q.date)) + "</button>"; });
        h += "</div>";
      }
    } else {
      h += '<div class="hasil"><div class="big">Biar kekejar ' + C.fmtTgl(d.tenggat) + ", kamu perlu setor:</div>";
      ["hari", "minggu", "bulan"].forEach(function (f) { if (p.b[f]) h += '<button class="choice ' + (d.pilihB === f ? "on" : "") + '" data-a="pilihB" data-v="' + f + '"><span>' + rp(p.b[f].nominal) + " " + C.frekLabel(f) + "</span>" + (d.pilihB === f ? "✓" : "") + "</button>"; });
      h += '<p class="small" style="margin:10px 0 0">Pilih yang paling cocok sama ritme uangmu.</p></div>';
    }
    if (p.K > 0) {
      var tot = totalBulananLain(ui.draft.editId) + C.toMonthly(p.setor, p.frek), cek = C.cekRealistis(tot, S.profil.pemasukan);
      if (!cek) h += '<div class="status info">Mau tahu rencana ini masuk akal atau nggak? <button class="link" data-a="edit-pemasukan">Isi pemasukan bulananmu.</button></div>';
      else {
        var x = (Math.round(cek.pct * 10) / 10).toString().replace(".", ",");
        var msg = cek.level === "hijau" ? "Aman. Setoran semua targetmu " + x + "% dari pemasukan." : cek.level === "kuning" ? "Agak berat. Setoranmu " + x + "% dari pemasukan. Pastiin kebutuhan pokok tetap aman ya." : "Kebanyakan nih. Setoranmu " + x + "% dari pemasukan. Coba panjangin waktunya atau dahuluin satu target dulu.";
        h += '<div class="status ' + cek.level + '">' + msg + "</div>";
      }
      if (d.kategori !== "darurat") {
        var days = Math.max(1, C.daysBetween(t0, p.date)), pj = C.pindar(p.K, days, d.kategori === "usaha");
        h += '<div class="pinjam"><h3>Kalau maksa beli sekarang pakai pinjaman?</h3><p>Pinjam ' + rp(p.K) + " di pindar selama " + C.durasi(days) + " bisa kena bunga sampai <b>" + rp(pj.cost) + "</b>. Kalau sabar nabung, uang segitu tetap di kantongmu.</p>";
        h += '<p class="tiny" style="margin:0">Pakai batas maksimum bunga pindar dari OJK. Biaya sebenarnya tergantung tawarannya.</p></div>';
        h += '<a class="xlink" href="' + LAMPU + '" target="_blank" rel="noopener"><span>Lagi dapat tawaran pinjaman? Cek dulu di Lampu Pindar</span>' + ic("ext") + "</a>";
      }
      if (d.kategori === "usaha") h += '<a class="xlink" href="' + MODALOGI + '" target="_blank" rel="noopener"><span>Biar modalnya tepat guna, susun rencana usahanya di Modalogi</span>' + ic("ext") + "</a>";
    }
    h += '<div style="margin-top:20px"><button class="btn primary block" data-a="simpan-target">Simpan target</button></div>';
    return h;
  }
  function validateStep(s) {
    var d = ui.draft, e = {};
    if (s === 2) {
      var nm = (d.nama || "").trim();
      if (!nm) e.nama = "Kasih nama targetnya dulu ya.";
      var hg = draftHarga(d);
      if (d.kategori === "darurat" && !d.pengeluaran) e.harga = "Isi pengeluaran bulananmu dulu ya.";
      else if (hg < 10000) e.harga = "Harganya minimal Rp10.000 ya.";
      else if (hg > 1e10) e.harga = "Harganya kegedean. Maksimal Rp10.000.000.000.";
      if (d.awal > hg && hg >= 10000) e.awal = "Tabungan awalnya kelebihan dari harga. Cek lagi angkanya.";
    }
    if (s === 3) {
      if (d.mode === "A" && (!d.setor || d.setor < 1000)) e.setor = "Isi nominalnya dulu, minimal Rp1.000.";
      if (d.mode === "B" && (!d.tenggat || d.tenggat <= today())) e.tenggat = "Tanggalnya harus setelah hari ini ya.";
    }
    ui.err = e; return !Object.keys(e).length;
  }
  function simpanTarget() {
    var d = ui.draft, p = planFromDraft(d), t0 = today(), t;
    var harga = draftHarga(d);
    if (d.editId) {
      t = byId(d.editId);
      var frekBerubah = t.frek !== p.frek;
      Object.assign(t, { nama: d.nama.trim(), ikon: d.ikon, harga: harga, awal: d.awal, pengeluaran: d.pengeluaran, bulanDarurat: d.bulanDarurat, mode: d.mode, setor: p.setor, frek: p.frek, tenggat: d.mode === "B" ? d.tenggat : null, rencanaTgl: p.date });
      if (frekBerubah) { t.mulai = t0; t.maaf = []; }
      save(); toast("Perubahan kesimpan."); afterChange(t, 0); ui.detail = t.id; go("detail"); return;
    }
    t = { id: uid(), kategori: d.kategori, nama: d.nama.trim(), ikon: d.kategori === "lainnya" ? d.ikon : null, harga: harga, awal: d.awal, pengeluaran: d.pengeluaran, bulanDarurat: d.bulanDarurat,
      mode: d.mode, setor: p.setor, frek: p.frek, tenggat: d.mode === "B" ? d.tenggat : null, mulai: t0, rencanaTgl: p.date, surat: "", suratBuka: false, status: "aktif", setoran: [], milestone: [], maaf: [], dibuat: t0 };
    S.target.push(t); save(); track("target-dibuat-" + t.kategori);
    ui.detail = t.id; ui.komit = { surat: "" }; go("komit");
  }

  /* ---------- Komitmen (L9) ---------- */
  function jadwalTeks(t) {
    if (t.frek === "hari") return "tiap hari";
    if (t.frek === "minggu") return "tiap hari " + ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"][new Date(C.parseD(C.schedule("minggu", null, today(), 1)[0])).getUTCDay()];
    var dd = payday() || +t.mulai.slice(8, 10);
    return dd > 28 ? "tiap akhir bulan" : "tiap tanggal " + dd;
  }
  function viewKomit() {
    var t = byId(ui.detail); if (!t) { ui.view = "home"; return viewHome(); }
    var h = header() + "<h1>Satu langkah lagi</h1>";
    h += '<div class="card" style="margin-top:14px"><h3>Tulis pesan buat dirimu nanti</h3><p class="small muted">Kenapa kamu pengin ini? Pesannya dikunci dan baru kebuka pas targetnya kesampaian.</p>';
    h += '<textarea data-k="surat" maxlength="500" placeholder="Aku nabung ini karena...">' + esc(ui.komit.surat || "") + "</textarea></div>";
    h += '<div class="card" style="margin-top:14px"><h3>Pasang pengingat di kalender</h3><p class="small muted">Kami bikinin jadwal setoran yang bisa kamu simpan di kalender HP. Pengingatnya muncul ' + jadwalTeks(t) + " jam 7 malam.</p>";
    h += '<button class="btn block" data-a="ics" data-id="' + t.id + '">' + ic("cal") + "Unduh jadwal</button>" + (ui.komit.ics ? '<p class="help">Buka filenya, terus pilih simpan ke kalender.</p>' : "") + "</div>";
    h += '<div class="btn-row"><button class="btn ghost" data-a="komit-skip">Lewati</button><button class="btn primary" data-a="komit-done">Selesai</button></div>';
    return h;
  }

  /* ---------- Detail (L10) ---------- */
  function viewDetail() {
    var t = byId(ui.detail); if (!t) { ui.view = "home"; return viewHome(); }
    var t0 = today(), pct = C.persen(t), h = header("home");
    h += '<div class="hero">' + ill(t, 240) + '<div class="tname" style="font-size:20px">' + esc(t.nama) + '</div><div class="pct">' + Math.floor(pct) + '%</div>';
    h += '<div class="bar big"><i style="width:' + pct.toFixed(1) + '%"></i></div><div class="small">' + rp(C.terkumpul(t)) + " dari " + rp(t.harga) + "</div></div>";
    var stk = C.streak(t, payday(), t0);
    h += '<div class="stats"><div class="stat"><span>Rencana</span><b>' + rp(t.setor) + " " + C.frekLabel(t.frek).replace("tiap ", "/ ") + '</b></div>';
    h += '<div class="stat p"><span>' + (pct >= 100 ? "Status" : "Kesampaian sekitar") + "</span><b>" + (pct >= 100 ? "Udah kekumpul" : C.fmtBulan(C.proyeksi(t, payday(), t0))) + "</b></div></div>";
    if (t.status === "aktif" && pct < 100) {
      if (stk >= 2) h += '<p class="center"><span class="pill lav">' + stk + " " + C.periodeLabel(t.frek) + " beruntun</span></p>";
      var w = C.windows(t, payday(), t0), last = w[w.length - 1];
      if (last && !last.ok && (t.maaf || []).indexOf(last.end) < 0) {
        var mundur = C.daysBetween(t.rencanaTgl, C.proyeksi(t, payday(), t0));
        h += '<div class="banner peach">Ada setoran yang kelewat.' + (mundur > 0 ? " Targetmu mundur sekitar " + C.durasi(mundur) + "." : "") + "</div>";
      }
    }
    if (t.status === "aktif") {
      h += '<button class="btn primary block" style="margin-top:12px" data-a="setor" data-id="' + t.id + '">' + ic("coin") + "Catat setoran</button>";
      h += '<div class="acts"><button data-a="ambil" data-id="' + t.id + '">' + ic("out") + 'Ambil</button><button data-a="bagikan" data-id="' + t.id + '">' + ic("share") + 'Bagikan</button><button data-a="ubah" data-id="' + t.id + '">' + ic("edit") + 'Ubah</button><button data-a="arsip" data-id="' + t.id + '">' + ic("arch") + "Arsipin</button></div>";
      h += '<a class="xlink" href="#" data-a="pengingat" data-id="' + t.id + '"><span>' + ic("cal") + " Pengingat kalender</span>" + ic("chev") + "</a>";
    } else {
      h += '<div class="status info">' + (t.status === "selesai" ? esc(t.nama) + " masuk daftar yang udah kesampaian. Keren." : "Target ini udah diarsipin.") + "</div>";
      h += '<div class="btn-row"><button class="btn" data-a="bagikan" data-id="' + t.id + '">' + ic("share") + "Bagikan</button></div>";
    }
    if (t.surat) {
      if (t.suratBuka) h += '<div class="surat open"><b>Pesan dari kamu yang dulu</b>\n' + esc(t.surat) + "</div>";
      else if (pct >= 100) h += '<div class="surat">Ada pesan dari kamu yang dulu. <button class="link" data-a="buka-surat" data-id="' + t.id + '">Buka suratnya</button></div>';
      else h += '<div class="surat small">Ada surat dari kamu yang terkunci sampai 100%. <button class="link" data-a="ubah-surat" data-id="' + t.id + '">Ubah</button></div>';
    } else if (t.status === "aktif" && pct < 100) h += '<div class="surat small">Belum ada pesan buat dirimu nanti. <button class="link" data-a="ubah-surat" data-id="' + t.id + '">Tulis sekarang</button></div>';
    h += "<h2>Riwayat</h2>";
    var list = (t.setoran || []).slice().sort(function (a, b) { return a.tgl < b.tgl ? 1 : a.tgl > b.tgl ? -1 : 0; });
    if (!list.length) h += '<p class="muted">Belum ada setoran. Yang pertama selalu paling berkesan.</p>';
    else {
      h += '<ul class="hist">';
      list.forEach(function (x) { h += "<li><span>" + C.fmtTgl(x.tgl) + (x.jenis === "ambil" ? ' <span class="tiny">(ambil)</span>' : "") + '</span><span><span class="' + (x.jenis === "ambil" ? "min" : "plus") + '">' + (x.jenis === "ambil" ? "-" : "+") + rp(x.nominal) + '</span><button class="x" aria-label="Hapus catatan" data-a="hapus-catat" data-id="' + t.id + '" data-s="' + x.id + '">' + ic("x") + "</button></span></li>"; });
      h += "</ul>";
    }
    if (t.awal) h += '<p class="tiny" style="margin-top:8px">Tabungan awal: ' + rp(t.awal) + "</p>";
    return h;
  }

  /* ---------- Pencapaian (L16) ---------- */
  function viewCapai() {
    var h = header() + "<h1>Pencapaianmu</h1>", ada = S.target.filter(function (t) { return (t.milestone || []).length; });
    h += "<h2>Lencana</h2>";
    if (!ada.length) h += '<p class="muted">Lencana pertama muncul di 25%. Pelan-pelan asal jalan.</p>';
    ada.forEach(function (t) {
      h += '<div class="tname small">' + esc(t.nama) + '</div><div class="badges">' + C.MS.map(function (m) { return '<div class="badge ' + ((t.milestone || []).indexOf(m) >= 0 ? "b" + m : "") + '">' + m + "%</div>"; }).join("") + "</div>";
    });
    var done = S.target.filter(function (t) { return t.status === "selesai"; }), arsip = S.target.filter(function (t) { return t.status === "arsip"; });
    h += "<h2>Yang udah kesampaian</h2>";
    if (!done.length) h += '<p class="muted">Belum ada. Yang pertama pasti paling berkesan.</p>';
    done.forEach(function (t) { h += '<button class="tcard note alt" data-a="detail" data-id="' + t.id + '">' + ill(t, 76, 4) + '<div><div class="tname">' + esc(t.nama) + '</div><div class="small">' + rp(t.harga) + (t.selesaiTgl ? ' <span class="tiny">' + C.fmtBulan(t.selesaiTgl) + "</span>" : "") + "</div></div></button>"; });
    if (arsip.length) {
      h += '<h2 style="font-size:16px">Diarsipin</h2><ul class="menu">';
      arsip.forEach(function (t) { h += '<li><button data-a="detail" data-id="' + t.id + '"><span>' + esc(t.nama) + ' <span class="tiny">' + Math.floor(C.persen(t)) + "%</span></span>" + ic("chev") + "</button></li>"; });
      h += "</ul>";
    }
    h += "<h2>Kartu fakta</h2>";
    if (!S.fakta.length) h += '<p class="muted">Kartu fakta kebuka tiap kamu nyampe 25%, 50%, 75%, dan 100%.</p>';
    S.fakta.forEach(function (i) { h += '<div class="fakta"><b>Tahu nggak?</b> ' + FAKTA[i] + "</div>"; });
    return h;
  }

  /* ---------- Menu (L17) ---------- */
  function viewMenu() {
    var h = header() + "<h1>Menu</h1><ul class=\"menu\">";
    [["m-nama", "Ubah nama"], ["m-gajian", "Tanggal gajian dan pemasukan"], ["backup", "Cadangan data"], ["m-tentang", "Tentang NabungYuk"]].forEach(function (x) { h += '<li><button data-a="' + x[0] + '"><span>' + x[1] + "</span>" + ic("chev") + "</button></li>"; });
    h += '<li><button class="danger" data-a="m-hapus"><span>Hapus semua data</span>' + ic("chev") + "</button></li></ul>";
    h += '<h2>Aplikasi lain dari mrk29</h2><div class="apps">';
    h += '<a class="xlink" href="' + LAMPU + '" target="_blank" rel="noopener"><span>Lampu Pindar<br><span class="tiny" style="font-weight:400">Cek tawaran pinjaman online sebelum bilang iya.</span></span>' + ic("ext") + "</a>";
    h += '<a class="xlink" href="' + MODALOGI + '" target="_blank" rel="noopener"><span>Modalogi<br><span class="tiny" style="font-weight:400">Susun rencana keuangan dan model bisnis usahamu.</span></span>' + ic("ext") + "</a></div>";
    h += '<p class="foot">' + KREDIT + "<br>Supported by: mrk29<br>Versi " + VERSI + "</p>";
    return h;
  }

  /* ---------- Sheet ---------- */
  var sheetRoot = document.getElementById("sheet");
  function panel(title, body, noClose) {
    return '<div class="ov" data-a="' + (noClose ? "noop" : "ov") + '"><div class="panel" role="dialog" aria-modal="true" aria-label="' + esc(title || "") + '"><div class="grab"></div><div class="phead"><h2>' + (title || "") + "</h2>" + (noClose ? "" : '<button class="xbtn" data-a="close" aria-label="Tutup">' + ic("x") + "</button>") + "</div>" + body + "</div></div>";
  }
  function renderSheet() {
    if (!ui.sheet) { sheetRoot.innerHTML = ""; document.body.style.overflow = ""; return; }
    document.body.style.overflow = "hidden";
    var s = ui.sheet, d = s.data, h = "", e = ui.err;
    if (s.type === "setor") {
      var t = byId(d.id), a = aktif(), multi = a.length > 1;
      if (!d.pilih) d.pilih = t ? t.id : a[0].id;
      var cur = d.pilih === "auto" ? null : byId(d.pilih);
      var body = '<div class="field"><label>Berapa?</label>' + moneyInput("nominal", d.nominal) + '<div class="chips"><button class="chip" data-a="tambah" data-v="10000">+10 rb</button><button class="chip" data-a="tambah" data-v="50000">+50 rb</button><button class="chip" data-a="tambah" data-v="100000">+100 rb</button>' + (cur ? '<button class="chip" data-a="sesuai">Sesuai rencana (' + rp(cur.setor) + ")</button>" : "") + "</div>" + (e.nominal ? '<p class="err">' + e.nominal + "</p>" : "") + "</div>";
      body += '<div class="field"><label for="fTglS">Tanggal</label><input type="date" id="fTglS" data-sk="tgl" max="' + today() + '" value="' + (d.tgl || today()) + '"></div>';
      if (multi) {
        body += '<div class="field"><span class="lbl">Buat target mana?</span>';
        a.forEach(function (x) { body += '<button class="choice ' + (d.pilih === x.id ? "on" : "") + '" data-a="pilih-t" data-v="' + x.id + '"><span>' + esc(x.nama) + "</span>" + (d.pilih === x.id ? "✓" : "") + "</button>"; });
        body += '<button class="choice ' + (d.pilih === "auto" ? "on" : "") + '" data-a="pilih-t" data-v="auto"><span>Bagi otomatis<br><span class="tiny" style="font-weight:400">Dibagi sesuai porsi rencana tiap target.</span></span>' + (d.pilih === "auto" ? "✓" : "") + "</button></div>";
      }
      body += '<button class="btn primary block" data-a="catat">Catat</button>';
      h = panel(cur && !multi ? "Setor buat " + esc(cur.nama) : cur ? "Setor buat " + esc(cur.nama) : "Catat setoran", body);
    } else if (s.type === "ambil") {
      var ta = byId(d.id), isi = C.terkumpul(ta), b2 = '<div class="field"><label>Mau ambil berapa?</label>' + moneyInput("nominal", d.nominal) + '<p class="help">Yang ada sekarang ' + rp(isi) + ".</p>" + (e.nominal ? '<p class="err">' + e.nominal + "</p>" : "") + "</div>";
      if (d.nominal > 0 && d.nominal <= isi) {
        if (ta.kategori === "darurat") b2 += '<div class="status info">Untung ada dana darurat. Habis ini, isi lagi pelan-pelan ya.</div>';
        else {
          var mund = Math.max(1, Math.round(d.nominal / C.toMonthly(ta.setor, ta.frek) * 30));
          b2 += '<div class="status kuning">Kalau ambil ' + rp(d.nominal) + ", " + esc(ta.nama) + " mundur sekitar " + C.durasi(mund) + ".</div>";
        }
      }
      b2 += '<div class="btn-row"><button class="btn primary" data-a="close">Nggak jadi</button><button class="btn" data-a="ambil-ok">Tetap ambil</button></div>';
      h = panel(ta.kategori === "darurat" ? "Pakai dana darurat?" : "Yakin mau ambil?", b2);
    } else if (s.type === "raya") {
      var tr = byId(d.id), m = d.m, fi = d.fakta;
      var b3 = '<div class="cele">' + I.svg(tr.kategori, I.stageOf(m), tr.ikon, 220) + "<h1>" + RAYA[m].replace("{t}", esc(tr.nama)) + "</h1>";
      b3 += '<div class="tahu"><b>Tahu nggak?</b><br>' + FAKTA[fi] + "</div></div>";
      b3 += '<div class="btn-row"><button class="btn" data-a="bagikan" data-id="' + tr.id + '" data-m="' + m + '">' + ic("share") + 'Bagikan</button><button class="btn primary" data-a="raya-lanjut">Lanjut</button></div>';
      h = panel("", b3, true);
    } else if (s.type === "capai") {
      var tc = byId(d.id), lebih = C.terkumpul(tc) - tc.harga, lain = aktif().filter(function (x) { return x.id !== tc.id; });
      var b4 = '<div class="cele">' + I.svg(tc.kategori, 4, tc.ikon, 200) + "</div>";
      if (tc.surat) b4 += tc.suratBuka ? '<div class="surat open"><b>Pesan dari kamu yang dulu</b>\n' + esc(tc.surat) + "</div>" : '<div class="surat">Ada pesan dari kamu yang dulu. <button class="link" data-a="buka-surat" data-id="' + tc.id + '">Buka suratnya</button></div>';
      if (lebih > 0 && lain.length) {
        b4 += '<div class="status info">Ada lebihan ' + rp(lebih) + '. Mau dipindah ke target lain?</div>';
        lain.forEach(function (x) { b4 += '<button class="choice" data-a="pindah" data-id="' + tc.id + '" data-v="' + x.id + '"><span>Pindahin ke ' + esc(x.nama) + "</span>" + ic("chev") + "</button>"; });
      }
      b4 += '<div class="btn-row"><button class="btn" data-a="lanjut-nabung">Lanjut nabung</button><button class="btn primary" data-a="kebeli" data-id="' + tc.id + '">Udah kebeli</button></div>';
      h = panel(esc(tc.nama) + " kekumpul!", b4);
    } else if (s.type === "bagikan") {
      var tb = byId(d.id);
      var b5 = '<div class="seg"><button class="' + (d.fmt === "story" ? "on" : "") + '" data-a="sh-fmt" data-v="story">Story (9:16)</button><button class="' + (d.fmt === "feed" ? "on" : "") + '" data-a="sh-fmt" data-v="feed">Feed (4:5)</button></div>';
      b5 += '<div class="chips">' + [["sticky", "Sticky note"], ["stiker", "Stiker"], ["polos", "Polos"]].map(function (x) { return '<button class="chip ' + (d.design === x[0] ? "on" : "") + '" data-a="sh-design" data-v="' + x[0] + '">' + x[1] + "</button>"; }).join("") + "</div>";
      b5 += '<div class="prev"><canvas id="cv"></canvas></div>';
      b5 += '<div class="tog">Tampilin nominal<button class="sw ' + (d.nominal ? "on" : "") + '" data-a="sh-nom" aria-label="Tampilin nominal"></button></div><div class="tog">Tampilin nama<button class="sw ' + (d.nama ? "on" : "") + '" data-a="sh-nama" aria-label="Tampilin nama"></button></div>';
      b5 += '<button class="btn primary block" data-a="sh-go">' + ic("share") + (canShareFiles() ? "Bagikan" : "Simpan gambar") + "</button>";
      h = panel("Pamerin progresmu", b5);
      sheetRoot.innerHTML = h; d.blob = null; var cvp = document.getElementById("cv"); drawCard(cvp, tb, d, 0.34).then(function () { if (cvp.toBlob) cvp.toBlob(function (b) { if (ui.sheet && ui.sheet.data === d) d.blob = b; }, "image/png"); }); return;
    } else if (s.type === "konfirm") {
      h = panel(d.title, "<p>" + d.body + '</p><div class="btn-row"><button class="btn" data-a="close">' + (d.no || "Batal") + '</button><button class="btn primary" data-a="konfirm-ok">' + d.yes + "</button></div>");
    } else if (s.type === "nama") {
      h = panel("Ubah nama", '<div class="field"><label for="fNm2">Panggil kamu siapa?</label><input type="text" id="fNm2" data-sk="nama" maxlength="15" value="' + esc(d.nama) + '">' + (e.nama ? '<p class="err">' + e.nama + "</p>" : "") + '</div><button class="btn primary block" data-a="nama-ok">Simpan</button>');
    } else if (s.type === "gajian") {
      var opt = '<option value="">Nggak tentu</option>';
      for (var i = 1; i <= 31; i++) opt += '<option value="' + i + '"' + (+d.gajian === i ? " selected" : "") + ">Tanggal " + i + "</option>";
      h = panel("Tanggal gajian dan pemasukan", '<div class="field"><label for="fG2">Tanggal gajian atau kiriman</label><select id="fG2" data-sk="gajian">' + opt + '</select></div><div class="field"><label>Pemasukan per bulan (boleh dikosongin)</label>' + moneyInput("pemasukan", d.pemasukan) + '<p class="help">Buat ngecek rencana nabungmu masih masuk akal atau nggak.</p></div><button class="btn primary block" data-a="gajian-ok">Simpan</button>');
    } else if (s.type === "cadangan") {
      h = panel("Cadangan data", '<p>Datamu cuma ada di HP ini. Simpan cadangannya biar aman kalau ganti HP atau browsernya dibersihin.</p>' + (S.cadanganTerakhir ? '<p class="tiny">Cadangan terakhir: ' + C.fmtTgl(S.cadanganTerakhir) + "</p>" : "") + '<div class="stack"><button class="btn primary block" data-a="export">Simpan cadangan</button><button class="btn block" data-a="import">Pulihkan dari file</button></div>');
    } else if (s.type === "tentang") {
      h = panel("Tentang NabungYuk", '<div class="center">' + '<div style="width:72px;margin:0 auto 8px">' + I.SYMBOL + '</div><p class="muted">Mulai dari Sedikit, Wujudkan Impian.</p></div><p>NabungYuk bantu kamu bikin rencana nabung yang masuk akal, terus jagain semangatnya sampai targetmu kesampaian.</p><p>Kami nggak minta akun, nggak nyimpen datamu di server, dan nggak pakai cookie. Kami cuma ngitung jumlah kunjungan tanpa tahu siapa kamu.</p><p class="small muted">NabungYuk alat bantu perencanaan dan edukasi, bukan nasihat keuangan. Angka perbandingan pinjaman pakai batas maksimum aturan OJK.</p><a class="xlink" href="' + formUrl() + '" target="_blank" rel="noopener"><span>Ada yang aneh? Laporin di sini</span>' + ic("ext") + '</a><p class="foot">' + KREDIT + "<br>Supported by: mrk29<br>Versi " + VERSI + "</p>");
    } else if (s.type === "pengingat") {
      var tp = byId(d.id);
      h = panel("Pengingat kalender", '<p>Pengingatnya muncul ' + jadwalTeks(tp) + ' jam 7 malam, sampai targetmu kesampaian.</p><p class="small muted">Kalau rencanamu berubah, hapus pengingat lama di kalendermu dulu, terus unduh yang baru.</p><button class="btn primary block" data-a="ics" data-id="' + tp.id + '">' + ic("cal") + "Unduh jadwal</button>" + (d.done ? '<p class="help">Buka filenya, terus pilih simpan ke kalender.</p>' : ""));
    } else if (s.type === "surat") {
      h = panel("Pesan buat dirimu nanti", '<p class="small muted">Kenapa kamu pengin ini? Pesannya dikunci dan baru kebuka pas targetnya kesampaian.</p><textarea data-sk="surat" maxlength="500" placeholder="Aku nabung ini karena...">' + esc(d.surat || "") + '</textarea><button class="btn primary block" style="margin-top:12px" data-a="surat-ok">Simpan</button>');
    } else if (s.type === "batas") {
      h = panel("Target aktif udah 3", '<p>Kamu udah punya 3 target aktif. Selesaiin atau arsipin satu dulu, biar fokus.</p><button class="btn primary block" data-a="close">Oke</button>');
    }
    sheetRoot.innerHTML = h;
  }
  function formUrl() { return FORM.replace("{v}", encodeURIComponent(VERSI)).replace("{p}", encodeURIComponent(device())); }

  /* ---------- Perubahan & milestone ---------- */
  var antrianRaya = [];
  function afterChange(t, prevPct) {
    var pct = C.persen(t), baru = C.newMilestones(pct, t.milestone);
    if (!baru.length) return false;
    t.milestone = (t.milestone || []).concat(baru);
    var top = baru[baru.length - 1], fi = S.faktaIdx % FAKTA.length;
    S.faktaIdx++; if (S.fakta.indexOf(fi) < 0) S.fakta.push(fi);
    baru.forEach(function (m) { track("milestone-" + m); });
    save();
    antrianRaya.push({ id: t.id, m: top, fakta: fi });
    return true;
  }
  function jalankanRaya() {
    var r = antrianRaya.shift(); if (!r) return false;
    confetti(); openSheet("raya", r); return true;
  }
  function confetti() {
    if (window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var c = document.createElement("div"), cols = ["#7FD1AE", "#B9A7F2", "#FFB38A", "#FFD54F", "#FF8A65", "#4DB6AC"];
    c.className = "confetti";
    for (var i = 0; i < 46; i++) { var p = document.createElement("i"); p.style.left = Math.random() * 100 + "%"; p.style.background = cols[i % cols.length]; p.style.animationDelay = Math.random() * 0.6 + "s"; p.style.transform = "rotate(" + Math.random() * 360 + "deg)"; c.appendChild(p); }
    document.body.appendChild(c); setTimeout(function () { c.remove(); }, 3600);
  }

  /* ---------- Kalender .ics ---------- */
  function icsEsc(s) { return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  function unduhIcs(t) {
    var t0 = today(), first = C.schedule(t.frek, payday(), t0, 1, +t.mulai.slice(8, 10))[0], until = C.persen(t) >= 100 ? t0 : C.proyeksi(t, payday(), t0);
    var rule = t.frek === "hari" ? "FREQ=DAILY" : t.frek === "minggu" ? "FREQ=WEEKLY" : "FREQ=MONTHLY;BYMONTHDAY=" + ((payday() || +t.mulai.slice(8, 10)) > 28 ? "-1" : (payday() || +t.mulai.slice(8, 10)));
    if (t.frek === "bulan" && (payday() || +t.mulai.slice(8, 10)) > 28) { var f = first.split("-"); first = C.monthDate(+f[0], +f[1] - 1, 31); }
    var dt = first.replace(/-/g, ""), un = (until < first ? first : until).replace(/-/g, "");
    var now = new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d+/, "");
    var title = "Setor NabungYuk: " + t.nama + " " + rp(t.setor);
    var L = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//NabungYuk//ID", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT", "UID:" + t.id + "-" + Date.now() + "@nabungyuk.github.io", "DTSTAMP:" + now,
      "DTSTART:" + dt + "T190000", "DTEND:" + dt + "T191500", "RRULE:" + rule + ";UNTIL=" + un + "T235959", "SUMMARY:" + icsEsc(title),
      "DESCRIPTION:" + icsEsc("Waktunya nyisihin uang buat " + t.nama + ". Habis setor, catat di NabungYuk ya. https://nabungyuk.github.io"),
      "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEsc(title), "TRIGGER:PT0M", "END:VALARM", "END:VEVENT", "END:VCALENDAR"];
    unduh(new Blob([L.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" }), "pengingat-nabungyuk-" + slug(t.nama) + ".ics");
  }
  function slug(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "target"; }
  function unduh(blob, name) {
    var a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  /* ---------- Kartu bagikan ---------- */
  function canShareFiles() {
    try { return !!(navigator.canShare && navigator.canShare({ files: [new File([new Blob(["x"], { type: "image/png" })], "x.png", { type: "image/png" })] })); } catch (e) { return false; }
  }
  function svgImg(str) {
    return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(str); });
  }
  function rrect(x, ctx, a, b, w, h, r) { ctx.beginPath(); ctx.moveTo(a + r, b); ctx.arcTo(a + w, b, a + w, b + h, r); ctx.arcTo(a + w, b + h, a, b + h, r); ctx.arcTo(a, b + h, a, b, r); ctx.arcTo(a, b, a + w, b, r); ctx.closePath(); }
  function wrap(ctx, text, maxW) {
    var words = String(text).split(" "), lines = [], line = "";
    words.forEach(function (w) { var test = line ? line + " " + w : w; if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else line = test; });
    if (line) lines.push(line); return lines.slice(0, 3);
  }
  var drawToken = 0;
  function drawCard(cv, t, opt, scale) {
    var tok = ++drawToken, W = 1080, H = opt.fmt === "story" ? 1920 : 1350;
    cv.width = W; cv.height = H; cv.style.width = Math.round(W * scale) + "px";
    var ctx = cv.getContext("2d"), pct = Math.floor(C.persen(t)), mKey = opt.m || (pct >= 100 ? 100 : pct >= 75 ? 75 : pct >= 50 ? 50 : pct >= 25 ? 25 : 0);
    var ready = document.fonts && document.fonts.load ? Promise.all([document.fonts.load("800 80px Nunito"), document.fonts.load("400 40px Nunito")]) : Promise.resolve();
    return ready.then(function () { return Promise.all([svgImg(I.svg(t.kategori, I.stageOf(pct), t.ikon)), svgImg(I.SYMBOL)]); }).then(function (imgs) {
      if (tok !== drawToken) return;
      var il = imgs[0], logo = imgs[1], INK = "#3A3550", F = "Nunito, sans-serif", story = opt.fmt === "story";
      var d = opt.design || "sticky";
      ctx.fillStyle = d === "stiker" ? "#EFEAFE" : d === "polos" ? "#FFFFFF" : "#FFFDF7"; ctx.fillRect(0, 0, W, H);
      if (d === "stiker") {
        [["#FF8A65", 990, 120, 62], ["#4DB6AC", 1010, 300, 40], ["#FFD54F", 120, H - 260, 60], ["#7FD1AE", 960, H - 180, 80], ["#FFB38A", 1010, H * 0.5, 34]].forEach(function (c) { ctx.fillStyle = c[0]; ctx.beginPath(); ctx.arc(c[1], c[2], c[3], 0, 7); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); });
      }
      var top = story ? 150 : 80;
      if (logo) ctx.drawImage(logo, 80, top, 92, 88);
      ctx.fillStyle = INK; ctx.font = "800 52px " + F; ctx.textBaseline = "middle"; ctx.fillText("NabungYuk", 190, top + 46);
      var cy = story ? 330 : 210, ch = story ? 1260 : 960, cx = 90, cw = W - 180;
      ctx.save();
      if (d === "sticky") { ctx.translate(W / 2, cy + ch / 2); ctx.rotate(-0.025); ctx.translate(-W / 2, -(cy + ch / 2)); ctx.fillStyle = "#FFF1B8"; rrect(0, ctx, cx, cy, cw, ch, 18); ctx.fill(); }
      else if (d === "stiker") { ctx.fillStyle = "#FFFFFF"; rrect(0, ctx, cx, cy, cw, ch, 48); ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = INK; ctx.stroke(); }
      else { ctx.fillStyle = "#FFFFFF"; ctx.fillRect(cx, cy, cw, ch); }
      var y = cy + (story ? 90 : 60);
      ctx.textAlign = "center"; ctx.fillStyle = INK;
      if (opt.nama && S.profil) { ctx.font = "400 40px " + F; ctx.fillText(S.profil.nama + " lagi nabung buat", W / 2, y); y += 64; }
      ctx.font = "800 58px " + F;
      wrap(ctx, t.nama, cw - 120).forEach(function (ln) { ctx.fillText(ln, W / 2, y); y += 70; });
      var iw = d === "polos" ? (story ? 420 : 360) : story ? 640 : 440, ih = iw * 0.8;
      if (il) ctx.drawImage(il, (W - iw) / 2, y, iw, ih);
      y += ih + (story ? 120 : 90);
      ctx.font = "800 " + (d === "polos" ? 230 : story ? 200 : 170) + "px " + F; ctx.fillStyle = d === "stiker" ? "#FF8A65" : INK;
      ctx.fillText(pct + "%", W / 2, y);
      if (d === "polos") { ctx.fillStyle = "#7FD1AE"; ctx.fillRect(W / 2 - 180, y + 96, 360, 14); }
      y += (story ? 170 : 140) + (d === "polos" ? 30 : 0); ctx.fillStyle = INK; ctx.font = "800 56px " + F; ctx.fillText(KARTU[mKey], W / 2, y);
      if (opt.nominal) { y += 74; ctx.font = "400 40px " + F; ctx.fillText(C.fmtRpShort(C.terkumpul(t)) + " dari " + C.fmtRpShort(t.harga), W / 2, y); }
      ctx.restore();
      ctx.textAlign = "center"; ctx.fillStyle = INK; ctx.font = "800 38px " + F;
      ctx.fillText("nabungyuk.github.io", W / 2, H - (story ? 150 : 70));
      ctx.textAlign = "left";
    });
  }
  function shareGo() {
    var d = ui.sheet.data, t = byId(d.id), pct = Math.floor(C.persen(t));
    var caption = pct + "% menuju " + t.nama + ". Pelan-pelan asal jalan. #NabungYuk nabungyuk.github.io";
    try { if (navigator.clipboard) navigator.clipboard.writeText(caption).catch(function () {}); } catch (e) {}
    function kirim(blob) {
      if (!blob) { toast("Gambarnya gagal dibuat. Coba lagi ya."); return; }
      var file = new File([blob], "nabungyuk-progres.png", { type: "image/png" });
      track("kartu-dibagikan");
      if (canShareFiles()) navigator.share({ files: [file], text: caption }).then(function () { toast("Caption udah kesalin, tinggal tempel."); }).catch(function () {});
      else { unduh(blob, "nabungyuk-progres.png"); toast("Caption udah kesalin, tinggal tempel."); }
    }
    if (d.blob) { kirim(d.blob); return; }
    var cv = document.createElement("canvas");
    drawCard(cv, t, d, 0.1).then(function () { cv.toBlob(kirim, "image/png"); });
  }
  /* ---------- Cadangan ---------- */
  function exportData() {
    var t0 = today(); S.cadanganTerakhir = t0; save();
    unduh(new Blob([JSON.stringify({ app: "nabungyuk", versi: VERSI, tanggal: t0, data: S }, null, 1)], { type: "application/json" }), "nabungyuk-cadangan-" + t0 + ".json");
    toast("Cadangan kesimpan. Taruh filenya di tempat yang aman ya.");
  }
  var fileIn = document.getElementById("fileRestore");
  fileIn.addEventListener("change", function () {
    var f = fileIn.files && fileIn.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      var obj = null; try { obj = JSON.parse(r.result); } catch (e) {}
      fileIn.value = "";
      if (!obj || obj.app !== "nabungyuk" || !obj.data || !Array.isArray(obj.data.target)) { toast("File ini bukan cadangan NabungYuk."); return; }
      openSheet("konfirm", { title: "Pulihkan data?", body: "Data di HP ini bakal diganti isi file cadangan. Lanjut?", yes: "Pulihkan", act: "restore", payload: obj.data });
    };
    r.readAsText(f);
  });

  /* ---------- Input ---------- */
  document.addEventListener("input", function (e) {
    var el = e.target;
    if (el.dataset.money) {
      var v = digits(el.value); el.value = v ? rp(v) : "";
      setVal(el.dataset.money, v, true);
      if (ui.view === "buat" && ui.draft && ui.draft.kategori === "darurat" && el.dataset.money === "pengeluaran") {
        var box = document.getElementById("daruratHasil"); if (box) box.innerHTML = "Target dana daruratmu: <b>" + rp(draftHarga(ui.draft)) + "</b>";
      }
      if (ui.sheet && ui.sheet.type === "ambil") { var pos = el.selectionStart; renderSheet(); var n = sheetRoot.querySelector("[data-money]"); if (n) { n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }
      return;
    }
    if (el.dataset.k) setVal(el.dataset.k, el.value, false);
    if (el.dataset.sk && ui.sheet) ui.sheet.data[el.dataset.sk] = el.value;
  });
  document.addEventListener("change", function (e) {
    var el = e.target;
    if (el.tagName === "SELECT" && el.dataset.k) setVal(el.dataset.k, el.value, false);
    if (el.dataset.sk && ui.sheet) ui.sheet.data[el.dataset.sk] = el.value;
  });
  function setVal(k, v, money) {
    if (ui.sheet && (k === "nominal" || (k === "pemasukan" && ui.sheet.type === "gajian"))) { ui.sheet.data[k] = v; return; }
    if (!S.profil) { ui.onbData[k] = v; return; }
    if (ui.view === "komit") { ui.komit[k] = v; return; }
    if (ui.view === "buat" && ui.draft) { ui.draft[k] = v; if (k === "nama") ui.draft.namaEdit = true; }
  }

  /* ---------- Aksi ---------- */
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-a]"); if (!el) return;
    var a = el.dataset.a, id = el.dataset.id, v = el.dataset.v;
    if (a === "ov" && e.target !== el) return;
    if (el.tagName === "A" && a !== "pengingat") { return; }
    if (el.tagName === "A") e.preventDefault();
    act(a, id, v, el);
  });

  function act(a, id, v, el) {
    var d = ui.draft, t;
    switch (a) {
      case "onb-next": {
        var o = ui.onbData;
        if (ui.onb === 1) { var nm = (o.nama || "").trim(); if (nm.length < 2 || nm.length > 15) { ui.err = { nama: "Isi nama panggilanmu dulu ya, 2 sampai 15 huruf." }; render(); var f = document.getElementById("fNama"); if (f) f.focus(); return; } ui.err = {}; ui.onb = 2; render(); return; }
        if (ui.onb === 2) { ui.onb = 3; render(); return; }
        S.profil = { nama: o.nama.trim(), gajian: o.gajian ? +o.gajian : null, pemasukan: o.pemasukan || null }; S.dibuat = today(); save(); ui.view = "home"; render(); return;
      }
      case "tab-home": ui.view = "home"; render(); window.scrollTo(0, 0); return;
      case "tab-capai": go("capai"); return;
      case "tab-menu": go("menu"); return;
      case "home": ui.view = "home"; render(); window.scrollTo(0, 0); return;
      case "buat":
        if (aktif().length >= 3) { openSheet("batas"); return; }
        ui.draft = newDraft(); ui.step = 1; go("buat"); return;
      case "buat-back":
        if (ui.step > 1) { ui.step--; ui.err = {}; render(); window.scrollTo(0, 0); }
        else if (ui.draft && ui.draft.editId) { ui.detail = ui.draft.editId; go("detail"); }
        else { ui.view = "home"; render(); }
        return;
      case "pilih-kat":
        d.kategori = v; if (!d.namaEdit) d.nama = kat(v).label; ui.step = 2; render(); window.scrollTo(0, 0); return;
      case "pilih-ikon": d.ikon = v; render(); return;
      case "darurat-bln": d.bulanDarurat = +v; render(); return;
      case "mode": d.mode = v; ui.err = {}; render(); return;
      case "frek": d.frek = v; render(); return;
      case "sim": d.setor = +v; render(); return;
      case "pilihB": d.pilihB = v; render(); return;
      case "step-next":
        if (!validateStep(ui.step)) { render(); var er = document.querySelector(".err"); if (er) er.scrollIntoView({ block: "center" }); return; }
        if (ui.step === 2 && draftK(d) <= 0) { ui.step = 4; } else ui.step++;
        render(); window.scrollTo(0, 0); return;
      case "simpan-target": simpanTarget(); return;
      case "edit-pemasukan": openSheet("gajian", { gajian: payday() || "", pemasukan: S.profil.pemasukan || 0 }); return;
      case "ics":
        t = byId(id); unduhIcs(t);
        if (ui.view === "komit") { ui.komit.ics = true; render(); } else if (ui.sheet) { ui.sheet.data.done = true; renderSheet(); }
        return;
      case "komit-skip": case "komit-done":
        t = byId(ui.detail);
        if (a === "komit-done" && ui.komit.surat && ui.komit.surat.trim()) { t.surat = ui.komit.surat.trim().slice(0, 500); save(); }
        ui.view = "home"; render(); window.scrollTo(0, 0);
        if (afterChange(t, 0)) jalankanRaya();
        return;
      case "detail": ui.detail = id; go("detail"); return;
      case "setor": openSheet("setor", { id: id, nominal: 0, tgl: today() }); return;
      case "tambah": ui.sheet.data.nominal = (ui.sheet.data.nominal || 0) + +v; renderSheet(); return;
      case "sesuai": { var cs = byId(ui.sheet.data.pilih); if (cs) { ui.sheet.data.nominal = cs.setor; renderSheet(); } return; }
      case "pilih-t": ui.sheet.data.pilih = v; renderSheet(); return;
      case "catat": catat(); return;
      case "ambil": openSheet("ambil", { id: id, nominal: 0 }); return;
      case "ambil-ok": {
        var sd = ui.sheet.data, ta = byId(sd.id), isi = C.terkumpul(ta);
        if (!sd.nominal) { ui.err = { nominal: "Isi nominalnya dulu ya." }; renderSheet(); return; }
        if (sd.nominal > isi) { ui.err = { nominal: "Kelebihan. Yang ada cuma " + rp(isi) + "." }; renderSheet(); return; }
        ta.setoran.push({ id: uid(), tgl: today(), nominal: sd.nominal, jenis: "ambil" }); save(); closeSheet(); toast("Tercatat."); return;
      }
      case "bagikan": {
        t = byId(id); var m = el && el.dataset.m ? +el.dataset.m : null;
        openSheet("bagikan", { id: id, fmt: "story", design: "sticky", nominal: false, nama: false, m: m }); return;
      }
      case "sh-fmt": ui.sheet.data.fmt = v; renderSheet(); return;
      case "sh-design": ui.sheet.data.design = v; renderSheet(); return;
      case "sh-nom": ui.sheet.data.nominal = !ui.sheet.data.nominal; renderSheet(); return;
      case "sh-nama": ui.sheet.data.nama = !ui.sheet.data.nama; renderSheet(); return;
      case "sh-go": shareGo(); return;
      case "raya-lanjut": {
        var rd = ui.sheet.data; closeSheet(true);
        if (jalankanRaya()) return;
        if (rd.m === 100) { openSheet("capai", { id: rd.id }); return; }
        render(); return;
      }
      case "buka-surat": t = byId(id); t.suratBuka = true; save(); if (ui.sheet) renderSheet(); render(); return;
      case "kebeli": t = byId(id); t.status = "selesai"; t.selesaiTgl = today(); save(); closeSheet(true); toast(t.nama + " masuk daftar yang udah kesampaian. Keren."); ui.view = "home"; render(); return;
      case "lanjut-nabung": closeSheet(); return;
      case "pindah": {
        t = byId(id); var to = byId(v), lebih = C.terkumpul(t) - t.harga;
        if (lebih > 0) { t.setoran.push({ id: uid(), tgl: today(), nominal: lebih, jenis: "ambil", ket: "pindah" }); to.setoran.push({ id: uid(), tgl: today(), nominal: lebih, jenis: "setor", ket: "pindahan" }); save(); afterChange(to, 0); }
        toast("Lebihannya udah pindah ke " + to.nama + "."); renderSheet(); if (antrianRaya.length) { closeSheet(true); jalankanRaya(); } return;
      }
      case "ubah": {
        t = byId(id);
        ui.draft = { editId: t.id, kategori: t.kategori, nama: t.nama, namaEdit: true, ikon: t.ikon || I.IKON[0], harga: t.harga, awal: t.awal, pengeluaran: t.pengeluaran || 0, bulanDarurat: t.bulanDarurat || 3, mode: t.mode, setor: t.setor, frek: t.frek, tenggat: t.tenggat || "", pilihB: t.mode === "B" ? t.frek : null };
        ui.step = 2; go("buat"); return;
      }
      case "arsip": openSheet("konfirm", { title: "Arsipin target?", body: "Arsipin " + esc(byId(id).nama) + "? Riwayatnya tetap kesimpan di tab Pencapaian.", yes: "Arsipin", act: "arsip", payload: id }); return;
      case "hapus-catat": openSheet("konfirm", { title: "Hapus catatan ini?", body: "Catatan setoran ini bakal dihapus dari riwayat.", yes: "Hapus", act: "hapus-catat", payload: { id: id, s: el.dataset.s } }); return;
      case "ubah-surat": t = byId(id); openSheet("surat", { id: id, surat: t.surat }); return;
      case "surat-ok": t = byId(ui.sheet.data.id); t.surat = (ui.sheet.data.surat || "").trim().slice(0, 500); save(); closeSheet(); toast("Pesannya kesimpan dan dikunci."); return;
      case "pengingat": openSheet("pengingat", { id: id }); return;
      case "konfirm-ok": konfirm(); return;
      case "m-nama": openSheet("nama", { nama: S.profil.nama }); return;
      case "nama-ok": { var n2 = (ui.sheet.data.nama || "").trim(); if (n2.length < 2 || n2.length > 15) { ui.err = { nama: "Isi nama panggilanmu dulu ya, 2 sampai 15 huruf." }; renderSheet(); return; } S.profil.nama = n2; save(); closeSheet(); toast("Nama kesimpan."); return; }
      case "m-gajian": openSheet("gajian", { gajian: payday() || "", pemasukan: S.profil.pemasukan || 0 }); return;
      case "gajian-ok": S.profil.gajian = ui.sheet.data.gajian ? +ui.sheet.data.gajian : null; S.profil.pemasukan = ui.sheet.data.pemasukan || null; save(); closeSheet(); toast("Kesimpan."); return;
      case "backup": openSheet("cadangan"); return;
      case "backup-no": S.cadanganTunda = today(); save(); render(); return;
      case "export": exportData(); closeSheet(); return;
      case "import": fileIn.click(); return;
      case "m-tentang": openSheet("tentang"); return;
      case "m-hapus": openSheet("konfirm", { title: "Hapus semua data?", body: "Semua target, setoran, dan pencapaian bakal hilang dan nggak bisa dibalikin. Simpan cadangan dulu kalau ragu.", yes: "Hapus semuanya", act: "hapus-semua" }); return;
      case "install":
        if (deferredPrompt) { deferredPrompt.prompt(); deferredPrompt.userChoice.then(function () { deferredPrompt = null; render(); }); }
        return;
      case "install-no": S.banner.tutup = (S.banner.tutup || 0) + 1; S.banner.tutupTgl = today(); save(); render(); return;
      case "update": if (swWaiting) swWaiting.postMessage("skipWaiting"); return;
      case "close": case "ov": closeSheet(); return;
    }
  }
  function catat() {
    var sd = ui.sheet.data;
    if (!sd.nominal || sd.nominal < 1000) { ui.err = { nominal: "Isi nominalnya dulu ya." }; renderSheet(); return; }
    var tgl = sd.tgl && sd.tgl <= today() ? sd.tgl : today(), list;
    if (sd.pilih === "auto") { var a = aktif(), parts = C.splitAuto(sd.nominal, a); list = a.map(function (t, i) { return [t, parts[i]]; }).filter(function (x) { return x[1] > 0; }); }
    else list = [[byId(sd.pilih), sd.nominal]];
    var nama = list.length === 1 ? list[0][0].nama : "Target-targetmu";
    list.forEach(function (x) { x[0].setoran.push({ id: uid(), tgl: tgl, nominal: x[1], jenis: "setor" }); });
    save(); track("setoran-dicatat");
    closeSheet(true); render();
    list.forEach(function (x) { afterChange(x[0], 0); });
    if (antrianRaya.length) setTimeout(jalankanRaya, 250); else toast("Tercatat. " + nama + " makin dekat.");
  }
  function konfirm() {
    var d = ui.sheet.data;
    if (d.act === "arsip") { var t = byId(d.payload); t.status = "arsip"; save(); closeSheet(true); ui.view = "home"; render(); toast(t.nama + " udah diarsipin."); return; }
    if (d.act === "hapus-catat") { var tt = byId(d.payload.id); tt.setoran = tt.setoran.filter(function (x) { return x.id !== d.payload.s; }); save(); closeSheet(); toast("Catatannya udah dihapus."); return; }
    if (d.act === "hapus-semua") { try { localStorage.removeItem(KEY); } catch (e) {} S = fresh(); ui = { view: "home", step: 1, draft: null, detail: null, sheet: null, err: {}, onb: 1, onbData: {} }; renderSheet(); render(); return; }
    if (d.act === "restore") { S = Object.assign(fresh(), d.payload); save(); closeSheet(true); ui.view = "home"; render(); toast("Datamu udah balik."); return; }
  }

  /* ---------- PWA ---------- */
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferredPrompt = e; if (ui.view === "home") render(); });
  window.addEventListener("appinstalled", function () { deferredPrompt = null; track("aplikasi-dipasang"); render(); });
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    navigator.serviceWorker.register("sw.js").then(function (reg) {
      function watch(w) { w.addEventListener("statechange", function () { if (w.state === "installed" && navigator.serviceWorker.controller) { swWaiting = w; if (ui.view === "home") render(); } }); }
      if (reg.waiting && navigator.serviceWorker.controller) { swWaiting = reg.waiting; render(); }
      if (reg.installing) watch(reg.installing);
      reg.addEventListener("updatefound", function () { watch(reg.installing); });
    }).catch(function () {});
    var reloaded = false;
    navigator.serviceWorker.addEventListener("controllerchange", function () { if (reloaded) return; reloaded = true; location.reload(); });
  }

  prosesMaaf();
  render();
})();
