/* NabungYuk: logika hitung (tanpa akses DOM). */
(function (root) {
  "use strict";
  var DAY = 86400000;
  var BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function parseD(s) { var p = s.split("-"); return Date.UTC(+p[0], +p[1] - 1, +p[2]); }
  function fmtD(t) { var d = new Date(t); return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate()); }
  function addDays(s, n) { return fmtD(parseD(s) + n * DAY); }
  function daysBetween(a, b) { return Math.round((parseD(b) - parseD(a)) / DAY); }
  function dim(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); }
  function ymd(s) { var p = s.split("-"); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function monthDate(y, m, day) { y += Math.floor(m / 12); m = ((m % 12) + 12) % 12; return y + "-" + pad(m + 1) + "-" + pad(Math.min(day, dim(y, m))); }
  function todayStr(now) { var d = now || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }

  /* Jadwal setoran sesudah tanggal `after` (tidak termasuk). payday: 1..31 atau null. */
  function schedule(frek, payday, after, count, anchorDay) {
    var out = [], i;
    if (frek === "hari") { for (i = 1; i <= count; i++) out.push(addDays(after, i)); return out; }
    if (frek === "minggu") { for (i = 1; i <= count; i++) out.push(addDays(after, 7 * i)); return out; }
    var a = ymd(after), day = payday || anchorDay || a.d;
    var m = a.m, y = a.y, first = monthDate(y, m, day);
    if (first <= after) m += 1;
    for (i = 0; i < count; i++) out.push(monthDate(y, m + i, day));
    return out;
  }
  function roundUp1000(x) { return Math.ceil(x / 1000) * 1000; }
  function toMonthly(nominal, frek) { return frek === "hari" ? nominal * 30 : frek === "minggu" ? nominal * 52 / 12 : nominal; }

  function planA(K, nominal, frek, payday, today, anchorDay) {
    if (K <= 0) return { n: 0, date: today };
    var n = Math.ceil(K / nominal);
    var s = schedule(frek, payday, today, n, anchorDay);
    return { n: n, date: s[n - 1] };
  }
  function monthsBetween(a, b) {
    var x = ymd(a), y = ymd(b);
    return (y.y - x.y) * 12 + (y.m - x.m) - (y.d < x.d ? 1 : 0);
  }
  function planB(K, deadline, today) {
    var days = daysBetween(today, deadline);
    var r = { days: days, hari: null, minggu: null, bulan: null };
    if (days < 1) return r;
    var w = Math.floor(days / 7), mo = monthsBetween(today, deadline);
    r.hari = { periods: days, nominal: roundUp1000(K / days) };
    if (w >= 1) r.minggu = { periods: w, nominal: roundUp1000(K / w) };
    if (mo >= 1) r.bulan = { periods: mo, nominal: roundUp1000(K / mo) };
    return r;
  }
  function cekRealistis(totalBulanan, pemasukan) {
    if (!pemasukan) return null;
    var pct = totalBulanan / pemasukan * 100;
    var level = pct <= 20 + 1e-9 ? "hijau" : pct <= 30 + 1e-9 ? "kuning" : "merah";
    return { pct: pct, level: level };
  }
  function pindar(K, days, produktif) {
    var rate;
    if (produktif) rate = K > 50000000 ? 0.001 : (days <= 180 ? 0.00275 : 0.001);
    else rate = days <= 180 ? 0.003 : 0.002;
    var cost = Math.min(Math.round(K * rate * days), K);
    return { rate: rate, cost: cost, capped: K * rate * days > K };
  }

  function terkumpul(t) {
    var s = t.awal || 0;
    (t.setoran || []).forEach(function (x) { s += x.jenis === "ambil" ? -x.nominal : x.nominal; });
    return s;
  }
  function kurang(t) { return Math.max(0, t.harga - terkumpul(t)); }
  function persen(t) { return t.harga > 0 ? Math.max(0, Math.min(100, terkumpul(t) / t.harga * 100)) : 0; }
  function proyeksi(t, payday, today) {
    return planA(kurang(t), t.setor, t.frek, payday, today, ymd(t.mulai).d).date;
  }

  /* Jendela periode: (s[i-1], s[i]] yang sudah tutup (s[i] < today). */
  function windows(t, payday, today) {
    var out = [], prev = t.mulai, guard = 0;
    var anchor = ymd(t.mulai).d;
    while (guard++ < 2000) {
      var end = schedule(t.frek, payday, prev, 1, anchor)[0];
      if (end >= today) break;
      var start = prev, ok = (t.setoran || []).some(function (x) { return x.jenis !== "ambil" && x.tgl > start && x.tgl <= end; });
      out.push({ start: start, end: end, ok: ok });
      prev = end;
    }
    return out;
  }
  function currentWindowOk(t, payday, today) {
    var w = windows(t, payday, today), start = w.length ? w[w.length - 1].end : t.mulai;
    return (t.setoran || []).some(function (x) { return x.jenis !== "ambil" && x.tgl > start && x.tgl <= today; });
  }
  function streak(t, payday, today) {
    var w = windows(t, payday, today), cov = t.maaf || [], n = currentWindowOk(t, payday, today) ? 1 : 0;
    for (var i = w.length - 1; i >= 0; i--) {
      if (w[i].ok || cov.indexOf(w[i].end) >= 0) n++; else break;
    }
    return n;
  }
  /* Jendela terlewat yang belum ditutup kartu maaf. */
  function missed(t, payday, today) {
    var cov = t.maaf || [];
    return windows(t, payday, today).filter(function (w) { return !w.ok && cov.indexOf(w.end) < 0; });
  }
  function maafTersedia(lastUsed, today) { return !lastUsed || daysBetween(lastUsed, today) >= 90; }

  function splitAuto(amount, targets) {
    var tot = 0, w = targets.map(function (t) { var m = toMonthly(t.setor, t.frek); tot += m; return m; });
    if (!tot) return targets.map(function (t, i) { return i === 0 ? amount : 0; });
    var parts = w.map(function (m) { return Math.floor(amount * m / tot / 1000) * 1000; });
    var sum = parts.reduce(function (a, b) { return a + b; }, 0);
    parts[0] += amount - sum;
    return parts;
  }
  var MS = [25, 50, 75, 100];
  function newMilestones(pct, unlocked) {
    return MS.filter(function (m) { return pct >= m - 1e-9 && (unlocked || []).indexOf(m) < 0; });
  }

  function fmtRp(n) { n = Math.round(n); return (n < 0 ? "-Rp" : "Rp") + Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }
  function fmtRpShort(n) {
    if (n >= 1e9) return "Rp" + (n / 1e9).toFixed(n % 1e9 ? 1 : 0).replace(".", ",") + " M";
    if (n >= 1e6) return "Rp" + (Math.round(n / 1e5) / 10).toString().replace(".", ",") + " jt";
    if (n >= 1e3) return "Rp" + Math.round(n / 1e3) + " rb";
    return fmtRp(n);
  }
  function fmtBulan(s) { var d = ymd(s); return BULAN[d.m] + " " + d.y; }
  function fmtTgl(s) { var d = ymd(s); return d.d + " " + BULAN[d.m] + " " + d.y; }
  function durasi(days) {
    if (days <= 0) return "0 hari";
    if (days < 14) return days + " hari";
    if (days < 60) return Math.round(days / 7) + " minggu";
    var b = Math.round(days / 30);
    if (b < 24) return b + " bulan";
    var th = Math.floor(b / 12), sisa = b % 12;
    return th + " tahun" + (sisa ? " " + sisa + " bulan" : "");
  }
  function frekLabel(f) { return f === "hari" ? "tiap hari" : f === "minggu" ? "tiap minggu" : "tiap bulan"; }
  function periodeLabel(f) { return f === "hari" ? "hari" : f === "minggu" ? "minggu" : "bulan"; }

  var api = { parseD: parseD, fmtD: fmtD, addDays: addDays, daysBetween: daysBetween, monthDate: monthDate, todayStr: todayStr,
    schedule: schedule, roundUp1000: roundUp1000, toMonthly: toMonthly, planA: planA, planB: planB, monthsBetween: monthsBetween,
    cekRealistis: cekRealistis, pindar: pindar, terkumpul: terkumpul, kurang: kurang, persen: persen, proyeksi: proyeksi,
    windows: windows, streak: streak, missed: missed, maafTersedia: maafTersedia, splitAuto: splitAuto, newMilestones: newMilestones,
    fmtRp: fmtRp, fmtRpShort: fmtRpShort, fmtBulan: fmtBulan, fmtTgl: fmtTgl, durasi: durasi, frekLabel: frekLabel, periodeLabel: periodeLabel, MS: MS };
  if (typeof module !== "undefined" && module.exports) module.exports = api; else root.NC = api;
})(this);
