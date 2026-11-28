/* MAJMAUL BAHRAIN — Pulau VR */
(function () {
  const AI = window.SakaAI, D = window.BAHRAIN, M = window.BModels, $ = s => document.querySelector(s);
  const N = D.meta.namaAI, scene = $("#scene"), el = M.el, info = $("#info");
  document.querySelectorAll(".nama-ai").forEach(e => e.textContent = N);
  $("#petunjuk").textContent = `Ketuk stasiun untuk langkah tafsir berikutnya · Ketuk ${N} di dekat tugu untuk bertanya`;

  /* langit biru cerah */
  M.tekstur($("#langit"), M.kanvas(16, 512, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, "#1E40AF"); gr.addColorStop(.2, "#2563EB"); gr.addColorStop(.38, "#38BDF8"); gr.addColorStop(.48, "#BAE6FD"); gr.addColorStop(.5, "#E0F7FF"); gr.addColorStop(1, "#0B3A7E"); g.fillStyle = gr; g.fillRect(0, 0, w, h); }), "back");
  el("a-sphere", { radius: 14, position: "-120 95 -260", color: "#FFF7CC", material: "shader: flat; fog: false" }, scene);
  el("a-sphere", { radius: 24, position: "-120 95 -262", color: "#FDE68A", material: "shader: flat; opacity: .35; transparent: true; fog: false" }, scene);
  for (let i = 0; i < 12; i++) {
    const a = Math.random() * Math.PI * 2, r = 120 + Math.random() * 80, y = 40 + Math.random() * 40;
    const aw = el("a-entity", { position: `${Math.cos(a) * r} ${y} ${Math.sin(a) * r}` }, scene);
    for (let j = 0; j < 4; j++) el("a-sphere", { radius: 6 + Math.random() * 4, position: `${j * 7 - 10} ${Math.random() * 2} ${Math.random() * 3}`, color: "#FFFFFF", material: "shader: flat; opacity: .95; transparent: true" }, aw);
  }

  /* laut: dua warna bertemu (majma‘ al-baḥrain) */
  const laut = $("#laut");
  el("a-circle", { radius: 260, "theta-start": 90, "theta-length": 180, rotation: "-90 0 0", position: "0 -.05 0", color: "#1E3A8A", material: "roughness: .25; metalness: .2", segments: 64 }, laut);
  el("a-circle", { radius: 260, "theta-start": 270, "theta-length": 180, rotation: "-90 0 0", position: "0 -.05 0", color: "#0EA5C9", material: "roughness: .25; metalness: .2", segments: 64 }, laut);
  [-1, 1].forEach(s => el("a-box", { width: .6, height: .02, depth: 240, position: `0 0 ${s * 134}`, color: "#E0F2FE", material: "opacity: .7; transparent: true", animation: "property: material.opacity; from: .3; to: .85; dir: alternate; loop: true; dur: 2400" }, laut));
  for (let i = 0; i < 60; i++) {
    const a = Math.random() * Math.PI * 2, r = 16 + Math.random() * 80;
    el("a-circle", { radius: .6 + Math.random() * 1.2, rotation: "-90 0 0", scale: "2.4 .35 1", position: `${(Math.cos(a) * r).toFixed(1)} .02 ${(Math.sin(a) * r).toFixed(1)}`, color: "#FFFFFF", material: `shader: flat; opacity: .55; transparent: true`, animation: `property: material.opacity; from: 0; to: .7; dir: alternate; loop: true; dur: ${1500 + Math.random() * 2500 | 0}; delay: ${Math.random() * 2000 | 0}` }, laut);
  }
  // perahu nelayan & burung camar
  [[-28, -30, "#F43F5E"], [34, -22, "#F5C04A"], [-40, 18, "#22C55E"], [30, 34, "#FFFFFF"], [6, -48, "#A855F7"]].forEach(([x, z, w], k) => {
    const p = M.perahu(laut, { pos: `${x} .05 ${z}`, rot: k * 70, skala: 1.4, layar: w, warna: ["#7C2D12", "#1E3A8A", "#0F766E"][k % 3] });
    p.setAttribute("animation", `property: rotation; from: -4 ${k * 70} -4; to: 4 ${k * 70} 4; dir: alternate; loop: true; dur: ${2400 + k * 300}; easing: easeInOutSine`);
  });
  for (let k = 0; k < 6; k++) {
    const pv = el("a-entity", { position: `0 ${12 + k * 1.5} 0`, animation: `property: rotation; from: 0 ${k * 60} 0; to: 0 ${k * 60 + 360} 0; loop: true; dur: ${26000 + k * 3000}; easing: linear` }, scene);
    const b = el("a-entity", { position: `${18 + k * 3} 0 0`, rotation: "0 180 0" }, pv);
    el("a-cone", { "radius-bottom": .5, "radius-top": .02, height: .12, rotation: "90 0 -30", position: "-.35 0 0", color: "#FFFFFF" }, b);
    el("a-cone", { "radius-bottom": .5, "radius-top": .02, height: .12, rotation: "90 0 30", position: ".35 0 0", color: "#FFFFFF" }, b);
  }

  /* pulau & stasiun */
  const pulau = window.bangunPesisir($("#dunia"));

  /* avatar Gus Adam */
  const av = $("#avatar"); av.setAttribute("position", "0 .25 3.2");
  const f = M.orang(av, { baju: "#1E3A8A", peci: "#111827", skala: 1.5 });
  el("a-box", { width: .6, height: .5, depth: .02, position: "0 .3 .3", color: "#0EA5E9" }, f); // sarung
  f.querySelectorAll("*").forEach(e => e.classList.add("klik"));
  M.label(av, N, "ketuk untuk bertanya", "0 2.35 0", 1.1, "#1D4ED8");
  av.setAttribute("animation", "property: rotation; from: 0 -25 0; to: 0 25 0; dir: alternate; loop: true; dur: 5000; easing: easeInOutSine");

  /* panel info */
  function tampil(t, inf) {
    document.querySelectorAll("#nav button").forEach(b => b.classList.toggle("aktif", +b.dataset.id === t.id));
    info.innerHTML = `<button class="x" aria-label="Tutup">✕</button><span class="eyebrow">Stasiun ${t.id} · ${t.stasiun} · ${t.sub}</span>
      <h3>${t.ikon} ${t.judul}</h3>
      ${inf ? `<div class="kotak" style="padding:10px 12px;margin:6px 0;font-size:14px;border-left:5px solid ${t.warna}"><b>${inf.judul}</b><br>${inf.isi}</div>` : ""}
      <div class="kotak dalil" style="padding:10px;margin:10px 0"><div class="arab" style="font-size:20px">${t.ayat.ar}</div><p class="arti" style="font-size:13px;margin:4px 0">${t.ayat.arti}</p><div class="sumber-dalil">${t.ayat.sumber}</div></div>
      <div class="kotak lokal" style="padding:10px 12px;margin:0 0 10px;font-size:13.5px"><div>✦ <b>${t.lokal.nama}:</b> ${t.lokal.isi}</div></div>
      <div class="aksi"><button class="btn btn-kecil btn-putih" data-a="dengar">🔊 Dengarkan</button><button class="btn btn-kecil btn-primer" data-a="ai">👳🏻‍♂️ ${N}, jelaskan!</button><a class="btn btn-kecil btn-putih" href="materi.html#topik-${t.id}">📖 Modul & soal</a></div>
      <div class="ai-out" id="vr-ai"></div>`;
    info.classList.add("tampil"); info._t = t; info._inf = inf;
  }
  info.addEventListener("click", async e => {
    if (e.target.closest(".x")) { info.classList.remove("tampil"); AI.suara.diam(); return; }
    const a = e.target.closest("[data-a]")?.dataset.a, t = info._t; if (!a || !t) return;
    if (a === "dengar") AI.suara.bicara((info._inf ? info._inf.isi.replace(/<[^>]+>/g, " ") + ". " : "") + t.ayat.arti + " " + t.lokal.isi);
    if (a === "ai") {
      const o = $("#vr-ai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span>';
      const r = await AI.jelaskan(t.id, info._inf ? info._inf.isi.replace(/<[^>]+>/g, " ").slice(0, 160) : t.judul, ["kelas PAI SMA di Gresik", "madrasah tsanawiyah", "pesantren pesisir"][Math.floor(Math.random() * 3)]);
      o.innerHTML = AI.md(r.teks); AI.suara.bicara(r.teks);
    }
  });

  pulau.stasiun.forEach(s => s.sentuh.addEventListener("click", () => { tampil(s.t, s.ctl.lanjut()); denting(); }));

  let diVR = false;
  av.addEventListener("click", async () => {
    if (diVR) { const t = info._t || D.topik[0]; const r = await AI.jelaskan(t.id, t.judul); AI.suara.bicara(r.teks); }
    else AI.bukaChat();
  });

  /* navigasi: berdiri di depan stasiun, menghadap ke arahnya */
  const rig = $("#rig"), kam = $("#kamera");
  function ke(id) {
    const s = pulau.stasiun.find(x => x.t.id === id), [x, z] = s.pos, k = (pulau.R0 - (innerHeight > innerWidth ? 5.4 : 3.7)) / pulau.R0;
    const rx = x * k, rz = z * k, yaw = Math.atan2(-(x - rx), -(z - rz)) * 180 / Math.PI;
    rig.setAttribute("animation__p", `property: position; to: ${rx.toFixed(2)} .25 ${rz.toFixed(2)}; dur: 1100; easing: easeInOutQuad`);
    rig.setAttribute("rotation", `0 ${yaw.toFixed(1)} 0`);
    const lc = kam.components["look-controls"]; if (lc) { lc.pitchObject.rotation.x = -0.12; lc.yawObject.rotation.y = 0; }
    tampil(s.t, s.ctl.info());
  }
  const nav = $("#nav");
  nav.innerHTML = D.topik.map(t => `<button data-id="${t.id}" title="${t.stasiun}: ${t.judul}">${t.id}</button>`).join("") + `<button data-av title="${N}">👳🏻‍♂️</button>`;
  nav.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.hasAttribute("data-av")) { rig.setAttribute("animation__p", "property: position; to: 0 .25 7.5; dur: 1000; easing: easeInOutQuad"); rig.setAttribute("rotation", "0 0 0"); AI.bukaChat(); return; }
    ke(+b.dataset.id);
  });
  window.addEventListener("keydown", e => { if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return; const n = e.key === "0" ? 10 : +e.key; if (n >= 1 && n <= 10 && $("#mulai").classList.contains("tutup")) ke(n); });

  /* gaze headset */
  let gaze = null;
  scene.addEventListener("enter-vr", () => {
    diVR = true; info.classList.remove("tampil");
    if (!gaze) gaze = el("a-entity", { cursor: "fuse: true; fuseTimeout: 1500", raycaster: "objects: .klik; far: 30", position: "0 0 -0.9", geometry: "primitive: ring; radiusInner: 0.012; radiusOuter: 0.02", material: "color: #22D3EE; shader: flat", animation__fusing: "property: scale; startEvents: fusing; from: 1 1 1; to: 0.3 0.3 0.3; dur: 1500", animation__leave: "property: scale; startEvents: mouseleave; to: 1 1 1; dur: 100" }, kam);
    AI.suara.bicara("Selamat datang di Majmaul Bahrain. Tatap stasiun untuk membuka tafsir ayat.");
  });
  scene.addEventListener("exit-vr", () => { diVR = false; if (gaze) { gaze.remove(); gaze = null; } });

  /* audio: denting & ombak */
  let ctx; const audio = () => { if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)(); if (ctx.state === "suspended") ctx.resume(); return ctx; };
  function nada(fq, t, d, v) { const c = audio(), o = c.createOscillator(), g = c.createGain(); o.frequency.value = fq; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + d + .05); }
  function denting() { try { const c = audio(), t = c.currentTime; nada(659, t, .5, .1); nada(988, t + .09, .6, .07); nada(1319, t + .18, .7, .05); } catch (e) {} }
  let ombak = null;
  $("#b-suasana").onclick = () => {
    if (ombak) { ombak.stop(); ombak = null; $("#b-suasana").textContent = "🌊 Ombak: mati"; return; }
    const c = audio(), n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
    let last = 0; for (let i = 0; i < n; i++) { last = (last + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = last * 3.5; }
    const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 600;
    const g = c.createGain(); g.gain.value = .25; const lfo = c.createOscillator(), lg = c.createGain(); lfo.frequency.value = .12; lg.gain.value = .2; lfo.connect(lg); lg.connect(g.gain);
    src.connect(lp); lp.connect(g); g.connect(c.destination); src.start(); lfo.start();
    ombak = { stop() { src.stop(); lfo.stop(); } };
    $("#b-suasana").textContent = "🌊 Ombak: hidup";
  };

  /* kotak sambutan & orbit pelan */
  const putar = on => {
    if (on) { rig.setAttribute("position", "0 7 24"); rig.setAttribute("rotation", "0 0 0"); kam.setAttribute("rotation", "-14 0 0"); [$("#dunia"), av].forEach(e => e.setAttribute("animation__orbit", "property: rotation; from: 0 0 0; to: 0 360 0; dur: 110000; loop: true; easing: linear")); }
    else { [$("#dunia"), av].forEach(e => { e.removeAttribute("animation__orbit"); e.setAttribute("rotation", "0 0 0"); }); rig.setAttribute("position", "0 .25 15"); const lc = kam.components["look-controls"]; if (lc) { lc.pitchObject.rotation.x = -0.08; lc.yawObject.rotation.y = 0; } }
  };
  putar(true);
  function masuk(id) {
    $("#mulai").classList.add("tutup"); document.body.classList.remove("sambut-buka"); putar(false); denting();
    if (id) setTimeout(() => ke(id), 300); else AI.toast("Ahlan wa sahlan! Ketuk stasiun atau tombol 1–10.");
  }
  $("#masuk").onclick = () => masuk(0);
  $("#b-chat").onclick = () => { $("#mulai").classList.add("tutup"); document.body.classList.remove("sambut-buka"); putar(false); AI.bukaChat(); };
  $("#b-menu").onclick = () => { $("#mulai").classList.remove("tutup"); document.body.classList.add("sambut-buka"); info.classList.remove("tampil"); };
  const q = new URLSearchParams(location.search);
  if (q.get("t")) masuk(+q.get("t")); else if (q.get("vr")) masuk(0);
  AI.pasangChat();
})();
