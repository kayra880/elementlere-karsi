"use strict";
// =====================================================================
//   2. OYUN: KİŞİLER.  Gerçek insan gövdesi + biçimler + giysiler + eklem
//   Kişi uzayı: x sola, y yukarı, z ileri; birim 1 dm. Dünya: y aşağı.
// =====================================================================
const { m3_carp, m3_v, m3_tv, m3_x, m3_y, m3_z, m3_eksen, m3_cerceve, m3_orta } = (() => {
  const m3_carp = (a, b) => { const c = new Array(9); for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) c[i * 3 + j] = a[i * 3] * b[j] + a[i * 3 + 1] * b[3 + j] + a[i * 3 + 2] * b[6 + j]; return c; };
  const m3_v = (m, v) => [m[0] * v[0] + m[1] * v[1] + m[2] * v[2], m[3] * v[0] + m[4] * v[1] + m[5] * v[2], m[6] * v[0] + m[7] * v[1] + m[8] * v[2]];
  const m3_tv = (m, v) => [m[0] * v[0] + m[3] * v[1] + m[6] * v[2], m[1] * v[0] + m[4] * v[1] + m[7] * v[2], m[2] * v[0] + m[5] * v[1] + m[8] * v[2]];
  const m3_x = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, c, -s, 0, s, c]; };      // + : öne eğilir
  const m3_y = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, s, 0, 1, 0, -s, 0, c]; };      // + : sağ omuz öne
  const m3_z = a => { const c = Math.cos(a), s = Math.sin(a); return [c, -s, 0, s, c, 0, 0, 0, 1]; };
  const m3_eksen = (e, a) => { const [x, y, z] = v_bir(e), c = Math.cos(a), s = Math.sin(a), t = 1 - c; return [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c]; };
  /** sütunlar: h (d'ye dik kılınır), d, h x d */
  const m3_cerceve = (d, h) => { d = v_bir(d); const k = v_ic(d, h); h = v_bir([h[0] - d[0] * k, h[1] - d[1] * k, h[2] - d[2] * k]); const u = v_kar(h, d); return [h[0], d[0], u[0], h[1], d[1], u[1], h[2], d[2], u[2]]; };
  const m3_orta = (a, b, t = 0.5) => { const q = a.map((v, i) => v + (b[i] - v) * t); return m3_cerceve([q[1], q[4], q[7]], [q[0], q[3], q[6]]); };
  return { m3_carp, m3_v, m3_tv, m3_x, m3_y, m3_z, m3_eksen, m3_cerceve, m3_orta };
})();
const m3_ters = m => [m[0], m[3], m[6], m[1], m[4], m[7], m[2], m[5], m[8]];

// ---------------- giysi malzemeleri: doku, pürüz, metal, kabartma ----------------
const G2_MAL = {
  govde: { tur: 0, mal: [0.48, 0, 0.8, 0] }, goz: { tur: 3, mal: [0.25, 0, 0, 0] }, dis: { tur: 3, d: "dis", mal: [0.35, 0, 0, 0] }, kirpik: { tur: 2, d: "kirpik", kes: 0.35, mal: [0.6, 0, 0, 0] },
  kas1: { tur: 2, d: "kas1", kes: 0.3, mal: [0.7, 0, 0, 0] }, kas9: { tur: 2, d: "kas9", kes: 0.3, mal: [0.7, 0, 0, 0] },
  cubbe: { mal: [0.88, 0, 1.3, 0] }, kapuson: { d: "cubbe", mal: [0.88, 0, 1.3, 0] }, yaka: { d: "cubbe", mal: [0.88, 0, 1.3, 0] }, tunik: { mal: [0.72, 0, 1, 0] }, pantolon: { mal: [0.8, 0, 1, 0] }, cizme: { mal: [0.62, 0, 1, 0] },
  tulum: { mal: [0.45, 0.1, 1, 0] }, zirh: { mal: [0.38, 0.85, 1, 0] }, siber: { mal: [0.4, 0.55, 1, 0] }, uzay: { mal: [0.5, 0.3, 1, 0] }, bacaklik: { mal: [0.38, 0.85, 1, 0] }, tulumk: { mal: [0.4, 0.1, 0, 0] },
  eldiven: { mal: [0.6, 0, 0, 0] }, takim: { mal: [0.75, 0, 1, 0] }, ayakkabi: { mal: [0.35, 0, 0, 0] }, boynuz: { mal: [0.5, 0, 0, 0] }, boynuzk: { mal: [0.5, 0, 1, 0] }, maske: { mal: [0.5, 0.3, 0, 0] }, baslik: { mal: [0.7, 0, 0, 0] },
  cekic: { mal: [0.45, 0.7, 1, 0] }, kilic: { mal: [0.3, 0.85, 1, 0] }, asa: { mal: [0.35, 0.7, 1, 0] }, yay: { mal: [0.6, 0, 1, 0] },
};
const G2_RENK = { altin: [0.92, 0.66, 0.26], celik: [0.62, 0.64, 0.68], karaca: [0.12, 0.12, 0.14], tunc: [0.62, 0.38, 0.2], gumus: [0.82, 0.84, 0.88], deri: [0.24, 0.14, 0.08], kemik: [0.8, 0.74, 0.6], siyah: [0.035, 0.035, 0.045], beyaz: [0.9, 0.9, 0.88] };

// ---------------- kim kimdir ----------------
// c: cinsiyet/yaş (e, ey, k, ky), i: ırk karışımı, kas/kilo/iri, y: yüz biçimleri, ten, goz, sac: [ad, renk], sakal: [boy, renk], kas_: kaş, g: giysiler [ad, renk, karışım, {ek}], ak: takılar
const G2_YUZ = {
  sert: { b_square: 0.6, c_prominentincr: 0.5, c_widthincr: 0.4, y_bonesincr: 0.5, x_kaslar: 0.7, x_kisik: 0.25 }, ince: { b_triangular: 0.5, c_widthdecr: 0.4, y_innerdecr: 0.5, n_scalehorizdecr: 0.4, x_kaslar: 0.4 },
  kotu: { b_invertedtriangular: 0.7, y_bonesincr: 0.8, y_volumedecr: 0.6, n_humpincr: 0.6, x_kaslar: 1, x_kisik: 0.4, x_sirit: 0.25 }, dev: { b_square: 1, a_nubianincr: 0.6, c_widthincr: 1, c_heightincr: 0.5, n_width1incr: 0.6, x_kaslar: 1, x_kisik: 0.4 },
  bilge: { b_ageincr: 0.5, y_bonesincr: 0.5, n_scalevertincr: 0.4, a_templeincr: 0.3, x_kaslar: 0.5 }, guzel: { y_bonesincr: 0.4, m_upperlipvolumeincr: 0.4, m_lowerlipvolumeincr: 0.4, x_kaslar: 0.35, b_triangular: 0.3 }, cadi: { b_ageincr: 0.8, n_humpincr: 1, n_scalevertincr: 0.9, n_pointdown: 0.8, c_prognathismincr: 0.7, y_volumedecr: 0.8, y_bonesincr: 0.8, x_kaslar: 0.9 },
};
const _rk = s => { const n = parseInt(s, 16); return [n >> 16, n >> 8 & 255, n & 255].map(v => v / 255); };
function kisi_tarif(ad) {
  const e = /^(boss|kah)(\d+)/.exec(ad); if (!e) return null; const n = +e[2], A = G2_RENK;
  if (e[1] === "kah") return alt_giysi(kahraman_tarif(n));
  const T = alt_giysi(_tarif_boss(n)); T.renk = r1((n < 46 ? BOSLAR[n]?.renk : null) || [120, 220, 90]); return T;
}
/** plaka zırhın altına dolgulu iç giysi */
function alt_giysi(t) { if (t.g?.some(g => g[0] === "zirh") && !t.g.some(g => g[0] === "tulum" || g[0] === "pantolon")) t.g.unshift(["tulum", (t.pel || t.g[0][1]).map(v => v * 0.45 + 0.02), 0.85, { mal: [0.75, 0, 1, 0] }]); else if (t.g?.some(g => g[0] === "zirh") && !t.g.some(g => g[0] === "tulum")) t.g.unshift(["tulum", [0.05, 0.05, 0.06], 0.9, { mal: [0.75, 0, 1, 0] }]); return t; }
/** bossların görünüşü */
function _tarif_boss(n) {
  const A = G2_RENK, R = _rk, B = BOSLAR[n], rn = r1(B?.renk || [120, 220, 90]), kr = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  if (n < 30) {
    const e = Math.floor(n / 5), k = n % 5;
    // element: ana kumaş, ikincil, metal, ışık, ten, saç
    const E = [
      { a: R("5a1208"), b: R("1c0d0a"), m: R("8a4a20"), s: [3.2, 0.75, 0.08], ten: ["t_bronz", "t_viking", "t_aksel", "t_koyu", "t_aksel"], sac: R("7a1c08"), goz: "goz_kahve" },
      { a: R("0b3f55"), b: R("0a1c28"), m: R("3f8f96"), s: [0.1, 1.2, 2.2], ten: ["t_acik", "t_asya", "t_kadin", "t_aksel", "t_kadin"], sac: R("0d2a38"), goz: "goz_mavi" },
      { a: R("4a3a20"), b: R("241b10"), m: R("6b5b42"), s: [1.6, 1.0, 0.25], ten: ["t_bronz", "t_yasli", "t_viking", "t_koyu", "t_koyu"], sac: R("2a1c10"), goz: "goz_yesil" },
      { a: R("8f9aa5"), b: R("38424e"), m: R("b9c2cc"), s: [1.0, 1.5, 1.7], ten: ["t_asya", "t_kasya", "t_acik", "t_aksel", "t_yasli"], sac: R("c9ccd2"), goz: "goz_buz" },
      { a: R("34607f"), b: R("14222f"), m: R("8fb4cc"), s: [0.5, 1.5, 2.6], ten: ["t_soluk", "t_kadin2", "t_acik", "t_viking", "t_soluk"], sac: R("cfe2ee"), goz: "goz_buz", buz: 0.28 },
      { a: R("2b2a55"), b: R("12121f"), m: R("6f78a8"), s: [1.5, 1.4, 3.4], ten: ["t_acik", "t_aksel", "t_kadin", "t_asya", "t_aksel"], sac: R("22204a"), goz: "goz_mavi" },
    ][e], ten = E.ten[k], kd = ten.startsWith("t_k") && !ten.startsWith("t_koyu"), c = kd ? "k" : ten === "t_yasli" ? "ey" : "e", isik = E.s, ort = { c, ten, goz: E.goz, isik, element: e, buz: E.buz || 0, gozi: isik.map(v => v * [0.25, 0.35, 0.3, 0.5, 1][k]) };
    if (e === 2 && k === 4) return { c: "e", kas: 1, iri: 0.85, y: G2_YUZ.dev, ten: "t_koyu", kaya: R("6a6258"), goz: "goz_kahve", gozi: [4, 2.2, 0.4], isik, catlak: [2.6, 1.1, 0.15], kel: true, g: [["pantolon", R("2a2118"), 0.6]], ak: ["kaya"], durus: "agir", element: e };
    return [
      // çırak: çevik, tunik, kısa saç
      { ...ort, kas: 0.45, y: G2_YUZ.ince, sac: ["sac_short02", E.sac], g: [["tunik", E.a, 0.75], ["pantolon", E.b, 0.7], ["cizme", E.b, 0.5]], ak: ["bileklik"], durus: "dovus" },
      // bekçi: kapüşonlu cübbe
      { ...ort, kas: 0.4, y: c === "k" ? G2_YUZ.guzel : G2_YUZ.bilge, sac: kd ? ["sac_long01", E.sac] : null, kel: !kd, sakal: kd ? null : [0.9, E.sac], g: [["cubbe", E.a, 0.85], ["kapuson", E.a, 0.85], ["cizme", E.b, 0.5]], ak: ["madalyon"], durus: "buyucu" },
      // avcı: vücuda oturan savaş giysisi, maske ya da örgü
      { ...ort, kas: 0.6, y: kd ? G2_YUZ.guzel : G2_YUZ.sert, sac: kd ? ["sac_braid01", E.sac] : ["sac_short04", E.sac], g: [kd ? ["tulumk", E.b, 1] : ["tulum", E.b, 0.8], ["cizme", E.a, 0.4], ["eldiven", E.b, 0.9]], ak: ["agizlik", "omuzluk1", "kemer"], silah: e === 3 ? "yay" : null, durus: "dovus" },
      // muhafız: ağır zırh
      { ...ort, kas: 0.95, iri: 0.35, y: G2_YUZ.sert, sac: null, kel: true, sakal: kd ? null : [0.6, E.sac], g: [["zirh", E.m, 0.75, { mal: [0.42, 0.9, 1, 0] }], ["cizme", E.b, 0.6], ["eldiven", E.b, 0.9]], ak: ["omuzluk", "migfer", "kemer"], silah: e % 2 ? "kilic" : "cekic", durus: "silah" },
      // efendi
      [{ ...ort, kas: 1, iri: 0.25, y: G2_YUZ.kotu, sac: ["sac_short04", R("ff7a1a"), 1], sakal: [0.7, R("a02a08")], catlak: [3.4, 0.7, 0.06], g: [["pantolon", R("1a0c08"), 0.8], ["cizme", R("1a0c08"), 0.7]], ak: ["omuzluk", "kemer", "bileklik", "pelerin", "boynuzlar"], pel: R("3a0a06"), durus: "dovus" },
        { ...ort, y: G2_YUZ.guzel, sac: ["sac_long01", R("0b4a5c"), 0.9], g: [["tulumk", R("0a3a4a"), 1, { mal: [0.28, 0.35, 0, 0] }], ["cizme", R("0a2a38"), 0.8]], ak: ["tac", "omuzluk1", "kemer", "pelerin", "madalyon"], pel: R("06303f"), metal: R("7fd0c8"), durus: "buyucu" }, null,
        { ...ort, kas: 0.5, y: G2_YUZ.bilge, sac: ["sac_long01", R("e8ecf0"), 0.95], sakal: [2.2, R("e4e8ec")], g: [["cubbe", R("aab6c2"), 0.85], ["yaka", R("aab6c2"), 0.85], ["cizme", E.b, 0.5]], ak: ["tac", "madalyon"], silah: "asa", durus: "buyucu" },
        { ...ort, kas: 0.9, iri: 0.2, buz: 0.62, y: G2_YUZ.sert, sac: ["sac_short04", R("dff2ff"), 1], sakal: [1.3, R("cfe8f8")], g: [["zirh", R("8fc4e4"), 0.8, { mal: [0.2, 0.75, 1, 0] }], ["cizme", R("1c3444"), 0.7]], ak: ["omuzluk", "buztac", "pelerin", "kemer"], pel: R("16384e"), metal: R("a8d8f0"), durus: "dovus" },
        { ...ort, kas: 0.85, y: G2_YUZ.sert, sac: ["sac_short02", R("e6e4ff"), 0.95], g: [["zirh", R("5a5cb0"), 0.85, { mal: [0.22, 0.9, 1, 0] }], ["cizme", R("15153a"), 0.85], ["eldiven", R("15153a"), 0.9]], ak: ["omuzluk", "pelerin", "madalyon", "bileklik"], pel: R("15153a"), metal: R("8a90d8"), durus: "dovus", catlak: [0.7, 0.7, 2.6] }][e],
    ][k];
  }
  const G = {
    30: { c: "e", kas: 1, iri: 0.35, y: G2_YUZ.sert, ten: "t_acik", goz: "goz_mavi", gozi: [0.7, 0.9, 2.2], sac: ["sac_long01", R("c89a4a"), 0.85], sakal: [1.0, R("b07a34")], g: [["zirh", A.celik, 0.7], ["cizme", A.deri, 0.6], ["eldiven", A.deri, 0.9]], ak: ["omuzluk", "pelerin", "kemer"], pel: R("6a0d10"), silah: "cekic", durus: "silah" },
    31: { c: "ey", kas: 1, iri: 0.3, y: G2_YUZ.bilge, ten: "t_aksel", goz: "goz_buz", gozi: [1.6, 1.7, 3], sac: ["sac_long01", A.beyaz, 0.95], sakal: [2.0, A.beyaz], g: [["cubbe", R("d8d2c0"), 0.9], ["cizme", R("8a6a30"), 0.6]], ak: ["tac", "omuzluk1", "kemer", "pelerin"], pel: R("b8b0a0"), metal: A.altin, durus: "buyucu" },
    32: { c: "e", kas: 1, iri: 0.25, y: G2_YUZ.sert, ten: "t_viking", goz: "goz_yesil", gozi: [0.2, 1.6, 1.8], sac: ["sac_long01", R("1f4a4a"), 0.8], sakal: [1.7, R("24504e")], g: [["zirh", R("2f8078"), 0.75], ["cizme", R("123034"), 0.7]], ak: ["tac", "omuzluk", "pelerin", "kemer"], pel: R("0c3a40"), metal: R("c0a050"), silah: "ucdisli", durus: "silah" },
    33: { c: "e", kas: 0.7, y: G2_YUZ.kotu, ten: "t_soluk", goz: "goz_buz", gozi: [0.5, 2.6, 1.0], sac: ["sac_long01", R("0b0b10"), 0.9], sakal: [0.7, R("0c0c12")], g: [["cubbe", R("15121c"), 0.95], ["yaka", R("15121c"), 0.95], ["cizme", A.siyah, 0.8]], ak: ["tac", "omuzluk", "pelerin", "madalyon"], pel: R("0d0a14"), metal: R("5a5668"), catlak: [0.05, 0.7, 0.25], silah: "asa", durus: "buyucu" },
    34: { c: "e", kas: 1, iri: 0.55, y: G2_YUZ.dev, ten: "t_bronz", goz: "goz_kahve", gozi: [3, 0.2, 0.1], kel: true, sakal: [0.4, R("241410")], g: [["pantolon", R("2a0a08"), 0.8], ["cizme", R("20100c"), 0.6], ["eldiven", R("20100c"), 0.9]], ak: ["omuzluk", "migfer", "kemer", "pelerin"], pel: R("5a0a08"), metal: R("8a5a34"), silah: "kilic", durus: "silah", hasar: 0.45 },
    35: { c: "k", kas: 0.6, y: G2_YUZ.guzel, ten: "t_kadin", goz: "goz_yesil", gozi: [0.6, 1.4, 0.8], sac: ["sac_braid01", R("3a2210"), 0.7], g: [["tulumk", R("4a3a20"), 1, { mal: [0.35, 0.6, 0, 0] }], ["cizme", R("6a4a20"), 0.7], ["eldiven", A.deri, 0.9]], ak: ["omuzluk", "migfer", "kemer", "pelerin", "gogusluk"], pel: R("16324a"), metal: A.altin, silah: "mizrak", durus: "silah" },
    36: { c: "e", kas: 0.75, y: G2_YUZ.ince, ten: "t_bronz", goz: "goz_mavi", gozi: [3, 2.2, 0.8], sac: ["sac_short04", R("d8a030"), 0.9], g: [["tunik", R("d8c080"), 0.8], ["pantolon", R("c8b890"), 0.7], ["cizme", R("a07830"), 0.6]], ak: ["tac", "bileklik", "pelerin", "kemer"], pel: R("c08a28"), metal: A.altin, silah: "yay", durus: "dovus" },
    37: { c: "ey", kas: 0.85, iri: 0.2, y: G2_YUZ.bilge, ten: "t_yasli", goz: "goz_buz", gozi: [0.8, 1.6, 2.6], tekgoz: true, sac: ["sac_long01", R("b8b8b4"), 0.95], sakal: [2.4, R("b4b4b0")], g: [["tunik", R("2c3440"), 0.8], ["pantolon", R("20242c"), 0.8], ["cizme", A.deri, 0.5]], ak: ["omuzluk", "pelerin", "kemer", "bant"], pel: R("1c2834"), metal: R("7a7060"), silah: "mizrak", durus: "silah" },
    38: { c: "e", kas: 0.5, y: G2_YUZ.kotu, ten: "t_soluk", goz: "goz_yesil", gozi: [0.3, 2.2, 0.4], sac: ["sac_long01", R("14100c"), 0.8], g: [["takim", R("123018"), 0.6], ["ayakkabi", A.siyah, 0.8], ["eldiven", A.siyah, 0.9]], ak: ["pelerin", "omuzluk1", "bant"], pel: R("0c2a14"), metal: R("a8842c"), silah: "kilic", durus: "buyucu" },
    39: { c: "e", i: { ea: 0.8 }, kas: 0.95, y: G2_YUZ.sert, ten: "t_koyu", goz: "goz_kahve", gozi: [3, 1.8, 0.2], kel: true, g: [["pantolon", R("c8a860"), 0.6], ["cizme", R("8a6420"), 0.7]], ak: ["cakal", "omuzluk", "kemer", "bileklik", "pelerin"], pel: R("141018"), metal: A.altin, silah: "mizrak", durus: "silah" },
    40: { c: "e", i: { ea: 0.5 }, kas: 0.9, y: G2_YUZ.sert, ten: "t_bronz", goz: "goz_kahve", gozi: [4, 2.2, 0.4], kel: true, g: [["cubbe", R("e0c890"), 0.8], ["cizme", R("8a6420"), 0.7]], ak: ["tac", "guneskurs", "omuzluk", "madalyon"], metal: A.altin, silah: "asa", durus: "buyucu" },
    41: { c: "e", i: { es: 0.85 }, kas: 0.9, y: G2_YUZ.sert, ten: "t_asya", goz: "goz_mavi", gozi: [0.4, 1.4, 3], sac: ["sac_ponytail01", A.siyah, 0.8], sakal: [0.5, A.siyah], g: [["zirh", R("22304e"), 0.8], ["pantolon", R("16181f"), 0.8], ["cizme", A.siyah, 0.7]], ak: ["omuzluk", "kemer", "agizlik"], metal: R("8a2420"), silah: "kilic", durus: "silah" },
    42: { c: "e", kas: 0.75, y: G2_YUZ.ince, ten: "t_aksel", ton: [0.62, 0.78, 1.05], goz: "goz_kahve", gozi: [1.2, 0.8, 0.3], sac: ["sac_long01", R("16121a"), 0.8], g: [["pantolon", R("b86a20"), 0.8]], ak: ["tac", "madalyon", "bileklik", "kemer", "pelerin"], pel: R("8a4a18"), metal: A.altin, silah: "ucdisli", durus: "silah" },
    43: { c: "ey", i: { es: 0.6 }, kas: 0.8, y: G2_YUZ.kotu, ten: "t_yasli", ton: [0.86, 0.8, 0.84], goz: "goz_buz", gozi: [2.6, 0.2, 0.3], sac: ["sac_long01", R("121014"), 0.9], sakal: [1.5, R("141014")], g: [["cubbe", R("240c12"), 0.95], ["yaka", R("240c12"), 0.95], ["cizme", A.siyah, 0.8]], ak: ["boynuzlar", "omuzluk", "madalyon", "pelerin"], pel: R("160a0e"), metal: R("4a4450"), silah: "asa", durus: "buyucu", catlak: [2.4, 0.08, 0.05] },
    44: { c: "ey", i: { es: 0.7 }, kas: 0.8, y: G2_YUZ.bilge, ten: "t_asya", goz: "goz_buz", gozi: [1.4, 2, 3], sac: ["sac_long01", R("dcdcd8"), 0.95], sakal: [1.9, R("dcdcd8")], g: [["zirh", R("5a7ea8"), 0.7], ["pantolon", R("28384c"), 0.8], ["cizme", R("4a3420"), 0.6]], ak: ["migfer", "omuzluk", "pelerin", "kemer"], pel: R("1c4a78"), metal: A.altin, silah: "kilic", durus: "silah" },
    45: { c: "e", kas: 0.75, y: { ...G2_YUZ.ince, x_kaslar: 0.7 }, ten: "t_aksel", goz: "goz_kahve", gozi: [3.4, 2.4, 0.9], sac: ["sac_short04", R("1c120c"), 0.7], g: [["takim", R("17151c"), 0.6], ["ayakkabi", A.siyah, 0.8]], ak: ["pelerin", "omuzluk", "madalyon"], pel: R("2a1c08"), metal: A.altin, isik: [3, 2.2, 0.8], catlak: [2.2, 1.5, 0.4], silah: "kalem", durus: "buyucu" },
    46: { c: "ky", ince: 0.7, y: G2_YUZ.cadi, ten: "t_kyasli", ton: [0.72, 0.86, 0.62], goz: "goz_yesil", gozi: [0.5, 2.8, 0.3], sac: ["sac_long01", R("4a4a48"), 0.9], g: [["cubbe", R("16101c"), 0.95], ["yaka", R("16101c"), 0.95], ["cizme", A.siyah, 0.8]], ak: ["sapka", "madalyon"], metal: R("5a6a48"), silah: "asa", durus: "buyucu", isik: [0.4, 2.6, 0.3] },
    47: { c: "ky", ince: 0.3, y: { b_ageincr: 0.8, y_volumedecr: 0.4 }, ten: "t_kyasli", goz: "goz_mavi", sac: ["sac_bob01", R("c8c4bc"), 0.9], g: [["cubbe", R("5a4636"), 0.6], ["cizme", A.deri, 0.6]], ak: [], durus: "sakin" },
  };
  return { isik: rn.map(v => v * v * 2.6), element: B?.e ?? 2, ...(G[n] || G[47]) };
}
/** oynanan 24 kahraman */
function kahraman_tarif(n) {
  const [, sac, ten, , giysi, aks] = KARAKTER[n], R = _rk, A = G2_RENK, gy = R(giysi).map(v => v * 0.62), sr = R(sac).map(v => v * 0.85), var_ = a => aks.includes(a);
  const kd = [13, 16, 12, 20].includes(n), tk = kd ? "t_kadin" : n === 11 ? "t_acik" : ["t_acik", "t_aksel", "t_viking", "t_aksel", "t_acik", "t_viking", "t_soluk", "t_bronz"][n % 8], ozel = { 6: [0.88, 0.96, 1.08], 10: [0.8, 0.82, 0.9], 11: [0.7, 0.95, 0.9], 14: [0.8, 1, 1.05], 15: [0.8, 0.76, 0.7], 18: [0.62, 0.92, 0.66], 19: [0.86, 0.78, 1.1], 22: [0.94, 1, 1.04] }[n];
  const zirhli = var_("maske"), pel = var_("pelerin") ? gy.map(v => v * 0.55) : null;
  const g = n === 10 || n === 14 || n === 22 ? [["zirh", gy, 0.8, { mal: [0.25, 0.92, 1, 0] }], ["cizme", gy.map(v => v * 0.4), 0.7], ["eldiven", gy.map(v => v * 0.35), 0.9]] : n === 17 ? [["uzay", gy, 0.3]] : zirhli && !kd || n === 11 || n === 15 || n === 7 || n === 19 || n === 21 ? [["zirh", gy, 0.65], ["cizme", gy.map(v => v * 0.4), 0.6], ["eldiven", gy.map(v => v * 0.35), 0.9]] : kd ? [["tulumk", gy, 1], ["cizme", gy.map(v => v * 0.4), 0.6], ["eldiven", gy.map(v => v * 0.35), 0.9]] : n === 8 || n === 0 ? [["cubbe", gy, 0.8], ["cizme", A.deri, 0.5]] : n === 5 || n === 23 || n === 6 || n === 20 ? [["tunik", gy, 0.75], ["pantolon", gy.map(v => v * 0.45), 0.75], ["cizme", A.deri, 0.5]] : [["tulum", gy, 0.75], ["cizme", gy.map(v => v * 0.35), 0.6], ["eldiven", gy.map(v => v * 0.35), 0.9]];
  return { c: kd ? "k" : "e", kas: kd ? 0.45 : var_("iri") ? 1 : 0.7, iri: var_("iri") ? 0.6 : 0, y: kd ? G2_YUZ.guzel : n % 2 ? G2_YUZ.sert : G2_YUZ.ince, ten: tk, ton: ozel, goz: ["goz_mavi", "goz_kahve", "goz_yesil", "goz_buz"][n % 4], sac: [kd ? ["sac_long01", "sac_ponytail01", "sac_braid01"][n % 3] : ["sac_short02", "sac_short04"][n % 2], sr, 0.85], g, ak: [...(var_("tac") ? ["tac"] : []), ...(pel ? ["pelerin"] : []), ...(var_("boynuz") ? ["boynuzlar"] : []), ...(zirhli || n > 17 ? ["omuzluk"] : ["omuzluk1"]), "kemer"], pel, metal: n % 3 === 1 ? A.altin : A.celik, isik: R(sac).map(v => v * 1.6), durus: "dovus", element: 5 };
}

// ---------------- küçük parça kurucu: taç, omuzluk, silah, pelerin ----------------
class Parca2 {
  constructor() { this.p = []; this.uv = []; this.b = []; this.w = []; this.f = []; this.i = []; }
  /** u boyunca kapalı, v boyunca açık yüzey; k: kemik ya da (v,u) => [[kemik, ağırlık]..] */
  yuzey(nu, nv, fn, k, kapali = true, flex = null, tekrar = [1, 1]) {
    const o = this.p.length / 3, su = nu + 1;
    for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) {
      const u = i / nu, v = j / nv, q = fn(kapali && i === nu ? 0 : u, v); this.p.push(q[0], q[1], q[2]); this.uv.push(u * tekrar[0], v * tekrar[1]);
      const L = typeof k === "function" ? k(v, u) : [[k, 1]]; for (let a = 0; a < 4; a++) { this.b.push(L[a]?.[0] || 0); this.w.push(Math.round((L[a]?.[1] || 0) * 255)); } this.f.push(flex ? flex(v) : 0);
    }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = o + j * su + i; this.i.push(a, a + su, a + 1, a + 1, a + su, a + su + 1); }
    return this;
  }
  /** eksen boyunca değişen yarıçaplı çubuk */
  boru(yol, r, k, n = 10) {
    const L = yol.length - 1;
    return this.yuzey(n, L, (u, v) => { const i = Math.round(v * L), a = yol[Math.max(0, i - 1)], b = yol[Math.min(L, i + 1)], C = m3_cerceve(v_fark(b, a), Math.abs(v_fark(b, a)[0]) > 0.9 * v_boy(v_fark(b, a)) ? [0, 0, 1] : [1, 0, 0]), g = u * TAU, R = Array.isArray(r) ? r[i] : r, q = m3_v(C, [Math.cos(g) * R, 0, Math.sin(g) * R]); return v_top(yol[i], q); }, k, true, null, [2, 3]);
  }
  kure(c, r, k, n = 12, e = [1, 1, 1]) { return this.yuzey(n, n >> 1, (u, v) => { const a = u * TAU, b = v * Math.PI, s = Math.sin(b); return [c[0] + Math.cos(a) * s * r * e[0], c[1] + Math.cos(b) * r * e[1], c[2] + Math.sin(a) * s * r * e[2]]; }, k); }
  /** normaller (aynı yerdeki köşeler ortak), 28 baytlık köşeler */
  veri() {
    const n = this.p.length / 3, P = new Float32Array(this.p), N = new Float32Array(n * 3), es = new Map(), id = new Uint32Array(n);
    for (let i = 0; i < n; i++) { const k = Math.round(P[i * 3] * 500) + "," + Math.round(P[i * 3 + 1] * 500) + "," + Math.round(P[i * 3 + 2] * 500); let q = es.get(k); if (q === undefined) es.set(k, q = i); id[i] = q; }
    for (let t = 0; t < this.i.length; t += 3) { const [a, b, c] = [this.i[t] * 3, this.i[t + 1] * 3, this.i[t + 2] * 3], ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const q of [this.i[t], this.i[t + 1], this.i[t + 2]]) { const e = id[q] * 3; N[e] += x; N[e + 1] += y; N[e + 2] += z; } }
    const B = new ArrayBuffer(n * 28), F = new Float32Array(B), I8 = new Int8Array(B), U16 = new Uint16Array(B), U8 = new Uint8Array(B);
    let mu = 1, mv = 1; for (let i = 0; i < n; i++) { mu = Math.max(mu, this.uv[i * 2]); mv = Math.max(mv, this.uv[i * 2 + 1]); }
    for (let i = 0; i < n; i++) { const e = id[i] * 3, u = Math.hypot(N[e], N[e + 1], N[e + 2]) || 1; F.set([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], i * 7); I8.set([N[e] / u * 127, N[e + 1] / u * 127, N[e + 2] / u * 127, this.f[i] * 127], i * 28 + 12); U16[i * 14 + 8] = this.uv[i * 2] / mu * 65535; U16[i * 14 + 9] = this.uv[i * 2 + 1] / mv * 65535; for (let a = 0; a < 4; a++) { U8[i * 28 + 20 + a] = this.b[i * 4 + a]; U8[i * 28 + 24 + a] = this.w[i * 4 + a]; } }
    return { B, I: n > 65535 ? new Uint32Array(this.i) : new Uint16Array(this.i), uvk: [0, 0, mu, mv] };
  }
}

Object.assign(G2, {
  // ---------------- örgü ----------------
  vao(B, I) {
    ekran.bosalt(); const vao = gl.createVertexArray(), vb = gl.createBuffer(), ib = gl.createBuffer();
    gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, B, gl.STATIC_DRAW);
    [[3, gl.FLOAT, false, 0], [4, gl.BYTE, true, 12], [2, gl.UNSIGNED_SHORT, true, 16], [4, gl.UNSIGNED_BYTE, false, 20], [4, gl.UNSIGNED_BYTE, true, 24]].forEach(([n, t, b, o], i) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, t, b, 28, o); });
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); S3.geri_();
    return { vao, vb, ib, n: I.length, tip: I instanceof Uint32Array ? gl.UNSIGNED_INT : gl.UNSIGNED_SHORT };
  },
  /** gövdenin biçimlenmiş köşeleri (x düzlemi, y düzlemi, z düzlemi) */
  bicimle(t) {
    const V = this.taban.slice(), n = this.md.nv, ekle = (ad, c) => { if (!c) return; const { i, d, m } = this.bicim(ad), k = i.length, q = m * c; for (let j = 0; j < k; j++) { const e = i[j]; V[e] += d[j] * q; V[n + e] += d[k + j] * q; V[2 * n + e] += d[2 * k + j] * q; } };
    const c = t.c, kd = c[0] === "k", ir = t.i || {}, tp = Object.values(ir).reduce((a, b) => a + b, 0); ekle(c, 1 - (c.length === 1 ? tp : 0));
    for (const a in ir) if (c.length === 1) ekle(a, ir[a]);
    ekle(c + "_kas", c === "ky" ? 0 : t.kas ?? 0.5); if (!kd) { if (c === "e") ekle("e_iri", t.iri || 0); ekle("vshape", (t.kas || 0.5) * 0.5); ekle("dorsi", (t.kas || 0) * 0.5); ekle("pectoral", (t.kas || 0) * 0.5); }
    ekle(c + "_ince", t.ince || 0); ekle(c + "_oran", 0.8);
    for (const a in t.y || {}) { if (t.y[a] && !this.md.bicim[a]) continue; ekle(a, t.y[a]); }
    return V;
  },
  eklem(V) { const n = this.md.nv, e = {}; for (const a in this.md.eklem) { const L = this.md.eklem[a]; let x = 0, y = 0, z = 0; for (const i of L) { x += V[i]; y += V[n + i]; z += V[2 * n + i]; } e[a] = [x / L.length, y / L.length, z / L.length]; } return e; },
  /** parçanın köşeleri (3 düzlem) */
  yerler(ad, V) {
    const q = this.parca(ad), nv = this.md.nv, n = q.n; if (ad === "govde") return V;
    const P = new Float32Array(n * 3), s = [0, 1, 2].map(i => { const e = q.s[i]; return (e ? Math.abs(V[i * nv + e[0]] - V[i * nv + e[1]]) / e[2] : 1) * q.om / 32000; }), aw = q.aw / 32000;
    for (let i = 0; i < n; i++) { const a = q.r[i], b = q.r[n + i], c = q.r[2 * n + i], w0 = q.a[i] * aw, w1 = q.a[n + i] * aw, w2 = 1 - w0 - w1; for (let k = 0; k < 3; k++) P[k * n + i] = V[k * nv + a] * w0 + V[k * nv + b] * w1 + V[k * nv + c] * w2 + q.o[k * n + i] * s[k]; }
    return P;
  },
  /** köşe başına normaller */
  normaller(q, P, I) {
    const n = q.n, N = new Float32Array(n * 3), kv = q.kv;
    for (let t = 0; t < I.length; t += 3) { const a = kv[I[t]], b = kv[I[t + 1]], c = kv[I[t + 2]], ax = P[a], ay = P[n + a], az = P[2 * n + a], ux = P[b] - ax, uy = P[n + b] - ay, uz = P[2 * n + b] - az, vx = P[c] - ax, vy = P[n + c] - ay, vz = P[2 * n + c] - az, x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx; for (const e of [a, b, c]) { N[e] += x; N[n + e] += y; N[2 * n + e] += z; } }
    for (let i = 0; i < n; i++) { const u = Math.hypot(N[i], N[n + i], N[2 * n + i]) || 1; N[i] /= u; N[n + i] /= u; N[2 * n + i] /= u; }
    return N;
  },
  kose_yaz(q, P, N, kemik = null, buyume = null) {
    const n = q.n, m = q.nk, B = new ArrayBuffer(m * 28), F = new Float32Array(B), I8 = new Int8Array(B), U16 = new Uint16Array(B), U8 = new Uint8Array(B);
    for (let i = 0; i < m; i++) {
      const e = q.kv[i]; F[i * 7] = P[e]; F[i * 7 + 1] = P[n + e]; F[i * 7 + 2] = P[2 * n + e]; const g = buyume ? buyume[e] || 0 : 1;
      I8[i * 28 + 12] = N[e] * 127 * g; I8[i * 28 + 13] = N[n + e] * 127 * g; I8[i * 28 + 14] = N[2 * n + e] * 127 * g; if (buyume) I8[i * 28 + 15] = 127 * g; U16[i * 14 + 8] = q.uv[i]; U16[i * 14 + 9] = q.uv[m + i];
      for (let a = 0; a < 4; a++) { U8[i * 28 + 20 + a] = kemik ? kemik(q.kb[a * n + e], e) : q.kb[a * n + e]; U8[i * 28 + 24 + a] = q.ka[a * n + e]; }
    }
    return B;
  },
  /** giysinin altında kalan deri üçgenleri çizilmez */
  gorunen(adlar) {
    const q = this.parca("govde"), S = adlar.map(a => this.parca(a).sil).filter(Boolean); if (!S.length) return q.u;
    const gz = e => S.some(m => m[e >> 3] >> (e & 7) & 1), I = []; for (let t = 0; t < q.u.length; t += 3) if (!(gz(q.kv[q.u[t]]) && gz(q.kv[q.u[t + 1]]) && gz(q.kv[q.u[t + 2]]))) I.push(q.u[t], q.u[t + 1], q.u[t + 2]); return new Uint16Array(I);
  },
  /** sakal: çene ve bıyık üçgenleri + her köşenin uzama yönü */
  sakal_yeri() {
    return this.sk ??= (() => {
      const T = this.taban, n = this.md.nv, q = this.parca("govde"), D = new Set(); for (const a of ["m_upperlipvolumeincr", "m_lowerlipvolumeincr"]) { const b = this.bicim(a), k = b.i.length; for (let j = 0; j < k; j++) if (Math.hypot(b.d[j], b.d[k + j], b.d[2 * k + j]) > 9000) D.add(b.i[j]); }
      let x = 0, my = 0, mz = -9; for (const i of D) { my += T[n + i]; mz = Math.max(mz, T[2 * n + i]); x++; } my /= x;
      const W = new Float32Array(n); for (let e = 0; e < q.en; e++) {
        const X = Math.abs(T[e]), Y = T[n + e] - my, Z = T[2 * n + e] - mz; if (D.has(e) || Z < -1.05 || Y < -0.95) continue;
        const ust = 0.10 + 0.75 * sinirla((X - 0.35) / 0.3, 0, 1) - 0.1, w = Y < ust - 0.12 && !(X < 0.24 && Y > -0.16 && Y < 0.05) ? 1 : 0, by = X < 0.42 && Y > 0.06 && Y < 0.215 && Z > -0.42 && Z < 0.1 ? 0.5 : 0;
        const bo = Y < -0.45 && Z < -0.45 ? 0 : 1; W[e] = Math.max(w * bo * (0.4 + 0.6 * sinirla(1.2 - X * 1.8, 0, 1)) * sinirla((Z + 1.05) * 4, 0, 1), by);
      }
      const I = []; for (let t = 0; t < q.u.length; t += 3) { const a = W[q.kv[q.u[t]]], b = W[q.kv[q.u[t + 1]]], c = W[q.kv[q.u[t + 2]]]; if (a > 0 || b > 0 || c > 0) I.push(q.u[t], q.u[t + 1], q.u[t + 2]); }
      return { W, I: new Uint16Array(I), my, mz, D: [...D] };
    })();
  },

  // ---------------- kişinin bütünü ----------------
  kisi(ad) {
    let K_ = this.kisiler.get(ad); if (K_) { this.kisiler.delete(ad); this.kisiler.set(ad, K_); return K_; }
    const t = kisi_tarif(ad); if (!t) return null;
    if (this.kisiler.size > (this.mobil ? 5 : 9)) { const [k, e] = this.kisiler.entries().next().value; e.parca.forEach(p => { if (p.m) U3.sil(p.m); }); this.kisiler.delete(k); }
    K_ = this.kisi_kur(t, ad); this.kisiler.set(ad, K_); return K_;
  },
  kisi_kur(t, ad = "") {
    const V = this.bicimle(t), E = this.eklem(V), n = this.md.nv, q = this.parca("govde"); let y0 = 1e9; for (let i = 0; i < q.en; i++) y0 = Math.min(y0, V[n + i]);
    const K_ = { t, ad, E, y0, boy: E.tepe[1] - y0, parca: [], kutu3: null, metal: t.metal || G2_RENK.celik }, ekle = (pr, m) => { K_.parca.push({ ...pr, m }); };
    const giysi = (t.g || []).map(g => g[0]), kapali = giysi.includes("kapuson") || (t.ak || []).includes("migfer") || (t.ak || []).includes("cakal");
    const malz = (p, d, ek = {}) => { const m = G2_MAL[p] || {}; return { ad: p, tur: m.tur ?? 1, doku: d ?? m.d ?? p, nr: null, ton: [1, 1, 1], boya: [1, 1, 1], boyak: 0, mal: m.mal, kes: m.kes || 0, ...ek }; };
    const parca = (p, pr, I = null, sakla = false) => { const e = this.parca(p), P = this.yerler(p, V); I = I || e.u; if (p === "kilic" || p === "asa") this.silah_dogrult(P, e.n, E, p === "asa"); const N = this.normaller(e, P, e.u); if (pr.tur === 2 && p.startsWith("sac")) { const h = E.bas; for (let i = 0; i < e.n; i++) { const x = P[i] - h[0], y = P[e.n + i] - h[1] - 0.6, z = P[2 * e.n + i] - h[2] - 0.2, u = Math.hypot(x, y, z) || 1; const a = [N[i] * 0.35 + x / u, N[e.n + i] * 0.35 + y / u, N[2 * e.n + i] * 0.35 + z / u], w = Math.hypot(...a) || 1; N[i] = a[0] / w; N[e.n + i] = a[1] / w; N[2 * e.n + i] = a[2] / w; } } const m = this.vao(this.kose_yaz(e, P, N), I); ekle({ ...pr, uvk: e.uvk }, m); return { P, N, e }; };
    // deri
    const kaya = t.kaya, gv = parca("govde", malz("govde", t.ten, { tur: kaya ? 4 : 0, nr: t.ten === "t_aksel" ? "t_aksel_n" : null, ton: t.ton || [1, 1, 1], boya: kaya || [1, 1, 1], mal: [kaya ? 0.9 : 0.5, 0, 0.8, 0] }), this.gorunen(giysi)); K_.kutu3 = this.kutular(gv.P, q);
    parca("goz", malz("goz", t.goz, { kes: 0.5, isik: t.gozi || [0, 0, 0] })); parca("dis", malz("dis"));
    if (!kaya) { parca("kirpik", malz("kirpik", undefined, { boya: [0.03, 0.02, 0.02], boyak: 1 })); parca(t.c[0] === "k" ? "kas1" : "kas9", malz(t.c[0] === "k" ? "kas1" : "kas9", undefined, { boya: (t.sac?.[1] || t.sakal?.[1] || [0.1, 0.07, 0.05]).map(v => v * 0.75), boyak: 1, tur: 2, kes: 0.6, mal: [0.7, 0, 0, 0] })); }
    if (t.sac && !kapali) parca(t.sac[0], { ...malz(t.sac[0]), tur: 2, kes: 0.42, boya: t.sac[1], boyak: t.sac[2] ?? 0.85, mal: [0.5, 0, 0, 0] });
    for (const [g, rk, k = 0, ek = {}] of t.g || []) parca(g, malz(g, undefined, { nr: this.paket[(G2_MAL[g].d || g) + "_n"] ? (G2_MAL[g].d || g) + "_n" : null, boya: rk, boyak: k, isik: ek.isik ? t.isik.map(v => v * ek.isik) : [0, 0, 0], ...(ek.mal ? { mal: ek.mal } : {}), ...(ek.isik ? { mal: [G2_MAL[g].mal[0], G2_MAL[g].mal[1], 1, 1] } : {}) }));
    if (["cekic", "kilic", "asa", "yay"].includes(t.silah)) parca(t.silah, malz(t.silah, undefined, { nr: t.silah + "_n", isik: t.isik.map(v => v * 0.12), mal: [...G2_MAL[t.silah].mal.slice(0, 3), t.silah === "asa" ? 0.5 : 0] }));
    // sakal
    if (t.sakal) { const s = this.sakal_yeri(), N = new Float32Array(n * 3), g = Math.min(1.6, 0.35 + t.sakal[0] * 0.55), W = s.W; for (let i = 0; i < q.en; i++) if (W[i] > 0) { const a = v_bir([gv.N[i], gv.N[n + i] - g, gv.N[2 * n + i] + 0.25 * g]); N[i] = a[0]; N[n + i] = a[1]; N[2 * n + i] = a[2]; } ekle({ ...malz("govde", "beyaz"), ad: "sakal", tur: 2, boya: t.sakal[1], boyak: 1, uvk: q.uvk, mal: [0.6, 0, 0, 0], kabuk: Math.min(1.5, 0.12 + t.sakal[0] * 0.5) }, this.vao(this.kose_yaz(q, gv.P, N, null, W), s.I)); }
    this.takilar(K_, t, V, gv, ekle, malz);
    return K_;
  },

  /** taç, omuzluk, kemer, pelerin, silah: hepsi gövdenin ölçüsüne göre */
  takilar(K_, t, V, gv, ekle, malz) {
    const n = this.md.nv, E = K_.E, kn = this.KN, q = this.parca("govde"), M_ = K_.metal, ak = t.ak || [], mt = (rk, r = 0.32, m = 0.95, ek = {}) => { const ku = m < 0.1 && r > 0.7 && !ek.mal, de = m < 0.1 && r <= 0.7 && r > 0.45 && !ek.mal; return { ...malz("govde", ku ? "z_rough_linen" : de ? "z_fabric_leather_02" : "beyaz"), ad: "taki", tur: 1, nr: ku ? "z_rough_linen_n" : de ? "z_fabric_leather_02_n" : m > 0.5 ? "z_rusty_metal_02_n" : null, boya: rk, boyak: 1, mal: [r + (m > 0.5 ? 0.06 : 0), m, m > 0.5 ? 0.35 : 1, 0], ...ek }; };
    const bitir = (o, pr) => { const d = o.veri(); ekle({ ...pr, uvk: d.uvk }, this.vao(d.B, d.I)); };
    const giysi_uzun = (t.g || []).some(g => ["cubbe", "takim", "tunik"].includes(g[0]));
    // baş halkası: y yüksekliğinde kafanın eni ve derinliği
    const kesit = (y, d, kem) => { let x0 = 9, x1 = -9, z0 = 9, z1 = -9; for (let i = 0; i < q.en; i++) if (Math.abs(V[n + i] - y) < d && kem.includes(q.kb[i])) { x0 = Math.min(x0, V[i]); x1 = Math.max(x1, V[i]); z0 = Math.min(z0, V[2 * n + i]); z1 = Math.max(z1, V[2 * n + i]); } return { x: (x0 + x1) / 2, z: (z0 + z1) / 2, a: (x1 - x0) / 2, b: (z1 - z0) / 2 }; };
    const bH = E.tepe[1] - E.bas[1], sac = t.sac && !ak.includes("migfer") ? 1.13 : 1.05, al = E.tepe[1] - bH * 0.34, H = kesit(al, bH * 0.07, [kn.bas]);
    const halka = (u, r, y) => { const a = u * TAU; return [H.x + Math.sin(a) * H.a * r, y, H.z + Math.cos(a) * H.b * r]; };
    if (ak.includes("tac") || ak.includes("bant") || ak.includes("buztac")) {
      const bz = ak.includes("buztac"), tc = !ak.includes("bant"), o = new Parca2(), h0 = bH * 0.13, sv = u => { const f = Math.abs(((u * 9 + 0.5) % 1) - 0.5) * 2, on = Math.max(0, Math.cos(u * TAU)); return tc ? (1 - f) ** (bz ? 1.2 : 1.6) * bH * (bz ? 0.42 : 0.2) * (0.55 + 0.75 * on ** 2) : 0; };
      for (const [r0, r1_] of [[1.03, 1.03], [1.09, 1.1]]) o.yuzey(108, 6, (u, v) => { const y = al - h0 * 0.5 + v * (h0 + sv(u)); return halka(u, sac * (r0 + (v > 0.5 ? 0.04 : 0) + (v < 0.1 || Math.abs(v - 0.5) < 0.1 ? 0.012 : 0)), y); }, kn.bas);
      if (tc) for (let i = 0; i < 9; i++) o.kure(halka(i / 9, sac * 1.12, al + h0 * 0.02), bH * 0.026, kn.bas, 8);
      bitir(o, bz ? mt([0.75, 0.9, 1], 0.12, 0.35, { isik: t.isik.map(v => v * 0.06), mal: [0.12, 0.35, 0, 1] }) : mt(M_, 0.25));
      if (tc) { const g = new Parca2(); g.kure(halka(0, sac * 1.15, al + h0 * 0.6), bH * 0.05, kn.bas, 12, [1, 1.4, 0.7]); bitir(g, mt(t.isik.map(v => Math.min(1, v * 0.5)), 0.1, 0.2, { isik: t.isik.map(v => v * 0.35), mal: [0.1, 0.2, 0, 1] })); }
    }
    if (ak.includes("migfer")) {                              // yüzü açık savaş miğferi
      const o = new Parca2(), ko = (u, v) => { const a = (u - 0.5) * TAU, on = Math.cos((u - 0.5) * TAU + Math.PI); const ac = Math.abs(Math.abs(a) - Math.PI) < 0.0 ? 0 : 0; return a + ac; };
      const f = r => (u, v) => { const ac = 0.6 * sinirla((0.62 - v) / 0.06, 0.02, 1), a = ac + u * (TAU - 2 * ac), ust = sinirla(v, 0, 1), b = ust * Math.PI * 0.5, alt = E.tepe[1] - bH * 0.98, y = v < 0.55 ? alt + (al - alt) * (v / 0.55) : al + Math.sin((v - 0.55) / 0.45 * Math.PI / 2) * (E.tepe[1] - al + bH * 0.06), k = v < 0.55 ? 1.02 + 0.05 * (1 - v / 0.55) : Math.cos((v - 0.55) / 0.45 * Math.PI / 2) * 1.02 + 0.0; return [H.x + Math.sin(a) * H.a * k * r, y, H.z + Math.cos(a) * H.b * k * r]; };
      o.yuzey(40, 18, f(1.12), kn.bas, false); o.yuzey(40, 18, f(1.18), kn.bas, false);
      for (const s of [-1, 1]) o.boru([0, 0.2, 0.4, 0.55, 0.7, 0.85, 1].map(v => { const q2 = f(1.16)(s < 0 ? 0 : 1, v); return q2; }), bH * 0.035, kn.bas, 8);   // yüz açıklığının çerçevesi
      o.yuzey(40, 5, (u, v) => { const p = f(1.2)(u, 0.5 + v * 0.1); return [p[0] * 1.0, p[1], p[2]]; }, kn.bas, false);
      o.boru([0.7, 0.4, 0.1, -0.15, -0.3].map(z => [H.x, 0, 0]).map((_, i) => { const a = [0.35, 0.75, 1.2, 1.7, 2.2][i]; return [H.x, al + Math.sin(a) * (E.tepe[1] - al + bH * 0.14), H.z + Math.cos(a) * H.b * 1.25]; }), [0.02, 0.05, 0.07, 0.06, 0.02].map(v => v * bH * 1.4), kn.bas, 8);
      o.yuzey(6, 6, (u, v) => { const w = (0.10 - v * 0.05) * bH; return [H.x + (u - 0.5) * w, al - bH * 0.02 - v * bH * 0.3, H.z + H.b * 1.19 + 0.05 * bH * (1 - (u * 2 - 1) ** 2) + v * bH * 0.03]; }, kn.bas, false);
      bitir(o, mt(M_, 0.3));
      if (t.c[0] !== "k" || true) { const y = new Parca2(); y.yuzey(14, 10, (u, v) => { const a = 0.55 + v * 1.9, r = 1 + 0.42 * Math.sin(u * Math.PI) ** 0.6; return [H.x + (u - 0.5) * bH * 0.09, al + Math.sin(a) * (E.tepe[1] - al + bH * 0.13) * r, H.z + Math.cos(a) * H.b * 1.25 * r]; }, kn.bas, false); if (t.pel) bitir(y, mt(t.pel.map(v => Math.min(1, v * 1.8)), 0.9, 0)); }
    }
    if (ak.includes("boynuzlar")) { const o = new Parca2(), L = []; for (const s of [-1, 1]) { const N_ = 14, y = []; for (let i = 0; i <= N_; i++) { const v = i / N_, a = v * 2.1; y.push([H.x + s * (H.a * 0.72 + Math.sin(a) * bH * 0.42), al + bH * 0.1 + v * bH * 0.62 - Math.sin(v * 3) * bH * 0.06, H.z + H.b * 0.35 - Math.sin(a) * bH * 0.22 + v * v * bH * 0.25]); } o.boru(y, y.map((_, i) => bH * 0.085 * (1 - i / N_) ** 0.75 * (1 + 0.07 * (i % 2)) + 0.004), kn.bas, 12); } bitir(o, { ...mt(t.element === 0 ? [0.09, 0.05, 0.04] : G2_RENK.kemik.map(v => v * 0.5), 0.5, 0), catlak: null }); }
    if (ak.includes("cakal")) {                               // Anubis: çakal başlı miğfer
      const o = new Parca2(), y = al - bH * 0.05, c = [H.x, y, H.z];
      o.yuzey(26, 16, (u, v) => { const a = u * TAU, b = v * Math.PI, s = Math.sin(b), z = -Math.cos(b); const bur = Math.max(0, z) ** 1.6, w = H.a * 1.28 * (1 - bur * 0.62), h = bH * 0.56 * (1 - bur * 0.66); return [c[0] + Math.cos(a) * s * w, c[1] + bH * 0.08 + Math.sin(a) * s * h - bur * bH * 0.16, c[2] + z * H.b * 1.25 + bur * bH * 0.62]; }, kn.bas);
      for (const s of [-1, 1]) o.yuzey(10, 8, (u, v) => { const a = u * TAU, r = bH * 0.13 * (1 - v) ** 0.8; return [H.x + s * (H.a * 0.62 + v * bH * 0.1) + Math.cos(a) * r, y + bH * 0.42 + v * bH * 0.72, H.z - bH * 0.05 + Math.sin(a) * r * 0.5]; }, kn.bas);
      bitir(o, mt([0.05, 0.05, 0.06], 0.3, 0.55)); const a = new Parca2(); for (const s of [-1, 1]) a.kure([H.x + s * H.a * 0.62, y + bH * 0.16, H.z + H.b * 1.05], bH * 0.055, kn.bas, 8, [0.6, 0.5, 1]); bitir(a, mt([1, 0.8, 0.3], 0.3, 0, { isik: t.gozi, mal: [0.3, 0, 0, 1] }));
      const s = new Parca2(); s.yuzey(40, 10, (u, v) => { const g = u * TAU, r = 1.32 + v * 0.55; return [H.x + Math.sin(g) * H.a * r, y - bH * 0.1 - v * bH * 0.85, H.z + Math.cos(g) * H.b * r * (Math.cos(g) > 0.75 ? 1 : 1) - bH * 0.04]; }, v => [[kn.bas, 1 - v * 0.8], [kn.gogus, v * 0.8]]); bitir(s, mt(M_, 0.3));
    }
    if (ak.includes("sapka")) { const o = new Parca2(); o.yuzey(40, 6, (u, v) => { const a = u * TAU, r = 1.1 + v * 1.25; return [H.x + Math.sin(a) * H.a * r * 1.1, al + bH * 0.1 - v * bH * 0.1 + Math.sin(a * 3 + 1) * v * bH * 0.05, H.z + Math.cos(a) * H.b * r]; }, kn.bas); o.yuzey(28, 16, (u, v) => { const a = u * TAU, r = 1.14 * (1 - v) ** 0.85 + 0.02, k = v * v; return [H.x + Math.sin(a) * H.a * r + k * bH * 0.35, al + bH * 0.06 + v * bH * 1.5 - k * bH * 0.25 + Math.sin(v * 21) * bH * 0.012, H.z + Math.cos(a) * H.b * r - k * bH * 0.6]; }, kn.bas); bitir(o, mt([0.05, 0.035, 0.065], 0.92, 0)); const b = new Parca2(); b.yuzey(28, 2, (u, v) => { const a = u * TAU; return [H.x + Math.sin(a) * H.a * 1.13, al + bH * (0.1 + v * 0.13), H.z + Math.cos(a) * H.b * 1.13]; }, kn.bas); bitir(b, mt([0.2, 0.08, 0.3], 0.6, 0)); }
    if (ak.includes("agizlik")) { const o = new Parca2(), s = this.sakal_yeri(); let my = 0, mz = -9; for (const i of s.D) { my += V[n + i] / s.D.length; mz = Math.max(mz, V[2 * n + i]); } const e = kesit(my, 0.25, [kn.cene, kn.bas]); o.yuzey(30, 10, (u, v) => { const a = (u - 0.5) * 3.5, r = 1.09 + 0.05 * Math.sin(v * Math.PI) - 0.12 * v * v, bu = Math.exp(-(((a / 0.3) ** 2))) * Math.max(0, 1 - v * 1.9), y = my + 0.52 - 1.06 * v; return [e.x + Math.sin(a) * e.a * (r - 0.02) * (1.02 - v * 0.18), y + Math.abs(Math.sin(a)) * 0.12 - 0.05 * bu, e.z + Math.cos(a) * (mz + 0.1 - e.z) * (r - 0.06) + bu * 0.17 - v * v * 0.1]; }, () => [[kn.bas, 1]], false); bitir(o, mt((t.g[0]?.[1] || M_).map(v => v * 0.55), 0.7, 0)); }
    if (ak.includes("guneskurs")) { const o = new Parca2(); o.yuzey(40, 4, (u, v) => { const a = u * TAU, g = v * Math.PI * 2 / 4 * 4; return [H.x + Math.cos(a) * bH * (0.52 + 0.05 * Math.cos(g)), E.tepe[1] + bH * 0.62 + Math.sin(a) * bH * (0.52 + 0.05 * Math.cos(g)), H.z + Math.sin(g) * bH * 0.05]; }, kn.bas); o.yuzey(40, 3, (u, v) => { const a = u * TAU; return [H.x + Math.cos(a) * bH * 0.5 * v, E.tepe[1] + bH * 0.62 + Math.sin(a) * bH * 0.5 * v, H.z]; }, kn.bas); bitir(o, mt([1, 0.7, 0.25], 0.2, 0.9, { isik: [1.6, 0.9, 0.2], mal: [0.2, 0.9, 0, 1] })); }
    // omuzluk: üst üste üç plaka
    if (ak.includes("omuzluk") || ak.includes("omuzluk1")) {
      const buyuk = ak.includes("omuzluk"); for (const s of ["S", "L"]) {
        if (!buyuk && s === (t.silah === "yay" ? "L" : "S")) continue; const o = new Parca2(), a = E["ust" + s], b = E["on" + s], y = v_bir(v_fark(b, a)), ds = s === "S" ? -1 : 1, C = m3_cerceve(y, [0, 0, 1]), kol = v_boy(v_fark(b, a)), R = kol * (buyuk ? 0.34 : 0.3) * (1 + 0.25 * (t.iri || 0)), yk = m3_tv(C, [ds * 0.75, 0.66, 0]);
        for (let p = 0; p < (buyuk ? 4 : 3); p++) o.yuzey(26, 7, (u, v) => { const g = (u - 0.5) * 3.5, th = 0.12 + v * 0.85, r = R * (1.2 - p * 0.045 + (v > 0.85 ? 0.05 : 0)), oy = kol * (-0.06 + p * 0.13), yon = v_bir([Math.sin(g) * Math.sin(th * 1.45), 0, 0]), k = Math.atan2(yk[2], yk[0]); const l = [Math.cos(k + g) * r * Math.sin(th * 1.5), oy + (1 - Math.cos(th * 1.5)) * r * 0.75 - r * 0.42, Math.sin(k + g) * r * Math.sin(th * 1.5)]; return v_top(a, m3_v(C, l)); }, () => [[kn["ust" + s], 0.7], [kn["kop" + s], 0.3]], false);
        if (buyuk) { const g = v_top(a, m3_v(C, [yk[0] * R * 0.5, -R * 0.5 + yk[1] * R * 0.2, yk[2] * R * 0.5])); o.boru([g, v_top(g, [ds * 0.45, 0.8, 0], R * 0.45), v_top(g, [ds * 0.42, 1, 0], R * 0.95)], [R * 0.17, R * 0.1, 0.01], kn["kop" + s], 8); }
        bitir(o, mt(M_, 0.3));
      }
    }
    if (ak.includes("kemer") || ak.includes("madalyon") || ak.includes("gogusluk")) {
      // gövdeye saran halka: en dıştaki giysi köşelerinden ölçülür
      const sar = (y, d) => { const r = new Float32Array(48).fill(0.6); const kx = E.pel[0], kz = kesit(y, d, [kn.pel, kn.bel, kn.gogus]).z; for (const p of [{ P: V, n, en: q.en, kb: q.kb }, ...(t.g || []).filter(g => !["cizme", "eldiven", "ayakkabi", "kapuson"].includes(g[0])).map(g => { const e = this.parca(g[0]); return { P: this.yerler(g[0], V), n: e.n, en: e.n, kb: e.kb }; })]) for (let i = 0; i < p.en; i++) if (Math.abs(p.P[p.n + i] - y) < d && [kn.pel, kn.bel, kn.gogus].includes(p.kb[i])) { const x = p.P[i] - kx, z = p.P[2 * p.n + i] - kz, a = Math.round((Math.atan2(x, z) / TAU + 1) * 48) % 48, u = Math.hypot(x, z); for (const k of [-1, 0, 1]) { const j = (a + k + 48) % 48; r[j] = Math.max(r[j], u * (k ? 0.985 : 1)); } } return u => { const a = u * 48, i = Math.floor(a) % 48, f = a - Math.floor(a), R = r[i] * (1 - f) + r[(i + 1) % 48] * f, g = u * TAU; return [kx + Math.sin(g), kz + Math.cos(g), R, kx, kz]; }; };
      if (ak.includes("kemer")) { const y = E.pel[1] + (E.bel[1] - E.pel[1]) * 0.75 + 0.25, h = K_.boy * 0.022, w = sar(y, h * 1.4), o = new Parca2(), f = (u, r) => { const g = u * TAU, R = w(u); return [R[3] + Math.sin(g) * (R[2] + r), R[4] + Math.cos(g) * (R[2] + r)]; }; o.yuzey(48, 4, (u, v) => { const p = f(u, 0.05 + (v > 0.1 && v < 0.9 ? 0.05 : 0)); return [p[0], y - h + v * h * 2, p[1]]; }, kn.bel, true, null, [6, 1]); bitir(o, mt(G2_RENK.deri, 0.6, 0)); const t2 = new Parca2(), p = f(0, 0.12); t2.kure([p[0], y, p[1]], h * 1.35, kn.bel, 14, [1.15, 1, 0.35]); for (const s of [-1, 1]) for (let i = 1; i < 5; i++) { const e = f((s * i * 0.045 + 1) % 1, 0.1); t2.kure([e[0], y, e[1]], h * 0.35, kn.bel, 7); } bitir(t2, mt(M_, 0.25)); if (!giysi_uzun) { const b = new Parca2(); for (const [z, s] of [[0, 1], [0.5, -1]]) b.yuzey(8, 12, (u, v) => { const e = f((z + (u - 0.5) * 0.17 + 1) % 1, 0.09); return [e[0] * (1 + v * 0.12), y - h - v * K_.boy * 0.2, e[1] + s * v * 0.12]; }, v => [[kn.pel, 1 - v * 0.5], [kn.uyS, v * 0.25], [kn.uyL, v * 0.25]], false, v => v * 0.45); bitir(b, mt((t.pel || t.g[0]?.[1] || G2_RENK.deri).map(v => v * 0.9), 0.85, 0)); } }
      if (ak.includes("madalyon")) { const y = E.gogus[1] + (E.boyun[1] - E.gogus[1]) * 0.42, w = sar(y, 0.18), R = w(0), o = new Parca2(), c = [E.gogus[0], y, R[4] + R[2] + 0.1]; o.kure(c, 0.36, kn.gogus, 18, [1, 1, 0.3]); bitir(o, mt(M_, 0.22)); const g = new Parca2(); g.kure([c[0], c[1], c[2] + 0.07], 0.2, kn.gogus, 14, [1, 1, 0.5]); bitir(g, mt(t.isik.map(v => Math.min(1, v * 0.4)), 0.08, 0.1, { isik: t.isik.map(v => v * 0.7), mal: [0.08, 0.1, 0, 1] })); }
      if (ak.includes("gogusluk")) { const y0 = E.bel[1] + 0.5, y1 = E.boyun[1] - 0.75, N_ = 8, W = []; for (let i = 0; i <= N_; i++) W.push(sar(y0 + (y1 - y0) * i / N_, 0.25)); const o = new Parca2(); o.yuzey(48, N_, (u, v) => { const R = W[Math.round(v * N_)](u), g = u * TAU; return [R[3] + Math.sin(g) * (R[2] + 0.12), y0 + (y1 - y0) * v, R[4] + Math.cos(g) * (R[2] + 0.12)]; }, v => [[kn.bel, 1 - v], [kn.gogus, v]]); bitir(o, mt(M_, 0.28)); }
    }
    if (ak.includes("bileklik")) { const o = new Parca2(); for (const s of ["S", "L"]) { const a = E["on" + s], b = E["el" + s], y = v_fark(b, a), C = m3_cerceve(y, [0, 0, 1]), u0 = v_boy(y); o.yuzey(20, 8, (u, v) => { const g = u * TAU, r = u0 * (0.175 - v * 0.045) * (t.c[0] === "k" ? 0.85 : 1 + 0.12 * (t.iri || 0)) + ([0, 1, 4, 7, 8].includes(Math.round(v * 8)) ? 0.04 : 0); return v_top(a, m3_v(C, [Math.cos(g) * r, u0 * (0.36 + v * 0.54), Math.sin(g) * r])); }, kn["on" + s]); } bitir(o, mt(M_, 0.32)); }
    if (ak.includes("kaya")) { const o = new Parca2(), r = new Rastgele(5), p = this.parca("govde"); let s = 0; for (let d = 0; d < 9000 && s < 95; d++) { const i = Math.floor(r.random() * p.en), y = V[n + i], b = p.kb[i]; if (![kn.gogus, kn.kopS, kn.kopL, kn.ustS, kn.ustL, kn.onS, kn.onL, kn.balS, kn.balL, kn.bel].includes(b)) continue; const c = [V[i], y, V[2 * n + i]], N_ = [gv.N[i], gv.N[n + i], gv.N[2 * n + i]]; if (b === kn.gogus && N_[2] > 0.3 && r.random() < 0.75) continue; const R = 0.22 + r.random() ** 2 * 0.6, a = r.random() * 9; s++; o.yuzey(7, 4, (u, v) => { const g = u * TAU + a, e = v * Math.PI, w = R * (0.75 + 0.35 * Math.sin(g * 3 + a) * Math.sin(e)); return [c[0] + N_[0] * R * 0.2 + Math.cos(g) * Math.sin(e) * w, c[1] + N_[1] * R * 0.2 + Math.cos(e) * w * 0.85, c[2] + N_[2] * R * 0.2 + Math.sin(g) * Math.sin(e) * w]; }, b); } bitir(o, { ...mt(t.kaya.map(v => v * 0.8), 0.9, 0), tur: 4 }); }
    // pelerin: omuzlardan sırta, rüzgârla dalgalanır
    if (ak.includes("pelerin")) {
      const o = new Parca2(), yu = E.ustS[1] + 0.35, ya = K_.y0 + K_.boy * 0.09, N_ = 20, sirt = []; const P = [{ P: V, n, en: q.en }, ...(t.g || []).map(g => { const e = this.parca(g[0]); return { P: this.yerler(g[0], V), n: e.n, en: e.n }; })];
      for (let j = 0; j <= N_; j++) { const y = yu + (ya - yu) * j / N_; let z = 9; for (const p of P) for (let i = 0; i < p.en; i++) if (Math.abs(p.P[p.n + i] - y) < 0.4 && Math.abs(p.P[i]) < 1.7) z = Math.min(z, p.P[2 * p.n + i]); sirt.push(Math.min(z - 0.16, j ? sirt[j - 1] - 0.02 : 9)); }
      const en = Math.abs(E.ustS[0] - E.ustL[0]) / 2;
      o.yuzey(36, N_, (u, v) => { const j = Math.round(v * N_), a = u * 2 - 1, w = en * (0.98 + v * 0.42), kv_ = Math.sin(a * 15 + v * 2) * 0.13 * Math.min(1, v * 2.4) + Math.sin(a * 7.1) * 0.12 * v, on = (1 - v) ** 3 * Math.abs(a) ** 3 * 1.0; return [a * w, yu + (ya - yu) * v - Math.abs(a) ** 2.4 * 0.42 * (1 - v) + Math.sin(u * 40) * 0.05 * (v > 0.97), sirt[j] + on - kv_ * 0.9 + a * a * 0.25 * v]; },
        v => v < 0.18 ? [[kn.gogus, 1 - v / 0.18 * 0.5], [28, v / 0.18 * 0.5]] : v < 0.6 ? [[kn.gogus, 0.5 * (1 - (v - 0.18) / 0.42)], [28, 0.5 + 0.5 * (v - 0.18) / 0.42]] : [[28, 1 - (v - 0.6) / 0.4], [29, (v - 0.6) / 0.4]], false, v => v * v * 0.75, [3, 4]);
      bitir(o, mt(t.pel || G2_RENK.deri, 0.85, 0)); K_.pel = true; K_.pely = [yu, ya, sirt[4]];

    }
    if (["ucdisli", "mizrak", "kalem"].includes(t.silah)) {   // sağ elde dik tutulan silah
      const o = new Parca2(), k = kn.elS, c = v_top(E.parS, v_fark(E.elS, E.parS), 0.12), ha = this.el_cerceve(E, "S"), av = v_top(c, ha.avuc, 0.42), yn = ha.yan, uz = t.silah === "kalem" ? 5 : 10.5, a = v_top(av, yn, -uz * 0.55), b = v_top(av, yn, uz * 0.62), r = t.silah === "kalem" ? 0.24 : 0.15;
      o.boru([0, 0.02, 0.05, 0.5, 0.95, 1].map(v => v_top(a, v_fark(b, a), v)), [0.02, r * 1.4, r, r, r, r * 1.5], k, 10);
      const u = v_bir(v_fark(b, a)), yan = v_bir(v_kar(u, ha.avuc)), uc = new Parca2(), tutam = t.silah === "ucdisli" ? [-1, 0, 1] : [0];
      if (t.silah === "kalem") { uc.boru([b, v_top(b, u, 0.5), v_top(b, u, 1.5)], [0.36, 0.3, 0.01], k, 12); }
      else for (const s of tutam) { const p0 = v_top(b, yan, s * 0.02), p1 = v_top(v_top(b, u, 0.35), yan, s * 0.62), p2 = v_top(v_top(b, u, 1.1), yan, s * 0.72), p3 = v_top(v_top(b, u, 2.5 + (s ? 0 : 0.4)), yan, s * 0.62); uc.boru(tutam.length > 1 ? [p0, p1, p2, v_top(p3, u, -0.55), v_top(p3, u, -0.5), p3] : [b, v_top(b, u, 0.3), v_top(b, u, 0.7), v_top(b, u, 1.5), v_top(b, u, 2.4)], tutam.length > 1 ? [0.13, 0.13, 0.12, 0.09, 0.22, 0.01] : [0.16, 0.22, 0.42, 0.26, 0.01], k, tutam.length > 1 ? 8 : 6); }
      bitir(o, mt(t.silah === "kalem" ? [0.05, 0.04, 0.06] : t.silah === "ucdisli" ? M_ : G2_RENK.deri.map(v => v * 1.2), t.silah === "mizrak" ? 0.6 : 0.3, t.silah === "mizrak" ? 0 : 0.9)); bitir(uc, mt(t.silah === "mizrak" ? G2_RENK.celik : M_, 0.2, 0.95, { isik: t.isik.map(v => v * 0.12), mal: [0.2, 0.95, 0, 1] }));
    }
  },
  /** bağlama duruşunda elin yönleri: parmak, avuç, yan (işaretten serçeye) */
  el_cerceve(E, s) {
    const p = v_bir(v_fark(E["par" + s], E["el" + s])), y = v_fark(E["ser" + s], E["isr" + s]), yan = v_bir(v_fark(y, p.map(v => v * v_ic(y, p)))); let a = v_kar(p, yan); const bp = v_fark(E["bas1" + s], E["par" + s]); if (v_ic(a, v_fark(E["puc" + s], E["par" + s])) + v_ic(a, bp) * 0.5 < 0) a = a.map(v => -v);
    return { parmak: p, avuc: a, yan: yan.map(v => -v) };       // yan: serçeden işarete (baş parmak tarafı)
  },
  /** kılıcın ve asanın sapı yumruğun eksenine oturur */
  silah_dogrult(P, n, E, asa) {
    const h = this.el_cerceve(E, "S"), c = v_top(v_top(E.parS, v_fark(E.elS, E.parS), 0.12), h.avuc, 0.42), al = i => [P[i], P[n + i], P[2 * n + i]]; let u = 0, b = 0; for (let i = 0; i < n; i++) { const d = v_boy(v_fark(al(i), c)); if (d > u) { u = d; b = i; } }
    let k = 0, uk = 0; const T = al(b); for (let i = 0; i < n; i++) { const d = v_boy(v_fark(al(i), T)); if (d > uk) { uk = d; k = i; } } if (asa) { const say = t => { let s = 0; for (let i = 0; i < n; i++) if (v_boy(v_fark(al(i), t)) < 2) s++; return s; }, A = al(k); if (say(A) > say(T)) { const e = T.slice(); T.splice(0, 3, ...A); k = b; } } const y = v_bir(v_fark(T, al(k))), e = v_kar(y, h.yan), R = m3_eksen(v_boy(e) > 1e-4 ? e : h.parmak, Math.atan2(v_boy(e), v_ic(y, h.yan)));
    let oy = 1e9, og = c; for (let i = 0; i < n; i++) { const q = v_fark(al(i), c), s = v_ic(q, y), d = v_boy(v_top(q, y, -s)); if (Math.abs(s) < 0.5 && d < oy) { oy = d; og = v_top(al(i), y, -s); } }
    for (let i = 0; i < n; i++) { const q = v_top(c, m3_v(R, v_fark(al(i), og)), 1); P[i] = q[0]; P[n + i] = q[1]; P[2 * n + i] = q[2]; }
  },
  /** isabet kutuları: her kemiğin bağlama uzayındaki köşeleri */
  kutular(P, q) {
    const n = q.n, K2 = {}; for (let i = 0; i < q.en; i++) { const k = q.kb[i]; if (q.ka[i] < 120) continue; const e = K2[k] ??= { k, a: [1e9, 1e9, 1e9], b: [-1e9, -1e9, -1e9] }; for (let j = 0; j < 3; j++) { const v = P[j * n + i]; if (v < e.a[j]) e.a[j] = v; if (v > e.b[j]) e.b[j] = v; } }
    return Object.values(K2).filter(e => ![this.KN.ucS, this.KN.ucL, this.KN.bparS, this.KN.bparL, this.KN.parmS, this.KN.parmL, this.KN.cene].includes(e.k));
  },
});
