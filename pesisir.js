/* =========================================================
   MAJMAUL BAHRAIN — Pulau Ilmu di pertemuan dua laut
   10 stasiun ayat pendidikan. Dipakai di VR (skala 1) & AR (miniatur)
   ========================================================= */
(function () {
  if (!window.AFRAME) return;
  const M = window.BModels, D = window.BAHRAIN, el = M.el, O = M.orang;
  const polos = s => s.replace(/<[^>]+>/g, "");
  const R0 = 8.6; // jari-jari lingkar stasiun

  function langkahTopik(t) {
    const intro = { judul: `${t.stasiun} · ${t.judul}`, isi: polos(t.ringkas) };
    let L;
    if (t.aktivitas.tipe === "urut") L = t.aktivitas.item;
    else if (t.id === 2) L = M.KONSEP.map(k => `${k.n}: ${k.i}`);
    else if (t.id === 6) L = M.METODE.map(m => `${m.n}: ${m.i}`);
    else L = t.poin.map(polos);
    return [intro, ...L.map((x, i) => ({ judul: `${t.stasiun} · langkah ${i + 1}/${L.length}`, isi: x }))];
  }

  window.bangunPesisir = function (root, opsi = {}) {
    const R = el("a-entity", {}, root);
    // pulau pasir & dermaga
    el("a-cylinder", { radius: 13, height: .5, position: "0 .0 0", color: "#F3E3B5", "segments-radial": 48 }, R);
    el("a-cylinder", { radius: 13.6, height: .3, position: "0 -.12 0", color: "#E9D39A", "segments-radial": 48 }, R);
    el("a-ring", { "radius-inner": 5.2, "radius-outer": 6.4, rotation: "-90 0 0", position: "0 .26 0", color: "#E0F2FE", "segments-theta": 48 }, R);
    el("a-circle", { radius: 2.4, rotation: "-90 0 0", position: "0 .27 0", color: "#DBEAFE", "segments": 48 }, R);
    // tugu pusat: dua aliran bertemu
    const tg = el("a-entity", { position: "0 .25 0" }, R);
    el("a-cylinder", { radius: 1.2, height: .3, position: "0 .15 0", color: "#1E3A8A" }, tg);
    el("a-cylinder", { radius: .9, height: .2, "theta-start": 0, "theta-length": 180, position: "0 .38 0", color: "#1D4ED8" }, tg);
    el("a-cylinder", { radius: .9, height: .2, "theta-start": 180, "theta-length": 180, position: "0 .38 0", color: "#22D3EE" }, tg);
    el("a-torus", { radius: .55, "radius-tubular": .05, position: "0 1.4 0", rotation: "0 0 0", color: "#F5C04A", animation: "property: rotation; to: 0 360 0; loop: true; dur: 9000; easing: linear" }, tg);
    el("a-octahedron", { radius: .28, position: "0 1.4 0", color: "#FDE68A", material: "emissive: #F5C04A; emissiveIntensity: .5", animation: "property: rotation; to: 0 -360 0; loop: true; dur: 6000; easing: linear" }, tg);
    el("a-cylinder", { radius: .1, height: 1, position: "0 .9 0", color: "#E0F2FE" }, tg);
    if (!opsi.mini) {
      // dermaga ke laut (arah depan, +z)
      el("a-box", { width: 2.2, height: .12, depth: 9, position: "0 .3 17", color: "#A16207" }, R);
      for (let z = 13; z <= 21; z += 2) [-1, 1].forEach(x => el("a-cylinder", { radius: .1, height: 1.6, position: `${x} -.3 ${z}`, color: "#713F12" }, R));
      // nyiur pesisir
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2 + .2; if (Math.abs(Math.sin(a)) > .97 && Math.cos(a) > 0) continue;
        const r = 11.6 + (i % 2) * .7, x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 10 && Math.abs(x) < 3) continue;
        const p = el("a-entity", { position: `${x} .25 ${z}`, rotation: `0 ${Math.random() * 360} 0` }, R);
        el("a-cylinder", { radius: .14, height: 3.4, position: ".2 1.7 0", rotation: "0 0 -6", color: "#92400E" }, p);
        for (let k = 0; k < 5; k++) el("a-cone", { "radius-bottom": .35, "radius-top": .02, height: 1.8, position: ".4 3.4 0", rotation: `${60} ${k * 72} 0`, color: k % 2 ? "#15803D" : "#16A34A" }, p);
      }
    }

    const stasiun = [];
    D.topik.forEach((t, k) => {
      const a = (k / D.topik.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / D.topik.length; // mulai depan-kiri
      const x = Math.cos(a) * R0, z = Math.sin(a) * R0;
      const yaw = Math.atan2(-x, -z) * 180 / Math.PI; // +z lokal menghadap pusat
      const g = el("a-entity", { position: `${x.toFixed(2)} .25 ${z.toFixed(2)}`, rotation: `0 ${yaw.toFixed(1)} 0` }, R);
      el("a-cylinder", { radius: 2.1, height: .08, position: "0 .04 0", color: t.warna, material: "opacity: .9; transparent: true" }, g);
      el("a-cylinder", { radius: 2.25, height: .05, position: "0 .02 0", color: "#FFFFFF" }, g);
      // papan nama di dua tiang
      const papan = el("a-plane", { width: 2.6, height: .8, position: "0 2.85 -1.55" }, g);
      M.tekstur(papan, M.kanvas(800, 246, (c, w, h) => {
        const gr = c.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, t.warna); gr.addColorStop(1, "#0B1F4B");
        c.fillStyle = gr; M.kotakBulat(c, 4, 4, w - 8, h - 8, 34); c.fill(); c.strokeStyle = "#F5C04A"; c.lineWidth = 8; c.stroke();
        c.fillStyle = "#FDE68A"; c.font = `800 32px ${M.FONT}`; c.fillText(`STASIUN ${t.id} · ${t.stasiun.toUpperCase()}`, 30, 56);
        c.fillStyle = "#fff"; M.pas(c, t.judul, w - 60, 44, 22); c.fillText(t.judul, 30, 128);
        c.fillStyle = "#BAE6FD"; c.font = `700 26px ${M.FONT}`; c.fillText("✦ " + t.lokal.nama, 30, 178);
        c.fillStyle = "#E0F2FE"; c.font = `600 22px ${M.FONT}`; c.fillText("Ketuk stasiun untuk langkah berikutnya", 30, 220);
      }), "front");
      el("a-box", { width: 2.66, height: .86, depth: .04, position: "0 2.85 -1.58", color: "#0B1F4B" }, g);
      [-1.25, 1.25].forEach(px => el("a-cylinder", { radius: .05, height: 3.2, position: `${px} 1.6 -1.55`, color: "#0B1F4B" }, g));
      // rihal + panel ayat
      el("a-box", { width: .9, height: .08, depth: .5, position: "-1.25 .85 .9", rotation: "-25 0 0", color: "#92400E" }, g);
      el("a-cylinder", { radius: .05, height: .8, position: "-1.25 .4 .9", color: "#713F12" }, g);
      M.panelAyat(g, t, "-1.3 1.6 .75", 1.45, "-12 28 0");
      const isi = el("a-entity", { position: "0 .08 -.3" }, g), ctx = { isi, fig: [], t };
      PROP[t.id](ctx);
      const sentuh = el("a-box", { width: 4.3, height: 3, depth: 4.3, position: "0 1.5 0", class: "klik", material: "opacity: 0; transparent: true; depthWrite: false" }, g);
      const L = langkahTopik(t); let i = 0;
      const ctl = { t, langkah: L, lanjut() { i = (i + 1) % L.length; (ANIM[t.id] || ANIM.umum)(ctx, i); return this.info(); }, info() { return { ...L[i], topik: t.id }; } };
      stasiun.push({ t, ctl, g, sentuh, pos: [x, z], yaw });
    });
    return { R, stasiun, R0 };
  };

  const F = (c, o) => { const f = O(c.isi, o); c.fig.push(f); return f; };
  const PROP = {
    1: c => { // rak kitab tafsir & mushaf
      el("a-box", { width: 2.2, height: 1.7, depth: .4, position: "0 .85 -.9", color: "#7C2D12" }, c.isi);
      const W = ["#1D4ED8", "#047857", "#B91C1C", "#0891B2", "#7C3AED", "#CA8A04", "#0B1F4B"]; c.kitab = [];
      for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) { const b = el("a-box", { width: .22, height: .55, depth: .3, position: `${-.8 + k * .27} ${.42 + r * .78} -.75`, color: W[(k + r * 3) % 7] }, c.isi); if (r === 1) c.kitab.push(b); }
      F(c, { pos: "1.25 0 .3", rot: -40, baju: "#1E3A8A", sorban: "#E0F2FE" });
    },
    2: c => { // tiga mercusuar
      c.mer = [["Tarbiyah", "#0EA5E9", -1.1], ["Ta‘līm", "#1D4ED8", 0], ["Ta’dīb", "#F5C04A", 1.1]].map(([n, w, x]) => { const m = M.mercusuar(c.isi, { pos: `${x} 0 -.5`, skala: .7, warna: w }); M.label(c.isi, n, null, `${x} 2.35 -.2`, .8, w === "#F5C04A" ? "#B45309" : w); return m; });
    },
    3: c => { // gua cahaya: lengkung gua, qalam, gulungan
      el("a-torus", { radius: 1.2, "radius-tubular": .35, arc: 180, position: "0 0 -.9", color: "#57534E" }, c.isi);
      el("a-sphere", { radius: .35, position: "0 .9 -.9", color: "#FEF9C3", material: "emissive: #FDE68A; emissiveIntensity: .9" }, c.isi);
      el("a-plane", { width: 1.2, height: .7, position: "0 .55 -.2", rotation: "-70 0 0", color: "#FEF3C7" }, c.isi);
      const huruf = el("a-plane", { width: 1, height: .5, position: "0 .57 -.18", rotation: "-70 0 0", visible: false }, c.isi);
      M.tekstur(huruf, M.kanvas(512, 256, (g, w, h) => { g.fillStyle = "#0B1F4B"; g.textAlign = "center"; g.font = "150px Amiri, serif"; g.fillText("اقْرَأْ", w / 2, 175); }));
      c.huruf = huruf;
      c.qalam = el("a-entity", { position: ".5 .75 -.1", rotation: "0 0 -40" }, c.isi);
      el("a-cylinder", { radius: .035, height: .7, color: "#92400E" }, c.qalam); el("a-cone", { "radius-bottom": .035, "radius-top": .002, height: .12, position: "0 -.41 0", rotation: "180 0 0", color: "#0B1F4B" }, c.qalam);
    },
    4: c => { // taman luqman: pohon rindang, luqman & anak
      el("a-cylinder", { radius: .18, height: 1.8, position: "-1 .9 -1", color: "#92400E" }, c.isi);
      el("a-sphere", { radius: 1, position: "-1 2.2 -1", color: "#16A34A" }, c.isi);
      el("a-box", { width: 1.2, height: .3, depth: .4, position: "0 .15 -.8", color: "#A16207" }, c.isi);
      F(c, { pos: "-.25 .3 -.8", rot: 60, baju: "#E0F2FE", sorban: "#FFFFFF" });
      F(c, { pos: ".55 0 -.4", rot: -110, skala: .62, baju: "#38BDF8" });
    },
    5: c => { // rumah bakti: rumah kecil, orang tua duduk, anak sungkem
      el("a-box", { width: 2, height: 1.3, depth: .9, position: "0 .65 -1.1", color: "#F8FAFC" }, c.isi);
      el("a-cone", { "radius-bottom": 1.5, "radius-top": .1, height: .8, "segments-radial": 4, rotation: "0 45 0", scale: "1 1 .6", position: "0 1.7 -1.1", color: "#1E3A8A" }, c.isi);
      el("a-box", { width: .4, height: .7, depth: .05, position: "0 .35 -.63", color: "#92400E" }, c.isi);
      el("a-box", { width: 1.2, height: .3, depth: .4, position: "0 .15 -.2", color: "#A16207" }, c.isi);
      F(c, { pos: "-.3 .3 -.2", baju: "#0369A1", peci: "#111827" }); F(c, { pos: ".3 .3 -.2", baju: "#0EA5E9", p: true, jilbab: "#E0F2FE" });
      c.anak = F(c, { pos: "0 0 .5", rot: 180, skala: .7, baju: "#F5C04A" });
    },
    6: c => { // perahu tiga layar
      c.perahu = M.perahu(c.isi, { pos: "0 .1 -.3", skala: .9, tiang: false, warna: "#1E3A8A" });
      c.layar = [["Ḥikmah", "#FFFFFF", -.65], ["Mau‘iẓah", "#BAE6FD", 0], ["Mujādalah", "#FDE68A", .65]].map(([n, w, x]) => {
        el("a-cylinder", { radius: .03, height: 1.6, position: `${x} 1.15 0`, color: "#451A03" }, c.perahu);
        const l = el("a-triangle", { "vertex-a": "0 1.8 0", "vertex-b": "0 .55 0", "vertex-c": ".55 .55 0", position: `${x} 0 0`, color: w, material: "side: double" }, c.perahu);
        M.label(c.perahu, n, null, `${x + .15} 2.2 .05`, 1.0, "#0B1F4B"); return l;
      });
      c.perahu.setAttribute("animation", "property: rotation; from: 0 0 -3; to: 0 0 3; dir: alternate; loop: true; dur: 2200; easing: easeInOutSine");
    },
    7: c => { // pertemuan dua laut: kolam dua warna, perahu, dinding, Musa & Khidir
      el("a-cylinder", { radius: 1.3, height: .06, "theta-start": 0, "theta-length": 180, position: "0 .03 -.6", color: "#1E3A8A" }, c.isi);
      el("a-cylinder", { radius: 1.3, height: .06, "theta-start": 180, "theta-length": 180, position: "0 .03 -.6", color: "#22D3EE" }, c.isi);
      c.perahu = M.perahu(c.isi, { pos: "0 .06 -.8", skala: .32, rot: 90, layar: "#FDE68A" });
      c.dinding = el("a-box", { width: .9, height: .7, depth: .15, position: "1.4 .35 -1.2", rotation: "0 -30 15", color: "#B45309" }, c.isi);
      c.musa = F(c, { pos: "-.6 0 .6", rot: 150, baju: "#1D4ED8", sorban: "#E0F2FE" });
      c.khidr = F(c, { pos: "0 0 .6", rot: 180, baju: "#047857", sorban: "#FFFFFF" });
    },
    8: c => { // lingkar ta'aruf: 6 figur beragam
      const B = ["#DC2626", "#F5C04A", "#16A34A", "#7C3AED", "#0EA5E9", "#EA580C"], K = ["#E0A97E", "#C68642", "#F1C27D", "#8D5524", "#E0A97E", "#FFDBAC"];
      c.lingkar = el("a-entity", { position: "0 0 -.4" }, c.isi);
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2; const f = O(c.lingkar, { pos: `${(Math.cos(a) * .9).toFixed(2)} 0 ${(Math.sin(a) * .9).toFixed(2)}`, rot: -a * 180 / Math.PI - 90, baju: B[k], kulit: K[k], p: k % 2 === 1, jilbab: ["#FCE7F3", "#E0F2FE", "#FEF3C7"][k % 3], skala: .85 }); c.fig.push(f); }
      el("a-cylinder", { radius: .3, height: .05, position: "0 .02 0", color: "#F5C04A" }, c.lingkar);
    },
    9: c => { // halaqah syura: tikar bundar, pemimpin & peserta duduk
      el("a-cylinder", { radius: 1.3, height: .03, position: "0 .02 -.4", color: "#E0F2FE" }, c.isi);
      el("a-ring", { "radius-inner": 1.15, "radius-outer": 1.3, rotation: "-90 0 0", position: "0 .045 -.4", color: "#1D4ED8" }, c.isi);
      c.pemimpin = F(c, { pos: "0 0 -1.25", rot: 0, baju: "#0B1F4B", sorban: "#FFFFFF" });
      for (let k = 1; k < 6; k++) { const a = Math.PI / 2 + (k / 6) * Math.PI * 2; F(c, { pos: `${(Math.cos(a) * .95).toFixed(2)} 0 ${(-.4 + Math.sin(a) * .95).toFixed(2)}`, rot: -a * 180 / Math.PI + 90, skala: .75, baju: ["#0EA5E9", "#F5C04A", "#22D3EE", "#2563EB", "#FDE68A"][k - 1], p: k % 2 === 0 }); }
    },
    10: c => { // menara darajat: tangga 5 anak tangga
      const W = ["#BAE6FD", "#7DD3FC", "#38BDF8", "#2563EB", "#1E3A8A"];
      for (let k = 0; k < 5; k++) el("a-box", { width: .55, height: .2 + k * .22, depth: 1, position: `${-1.1 + k * .55} ${(.2 + k * .22) / 2} -.6`, color: W[k] }, c.isi);
      c.naik = F(c, { pos: "-1.1 .2 -.6", baju: "#F5C04A", peci: "#0B1F4B", skala: .8 });
      c.bintang = el("a-octahedron", { radius: .2, position: "1.1 2.1 -.6", color: "#FDE68A", material: "emissive: #F5C04A; emissiveIntensity: .7", visible: false, animation: "property: rotation; to: 0 360 0; loop: true; dur: 4000; easing: linear" }, c.isi);
    }
  };

  const lompat = f => { if (f._y0 === undefined) f._y0 = f.object3D.position.y; f.removeAttribute("animation__lompat"); f.setAttribute("animation__lompat", `property: object3D.position.y; from: ${f._y0 + .25}; to: ${f._y0}; dur: 700; easing: easeOutBack`); };
  const ANIM = {
    umum: c => c.fig.forEach((f, k) => setTimeout(() => lompat(f), k * 120)),
    1: (c, i) => { (c.kitab || []).forEach((b, k) => b.setAttribute("animation__k", `property: position.z; to: ${k === (i - 1) ? -.45 : -.75}; dur: 500`)); ANIM.umum(c); },
    2: (c, i) => c.mer.forEach((m, k) => { const on = i > 0 && (i - 1) % 4 === k || (i - 1) % 4 === 3; m.lampu.setAttribute("material", `emissive: #F5C04A; emissiveIntensity: ${on ? 2.2 : .4}`); m.lampu.setAttribute("animation__s", `property: scale; to: ${on ? "1.6 1.6 1.6" : "1 1 1"}; dur: 500`); }),
    3: (c, i) => { c.huruf.setAttribute("visible", i > 0); c.qalam.setAttribute("animation__w", "property: rotation; from: 0 0 -40; to: 0 0 -20; dir: alternate; loop: 4; dur: 250"); },
    5: (c, i) => { c.anak.badan.setAttribute("animation__s", `property: rotation; from: 0 0 0; to: ${i >= 4 ? 70 : 35} 0 0; dur: 700; dir: alternate; loop: 2; easing: easeInOutSine`); },
    6: (c, i) => { const k = i > 0 ? (i - 1) % 3 : -1; c.layar.forEach((l, j) => l.setAttribute("animation__s", `property: scale; to: ${j === k ? "1.3 1.3 1.3" : "1 1 1"}; dur: 500; easing: easeOutBack`)); },
    7: (c, i) => {
      const pos = [["-.6 0 .6", "0 0 .6"], ["-.6 0 .6", "0 0 .6"], ["-.4 0 .3", ".2 0 .3"], ["-.5 0 -.2", ".1 0 -.2"], ["-1 0 .2", "-.4 0 .2"], [".9 0 -.6", "1.4 0 -.5"], ["-.3 0 .6", ".3 0 .6"], ["-.3 0 .6", ".3 0 .6"]][i] || ["-.6 0 .6", "0 0 .6"];
      c.musa.setAttribute("animation__p", `property: position; to: ${pos[0]}; dur: 900; easing: easeInOutQuad`); c.khidr.setAttribute("animation__p", `property: position; to: ${pos[1]}; dur: 900; easing: easeInOutQuad`);
      c.perahu.setAttribute("animation__b", "property: rotation; from: 0 90 -6; to: 0 90 6; dur: 600; dir: alternate; loop: 2");
      c.dinding.setAttribute("animation__r", `property: rotation; to: 0 -30 ${i >= 6 ? 0 : 15}; dur: 900; easing: easeOutBack`);
    },
    8: (c, i) => { c.lingkar.setAttribute("animation__r", `property: rotation; to: 0 ${i * 60} 0; dur: 1200; easing: easeInOutQuad`); ANIM.umum(c); },
    9: (c, i) => { c.fig.forEach((f, k) => setTimeout(() => lompat(f), ((k + i) % c.fig.length) * 150)); },
    10: (c, i) => { const k = Math.min(4, Math.max(0, i - 1)); c.naik.setAttribute("animation__p", `property: position; to: ${-1.1 + k * .55} ${.2 + k * .22} -.6; dur: 800; easing: easeOutBack`); c.bintang.setAttribute("visible", k === 4); }
  };
})();
