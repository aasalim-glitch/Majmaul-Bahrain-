/* =========================================================
   MAJMAUL BAHRAIN — Model 3D bersama (VR & AR)
   ========================================================= */
(function () {
  if (!window.AFRAME) return;
  const FONT = '"Plus Jakarta Sans", system-ui, sans-serif';
  let nKv = 0;
  const el = (tag, attrs, parent) => { const e = document.createElement(tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.appendChild(e); return e; };
  function kanvas(w, h, f) { const c = document.createElement("canvas"); c.id = "kv-b-" + (nKv++); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; }
  function tekstur(e, c, side = "double") { e.setAttribute("material", { shader: "flat", side, transparent: true, color: "#ffffff", src: c }); }
  const kotakBulat = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); };
  function pas(g, teks, maks, fs, min, berat = 800, fam = FONT) { do { g.font = `${berat} ${fs}px ${fam}`; fs -= 2; } while (g.measureText(teks).width > maks && fs > min); }
  function label(parent, teks, sub, pos, w = .5, warna = "#0B1F4B") {
    const p = el("a-plane", { width: w, height: w * .25, position: pos }, parent);
    const gambar = (t, s) => tekstur(p, kanvas(512, 128, (g, W, H) => {
      g.fillStyle = "rgba(255,255,255,.96)"; kotakBulat(g, 3, 3, W - 6, H - 6, 28); g.fill();
      g.strokeStyle = warna; g.lineWidth = 5; g.stroke();
      g.fillStyle = warna; g.textAlign = "center"; pas(g, t, W - 40, s ? 40 : 46, 14); g.fillText(t, W / 2, s ? 58 : 78);
      if (s) { g.fillStyle = "#334155"; pas(g, s, W - 30, 28, 12, 600); g.fillText(s, W / 2, 100); }
    }));
    gambar(teks, sub); p.ubah = gambar; return p;
  }
  /* figur: laki-laki (peci) / perempuan (jilbab), opsi sorban */
  function orang(parent, o = {}) {
    const s = o.skala || 1, g = el("a-entity", { position: o.pos || "0 0 0", rotation: `0 ${o.rot || 0} 0`, scale: `${s} ${s} ${s}` }, parent);
    const badan = el("a-entity", {}, g);
    el("a-cone", { "radius-bottom": .24, "radius-top": .15, height: .8, position: "0 .4 0", color: o.baju || "#1D4ED8" }, badan);
    el("a-sphere", { radius: .15, position: "0 .98 0", color: o.kulit || "#E0A97E" }, badan);
    if (o.p) { el("a-sphere", { radius: .165, position: "0 1.0 -.03", color: o.jilbab || "#BAE6FD" }, badan); el("a-cone", { "radius-bottom": .27, "radius-top": .13, height: .22, position: "0 .82 -.01", color: o.jilbab || "#BAE6FD" }, badan); }
    else if (o.sorban) { el("a-sphere", { radius: .16, scale: "1 .6 1", position: "0 1.1 0", color: o.sorban }, badan); }
    else el("a-cylinder", { radius: .14, height: .08, position: "0 1.12 0", color: o.peci || "#111827" }, badan);
    el("a-sphere", { radius: .018, position: "-.05 1.0 .14", color: "#1e1b18" }, badan); el("a-sphere", { radius: .018, position: ".05 1.0 .14", color: "#1e1b18" }, badan);
    g.badan = badan; return g;
  }
  /* panel ayat (rihal / prasasti) */
  function panelAyat(parent, t, pos, w = 1.7, rot = "0 0 0") {
    const p = el("a-plane", { width: w, height: w * .56, position: pos, rotation: rot }, parent);
    tekstur(p, kanvas(1024, 572, (g, W, H) => {
      const gr = g.createLinearGradient(0, 0, W, H); gr.addColorStop(0, "#FFFFFF"); gr.addColorStop(1, "#E0F2FE");
      g.fillStyle = gr; kotakBulat(g, 6, 6, W - 12, H - 12, 40); g.fill();
      g.strokeStyle = "#F5C04A"; g.lineWidth = 10; g.stroke();
      g.fillStyle = t.warna; kotakBulat(g, 6, 6, W - 12, 78, 40); g.fill(); g.fillRect(6, 50, W - 12, 34);
      g.fillStyle = "#fff"; g.textAlign = "center"; g.font = `800 38px ${FONT}`; g.fillText(`${t.ikon}  ${t.ayat.sumber}`, W / 2, 58);
      // arab: bungkus per baris (kanan-ke-kiri)
      g.fillStyle = "#0B1F4B"; g.direction = "rtl"; g.textAlign = "center";
      const ar = t.ayat.ar.replace(/\s*۝\s*/g, " ✦ "); let fs = 58, baris;
      const bungkus = (fsz) => { g.font = `${fsz}px Amiri, "Traditional Arabic", serif`; const kata = ar.split(" "); const out = []; let b = ""; kata.forEach(k => { const c = b ? b + " " + k : k; if (g.measureText(c).width > W - 90) { out.push(b); b = k; } else b = c; }); if (b) out.push(b); return out; };
      do { baris = bungkus(fs); fs -= 4; } while (baris.length * fs * 1.7 > 300 && fs > 30);
      fs += 4; const y0 = 110 + (300 - baris.length * fs * 1.7) / 2 + fs;
      baris.forEach((b, i) => g.fillText(b, W / 2, y0 + i * fs * 1.7));
      g.direction = "ltr"; g.fillStyle = "#1E3A8A";
      const arti = t.ayat.arti; g.font = `600 25px ${FONT}`; const kata = arti.split(" "), ls = []; let b = "";
      kata.forEach(k => { const c = b ? b + " " + k : k; if (g.measureText(c).width > W - 90) { ls.push(b); b = k; } else b = c; }); if (b) ls.push(b);
      const tampil = ls.slice(0, 4); if (ls.length > 4) tampil[3] = tampil[3].replace(/\s*\S+$/, "") + " …";
      tampil.forEach((l, i) => g.fillText(l, W / 2, 440 + i * 31));
    }));
    return p;
  }
  const Models = { el, kanvas, tekstur, label, orang, panelAyat, FONT, kotakBulat, pas };

  /* ---------- perahu kayu ---------- */
  Models.perahu = function (parent, o = {}) {
    const g = el("a-entity", { position: o.pos || "0 0 0", rotation: `0 ${o.rot || 0} 0`, scale: o.skala ? `${o.skala} ${o.skala} ${o.skala}` : "1 1 1" }, parent);
    el("a-box", { width: 2.2, height: .35, depth: .8, position: "0 .22 0", color: o.warna || "#8B5A2B" }, g);
    el("a-cone", { "radius-bottom": .4, "radius-top": .01, height: .7, "segments-radial": 4, rotation: "0 45 -90", scale: "1 1 .7", position: "1.45 .22 0", color: o.warna || "#8B5A2B" }, g);
    el("a-cone", { "radius-bottom": .4, "radius-top": .01, height: .5, "segments-radial": 4, rotation: "0 45 90", scale: "1 1 .7", position: "-1.35 .22 0", color: o.warna || "#8B5A2B" }, g);
    el("a-box", { width: 2.1, height: .06, depth: .84, position: "0 .4 0", color: "#F5C04A" }, g);
    if (o.tiang !== false) {
      el("a-cylinder", { radius: .04, height: 2, position: "0 1.4 0", color: "#5B3A1E" }, g);
      g.layar = el("a-triangle", { "vertex-a": "0 1.9 0", "vertex-b": "0 .55 0", "vertex-c": "1 .55 0", color: o.layar || "#FFFFFF", material: "side: double" }, g);
    }
    return g;
  };
  /* ---------- mercusuar ---------- */
  Models.mercusuar = function (parent, o = {}) {
    const g = el("a-entity", { position: o.pos || "0 0 0", scale: o.skala ? `${o.skala} ${o.skala} ${o.skala}` : "1 1 1" }, parent);
    for (let i = 0; i < 4; i++) el("a-cone", { "radius-bottom": .42 - i * .05, "radius-top": .37 - i * .05, height: .55, position: `0 ${.275 + i * .55} 0`, color: i % 2 ? "#FFFFFF" : (o.warna || "#1D4ED8") }, g);
    el("a-cylinder", { radius: .3, height: .08, position: "0 2.24 0", color: "#0B1F4B" }, g);
    g.lampu = el("a-sphere", { radius: .2, position: "0 2.45 0", color: "#FDE68A", material: "emissive: #F5C04A; emissiveIntensity: .4" }, g);
    el("a-cone", { "radius-bottom": .28, "radius-top": .02, height: .35, position: "0 2.8 0", color: "#0B1F4B" }, g);
    return g;
  };

  /* =========================================================
     MODEL AR
     ========================================================= */
  /* 1. Perahu Rihlah Musa–Khidir */
  const KISAH = [
    { j: "Tekad riḥlah (ayat 60)", i: "Musa bertekad tidak berhenti sebelum sampai ke Majma‘ al-Baḥrain meski harus berjalan bertahun-tahun.", h: "Kesungguhan (himmah) adalah modal utama penuntut ilmu." },
    { j: "Meminta izin belajar (ayat 66)", i: "“Hal attabi‘uka ‘alā an tu‘allimani mimmā ‘ullimta rusydā?” — Musa meminta dengan santun.", h: "Adab murid: rendah hati dan santun meski berkedudukan tinggi." },
    { j: "Syarat guru (ayat 67–70)", i: "Khidir menyatakan Musa tidak akan sabar, lalu menetapkan syarat: jangan bertanya sebelum dijelaskan.", h: "Guru menetapkan aturan belajar sejak awal; murid berkomitmen menaatinya." },
    { j: "Peristiwa 1: perahu dilubangi (ayat 71)", i: "Khidir melubangi perahu milik orang miskin; Musa langsung memprotes.", h: "Takwil (ayat 79): perahu dicacatkan agar tidak dirampas raja zalim." },
    { j: "Peristiwa 2: anak muda (ayat 74)", i: "Peristiwa kedua membuat Musa kembali tidak sabar bertanya.", h: "Takwil (ayat 80–81): ada hikmah gaib yang hanya diketahui dengan ilmu dari sisi Allah." },
    { j: "Peristiwa 3: dinding ditegakkan (ayat 77)", i: "Khidir menegakkan dinding yang hampir roboh tanpa meminta upah di negeri yang tidak menjamu mereka.", h: "Takwil (ayat 82): di bawahnya ada harta dua anak yatim, ayah mereka orang saleh." },
    { j: "Penjelasan & perpisahan (ayat 78–82)", i: "“Hāżā firāqu bainī wa bainik” — Khidir menjelaskan takwil semua peristiwa.", h: "Guru yang baik menuntaskan pembelajaran dengan penjelasan; tidak semua hikmah tampak di awal." }
  ];
  Models.KISAH = KISAH;
  Models.rihlah = function (root) {
    const g0 = el("a-entity", {}, root);
    el("a-cylinder", { radius: .75, height: .04, "theta-start": 0, "theta-length": 180, position: "0 0 0", color: "#1E3A8A" }, g0);
    el("a-cylinder", { radius: .75, height: .04, "theta-start": 180, "theta-length": 180, position: "0 0 0", color: "#22D3EE" }, g0);
    label(g0, "Majma‘ al-Baḥrain", "QS. Al-Kahfi 60–82", "0 .55 -.7", .7, "#1D4ED8");
    const titik = [["-.5 .02 .45", 0], ["-.3 .02 .2", 1], ["-.05 .02 0", 2], [".1 .02 -.25", 3], [".45 .02 .05", 4], [".42 .02 .45", 5], ["0 .02 .55", 6]];
    const pin = titik.map(([p], k) => el("a-cylinder", { radius: .035, height: .02, position: p, color: "#F5C04A" }, g0));
    const pr = Models.perahu(g0, { pos: ".1 .02 -.25", skala: .12, rot: 20, layar: "#FDE68A" });
    const lubang = el("a-circle", { radius: .025, position: ".1 .06 -.2", rotation: "0 20 0", color: "#0B1F4B", visible: false }, g0);
    const dinding = el("a-box", { width: .22, height: .16, depth: .04, position: ".42 .1 .45", rotation: "0 0 18", color: "#B45309" }, g0);
    el("a-sphere", { radius: .05, position: ".45 .05 .05", color: "#FDE68A" }, g0);
    label(g0, "① Perahu", "ayat 71", ".1 .32 -.3", .3, "#1E3A8A"); label(g0, "② Anak muda", "ayat 74", ".45 .3 .05", .3, "#0E7490"); label(g0, "③ Dinding", "ayat 77", ".42 .38 .5", .3, "#B45309");
    const musa = orang(g0, { pos: "-.5 .02 .45", skala: .16, baju: "#1D4ED8", sorban: "#E0F2FE" });
    const khidr = orang(g0, { pos: "-.38 .02 .45", skala: .16, baju: "#047857", sorban: "#FFFFFF" });
    let i = -1;
    return {
      lanjut() { i = (i + 1) % KISAH.length; return this.ke(i); },
      ke(n) {
        i = n; const [p] = titik[n], [x, , z] = p.split(" ").map(Number);
        musa.setAttribute("animation__p", `property: position; to: ${x - .06} .02 ${z}; dur: 900; easing: easeInOutQuad`);
        khidr.setAttribute("animation__p", `property: position; to: ${x + .06} .02 ${z}; dur: 900; easing: easeInOutQuad`);
        pin.forEach((q, k) => q.setAttribute("animation__s", `property: scale; to: ${k === n ? "1.8 4 1.8" : "1 1 1"}; dur: 400`));
        lubang.setAttribute("visible", n >= 3);
        pr.setAttribute("animation__b", "property: rotation; from: 0 20 -6; to: 0 20 6; dur: 700; dir: alternate; loop: 2");
        dinding.setAttribute("animation__r", `property: rotation; to: 0 0 ${n >= 5 ? 0 : 18}; dur: 900; easing: easeOutBack`);
        return { judul: KISAH[n].j, isi: `${KISAH[n].i}<br><b>Hikmah pendidikan:</b> ${KISAH[n].h}`, topik: 7 };
      },
      info() { return i < 0 ? { judul: "Peta Rihlah Musa & Khidir", isi: "Dua warna air melambangkan pertemuan dua laut. Ketuk model untuk menelusuri tujuh babak kisah beserta hikmah pendidikannya.", topik: 7 } : this.ke(i); }
    };
  };

  /* 2. Segitiga metode An-Naḥl 125 */
  const METODE = [
    { n: "Al-Ḥikmah", w: "#1D4ED8", a: "Kaum terpelajar / berpikir kritis", i: "Kebenaran disampaikan dengan ilmu, argumentasi kokoh, dan cara yang tepat sesuai kondisi peserta didik.", k: "Diferensiasi, pendekatan saintifik, argumentasi ilmiah." },
    { n: "Al-Mau‘iẓah al-Ḥasanah", w: "#06B6D4", a: "Masyarakat umum / hati yang perlu disentuh", i: "Nasihat dan pengajaran yang baik, menyentuh hati, disertai kisah, perumpamaan, dan keteladanan.", k: "Storytelling, keteladanan, nasihat personal yang tidak mempermalukan." },
    { n: "Al-Mujādalah billatī hiya aḥsan", w: "#F5C04A", a: "Pihak yang membantah / berbeda pendapat", i: "Dialog dan diskusi dengan cara terbaik: santun, logis, tanpa merendahkan lawan bicara.", k: "Diskusi, debat ilmiah, problem-based learning dengan adab berbeda pendapat." }
  ];
  Models.METODE = METODE;
  Models.segitiga = function (root) {
    const g0 = el("a-entity", {}, root), tiang = [];
    const P = [[0, -.42], [-.42, .3], [.42, .3]];
    el("a-triangle", { "vertex-a": "0 0 -.55", "vertex-b": "-.55 0 .4", "vertex-c": ".55 0 .4", color: "#E0F2FE", rotation: "0 0 0", material: "side: double" }, g0);
    P.forEach(([x, z], k) => {
      const t = el("a-cylinder", { radius: .09, height: .4, position: `${x} .2 ${z}`, color: METODE[k].w }, g0); tiang.push(t);
      label(g0, METODE[k].n, METODE[k].a.split(" / ")[0], `${x} ${k === 0 ? .95 : .75} ${z + .05}`, .6, METODE[k].w === "#F5C04A" ? "#B45309" : METODE[k].w);
    });
    const guru = orang(g0, { pos: "0 0 .02", skala: .22, baju: "#0B1F4B" });
    label(g0, "QS. An-Naḥl: 125", "ud‘u ilā sabīli rabbik", "0 .12 .62", .5, "#0B1F4B");
    let i = -1;
    return {
      lanjut() { i = (i + 1) % 3; return this.ke(i); },
      ke(n) {
        i = n; tiang.forEach((t, k) => { t.setAttribute("animation__h", `property: scale; to: ${k === n ? "1.2 1.8 1.2" : "1 1 1"}; dur: 500; easing: easeOutBack`); t.setAttribute("animation__y", `property: object3D.position.y; to: ${k === n ? .36 : .2}; dur: 500; easing: easeOutBack`); });
        const [x, z] = P[n]; guru.setAttribute("animation__r", `property: rotation; to: 0 ${Math.atan2(x, z) * 180 / Math.PI} 0; dur: 600`);
        const M = METODE[n]; return { judul: M.n, isi: `${M.i}<br><b>Sasaran:</b> ${M.a}.<br><b>Di kelas PAI:</b> ${M.k}`, topik: 6 };
      },
      info() { return i < 0 ? { judul: "Segitiga Metode An-Naḥl 125", isi: "Tiga pilar metode pendidikan Qur’ani. Ketuk untuk menelusuri tiap metode, sasarannya, dan penerapannya di kelas.", topik: 6 } : this.ke(i); }
    };
  };

  /* 3. Tarbiyah – Ta‘līm – Ta’dīb */
  const KONSEP = [
    { n: "Tarbiyah", w: "#0EA5E9", ar: "تَرْبِيَة", i: "Memelihara dan menumbuhkan potensi secara bertahap—fisik, akal, ruhani. Akar kata sama dengan “rabbayānī” (QS. Al-Isrā’: 24). Ditekankan an-Naḥlāwī." },
    { n: "Ta‘līm", w: "#1D4ED8", ar: "تَعْلِيم", i: "Mengajarkan ilmu dan pemahaman: “wa ‘allama ādama al-asmā’a kullahā” (QS. Al-Baqarah: 31). Ditekankan ‘Abd al-Fattāḥ Jalāl." },
    { n: "Ta’dīb", w: "#F5C04A", ar: "تَأْدِيب", i: "Menanamkan adab—meletakkan sesuatu pada tempatnya. Dipilih Syed M. Naquib al-Attas karena tujuan pendidikan adalah manusia beradab." },
    { n: "Insān Kāmil", w: "#0B1F4B", ar: "إِنْسَان كَامِل", i: "Ketiganya saling melengkapi: ilmu (ta‘līm) yang dibina bertahap (tarbiyah) dan dihiasi adab (ta’dīb) melahirkan pribadi utuh." }
  ];
  Models.KONSEP = KONSEP;
  Models.trilogi = function (root) {
    const g0 = el("a-entity", {}, root), cincin = [];
    const P = [[-.22, .42], [.22, .42], [0, .8]];
    P.forEach(([x, y], k) => {
      cincin.push(el("a-torus", { radius: .3, "radius-tubular": .028, position: `${x} ${y} 0`, color: KONSEP[k].w, material: "metalness: .2; roughness: .4" }, g0));
      label(g0, KONSEP[k].n, KONSEP[k].ar, `${x * 2.6} ${y + (k === 2 ? .45 : -.3)} .2`, .5, KONSEP[k].w === "#F5C04A" ? "#B45309" : KONSEP[k].w);
    });
    const inti = el("a-sphere", { radius: .08, position: "0 .55 0", color: "#FDE68A", material: "emissive: #F5C04A; emissiveIntensity: .5" }, g0);
    el("a-cylinder", { radius: .5, height: .04, position: "0 0 0", color: "#DBEAFE" }, g0);
    let i = -1;
    return {
      lanjut() { i = (i + 1) % KONSEP.length; return this.ke(i); },
      ke(n) {
        i = n; cincin.forEach((c, k) => c.setAttribute("animation__p", `property: rotation; from: 0 0 0; to: ${k === n || n === 3 ? "0 360 0" : "0 0 0"}; dur: 1600; easing: easeInOutQuad`));
        inti.setAttribute("animation__s", `property: scale; to: ${n === 3 ? "2.4 2.4 2.4" : "1 1 1"}; dur: 700; easing: easeOutBack`);
        const K = KONSEP[n]; return { judul: `${K.n} (${K.ar})`, isi: K.i, topik: 2 };
      },
      info() { return i < 0 ? { judul: "Trilogi Konsep Pendidikan Islam", isi: "Tiga cincin yang saling bertaut: tarbiyah, ta‘līm, dan ta’dīb. Ketuk untuk memutar tiap cincin.", topik: 2 } : this.ke(i); }
    };
  };

  /* 4. Tangga Darajat (Al-Mujādilah 11) */
  const DARAJAT = [
    { n: "Tafassaḥū", s: "lapangkan majelis", i: "Adab pertama majelis ilmu: berbagi ruang dan mendahulukan kenyamanan bersama." },
    { n: "Unsyuzū", s: "patuhi arahan majelis", i: "Berdiri/beranjak bila diminta—disiplin dan taat pada tata tertib belajar." },
    { n: "Īmān", s: "landasan", i: "Allah mengangkat derajat “orang-orang yang beriman” — iman adalah fondasi ilmu." },
    { n: "‘Ilm", s: "ilmu yang diamalkan", i: "“Dan orang-orang yang diberi ilmu” — ilmu bersama iman dan amal." },
    { n: "Darajāt", s: "derajat yang ditinggikan", i: "“Yarfa‘illāhu … darajāt” — kemuliaan bertingkat sesuai kualitas iman dan ilmu." }
  ];
  Models.DARAJAT = DARAJAT;
  Models.darajat = function (root) {
    const g0 = el("a-entity", {}, root), W = ["#BAE6FD", "#7DD3FC", "#38BDF8", "#2563EB", "#1E3A8A"];
    DARAJAT.forEach((D, k) => {
      const x = -.48 + k * .24, h = .06 + k * .09;
      el("a-box", { width: .22, height: h, depth: .34, position: `${x} ${h / 2} 0`, color: W[k] }, g0);
      label(g0, D.n, D.s, `${x} ${h + .32 + (k % 2) * .12} .14`, .36, W[k] === "#BAE6FD" ? "#0369A1" : W[k]);
    });
    const s = orang(g0, { pos: "-.48 .06 .02", skala: .26, baju: "#F5C04A", peci: "#0B1F4B" });
    const bintang = el("a-octahedron", { radius: .06, position: ".48 .65 0", color: "#FDE68A", material: "emissive: #F5C04A; emissiveIntensity: .6", animation: "property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear" }, g0);
    let i = -1;
    return {
      lanjut() { i = (i + 1) % DARAJAT.length; return this.ke(i); },
      ke(n) {
        i = n; const x = -.48 + n * .24, h = .06 + n * .09;
        s.setAttribute("animation__p", `property: position; to: ${x} ${h} .02; dur: 800; easing: easeOutBack`);
        bintang.setAttribute("visible", n === 4);
        return { judul: `Tangga Darajat: ${DARAJAT[n].n}`, isi: DARAJAT[n].i, topik: 10 };
      },
      info() { return i < 0 ? { judul: "Tangga Darajat — QS. Al-Mujādilah: 11", isi: "Dari adab majelis hingga derajat yang ditinggikan. Ketuk untuk menaiki setiap anak tangga.", topik: 10 } : this.ke(i); }
    };
  };

  window.BModels = Models;
})();
