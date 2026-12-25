"use strict";
// =====================================================================
//   2. OYUN: SAHNE.  Duruşlar, iskelet, eller, yansıma küpü, portreler,
//   arena malzemeleri. S3 ve U3'ün çizim işlevlerinin yerine geçer.
// =====================================================================
// el: [dışa, yukarı, ileri (kol boyu) | dirsek yönü | parmak yönü | avuç yönü | yumruk]
const G2_EL = {
  gard_on: [0.02, 0.0, 0.62, 0.45, -1, -0.1, -0.25, 0.8, 0.5, -0.95, 0, -0.25, 0.92], gard_ar: [-0.16, 0.0, 0.42, 0.55, -1, -0.3, -0.3, 0.85, 0.4, -0.95, 0, -0.2, 0.95],
  sark: [0.17, -0.93, 0.08, 0.4, 0.1, -1, 0.02, -1, 0.12, -1, 0, -0.1, 0.28], agir: [0.34, -0.8, 0.2, 0.8, 0.2, -0.8, -0.05, -1, 0.15, -1, 0, -0.2, 0.75],
  buyu_ust: [0.24, -0.16, 0.5, 0.7, -0.8, -0.3, -0.1, 0.3, 0.95, -0.15, 1, 0, 0.3], buyu_alt: [0.3, -0.62, 0.34, 0.8, -0.1, -0.7, 0, -0.35, 0.95, -0.5, -0.7, 0, 0.22],
  it: [-0.2, 0.02, 0.96, 0.7, -0.7, -0.2, 0, 0.93, 0.35, 0, -0.35, 1, 0.04], cek: [0.12, -0.3, -0.12, 0.7, -0.2, -0.9, -0.2, 0, 1, -0.9, 0.2, 0, 0.95],
  topla: [-0.17, -0.12, 0.46, 1, -0.5, -0.1, -0.35, 0.45, 0.7, -0.9, 0.05, 0.25, 0.28], kaldir: [0.12, 0.82, 0.12, 1, 0.1, -0.2, 0.05, 1, 0.1, -0.35, 0, 1, 0.25], indir: [-0.02, -0.42, 0.8, 0.7, 0.3, -0.6, 0, -0.35, 1, 0, -1, -0.2, 0.7],
  silah: [0.2, -0.5, 0.42, 0.6, -0.3, -0.9, -0.15, -0.25, 0.95, -1, 0, -0.1, 1], silah_kur: [0.26, 0.56, -0.1, 1, 0.1, -0.2, -0.1, 0.85, -0.2, -0.75, 0, 0.6, 1], silah_vur: [-0.22, -0.12, 0.93, 0.8, 0, -0.5, -0.15, -0.85, 0.5, -0.9, 0.1, -0.2, 1],
  asa: [0.3, -0.5, 0.42, 0.7, -0.3, -0.9, -0.15, 0.0, 0.95, -1, 0.12, -0.1, 1], ac: [0.75, -0.2, -0.1, 0.2, -0.8, -0.5, 0.8, -0.2, 0.2, 0.1, 0.4, 1, 0.12], yat: [0.62, -0.55, -0.06, 0.6, -0.3, -0.5, 0.6, -0.75, 0, 0, 0, 1, 0.3], kapan: [-0.1, 0.18, 0.4, 0.9, -0.6, 0, -0.4, 0.9, 0.2, 0.1, 0.1, 1, 0.5], yumruk: [-0.24, 0.03, 0.98, 0.9, -0.5, 0, 0, -0.05, 1, 0, -1, 0, 1], aparkat: [-0.2, 0.5, 0.62, 0.5, -0.8, 0.2, 0, 0.9, 0.3, -0.2, 0.2, -1, 1],
};
// ayak: [dışa, yükseklik, ileri (bacak boyu), ayak ucu açısı, diz dışa]
const _G2V = 38;

Object.assign(G2, {
  /** duruş vektörü: 0-2 kalça kayması, 3-5 kalça açısı, 6-8 göğüs, 9-11 baş, 12-24 sağ el, 25-37 sol el; ayrıca F: ayaklar */
  durus(K_, a, s, t) {
    const T = K_.t, st = T.durus, poz = a.poz, f = Math.sin(t * 2.1 + (s.kay || 0)), v = new Array(_G2V).fill(0), E = G2_EL, F = [[0.05, 0, -0.26, -0.22, 0.25], [0.04, 0, 0.26, 0, 0.12]];
    const el = (R, L) => { for (let i = 0; i < 13; i++) { v[12 + i] = R[i]; v[25 + i] = L[i]; } }, kos = poz >= 10 && poz < 30, sal = poz === 4 || poz === 7 || poz >= 20 && poz < 30 || poz === 32 || poz === 33 || poz === 36;
    const silah = !!T.silah && T.silah !== "yay", buyucu = st === "buyucu", agir = st === "agir", ucar = a.ucan && !a.havada;
    // temel duruş
    if (st === "sakin") { v[4] = 0; F[0] = [0.0, 0, -0.03, 0, 0.1]; F[1] = [0.0, 0, 0.03, 0, 0.1]; v[1] = -0.004 + f * 0.002; v[6] = 0.12; el(E.sark, E.sark); }
    else if (agir) { v[1] = -0.07 + f * 0.006; v[4] = -0.18; v[6] = 0.2; F[0] = [0.2, 0, -0.14, 0, 0.35]; F[1] = [0.2, 0, 0.16, 0, 0.35]; el(E.agir, E.agir); }
    else if (buyucu) { v[1] = -0.02 + f * 0.004; v[4] = -0.32; v[7] = 0.1; F[0] = [0.03, 0, -0.17, -0.08, 0.2]; F[1] = [0.03, 0, 0.17, 0, 0.1]; el(silah ? T.silah === "asa" ? E.asa : E.silah : E.buyu_alt, E.buyu_ust); }
    else if (silah) { v[1] = -0.06 + f * 0.005; v[4] = 0.32; v[7] = 0.1; v[6] = 0.06; F[0] = [0.06, 0, 0.24, 0, 0.15]; F[1] = [0.08, 0, -0.24, -0.15, 0.25]; el(E.silah, E.gard_ar); }
    else { v[1] = -0.065 + f * 0.008; v[4] = -0.62; v[6] = 0.14; v[7] = 0.2; el(E.gard_ar, E.gard_on); }
    if (T.uzun ??= (T.g || []).some(q => q[0] === "cubbe")) for (const q of F) { q[2] *= 0.4; q[0] *= 0.6; q[3] = 0; }
    v[13] += f * 0.012; v[26] += f * 0.014; v[6] += f * 0.012;
    // yürüyüş: ayak yere basınca kaymaz, gidiş yönüne göre adım atar
    if (kos) {
      const k = s.k, g = Math.hypot(a.vx || 0, a.vz || 0), c = Math.cos(a.yon), n = Math.sin(a.yon), vx = a.vx || 0, vz = a.vz || 0, il = g > 5 ? (vx * n + vz * c) / g : 1, ya = g > 5 ? (vx * c - vz * n) / g : 0, B = s.B, gn = Math.min(68 / k / B, 0.5) * (g ? 1 : 0.8), fz = (a.adim != null ? a.adim % 8 : poz % 10) * Math.PI / 4, hz = sinirla(g / k / 26, 0.4, 1);
      for (const [i, o] of [[0, Math.PI], [1, 0]]) { const p = ((fz + o) % TAU + TAU) % TAU; let u, y = 0, ac = 0; if (p < Math.PI) { u = 1 - 2 * p / Math.PI; ac = u > 0.6 ? (u - 0.6) * 0.8 : u < -0.3 ? (u + 0.3) * 0.9 : 0; } else { const q = (p - Math.PI) / Math.PI, e = q * q * (3 - 2 * q); u = -1 + 2 * e; y = Math.sin(q * Math.PI) * 0.17 * hz + 0.02; ac = -0.75 * (1 - q) * Math.sin(Math.min(1, q * 1.6) * Math.PI) + 0.25 * q; } F[i] = [(i ? 1 : -1) * u * gn * ya * 0.85 + 0.03, y, u * gn * il + (i ? 0.05 : -0.05), ac, 0.12]; }
      v[1] = -0.055 + Math.abs(Math.cos(fz)) * 0.025; v[2] = 0; v[3] = 0.12 * il * hz; v[4] = v[4] * 0.45 - ya * 0.35 + Math.cos(fz) * 0.09 * il; v[5] = -ya * 0.06; v[7] += -Math.cos(fz) * 0.15 * il;
      const q = Math.cos(fz) * 0.16 * hz * Math.max(0, il); v[14] += q; v[27] -= q; v[13] -= Math.abs(q) * 0.3; v[26] -= Math.abs(q) * 0.3;
    }
    if (ucar) { const g = Math.hypot(a.vx || 0, a.vz || 0) / 900; v[1] = 0.02; v[3] = 0.1 + g * 0.25; F[0] = [0.02, 0.16 + f * 0.02, -0.2, -0.95, 0.1]; F[1] = [0.02, 0.27, 0.02, -0.7, 0.12]; if (!sal && !silah) el(E.buyu_alt, E.buyu_ust); }
    if (poz === 5 || poz === 6 || poz === 7 || a.havada) { v[1] = 0.02; v[3] = 0.15; F[0] = [0.06, 0.36, -0.12, -0.8, 0.3]; F[1] = [0.04, 0.44, 0.22, -0.3, 0.2]; if (!sal) el(silah ? E.silah_kur : E.kaldir, E.ac); }
    if (poz === 30 || poz === 31 || poz === 39) { v[1] = -0.42; v[6] = 0.4; }
    if (poz === 34) { F[0] = [-0.05, 0.72, 0.72, 0.4, 0.2]; v[3] = -0.3; }
    // toplanma ve saldırı
    if (a.yuk > 0) { const y = a.yuk, tut = silah ? E.silah_kur : s.tur === 1 ? E.kaldir : E.topla; el(tut, silah ? E.it : s.tur === 1 ? E.kaldir : E.topla); v[1] -= 0.03 * y; v[6] = silah ? -0.05 : -0.08 * y; v[7] = silah ? -0.4 : 0; v[3] -= 0.04; const ti = 0.01 * Math.sin(t * 60) * y; v[12] += ti; v[25] -= ti; }
    else if (sal) {
      const g = s.at || 0; if (silah && s.tur !== 2) { el(g < 0.05 ? E.silah_kur : E.silah_vur, E.cek); v[7] = g < 0.05 ? -0.5 : 0.62; v[6] = g < 0.05 ? -0.1 : 0.34; }
      else if (s.tur === 1) { el(E.indir, E.indir); v[6] = 0.42; v[1] -= 0.06; }
      else if (s.tur === 2 || silah) { el(silah ? E.silah : E.cek, E.it); v[7] = -0.55; v[6] = 0.1; }
      else { el(E.it, E.cek); v[7] = 0.62; v[6] = 0.12; }
      if (poz === 33) { el(E.cek, E.yumruk); v[7] = -0.5; } else if (poz === 32) { el(E.yumruk, E.gard_ar); v[7] = 0.5; } else if (poz === 36) { el(E.aparkat, E.gard_ar); v[7] = 0.5; }
    }
    if (a.sersem > 0) { v[6] = 0.42 + f * 0.05; v[3] = 0.1; v[8] = Math.sin(t * 2.4) * 0.1; v[9] = 0.35; v[11] = Math.sin(t * 2.4 + 1) * 0.2; el(silah ? E.silah : E.sark, E.sark); }
    if (a.yat) { const q = sinirla(a.yat / 1.5, 0, 1), y = Math.min(1, q * 1.6); el(E.yat, E.yat); v[33 - 7] += 0.25; v[0] = v[2] = 0; v[1] = -0.05 * Math.sin(q * Math.PI) * 3; v[3] = v[4] = v[5] = v[7] = 0; v[6] = 0.12 * (1 - q); v[9] = -0.1; v[10] = 0.45 * y; F[0] = [0.09, 0.02, 0.0, -0.5, 0.5]; F[1] = [0.05, 0.05, 0.28 * y, -0.35, 0.35]; }
    s.F = F; return v;
  },

  /** duruş vektöründen 30 kemiğin dünya matrisi */
  iskelet(K_, v, F, W3, a, s) {
    const E = K_.E, kn = this.KN, KM = new Float32Array(G2_KEMIK * 12), y0 = K_.y0, R = [], P = [];
    const bag = K_.bag ??= (() => {
      const b = {}; for (const q of ["S", "L"]) { const u = v_fark(E["on" + q], E["ust" + q]), l = v_fark(E["el" + q], E["on" + q]), h = v_bir(v_kar(u, [0, 0, 1])), h2 = v_bir(v_kar(l, [0, 0, 1])); b["ust" + q] = m3_ters(m3_cerceve(u, h)); b["on" + q] = m3_ters(m3_cerceve(l, h2)); b["ub" + q] = v_boy(u); b["lb" + q] = v_boy(l); const e = this.el_cerceve(E, q); b["el" + q] = e; b["elm" + q] = m3_ters([e.yan[0], e.avuc[0], e.parmak[0], e.yan[1], e.avuc[1], e.parmak[1], e.yan[2], e.avuc[2], e.parmak[2]]); const U = v_fark(E["bal" + q], E["uy" + q]), D = v_fark(E["aya" + q], E["bal" + q]); b["uy" + q] = m3_ters(m3_cerceve(U, v_kar(U, [0, 0, -1]))); b["bal" + q] = m3_ters(m3_cerceve(D, v_kar(D, [0, 0, -1]))); b["Ub" + q] = v_boy(U); b["Db" + q] = v_boy(D); }
      return b; })();
    const A = bag.ubS + bag.lbS, B = bag.UbS + bag.DbS; s.B = B;
    const koy = (ad, r, p) => { const i = kn[ad]; R[i] = r; P[i] = p; }, git = (ata, ad) => v_top(P[kn[ata]], m3_v(R[kn[ata]], v_fark(E[ad], E[ata])));
    const Rp = m3_carp(m3_y(v[4]), m3_carp(m3_x(v[3]), m3_z(v[5]))), Rg = m3_carp(m3_y(v[4] + v[7]), m3_carp(m3_x(v[3] + v[6]), m3_z(v[5] + v[8]))), Rb = m3_carp(m3_y(v[10]), m3_carp(m3_x(v[9]), m3_z(v[11])));
    koy("pel", Rp, [E.pel[0] + v[0] * B, E.pel[1] + v[1] * B, E.pel[2] + v[2] * B]); koy("bel", m3_orta(Rp, Rg), git("pel", "bel")); koy("gogus", Rg, git("bel", "gogus")); koy("boyun", m3_orta(Rg, Rb), git("gogus", "boyun")); koy("bas", Rb, git("boyun", "bas")); koy("cene", m3_carp(Rb, m3_x((a.agiz || 0) * 0.26)), git("bas", "cene"));
    for (const [q, o, i] of [["S", -1, 12], ["L", 1, 25]]) {
      const kal = sinirla(v[i + 1], 0, 1) * 0.3 + sinirla(v[i + 2] - 0.5, 0, 1) * 0.05; koy("kop" + q, m3_carp(Rg, m3_z(o * kal)), git("gogus", "kop" + q)); koy("ust" + q, null, git("kop" + q, "ust" + q));
      const om = P[kn["ust" + q]], L1 = bag["ub" + q], L2 = bag["lb" + q]; let d = [o * v[i] * A, v[i + 1] * A, v[i + 2] * A], u = v_boy(d) || 0.01; const en = (L1 + L2) * 0.985; d = d.map(x => x / u); u = sinirla(u, Math.abs(L1 - L2) + 0.4, en);
      let e = [o * v[i + 3], v[i + 4], v[i + 5]]; const kd = v_ic(e, d); e = v_bir(e.map((x, j) => x - d[j] * kd)); const x = (L1 * L1 - L2 * L2 + u * u) / (2 * u), y = Math.sqrt(Math.max(0, L1 * L1 - x * x)), dir = v_top(v_top(om, d, x), e, y), el = v_top(om, d, u), eks = v_bir(v_kar(e, d));
      R[kn["ust" + q]] = m3_carp(m3_cerceve(v_fark(dir, om), eks), bag["ust" + q]);
      const Ron = m3_carp(m3_cerceve(v_fark(el, dir), eks), bag["on" + q]), p = v_bir([o * v[i + 6], v[i + 7], v[i + 8]]); let av = [o * v[i + 9], v[i + 10], v[i + 11]]; const ka = v_ic(av, p); av = v_bir(av.map((x, j) => x - p[j] * ka)); let yn = v_kar(p, av); const b = bag["el" + q]; if (v_ic(v_kar(b.parmak, b.avuc), b.yan) < 0) yn = yn.map(x => -x);
      let Rel = m3_carp([yn[0], av[0], p[0], yn[1], av[1], p[1], yn[2], av[2], p[2]], bag["elm" + q]);
      // ön kol burulmanın yarısını alır; bilek de doğal sınırda kalır
      const ek = v_bir(v_fark(el, dir)), g0 = m3_v(Ron, b.yan), g1 = m3_v(Rel, b.yan), dk = w => { const z = v_ic(w, ek); return v_bir(w.map((x, j) => x - ek[j] * z)); }, h0 = dk(g0), h1 = dk(g1), bur = Math.atan2(v_ic(v_kar(h0, h1), ek), v_ic(h0, h1));
      koy("on" + q, m3_carp(m3_eksen(ek, bur * 0.55), Ron), dir); koy("el" + q, Rel, el);
      this.parmaklar(E, b, q, Rel, v[i + 12], v[i + 12], koy, git);
    }
    for (const [q, o, i] of [["S", -1, 0], ["L", 1, 1]]) {
      const f = F[i], ka = git("pel", "uy" + q), L1 = bag["Ub" + q], L2 = bag["Db" + q], bil = E["aya" + q][1] - y0; let h = [E["uy" + q][0] * 1.05 + o * f[0] * B, y0 + bil + f[1] * B + Math.max(0, -f[3]) * 0.75, E["uy" + q][2] + f[2] * B], d = v_fark(h, ka), u = v_boy(d); d = d.map(x => x / u); const en = (L1 + L2) * 0.997; if (u > en) { u = en; h = v_top(ka, d, u); }
      let e = [o * f[4] + Rp[2] * 0.6, 0.1, 1]; const kd = v_ic(e, d); e = v_bir(e.map((x, j) => x - d[j] * kd)); const x = (L1 * L1 - L2 * L2 + u * u) / (2 * u), y = Math.sqrt(Math.max(0, L1 * L1 - x * x)), diz = v_top(v_top(ka, d, x), e, y), eks = v_bir(v_kar(e, d));
      koy("uy" + q, m3_carp(m3_cerceve(v_fark(diz, ka), eks), bag["uy" + q]), ka); koy("bal" + q, m3_carp(m3_cerceve(v_fark(h, diz), eks), bag["bal" + q]), diz);
      const yw = Math.atan2(e[0], e[2]) * 0.75; koy("aya" + q, m3_carp(m3_y(yw), m3_x(-f[3])), h); koy("parm" + q, m3_carp(m3_y(yw), m3_x(-Math.max(f[3], f[3] * 0.25))), git("aya" + q, "parm" + q));
    }
    // pelerin: hıza ve eğime göre geri savrulan iki parça
    if (K_.pel) { const [yu, ya, z] = K_.pely, c0 = [0, yu, z], hz = s.sav || 0, pe = git("gogus", "gogus"), k0 = v_top(pe, m3_v(Rg, v_fark(c0, E.gogus))), Rk = m3_carp(m3_y(v[4] + v[7] * 0.7), m3_x(Math.max(0.03, Math.min(v[3] + v[6], 0.1)) * 0.5 + hz * 0.55 + 0.03)); const y2 = yu + (ya - yu) * 0.6, c1 = [0, y2, z - 0.3], k1 = v_top(k0, m3_v(Rk, v_fark(c1, c0))), Rk2 = m3_carp(m3_y(v[4] + v[7] * 0.4), m3_x(hz + 0.02)); R[28] = Rk; P[28] = k0; R[29] = Rk2; P[29] = k1; const ko = [c0, c1]; for (const j of [28, 29]) { const c = ko[j - 28], q = m3_v(R[j], c); this._yaz(KM, j, R[j], [P[j][0] - q[0], P[j][1] - q[1], P[j][2] - q[2]], W3); } }
    for (const ad in kn) { const i = kn[ad], q = m3_v(R[i], E[ad]); this._yaz(KM, i, R[i], [P[i][0] - q[0], P[i][1] - q[1], P[i][2] - q[2]], W3); }
    return KM;
  },
  _yaz(KM, i, r, p, W) { KM.set(m_carp(W, [r[0], r[1], r[2], p[0], r[3], r[4], r[5], p[1], r[6], r[7], r[8], p[2]]), i * 12); },
  /** yum: 0 açık, 1 yumruk; is: işaret parmağı ayrıysa onun değeri */
  parmaklar(E, b, q, Rel, yum, is, koy, git) {
    const fl = v_kar(b.parmak, b.avuc), Rp = m3_carp(Rel, m3_eksen(fl, 0.1 + yum * 1.42)); koy("par" + q, Rp, git("el" + q, "par" + q)); koy("uc" + q, m3_carp(Rp, m3_eksen(fl, 0.1 + yum * 1.62)), git("par" + q, "uc" + q));
    const t = v_bir(v_fark(E["bas1" + q], E["bpar" + q])), h = v_bir([0, 1, 2].map(j => t[j] * (1 - yum * 0.95) + yum * (b.avuc[j] * 0.45 - b.yan[j] * 0.75 + b.parmak[j] * 0.42))), e = v_kar(t, h), sn = v_boy(e); koy("bpar" + q, sn > 1e-4 ? m3_carp(Rel, m3_eksen(e, Math.atan2(sn, v_ic(t, h)))) : Rel, git("el" + q, "bpar" + q));
  },

  // ---------------- oyundaki kişi ----------------
  aktor(a, dt) {
    const K_ = this.kisi(a.g.ad); if (!K_) return null;
    const s = a.g2 ??= { kay: Math.random() * 6, no: 0 }, t = M.t; s.k = a.boy * 0.9 / K_.boy; s.B ??= K_.boy * 0.47;
    const saldiri = a.poz === 4 || a.poz === 7 || a.poz >= 20 && a.poz < 30 || [32, 33, 36].includes(a.poz); if (a.yuk > 0 && !s.yuk) { s.no++; s.tur = [0, 2, 1][s.no % 3]; } s.yuk = a.yuk > 0; s.at = saldiri && !(a.yuk > 0) ? (s.at || 0) + dt : 0;
    const v = this.durus(K_, a, s, t), kos = a.poz >= 10 && a.poz < 30;
    if (!s.v) { s.v = v; s.f = s.F.map(q => q.slice()); } else { const h1 = 1 - Math.exp(-dt * (saldiri ? 19 : a.yuk > 0 ? 11 : 8)), h2 = 1 - Math.exp(-dt * (kos ? 34 : 9)); for (let i = 0; i < _G2V; i++) s.v[i] += (v[i] - s.v[i]) * (i < 6 ? h2 : h1); for (const i of [0, 1]) for (let j = 0; j < 5; j++) s.f[i][j] += (s.F[i][j] - s.f[i][j]) * h2; }
    // baş oyuncuya bakar; vurulunca gövde sarsılır
    const u = s.v.slice(), k = s.k, gy = -a.y + (K_.E.bas[1] - K_.y0) * k; if (!a.yat && !(a.sersem > 0) && S3.kam) { const dx = S3.kam[0] - a.x, dz = S3.kam[2] - a.z, uz = Math.hypot(dx, dz) || 1; let f = Math.atan2(dx, dz) - a.yon; f = Math.atan2(Math.sin(f), Math.cos(f)); if (Math.abs(f) < 1.5) { u[10] = sinirla(f, -0.9, 0.9); u[9] = sinirla(Math.atan2(gy + S3.kam[1], uz), -0.5, 0.6); } }
    if (a.parla > 0 && !s.pr) s.vur = 1; s.pr = a.parla > 0; s.vur = Math.max(0, (s.vur || 0) - dt * 4.5); if (s.vur > 0) { const q = s.vur ** 2; u[6] -= q * 0.32; u[7] += q * 0.3 * (s.no % 2 ? 1 : -1); u[9] -= q * 0.3; u[2] -= q * 0.03; }
    const hz = Math.hypot(a.vx || 0, a.vz || 0) / 500; s.sav = (s.sav || 0) + (sinirla(hz * 0.75, 0, 0.95) + 0.05 * Math.sin(t * 1.7 + s.kay) + 0.05 - (s.sav || 0)) * (1 - Math.exp(-dt * 4));
    const c = Math.cos(a.yon), n = Math.sin(a.yon); let W3 = [k * c, 0, k * n, a.x, 0, -k, 0, a.y + k * K_.y0, -k * n, 0, k * c, a.z];
    if (a.yat) { const q = -Math.min(1.5, a.yat) / 1.5 * Math.PI / 2, cc = Math.cos(q), ss = Math.sin(q), y = K_.y0, kal = 1.15 * Math.abs(ss); W3 = m_carp(W3, [1, 0, 0, 0, 0, cc, -ss, y - cc * y + kal, 0, ss, cc, -ss * y]); s.sav = 0; }
    const KM = this.iskelet(K_, u, s.f, W3, a, s); a.KM = KM; a.m = K_;
    return { kisi: K_, m: K_, KM, ton: a.ton, ek: a.ek, kenar: a.kenar || a.g.kenar, alfa: a.alfa, erit: a.erit, golgesiz: true, golge_yok: a.golgesiz, yer: [a.x, a.z, a.y, K_.boy * k, a.yat ? [-Math.sin(a.yon), -Math.cos(a.yon)] : null] };
  },

  // ---------------- çizim ----------------
  malzeme(p, m, q) {
    const u = (a, v) => gl.uniform1f(p.yer(a), v), v3 = (a, v) => gl.uniform3f(p.yer(a), v[0], v[1], v[2]);
    gl.uniform4f(p.yer("uvk"), ...m.uvk); u("kes", m.kes); const d = this.doku(m.doku); gl.activeTexture(gl.TEXTURE5); gl.bindTexture(gl.TEXTURE_2D, d.no);
    if (p !== M.p_kisi2) return; const T = q.kisi.t, t = q.ton || [1, 1, 1];
    if (m.nr) { const e = this.doku(m.nr); gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, e.no); }
    u("nvar", m.nr ? 1 : 0); u("tur", m.tur); v3("ton", [m.ton[0] * t[0], m.ton[1] * t[1], m.ton[2] * t[2]]); v3("boya", m.boya); u("boyak", m.boyak); gl.uniform4f(p.yer("mal"), m.mal[0], m.mal[1], m.mal[2], m.mal[3] || 0); v3("isik", m.isik || [0, 0, 0]);
    const g = m.ad === "govde"; v3("catlak", g && T.catlak || [0, 0, 0]); u("buz", (g || m.tur === 2 || m.ad === "zirh") && T.buz || 0); u("hasar", q.hasar ?? (g ? T.hasar || 0 : 0)); u("kabuk", 0); u("sis_", 0);
  },
  kisi_ciz(q, ay = 1) {
    const p = M.p_kisi2; M.kullan(p); gl.uniform4fv(p.yer("kem"), q.KM); gl.uniform1f(p.yer("ay"), ay); gl.uniform3fv(p.yer("ek"), q.ek || [0, 0, 0]); gl.uniform3fv(p.yer("kenar"), q.kenar || [0, 0, 0]); gl.uniform1f(p.yer("alfa"), q.alfa ?? 1); gl.uniform1f(p.yer("erit"), q.erit || 0);
    for (const m of q.parcalar || q.kisi.parca) {
      this.malzeme(p, m, q); gl.bindVertexArray(m.m.vao);
      if (m.kabuk) { const n = this.mobil ? 7 : M.ayar.detay > 1 ? 15 : 10; for (let i = 0; i < n; i++) { const v = (i + 0.6) / n; gl.uniform1f(p.yer("kabuk"), v); gl.uniform1f(p.yer("sis_"), m.kabuk * v); gl.drawElements(gl.TRIANGLES, m.m.n, m.m.tip, 0); } }
      else gl.drawElements(gl.TRIANGLES, m.m.n, m.m.tip, 0);
    }
  },
  /** iki programın ortak ışık değerleri */
  ortak(p, S, k, renk) {
    M.kullan(p); const c = (a, v, e = 1) => gl.uniform3fv(p.yer(a), v.map((x, i) => x * e * (renk ? renk[i] : 1)));
    [["det", 0], ["gol", 1], ["env", 2], ["rd", 3], ["nd", 4], ["rk", 5], ["nr", 6]].forEach(([a, i]) => { const l = p.yer(a); if (l) gl.uniform1i(l, i); });
    gl.uniform4fv(p.yer("V"), S3.V); if (S3.S) gl.uniform4fv(p.yer("S"), S3.S); gl.uniform3fv(p.yer("kam"), S3.kam); gl.uniform3fv(p.yer("K"), S3.K); c("ortam", S.ortam, k); c("gun", S.gun, k); gl.uniform3fv(p.yer("sis"), S.sis.map(v => v * k)); gl.uniform1f(p.yer("t"), M.t); gl.uniform1f(p.yer("sisk"), S.sisk); gl.uniform1f(p.yer("golge"), S3.golge_boy ? 1 : 0); gl.uniform1i(p.yer("kal"), M.ayar.detay); gl.uniform1f(p.yer("envk"), 1); gl.uniform1f(p.yer("lin"), 0); gl.uniform1f(p.yer("ay"), 1);
    gl.uniform4fv(p.yer("ayak"), this.ayak || new Float32Array(16));
  },
  birim(k, tur, d) { gl.activeTexture(gl.TEXTURE0 + k); gl.bindTexture(tur, d); },
  dokular_bagla(env) { this.birim(1, gl.TEXTURE_2D, S3.gol); this.birim(2, gl.TEXTURE_CUBE_MAP, env); this.birim(3, gl.TEXTURE_2D_ARRAY, this.yer[0]); this.birim(4, gl.TEXTURE_2D_ARRAY, this.yer[1]); this.birim(0, gl.TEXTURE_2D, U3.det.no); ekran.tex = null; },
  /** ışık stüdyosu: portreler için ve arena küpü hazır olana dek */
  studyo() {
    return this.std ??= (() => {
      const t = gl.createTexture(), n = 32; this.birim(2, gl.TEXTURE_CUBE_MAP, t); const Y = [[[0, 0, -1], [0, -1, 0], [1, 0, 0]], [[0, 0, 1], [0, -1, 0], [-1, 0, 0]], [[1, 0, 0], [0, 0, 1], [0, 1, 0]], [[1, 0, 0], [0, 0, -1], [0, -1, 0]], [[1, 0, 0], [0, -1, 0], [0, 0, 1]], [[-1, 0, 0], [0, -1, 0], [0, 0, -1]]];
      Y.forEach(([r, u, f], y) => { const v = new Uint8Array(n * n * 4); for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * 2 - 1, b = (j + 0.5) / n * 2 - 1, d = v_bir([0, 1, 2].map(k => f[k] + r[k] * a + u[k] * b)), g = 0.10 + 0.22 * Math.max(0, -d[1]) + 0.05 * Math.max(0, d[1]), k1 = Math.max(0, v_ic(d, v_bir([0.75, -0.55, 0.5]))) ** 22 * 1.0, k2 = Math.max(0, v_ic(d, v_bir([-0.9, -0.25, -0.3]))) ** 14 * 0.7, c = [g + k1 + k2 * 0.5, g + k1 * 0.93 + k2 * 0.7, g * 1.12 + k1 * 0.82 + k2]; const o = (j * n + i) * 4; for (let q = 0; q < 3; q++) v[o + q] = Math.min(255, c[q] * 255); v[o + 3] = 255; } gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + y, 0, gl.RGBA, n, n, 0, gl.RGBA, gl.UNSIGNED_BYTE, v); });
      gl.generateMipmap(gl.TEXTURE_CUBE_MAP); gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); this.yuzler = Y; gl.activeTexture(gl.TEXTURE0); return t; })();
  },
  /** arenanın kendisinden yansıma küpü (bir kez) */
  kup(A) {
    if (A.env) return A.env; const n = this.mobil ? 64 : 128, st = this.studyo(), t = gl.createTexture(), S = A.S;
    this.birim(2, gl.TEXTURE_CUBE_MAP, t); gl.texStorage2D(gl.TEXTURE_CUBE_MAP, Math.log2(n) + 1, gl.RGBA16F, n, n); gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const f = gl.createFramebuffer(), rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, n, n); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb);
    const sak = { V: S3.V, kam: S3.kam, R: S3.R, U: S3.U, F: S3.F, fov: S3.fov, ln: S3.ln, isik_: S3.isik_ }, e = [0, -170, 0], p = M.p_uc3, yk = 10, uk = 14000; gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST);
    this.dokular_bagla(st);
    this.yuzler.forEach(([r, u, d], y) => {
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_CUBE_MAP_POSITIVE_X + y, t, 0); gl.viewport(0, 0, n, n); gl.clearColor(...S.sis.map(v => v ** 2.2), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      const sat = (a, k, q = 0) => [a[0] * k, a[1] * k, a[2] * k, -v_ic(a, e) * k + q]; S3.V = new Float32Array([...sat(r, 1), ...sat(u, 1), ...sat(d, (uk + yk) / (uk - yk), -2 * uk * yk / (uk - yk)), ...sat(d, 1)]); S3.kam = e; S3.R = r; S3.U = u; S3.F = d; S3.fov = 1;
      this.ortak(p, S, 1, null); gl.uniform1f(p.yer("envk"), 0); gl.uniform1f(p.yer("lin"), 1); gl.uniform1f(p.yer("golge"), 0); gl.uniform1i(p.yer("kal"), 0); this.arena_deger(p, A); gl.uniform1f(p.yer("parlak"), 0); gl.uniform3f(p.yer("ek"), 0, 0, 0); gl.uniform3f(p.yer("kenar"), 0, 0, 0); gl.uniform1f(p.yer("erit"), 0);
      const L = A.lamba.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z)).slice(0, 10), a = new Float32Array(40), b = new Float32Array(30); L.forEach((q, i) => { a.set([q.x, q.y, q.z, q.r], i * 4); b.set(q.c, i * 3); }); gl.uniform4fv(p.yer("L"), a); gl.uniform3fv(p.yer("LR"), b); gl.uniform1i(p.yer("ln"), L.length); if (S.ic) gl.uniform3fv(p.yer("gun"), S.gun.map(v => v * 0.45));
      gl.uniform1f(p.yer("kemikli"), 0); gl.uniform1f(p.yer("alfa"), 1); gl.uniform3f(p.yer("ton"), 1, 1, 1); gl.uniform1f(p.yer("ruz"), 0); S3.KM1.set([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]); gl.uniform4fv(p.yer("kem"), S3.KM1);
      for (const q of A.parca) { gl.uniform1f(p.yer("tur"), q.tur === "zemin" ? 2 : 1); S3._ver(q.m); }
      if (!(S.ic && S.tavan)) this.gok(A, 1, 1);
    });
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(f); gl.deleteRenderbuffer(rb); this.birim(2, gl.TEXTURE_CUBE_MAP, t); gl.generateMipmap(gl.TEXTURE_CUBE_MAP); gl.activeTexture(gl.TEXTURE0); gl.bindVertexArray(M.vao); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND);
    Object.assign(S3, sak); return A.env = t;
  },
  arena_deger(p, A) { const S = A.S; gl.uniform3fv(p.yer("suk"), S.lav ? [1, 0.4, 0.1] : [0.09, 0.30, 0.36]); gl.uniform1f(p.yer("zem"), S.zem); gl.uniform1f(p.yer("acik"), S.ic || S.gece || S.bosluk ? 0 : 1); gl.uniform1f(p.yer("dokk"), 1); gl.uniform1f(p.yer("kuru"), S.gece || A.no === 5 || A.no === 16 ? 0 : 1); },
  gok(A, sahne, lin = 0) {
    const p = M.p_gok3, S = A.S, g = S.gece ? 0.4 : 1, T = TEMA[S.e], G = G2_GOK[A.no]; M.kullan(p); const v = (a, q) => gl.uniform3fv(p.yer(a), q);
    v("R", S3.R); v("U", S3.U); v("F", S3.F); v("K", S3.K); gl.uniform2f(p.yer("tn"), lin ? 1 : S3.fov * W / H, S3.fov); v("ust", (G?.[0] || T[0]).map(q => q * g * sahne)); v("orta", (G?.[1] || T[1]).map(q => q * g * sahne)); v("ufuk", S.sis.map(q => q * sahne)); v("gun", S.gun.map(q => q * sahne)); gl.uniform1i(p.yer("det"), 0); gl.uniform1f(p.yer("lin"), lin);
    gl.uniform1f(p.yer("t"), M.t); gl.uniform1f(p.yer("gece"), S.gece || S.e === 5 ? 1 : 0); gl.uniform1f(p.yer("bosluk"), S.bosluk ? 1 : 0); gl.uniform1i(p.yer("kal"), M.ayar.detay); gl.bindVertexArray(M.vao); gl.depthMask(false); gl.depthRange(1, 1); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.depthRange(0, 1); gl.depthMask(true); M.kullan(M.p_uc3);
  },

  // ---------------- birinci şahıs kolları ----------------
  kol(n, tur) {
    const ad = n + (tur === "ayak" ? "a" : ""); return (this.kollar ??= new Map()).get(ad) || (() => {
      const t = alt_giysi(kahraman_tarif(n)), V = this.bicimle(t), E = this.eklem(V), kn = this.KN, ayak = tur === "ayak", KE = new Set((ayak ? ["uyS", "balS", "ayaS", "parmS"] : ["ustS", "onS", "elS", "parS", "ucS", "bparS"]).map(a => kn[a])), parca = [], giysi = t.g.map(g => g[0]);
      const g = v_fark(E.serS, E.isrS), dom = (e, i) => { let k = 0; for (let a = 1; a < 4; a++) if (e.ka[a * e.n + i] > e.ka[k * e.n + i]) k = a; return e.kb[k * e.n + i]; };
      // işaret parmağının köşeleri: uçlar ayrı ayrı bileşenlerdir, eklem halkaları en yakın uca bağlanır
      const isaret = (e, P) => {
        const n = e.n, et = new Int8Array(n).fill(-1), D = new Int16Array(n), K = new Map(); for (let i = 0; i < n; i++) D[i] = dom(e, i);
        for (let q = 0; q < e.u.length; q += 3) { const T = [e.kv[e.u[q]], e.kv[e.u[q + 1]], e.kv[e.u[q + 2]]]; if (T.every(i => D[i] === kn.parS || D[i] === kn.ucS)) for (const a of T) for (const c of T) if (a !== c) (K.get(a) || K.set(a, new Set()).get(a)).add(c); }
        const B = []; for (const s of K.keys()) if (D[s] === kn.ucS && et[s] < 0) { const S = [s]; let t = 0; et[s] = B.length; for (let j = 0; j < S.length; j++) { t += v_ic([P[S[j]] - E.isrS[0], P[n + S[j]] - E.isrS[1], P[2 * n + S[j]] - E.isrS[2]], g); for (const c of K.get(S[j])) if (D[c] === kn.ucS && et[c] < 0) { et[c] = et[s]; S.push(c); } } B.push([t / S.length, S.length]); }
        let en = -1; B.forEach((b, i) => { if (b[1] > 6 && (en < 0 || b[0] < B[en][0])) en = i; }); let S = [...K.keys()].filter(i => et[i] >= 0); while (S.length) { const Y = []; for (const i of S) for (const c of K.get(i)) if (et[c] < 0) { et[c] = et[i]; Y.push(c); } S = Y; }
        return i => en >= 0 && et[i] === en;
      };
      const kes = (ad, P, pr, I) => {
        const e = this.parca(ad), N = this.normaller(e, P, e.u), ic = i => KE.has(e.kb[i]) && e.ka[i] > 90, U = []; for (let q = 0; q < I.length; q += 3) if (ic(e.kv[I[q]]) && ic(e.kv[I[q + 1]]) && ic(e.kv[I[q + 2]])) U.push(I[q], I[q + 1], I[q + 2]); if (!U.length) return;
        const isr = ayak ? null : isaret(e, P);
        parca.push({ ...pr, uvk: e.uvk, m: this.vao(this.kose_yaz(e, P, N, ayak ? null : (k, i) => (k === kn.parS || k === kn.ucS) && isr(i) ? k === kn.parS ? kn.uyS : kn.balS : k), new Uint16Array(U)) });
      };
      const pr = (a, d, ek) => { const m = G2_MAL[a]; return { ad: a, tur: m.tur ?? 1, doku: d ?? m.d ?? a, nr: null, ton: [1, 1, 1], boya: [1, 1, 1], boyak: 0, mal: m.mal, kes: 0, ...ek }; };
      kes("govde", V, pr("govde", t.ten, { nr: t.ten === "t_aksel" ? "t_aksel_n" : null, ton: t.ton || [1, 1, 1] }), this.gorunen(giysi));
      // geniş kol ağızları kola oturur: bilekte dar, dirsekte bol
      const dar = (P, n) => { if (ayak) return P; const Q = P.slice(), a = E.onS, y = v_fark(E.elS, a), L2 = v_ic(y, y); for (let i = 0; i < n; i++) { const d = [P[i] - a[0], P[n + i] - a[1], P[2 * n + i] - a[2]], v = v_ic(d, y) / L2; if (v < -0.1 || v > 1.05) continue; const m = v_top(d, y, -v), e = v_boy(m), en = 0.62 - 0.2 * sinirla(v, 0, 1); if (e > en && e < 2.4) { const k = (en + (e - en) * 0.06) / e; for (let j = 0; j < 3; j++) Q[j * n + i] = a[j] + y[j] * v + m[j] * k; } } return Q; };
      for (const [a, rk, k = 0, ek = {}] of t.g) { const d = G2_MAL[a].d || a; kes(a, a === "eldiven" ? this.yerler(a, V) : dar(this.yerler(a, V), this.parca(a).n), pr(a, undefined, { nr: this.paket[d + "_n"] ? d + "_n" : null, boya: rk, boyak: k, isik: ek.isik ? t.isik.map(v => v * ek.isik) : [0, 0, 0], ...(ek.isik ? { mal: [G2_MAL[a].mal[0], G2_MAL[a].mal[1], 1, 1] } : {}) }), this.parca(a).u); }
      // kolluk: deri + metal plaka, elementin ışığıyla
      if (!ayak) { const o = new Parca2(), ta = new Parca2(), a = E.onS, b = E.elS, y = v_fark(b, a), C = m3_cerceve(y, this.el_cerceve(E, "S").yan), L = v_boy(y); let R = Array(9).fill(0.3); for (const [P, m] of [[V, this.md.nv], ...t.g.filter(q => q[0] !== "eldiven").map(q => [dar(this.yerler(q[0], V), this.parca(q[0]).n), this.parca(q[0]).n])]) for (let i = 0; i < (m === this.md.nv ? this.parca("govde").en : m); i++) { const d = [P[i] - a[0], P[m + i] - a[1], P[2 * m + i] - a[2]], v = v_ic(d, y) / L / L; if (v < 0.44 || v > 1) continue; const e = v_boy(v_top(d, y, -v)); if (e < 1.1) { const j = Math.round((v - 0.48) / 0.42 * 8); if (j >= 0 && j < 9) R[j] = Math.max(R[j], e); } }
        const r0 = Math.max(R[0], R[1], R[2]), r1_ = Math.max(R[6], R[7], R[8]); R = R.map((r, i) => Math.min(0.62, Math.max(r0 + (r1_ - r0) * i / 8, Math.max(...R) - 0.05)));
        const yz = (r0) => (u, v) => { const g = u * TAU, i = v * 8, j = Math.min(7, Math.floor(i)), r = R[j] + (R[j + 1] - R[j]) * (i - j) + r0 + (v < 0.06 || v > 0.94 ? 0.035 : 0); return v_top(a, m3_v(C, [Math.cos(g) * r, L * (0.48 + v * 0.42), Math.sin(g) * r])); }; o.yuzey(32, 24, yz(0.035), kn.onS, true, null, [4, 3]); for (const v of [0.03, 0.97]) ta.yuzey(32, 3, (u, w) => yz(0.045 + 0.022 * Math.sin(w * Math.PI))(u, sinirla(v + (w - 0.5) * 0.07, 0, 1)), kn.onS); const s = new Parca2(), av = this.el_cerceve(E, "S").avuc; for (const v of [0.5]) { const c = v_top(v_top(a, y, 0.48 + v * 0.42), av, -(R[Math.round(v * 8)] + 0.04)); ta.kure(c, 0.15, kn.onS, 16); s.kure(v_top(c, av, -0.05), 0.12, kn.onS, 16); }
        const taki = (o, rk, r, m, is) => { const d = o.veri(); parca.push({ ad: "taki", tur: 1, doku: "beyaz", nr: null, ton: [1, 1, 1], boya: rk, boyak: 1, mal: [r, m, 0, is ? 1 : 0], kes: 0, isik: is || [0, 0, 0], uvk: d.uvk, m: this.vao(d.B, d.I) }); }; taki(o, G2_RENK.deri.map(v => v * 0.62), 0.66, 0); taki(ta, t.metal || G2_RENK.celik, 0.36, 0.95); taki(s, t.isik.map(v => Math.min(1, v * 0.6)), 0.12, 0.1, t.isik.map(v => v * 0.22)); }
      const r = { t, E, parca, b: this.el_cerceve(E, "S") }; if (this.kollar.size > 6) { const [k, e] = this.kollar.entries().next().value; e.parca.forEach(q => U3.sil(q.m)); this.kollar.delete(k); } this.kollar.set(ad, r); return r;
    })();
  },
  /** elin kendi uzayında (bilek 0, parmaklar +z, avuç +y) kemikler; X: kamera uzayına */
  kol_kemik(k, tur, X) {
    const { E, b } = k, kn = this.KN, KM = new Float32Array(G2_KEMIK * 12), R = {}, P = {}, koy = (a, r, p) => { R[a] = r; P[a] = p; }, git = (u, a) => v_top(P[u], m3_v(R[u], v_fark(E[a], E[u]))), don = (a, c) => { a = v_bir(a); c = v_bir(c); const e = v_kar(a, c), s = v_boy(e); return s < 1e-5 ? [1, 0, 0, 0, 1, 0, 0, 0, 1] : m3_eksen(e, Math.atan2(s, v_ic(a, c))); };
    if (tur === "ayak") {
      const y = v_fark(E.ayaS, E.balS), ile = v_fark(E.parmS, E.ayaS), k0 = v_ic(ile, v_bir(y)), pu = v_bir(ile.map((v, i) => v - v_bir(y)[i] * k0)), yn = v_kar(v_bir(y), pu), sc = 11, B = [yn, pu, v_bir(y)], Tt = [[1, 0, 0], [0, -1, 0], [0, 0, 1]], yk = v_kar(Tt[2], Tt[1]), R0 = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => yk[i] * B[0][j] + Tt[1][i] * B[1][j] + Tt[2][i] * B[2][j]));
      koy("ayaS", m3_carp(R0, m3_eksen(yn, 0)), [0, 0, 0]); koy("parmS", R.ayaS, git("ayaS", "parmS")); koy("balS", R0, [0, 0, -v_boy(y)]); koy("uyS", R0, v_top(P.balS, m3_v(R0, v_fark(E.uyS, E.balS)))); const S_ = [sc, 0, 0, 0, 0, sc, 0, 0, 0, 0, sc, 0]; for (const a in R) this._yaz(KM, kn[a], R[a], v_fark(P[a], m3_v(R[a], E[a])), m_carp(X, S_)); return KM;
    }
    const Rel = [0, 1, 2].flatMap(i => [0, 1, 2].map(j => [-b.yan[j], b.avuc[j], b.parmak[j]][i])), l = v_fark(E.elS, E.onS), u = v_fark(E.onS, E.ustS), sc = 30 / v_boy(v_fark(E.pucS, E.elS)), yum = tur === "yumruk" ? 1 : tur === "isaret" ? 0.98 : tur === "kadeh" ? 0.5 : 0.1;
    koy("elS", Rel, [0, 0, 0]); const Ron = m3_carp(don(m3_v(Rel, l), [0.10, 0.10, 1]), Rel); koy("onS", Ron, m3_v(Ron, l).map(v => -v)); const Rus = m3_carp(don(m3_v(Ron, u), [-0.35, -0.75, 0.5]), Ron); koy("ustS", Rus, v_fark(P.onS, m3_v(Rus, u)));
    this.parmaklar(E, b, "S", Rel, yum, yum, koy, git); const is = tur === "isaret" ? 0.02 : yum; const Ri = m3_carp(Rel, m3_eksen(b.yan, tur === "isaret" ? 0.05 : 0.1 + yum * 1.42 - (tur === "acik" ? 0.08 : 0))), k1 = v_top(P.elS, m3_v(Rel, v_fark(E.isrS, E.elS))); const uc = v_top(E.isrS, v_fark(E.ucS, E.parS)), Ri2 = m3_carp(Ri, m3_eksen(b.yan, 0.08 + is * 1.62)), k2 = v_top(k1, m3_v(Ri, v_fark(uc, E.isrS)));
    if (tur === "isaret") { const t = v_bir(v_fark(E.bas1S, E.bparS)), h = v_bir([0, 1, 2].map(j => b.avuc[j] * 0.75 - b.yan[j] * 0.35 + b.parmak[j] * 0.6)); koy("bparS", m3_carp(Rel, don(t, h)), P.bparS); }
    const W3 = m_carp(X, [sc, 0, 0, 0, 0, sc, 0, 0, 0, 0, sc, 0]); for (const a in R) this._yaz(KM, kn[a], R[a], v_fark(P[a], m3_v(R[a], E[a])), W3);
    this._yaz(KM, kn.uyS, Ri, v_fark(k1, m3_v(Ri, E.isrS)), W3); this._yaz(KM, kn.balS, Ri2, v_fark(k2, m3_v(Ri2, uc)), W3); return KM;
  },
});

// gökyüzü: [üst, orta]  (arena numarasına göre; yoksa temanın rengi)
const G2_GOK = { 0: [[0.07, 0.05, 0.07], [0.32, 0.12, 0.08]], 1: [[0.10, 0.27, 0.50], [0.34, 0.55, 0.72]], 2: [[0.16, 0.30, 0.52], [0.62, 0.56, 0.52]], 3: [[0.16, 0.34, 0.56], [0.48, 0.62, 0.70]], 4: [[0.20, 0.34, 0.52], [0.46, 0.60, 0.74]], 5: [[0.05, 0.05, 0.12], [0.16, 0.15, 0.28]], 12: [[0.18, 0.36, 0.58], [0.5, 0.62, 0.7]] };

// ---------------- arena malzemeleri: her eşyanın dokusu ----------------
const G2_ESYA = { heykel: "MERMER", vitrin: "AHSAP", dinozor: "BETON", sutun: "MERMER", kitaplik: "AHSAP", masa: "AHSAP", dunya: "AHSAP", koltuk: "KADIFE", piyano: "AHSAP", vagon: "METAL", lokomotif: "METAL", bank: "AHSAP", saat: "METAL", sokak: "METAL", taht: "BLOK", zirh: "METAL", mangal: "METAL", kazan: "PAS", boru: "PAS", disli: "PAS", varil: "PAS", bitki: "ORMAN", cicek: "ORMAN", havuz: "MERMER", konteyner: "PAS", fici: "AHSAP", halat: "KETEN", vinc: "PAS", konsol: "METAL", reaktor: "METAL", kapsul: "METAL", tezgah: "AHSAP", fener: "KETEN", araba: "AHSAP", cam: "ORMAN", agac: "ORMAN", kaktus: "ORMAN", mantar: "KETEN", cadikazani: "PAS", kemik: "BETON", mesale: "METAL", portal: "BLOK", kafes: "PAS", avize: "METAL" };
const G2_DUVAR = { muze: "KADIFE", kutuphane: "AHSAP", opera: "KADIFE", gar: "TUGLA", sato: "BLOK", dokum: "BETON", sera: "MERMER", liman: "BETON", uzay: "METAL", pazar: "TUGLA", kayalik: "YUZ", yaratici: "KETEN" };
const G2_ZEMIN = [7, 9, 9, 8, 10, 7, 0, 19, 1, 3, 5, 2, 3, 3, 2, 3, 7, 0], G2_KAYA = [7, 7, 7, 7, 10, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7];
{
  const sar = (T, on) => { for (const ad in T) { const f = Array.isArray(T[ad]) ? T[ad][0] : T[ad], g = function (o, ...k) { const e = o.g2ad; o.g2ad = on + ad; const r = f.call(T, o, ...k); o.g2ad = e; return r; }; if (Array.isArray(T[ad])) T[ad][0] = g; else T[ad] = g; } };
  // yaprak yaprak ağaçlar: normaller tacın dışına bakar, ışık yumuşak döner
  const az = () => G2.mobil ? 0.4 : M.ayar.detay ? 1 : 0.5, dik = d => v_bir(Math.abs(d[1]) < 0.9 ? v_kar(d, [0, 1, 0]) : v_kar(d, [1, 0, 0]));
  const yaprak = (o, p, d, n, b, e) => { const y = v_bir(v_kar(d, n)), k = (t, s, q = 0) => o.nokta(p[0] + d[0] * b * t + y[0] * e * s + n[0] * q, p[1] + d[1] * b * t + y[1] * e * s + n[1] * q, p[2] + d[2] * b * t + y[2] * e * s + n[2] * q, n[0], n[1], n[2]), a = k(0, 0), c = k(0.45, 1, -e * 0.3), f = k(1, 0, -b * 0.12), g = k(0.45, -1, -e * 0.3); o.i.push(a, c, f, a, f, g); };
  const rst = (r, a = 1) => v_bir([r.uniform(-1, 1), r.uniform(-1, 1) * a, r.uniform(-1, 1)]);
  ESYA3.agac[0] = (o, r) => {
    const h = r.uniform(320, 470), c = r.choice([[70, 108, 44], [92, 118, 40], [56, 98, 50]]), uc = []; o.renk([104, 78, 56], 0);
    o.koni(0, 10, 0, -h * 0.42, h * 0.062, h * 0.04, 12, h * 0.03); for (let i = 0; i < 5; i++) { const a = i / 5 * TAU + r.uniform(-0.3, 0.3); o.kapsul([Math.cos(a) * h * 0.02, -h * 0.03, Math.sin(a) * h * 0.02], [Math.cos(a) * h * 0.13, 6, Math.sin(a) * h * 0.13], h * 0.03, h * 0.008, 6); }
    const dal = (p, d, u, k, s) => { const q = v_top(p, d, u); o.kapsul(p, q, k, k * 0.6, s > 1 ? 7 : 5); if (s <= 0) { uc.push(q); return; } const n = s === 2 ? 4 : 3; for (let i = 0; i < n; i++) dal(v_top(p, d, u * (0.72 + 0.28 * i / n)), v_bir(v_top(v_top(d, rst(r, 0.5), 0.85), [0, -0.35, 0])), u * r.uniform(0.6, 0.8), k * 0.58, s - 1); };
    for (let i = 0; i < 4; i++) { const a = i / 4 * TAU + r.uniform(-0.4, 0.4); dal([0, -h * r.uniform(0.34, 0.42), 0], v_bir([Math.cos(a) * 0.46, -1.05, Math.sin(a) * 0.46]), h * 0.21, h * 0.03, 2); }
    o.flex = (_, y) => sinirla(-y / h, 0, 1) * 0.32; const m = [0, -h * 0.72, 0], N = Math.round((M.ayar.detay ? 46 : 26) * az());
    for (const q of uc) { const kn = r.uniform(0.75, 1.15), al = sinirla((-q[1] / h - 0.45) * 1.8, 0.45, 1.1); o.renk(_ton(c, kn * al), 0); for (let i = 0; i < N; i++) { const w = rst(r), p = v_top(q, w, h * 0.085 * Math.cbrt(r.uniform(0, 1))), n = v_bir(v_top(v_bir(v_fark(p, m)), rst(r), 0.45)); yaprak(o, p, rst(r, 0.7), n, h * r.uniform(0.026, 0.042), h * 0.0125); } } o.flex = null;
  };
  ESYA3.cam[0] = (o, r) => {
    const h = r.uniform(360, 560), kar = o.kar_, kat = Math.round(20 * (az() < 0.6 ? 0.7 : 1)); o.renk([92, 64, 46], 0); o.koni(0, 6, 0, -h * 0.97, h * 0.034, h * 0.004, 9, h * 0.012); o.flex = (_, y) => sinirla(-y / h, 0, 1) * 0.28;
    for (let i = 0; i < kat; i++) { const t = i / (kat - 1), y0 = -h * (0.13 + t * 0.84), w = h * (0.235 * (1 - t) ** 0.85 + 0.018), n = Math.round(15 - t * 7), f = r.uniform(0, 6);
      for (let j = 0; j < n; j++) { const a = f + j / n * TAU + r.uniform(-0.12, 0.12), u = w * r.uniform(0.8, 1.1), D = [Math.cos(a), 0, Math.sin(a)], Yn = [-D[2], 0, D[0]], P = s => [D[0] * u * s, y0 + u * (0.34 * s * s + 0.06 * s) - u * 0.1, D[2] * u * s], ig = 8;
        for (let k = 0; k < ig; k++) { const s = 0.12 + 0.88 * k / ig, p = P(s), ge = u * (0.30 * (1 - s) + 0.10); const kr = kar && r.uniform(0, 1) < 0.62; o.renk(kr ? [214, 226, 238] : _ton([34, 66, 40], r.uniform(0.75, 1.2) * (0.6 + 0.5 * s)), 0); for (const g of [-1, 1]) yaprak(o, p, v_bir([D[0] * 0.75 + Yn[0] * g, 0.34, D[2] * 0.75 + Yn[2] * g]), v_bir([D[0] * 0.55, -0.85, D[2] * 0.55]), ge, ge * 0.22); if (k === ig - 1) yaprak(o, p, v_bir([D[0], 0.5, D[2]]), v_bir([D[0] * 0.5, -0.85, D[2] * 0.5]), ge * 1.3, ge * 0.25); } } } o.flex = null;
  };
  ESYA3.bitki[0] = (o, r) => {
    o.renk([150, 86, 56], 0); o.koni(0, 0, 0, -44, 24, 34, 18); o.koni(0, -42, 0, -50, 37, 37, 18); o.renk([52, 38, 28], 0); o.elipsoid(0, -44, 0, 31, 6, 31, 14); const n = 15; o.flex = (_, y) => sinirla((-y - 40) / 160, 0, 1) * 0.5;
    for (let i = 0; i < n; i++) { const a = i * 2.4 + r.uniform(-0.3, 0.3), L = r.uniform(70, 130), ey = r.uniform(0.5, 1.2), D = [Math.cos(a), 0, Math.sin(a)], Yn = [-D[2], 0, D[0]], P = s => [D[0] * L * s * ey, -44 - L * (1.35 * s - 0.95 * s * s * ey), D[2] * L * s * ey]; o.renk(_ton([48, 104, 46], r.uniform(0.75, 1.2)), 0); for (let k = 1; k < 13; k++) { const s = k / 13, p = P(s), ge = 30 * Math.sin(Math.min(1, s * 1.15 + 0.12) * Math.PI) + 5; for (const g of [-1, 1]) yaprak(o, p, v_bir([D[0] * 0.8 + Yn[0] * g, 0.15, D[2] * 0.8 + Yn[2] * g]), v_bir([D[0] * 0.3 + Yn[0] * g * 0.2, -1, D[2] * 0.3 + Yn[2] * g * 0.2]), ge, 4.2); } } o.flex = null;
  };
  const kaya0 = Orgu.prototype.kaya; Orgu.prototype.kaya = function (x, y, z, a, b, c, t, ...k) { if (this.g2ad !== "d:sera") return kaya0.call(this, x, y, z, a, b, c, t, ...k); const r = new Rastgele(t || 5); for (let i = 0; i < 46 * az(); i++) { const w = rst(r); yaprak(this, [x + w[0] * a, y + w[1] * b * 1.6, z + w[2] * c], v_bir([w[0] * 0.5, 1, w[2] * 0.5]), v_bir(v_top(w, [0, -0.6, 0])), r.uniform(12, 22), 5); } };
  sar(ESYA3, ""); sar(DUVAR3, "d:");
  const kahve = c => c[0] > c[1] * 1.22 && c[1] > c[2] * 1.12 && c[0] < 190 && c[0] - c[2] > 30, yesil = c => c[1] > c[0] * 1.05 && c[1] > c[2] * 1.05, gri = c => Math.max(...c) - Math.min(...c) < 34;
  const renk0 = Orgu.prototype.renk;
  Orgu.prototype.renk = function (c, mal = 0) {
    const ad = this.g2ad, no = G2.arena_no ?? 0; let k;
    if (!ad) k = this.g2zemin ? G2_ZEMIN[no] : no === 16 ? DK.YUZ : yesil(c) || no === 2 && !this.g2ad && c[0] > 110 && c[2] < 110 ? DK.ORMAN : kahve(c) ? DK.AHSAP : gri(c) ? DK.BETON : DK.AHSAP;
    else if (["kaya", "dikit", "d:kayalik"].includes(ad)) k = G2_KAYA[no];
    else if (ad === "kristal") k = DK.MERMER;
    else {
      const d = ad.startsWith("d:"), a = d ? G2_DUVAR[ad.slice(2)] : G2_ESYA[ad]; k = DK[a] ?? DK.BETON;
      if (mal >= 70 && mal < 126 && ![DK.PAS, DK.METAL].includes(k)) k = DK.METAL;
      else if (kahve(c) && ![DK.METAL, DK.PAS, DK.TUGLA].includes(k)) k = (ad === "agac" || ad === "cam") ? DK.KABUK : DK.AHSAP;
      else if (yesil(c) && ["bitki", "cicek", "agac", "cam", "kaktus", "d:sera"].includes(ad)) k = DK.ORMAN; else if (ad === "cam" && c[0] > 180) k = DK.KAR;
      else if (gri(c) && ["d:muze", "d:opera", "d:kutuphane", "d:gar"].includes(ad)) k = DK.MERMER;
      else if (c[0] > 120 && c[1] < 70 && ["taht", "vitrin", "kitaplik", "d:sato"].includes(ad)) k = DK.KADIFE;
      else if (ad === "tezgah" && !kahve(c)) k = DK.KETEN;
    }
    this.kem = k; return renk0.call(this, c, mal);
  };
}

// ---------------- S3: aynı arayüz, yeni çizim ----------------
{
  const eski = { aktor: S3.aktor, aktor_ver: S3.aktor_ver, arena: S3.arena, eller_ciz: S3.eller_ciz, esya: S3.esya, sahne_bitir: null };
  S3.arena = function (no, sahne) {
    G2.arena_no = no; const A = eski.arena.call(this, no, sahne); if (!A.g2) {        // havası daha berrak, renkleri daha doğal
      const S = A.S = { ...A.S }, g = S.sis[0] * 0.3 + S.sis[1] * 0.55 + S.sis[2] * 0.15, dis = !S.ic, m = dis ? 0.42 : 0.15, e = no === 0 ? 0.55 : dis && !S.gece ? 0.86 : 0.8; S.sis = S.sis.map(v => (v + (g - v) * m) * e); S.sisk *= dis ? 0.5 : 0.7; if (no === 0) { S.gun = [1.25, 0.82, 0.58]; S.ortam = [0.6, 0.5, 0.52]; } if (S.gece) S.ortam = S.ortam.map(v => v * 0.9); A.g2 = true; }
    return A;
  };
  S3.aktor = function (a, dt = 0) { return G2.aktor(a, dt) || eski.aktor.call(this, a, dt); };
  S3.aktor_ver = function (q, ay = 1) {
    if (q.kisi) { G2.kisi_ciz(q, ay); M.kullan(M.p_uc3); return; }
    const p = M.p_uc3; gl.uniform1f(p.yer("dokk"), q.tas ? 1 : 0); eski.aktor_ver.call(this, q); gl.uniform1f(p.yer("dokk"), 1);
  };
  /** yalnız gerçek uzaklık payı: ölçü birimi 1 dm */
  S3.isabet = function (a, p, d, L, r = 0) {
    if (!a.KM) return null; const boy = a.boy, mx = a.x - p[0], my = a.y - boy * 0.45 - p[1], mz = a.z - p[2], t0 = sinirla(mx * d[0] + my * d[1] + mz * d[2], 0, L);
    if (Math.hypot(mx - d[0] * t0, my - d[1] * t0, mz - d[2] * t0) > boy * 0.85 + r) return null; let en = null; const q = a.KM, bas = a.m.t ? G2.KN.bas : K.BAS, pay = a.m.t ? 0.18 : 1;
    for (const { k, a: A, b: B } of this.kutular(a.m)) {
      const j = k * 12, s2 = q[j] ** 2 + q[j + 4] ** 2 + q[j + 8] ** 2; if (s2 < 1e-6) continue; const v = [p[0] - q[j + 3], p[1] - q[j + 7], p[2] - q[j + 11]], e = r / Math.sqrt(s2) + pay; let u = 0, w = L;
      for (let i = 0; i < 3 && u <= w; i++) { const P = (q[j + i] * v[0] + q[j + 4 + i] * v[1] + q[j + 8 + i] * v[2]) / s2, D = (q[j + i] * d[0] + q[j + 4 + i] * d[1] + q[j + 8 + i] * d[2]) / s2; if (Math.abs(D) < 1e-9) { if (P < A[i] - e || P > B[i] + e) u = 1e9; continue; } let g = (A[i] - e - P) / D, h = (B[i] + e - P) / D; if (g > h) [g, h] = [h, g]; u = Math.max(u, g); w = Math.min(w, h); }
      if (u <= w && (!en || u < en[0] - (k === bas ? 6 : 0))) en = [u, k === bas];
    }
    return en;
  };
  const ggolge = S3.golge_ciz;
  S3.golge_ciz = function (A) {
    ggolge.call(this, A); if (!this.golge_boy || !G2.golgeli?.length) return;
    const p = M.p_kisid2; gl.bindFramebuffer(gl.FRAMEBUFFER, this.gf); gl.viewport(0, 0, this.golge_boy, this.golge_boy); M.kullan(p); gl.uniform4fv(p.yer("S"), this.S); gl.uniform1i(p.yer("rk"), 5); gl.enable(gl.DEPTH_TEST); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2, 4);
    for (const q of G2.golgeli) { gl.uniform4fv(p.yer("kem"), q.KM); for (const m of q.kisi.parca) { if (m.kabuk || ["goz", "dis", "kirpik", "kas1", "kas9"].includes(m.ad)) continue; G2.malzeme(p, m, q); gl.bindVertexArray(m.m.vao); gl.drawElements(gl.TRIANGLES, m.m.n, m.m.tip, 0); } }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.bindVertexArray(M.vao); gl.disable(gl.DEPTH_TEST);
  };
  S3.basla = function (A, aktorler = [], { sahne = 1, karart = 0, renk = null } = {}) {
    this.kur(); ekran.bosalt(); M.sahnede = M.cizildi = true;
    const S = this.Sp = A.S, V = this.V; this.K = v_bir(S.ic ? [0.28, -0.9, 0.3] : S.no === 0 ? [0.5, -0.6, 0.6] : [0.45, -0.72, 0.52]);
    if (!A.env) { this.S ??= new Float32Array(12); this.golge_kur(); G2.kup(A); this.V = V; }
    this.golgeci = aktorler.filter(a => !(a.alfa < 1) && !a.golgesiz).map(a => [a.m, a.KM]); G2.golgeli = aktorler.filter(q => q.kisi && !(q.alfa < 1) && !q.golge_yok);
    this.golge_ciz(A);
    // ayak altı yumuşak gölge
    const ay = G2.ayak = new Float32Array(16); let n = 0; for (const q of aktorler) if (q.kisi && q.yer[2] > -60) { const [x, z, , b, y] = q.yer; for (const [e, r] of y ? [[0.25, 0.2], [0.55, 0.24], [0.85, 0.17]] : [[0, 0.24]]) if (n < 4) ay.set([x + (y ? y[0] * b * e : 0), 4, z + (y ? y[1] * b * e : 0), b * r], n++ * 4); }
    gl.bindFramebuffer(gl.FRAMEBUFFER, M.f_ms); gl.viewport(0, 0, M.sw, M.sh); gl.clearColor(...S.sis.map(v => v * sahne), 1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
    this.A_ = A; G2.dokular_bagla(A.env); const k = sahne * (1 - karart), p = M.p_uc3;
    const en = [3, 5, 7, 10][M.ayar.golge ?? 1], uz = q => Math.hypot(q.x - this.kam[0] - this.F[0] * 260, q.z - this.kam[2] - this.F[2] * 260), L = this.isiklar.slice(0, en - 1).concat(A.lamba.filter(q => this.gorunur(q.x, q.y, q.z, q.r)).sort((a, b) => uz(a) - a.r * 0.4 - uz(b) + b.r * 0.4)).slice(0, en), a = new Float32Array(40), b = new Float32Array(30);
    L.forEach((q, i) => { const f = q.sabit ? 1 : 0.9 + 0.1 * Math.sin(M.t * 9 + q.x) * Math.sin(M.t * 5.3 + q.z); a.set([q.x, q.y, q.z, q.r], i * 4); b.set(q.c.map(v => v * f * (1 - karart)), i * 3); });
    // kişiler: sinema ışığı (önden yumuşak, arkadan renkli kontur)
    const kp = M.p_kisi2, il = S.isik ? S.isik.map(v => v / 255) : S.gun.map(v => v / Math.max(...S.gun)), T = r1([150, 185, 255]); const mg = Math.max(...S.gun), Sk = { ...S, gun: S.gun.map(v => (v + (mg - v) * 0.35) * Math.min(1, 0.78 / mg)), ortam: S.ortam.map(v => v * 0.72) }; G2.ortak(kp, Sk, k, renk); gl.uniform4fv(kp.yer("L"), a); gl.uniform3fv(kp.yer("LR"), b); gl.uniform1i(kp.yer("ln"), Math.min(L.length, G2.mobil ? 2 : M.ayar.detay > 2 ? 8 : 5)); gl.uniform3fv(kp.yer("anaR"), il.map(v => (0.6 + v * 0.45) * (S.ic ? 0.42 : 0.2) * k)); gl.uniform3fv(kp.yer("arkaR"), T.map((v, i) => (v * 0.7 + S.sis[i] * 0.8) * 1.1 * k));
    G2.ortak(p, S, k, renk); G2.arena_deger(p, A); gl.uniform3f(p.yer("ek"), 0, 0, 0); gl.uniform3f(p.yer("kenar"), 0, 0, 0); gl.uniform1f(p.yer("erit"), 0);
    this.isik_ = { L, a, b, k: "", a2: new Float32Array(40), b2: new Float32Array(30) }; this.isik_sec(); this.ln = L.length; this.isiklar = []; gl.enable(gl.DEPTH_TEST);
    const parlak = M.yansima && M.ayar.yansima && M.ayar.detay > ((S.parlak || 0) < 0.3 ? 2 : 1) ? S.parlak || 0 : 0;   // hafif parlak zeminler ortam yansımasıyla yetinir
    A.parca.sort((a, b) => Math.hypot(a.x - this.kam[0], a.z - this.kam[2]) - a.r - Math.hypot(b.x - this.kam[0], b.z - this.kam[2]) + b.r); gl.uniform1f(p.yer("parlak"), 0);
    aktorler.forEach(q => { if (!(q.alfa < 1)) this.aktor_ver(q); });
    if (this.on_gecis && M.ayar.golge) this.derinlik(A);
    this._sabit(A, "sabit", 1); if (!parlak) this._sabit(A, "zemin", 2); this._sabit(A, "su", 1);
    if (parlak) {
      this.isik_sec(); gl.uniform1i(p.yer("ln"), Math.min(3, this.ln)); gl.uniform1f(p.yer("ay"), -1); gl.uniform1i(p.yer("kal"), 0); gl.uniform1f(p.yer("golge"), 0);
      this._sabit(A, "sabit", 1, true); aktorler.forEach(q => { if (!(q.alfa < 1)) this.aktor_ver(q, -1); }); gl.uniform1f(p.yer("ay"), 1); gl.uniform1i(p.yer("kal"), M.ayar.detay); gl.uniform1i(p.yer("ln"), this.ln); gl.uniform1f(p.yer("golge"), this.golge_boy ? 1 : 0); this.isik_.k = "";
    }
    if (!(S.ic && S.tavan)) G2.gok(A, sahne * (1 - karart));
    if (parlak) { gl.enable(gl.BLEND); gl.uniform1f(p.yer("parlak"), parlak); this._sabit(A, "zemin", 2); gl.disable(gl.BLEND); gl.uniform1f(p.yer("parlak"), 0); }
    this.isik_sec(); gl.enable(gl.BLEND);
    for (const q of aktorler) if (q.alfa < 1) { if (q.kisi) { gl.colorMask(false, false, false, false); this.aktor_ver(q); gl.colorMask(true, true, true, true); this.aktor_ver(q); } else { gl.depthMask(false); this.aktor_ver(q); gl.depthMask(true); } }
    gl.bindVertexArray(M.vao); gl.disable(gl.DEPTH_TEST);
  };
  // kasalar ve büyük taşlar dokulu
  S3.esya = function (ad, x, y, z, k, yon, egim, don, ek = {}) { const q = eski.esya.call(this, ad, x, y, z, k, yon, egim, don, ek); if (/^kasa|^moloz|^kaya|^tas/.test(ad)) q.tas = true; return q; };
  U3.esya = function (ad) { let m = this.modeller.get("e:" + ad); if (!m) { const o = new Orgu(); o.g2ad = /^kasa/.test(ad) ? "fici" : /^moloz|^kaya|^tas/.test(ad) ? "kaya" : "e"; ESYALAR[ad](o); m = this.yukle(o); this.modeller.set("e:" + ad, m); } return m; };
  S3.parca = function (ad, x, z, a = 0, k = 1, ek = {}) { const an = "a:" + ad; let m = U3.modeller.get(an); if (!m) { const o = new Orgu(); o.kayit = false; ESYA3[ad][0](o, new Rastgele(7)); U3.modeller.set(an, m = U3.yukle(o)); } const KM = new Float32Array(KEMIK_SAYI * 12), c = Math.cos(a), s = Math.sin(a); KM.set([c * k, 0, s * k, x, 0, k, 0, ek.y || 0, -s * k, 0, c * k, z]); return { m, KM, kemikli: false, tas: true, ...ek }; };
  // eller
  S3.el_modeli = (kostum, tur) => ({ kol: tur, n: kostum }); S3.ayak_modeli = kostum => ({ kol: "ayak", n: kostum });
  S3.eller_ciz = function (L, isik_ = null, arka = 1) {
    const fov = 0.62, yk = 2, uk = 900, S = this.Sp, p = M.p_kisi2; gl.clear(gl.DEPTH_BUFFER_BIT); M.kullan(p);
    const V = this.Vel = new Float32Array([1 / (fov * W / H), 0, 0, 0, 0, -1 / fov, 0, 0, 0, 0, (uk + yk) / (uk - yk), -2 * uk * yk / (uk - yk), 0, 0, 1, 0]);
    gl.uniform4fv(p.yer("V"), V); gl.uniform3f(p.yer("kam"), 0, 0, 0); gl.uniform1f(p.yer("golge"), 0); gl.uniform1f(p.yer("sisk"), 0); gl.uniform1f(p.yer("ay"), 1); gl.uniform4fv(p.yer("ayak"), new Float32Array(16));
    gl.uniform3fv(p.yer("ortam"), S.ortam.map(v => v * 0.75)); gl.uniform3fv(p.yer("gun"), S.gun.map(v => Math.min(1.15, v) * 0.62)); gl.uniform3fv(p.yer("K"), v_bir([v_ic(this.K, this.R) * 0.7 + 0.25, -v_ic(this.K, this.U), v_ic(this.K, this.F) * 0.4 - 0.35])); gl.uniform3f(p.yer("anaR"), 0.16, 0.16, 0.17); gl.uniform3f(p.yer("arkaR"), 0.28 * arka, 0.32 * arka, 0.4 * arka);
    const A = new Float32Array(40), B = new Float32Array(30); let n = 0; for (const q of [isik_, { x: -40, y: -70, z: -10, r: 260, c: S.isik ? S.isik.map(v => v / 255 * 0.5 * arka) : [0.4 * arka, 0.4 * arka, 0.45 * arka] }]) if (q) { A.set([q.x, q.y, q.z, q.r], n * 4); B.set(q.c.map(v => v * 1.6), n * 3); n++; } gl.uniform4fv(p.yer("L"), A); gl.uniform3fv(p.yer("LR"), B); gl.uniform1i(p.yer("ln"), n);
    G2.dokular_bagla(this.A_?.env || G2.studyo()); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND);
    for (const q of L) {
      if (!q.m.kol) continue; const s = q.ayna ? -1 : 1, k = q.k || 0.8, uz = q.k || q.m.kol === "ayak" ? 1 : 1.42, X = m_dizi(m_otele(q.x * uz, q.y * uz + (uz > 1 ? 1.5 : 0), q.z * uz), m_y(-q.ry || 0), [1, 0, 0, 0, 0, Math.cos(q.rx || 0), -Math.sin(q.rx || 0), 0, 0, Math.sin(q.rx || 0), Math.cos(q.rx || 0), 0], m_z(q.rz || 0), m_olcek(s * k, k, k)), kl = G2.kol(q.m.n, q.m.kol);
      G2.kisi_ciz({ kisi: { t: kl.t, parca: kl.parca }, KM: G2.kol_kemik(kl, q.m.kol, X), ek: q.ek, kenar: [0, 0, 0] });
    }
    gl.enable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.bindVertexArray(M.vao); this.birim_kapat?.();
  };

  // ---------------- menü portreleri ----------------
  const portre0 = U3.portre;
  U3.portre = function (g) {
    if (!kisi_tarif_var(g.ad) || !G2.hazir) return portre0.call(this, g);
    const ist = Math.max(g.w, g.h) * ekran.net_k * Math.abs(ekran.gor[0]) * 1.1, res = DOKU_BOY.find(v => v >= ist) ?? DOKU_BOY.at(-1), poz = Math.round(g.poz), ak = this.konusan === g.ad ? Math.round(this.agiz * 3) : 0, an = `2|${g.ad}|${poz}|${g.ters}|${res}|${ak}`;
    let d = this.portreler.get(an); if (d) { this.portreler.delete(an); this.portreler.set(an, d); return d; }
    if (this.butce <= 0) return null; const t0 = performance.now(), K_ = G2.kisi(g.ad); let hz = true; for (const m of K_.parca) for (const a of [m.doku, m.nr]) if (a && !G2.doku(a).hazir) hz = false; if (!hz) { this.butce -= performance.now() - t0; return null; }
    ekran.bosalt(); const fbo = gl.getParameter(gl.DRAW_FRAMEBUFFER_BINDING), vp = gl.getParameter(gl.VIEWPORT), kesik = gl.isEnabled(gl.SCISSOR_TEST); if (kesik) gl.disable(gl.SCISSOR_TEST);
    d = new Doku(null, false, res, res); const f = M._fbo(d), ms = gl.createFramebuffer(), R = [gl.createRenderbuffer(), gl.createRenderbuffer()], orn = Math.min(4, gl.getParameter(gl.MAX_SAMPLES)); gl.bindFramebuffer(gl.FRAMEBUFFER, ms);
    [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]].forEach(([b, y], i) => { gl.bindRenderbuffer(gl.RENDERBUFFER, R[i]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, orn, b, res, res); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, y, gl.RENDERBUFFER, R[i]); });
    gl.viewport(0, 0, res, res); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    const sak = { V: S3.V, kam: S3.kam, K: S3.K, S: S3.S, R: S3.R, U: S3.U, F: S3.F, fov: S3.fov }, y = g.ters ? Math.PI + 0.45 : Math.PI - 0.45;
    // 300'lük kare: ayaklar 285'te, baş 25 civarında
    const boy = 236, a = { g, x: 0, y: 0, z: 0, yon: 0, boy: boy / 0.9, poz, agiz: ak / 3 }; const uz = 1500, e = [Math.sin(g.ters ? 0.42 : -0.42) * uz, -118, Math.cos(0.42) * uz], F = v_bir([-e[0], 0, -e[2]]), Rr = [F[2], 0, -F[0]].map(v => -v), Ur = [0, -1, 0], fv = 150 / uz, yk = 700, uk = 2400, sat = (q, k, dd = 0) => [q[0] * k, q[1] * k, q[2] * k, -v_ic(q, e) * k + dd], my = -133;
    e[1] = my; S3.V = new Float32Array([...sat(Rr, 1 / fv), ...sat(Ur, 1 / fv), ...sat(F, (uk + yk) / (uk - yk), -2 * uk * yk / (uk - yk)), ...sat(F, 1)]); S3.kam = e; S3.K = v_bir([e[0] / uz + (g.ters ? -0.7 : 0.7), -0.8, 0.7]); if (!S3.gol) { S3.golge_boy = -1; S3.golge_kur(); gl.bindFramebuffer(gl.FRAMEBUFFER, ms); gl.viewport(0, 0, res, res); }
    const t = M.t; M.t = 0.6; const q = G2.aktor(a, 0); M.t = t; G2.studyo(); G2.dokular_bagla(G2.std); const p = M.p_kisi2; G2.ortak(p, { ortam: [0.55, 0.55, 0.6], gun: [1.0, 0.95, 0.88], sis: [0, 0, 0], sisk: 0 }, 1, null); gl.uniform1f(p.yer("golge"), 0); gl.uniform1f(p.yer("lin"), 2); gl.uniform1i(p.yer("ln"), 0); gl.uniform3f(p.yer("anaR"), 0.62, 0.6, 0.6); gl.uniform3f(p.yer("arkaR"), 1.1, 1.25, 1.6); gl.uniform4fv(p.yer("ayak"), new Float32Array(16)); gl.uniform4fv(p.yer("S"), new Float32Array(12)); gl.enable(gl.DEPTH_TEST); gl.disable(gl.BLEND); G2.kisi_ciz(q); gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.bindVertexArray(M.vao); gl.bindBuffer(gl.ARRAY_BUFFER, M.vbo); for (const i of [6, 5, 4, 3, 2, 1]) gl.activeTexture(gl.TEXTURE0 + i); gl.activeTexture(gl.TEXTURE0); Object.assign(S3, sak);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f); gl.blitFramebuffer(0, 0, res, res, 0, 0, res, res, gl.COLOR_BUFFER_BIT, gl.NEAREST); gl.bindTexture(gl.TEXTURE_2D, d.no); ekran.tex = null; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.generateMipmap(gl.TEXTURE_2D);
    gl.deleteFramebuffer(f); gl.deleteFramebuffer(ms); R.forEach(r => gl.deleteRenderbuffer(r)); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.viewport(...vp); if (kesik) gl.enable(gl.SCISSOR_TEST);
    this.butce -= performance.now() - t0; if (this.portreler.size > 150) { const [e, q] = this.portreler.entries().next().value; this.portreler.delete(e); q.sil(); } this.portreler.set(an, d); return d;
  };
}
function kisi_tarif_var(ad) { return /^(boss|kah)\d+$/.test(ad); }
