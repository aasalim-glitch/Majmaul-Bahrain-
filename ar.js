/* MAJMAUL BAHRAIN — Meja Tafsir AR */
(function () {
  const AI = window.SakaAI, D = window.BAHRAIN, M = window.BModels, $ = s => document.querySelector(s);
  const N = D.meta.namaAI, scene = $("#scene"), info = $("#info"), aksi = $("#aksi");
  const MODEL = ["pulau", "rihlah", "segitiga", "trilogi", "darajat"];

  // Pulau mini (miniatur pulau VR)
  const mini = M.el("a-entity", { scale: ".05 .05 .05", position: "0 0 0" }, $("#m-pulau"));
  M.el("a-cylinder", { radius: 15, height: .4, position: "0 -.3 0", "theta-start": 90, "theta-length": 180, color: "#1E3A8A" }, mini);
  M.el("a-cylinder", { radius: 15, height: .4, position: "0 -.3 0", "theta-start": 270, "theta-length": 180, color: "#0EA5C9" }, mini);
  const pulau = window.bangunPesisir(mini, { mini: true });
  const ctl = { rihlah: M.rihlah($("#m-rihlah")), segitiga: M.segitiga($("#m-segitiga")), trilogi: M.trilogi($("#m-trilogi")), darajat: M.darajat($("#m-darajat")) };
  ["rihlah", "segitiga", "trilogi", "darajat"].forEach(k => M.el("a-box", { width: 1.5, height: 1.3, depth: 1.5, position: "0 .5 0", class: "klik", material: "opacity: 0; transparent: true; depthWrite: false" }, $("#m-" + k)));
  let aktif = "pulau", inf = null, sAktif = 0;

  function tampil(x) {
    inf = x; const t = D.topik.find(t => t.id === x.topik);
    info.innerHTML = `<button class="x" aria-label="Tutup">✕</button><span class="eyebrow">${t.ikon} Stasiun ${t.id} · ${t.stasiun}</span><h3>${x.judul}</h3>
      <p style="margin:0 0 8px;font-size:14px">${x.isi}</p>
      <div class="kotak dalil" style="padding:8px;margin:8px 0"><div class="arab" style="font-size:18px">${t.ayat.ar}</div><div class="sumber-dalil">${t.ayat.sumber}</div></div>
      <div class="aksi"><button class="btn btn-kecil btn-putih" data-a="dengar">🔊 Dengarkan</button><button class="btn btn-kecil btn-primer" data-a="ai">👳🏻‍♂️ Analisis ${N}</button><a class="btn btn-kecil btn-putih" href="materi.html#topik-${t.id}">📖 Modul & soal</a></div>
      <div class="ai-out" id="ar-ai"></div>`;
    info.classList.add("tampil");
  }
  info.addEventListener("click", async e => {
    if (e.target.closest(".x")) { info.classList.remove("tampil"); AI.suara.diam(); return; }
    const a = e.target.closest("[data-a]")?.dataset.a; if (!a || !inf) return;
    if (a === "dengar") AI.suara.bicara(inf.judul + ". " + inf.isi.replace(/<[^>]+>/g, " "));
    if (a === "ai") {
      const o = $("#ar-ai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span>';
      const r = await AI.jelaskan(inf.topik, inf.judul, ["kelas PAI SMA di Gresik", "madrasah tsanawiyah", "pesantren pesisir"][Math.floor(Math.random() * 3)]);
      o.innerHTML = AI.md(r.teks); AI.suara.bicara(r.teks);
    }
  });

  pulau.stasiun.forEach((s, k) => s.sentuh.addEventListener("click", () => { if (aktif !== "pulau") return; sAktif = k; sorot(k); tampil(s.ctl.lanjut()); }));
  function sorot(k) { pulau.stasiun.forEach((s, j) => s.g.setAttribute("animation__s", `property: object3D.position.y; to: ${j === k ? 1.4 : .25}; dur: 400`)); }
  ["rihlah", "segitiga", "trilogi", "darajat"].forEach(k => $("#m-" + k).addEventListener("click", () => { if (k === aktif) tampil(ctl[k].lanjut()); }));

  const AKSI = {
    pulau: () => {
      aksi.innerHTML = `<button class="pill" id="b-prev">◀ Stasiun</button><button class="pill" id="b-next">Stasiun ▶</button><button class="pill" id="b-step">Langkah berikutnya</button><button class="pill" id="b-ai1">👳🏻‍♂️ Kuis lisan</button>`;
      const pilih = k => { sAktif = (k + 10) % 10; sorot(sAktif); tampil(pulau.stasiun[sAktif].ctl.info()); };
      $("#b-prev").onclick = () => pilih(sAktif - 1); $("#b-next").onclick = () => pilih(sAktif + 1);
      $("#b-step").onclick = () => tampil(pulau.stasiun[sAktif].ctl.lanjut());
      $("#b-ai1").onclick = () => AI.kirimKeChat(`Uji pemahaman saya tentang ${pulau.stasiun[sAktif].t.ayat.sumber} (${pulau.stasiun[sAktif].t.judul}). Ajukan 3 pertanyaan bertahap (makna lafaz, tafsir ulama, implementasi di kelas) satu per satu, lalu beri umpan balik.`);
    },
    rihlah: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Babak berikutnya ▶</button><button class="pill" id="b-auto">🎬 Putar kisah</button><button class="pill" id="b-ai2">👳🏻‍♂️ Adab murid di kelas</button>`;
      $("#b-next").onclick = () => tampil(ctl.rihlah.lanjut());
      $("#b-auto").onclick = () => { let n = 0; tampil(ctl.rihlah.ke(0)); const t = setInterval(() => { n++; if (n >= M.KISAH.length) { clearInterval(t); return; } const x = ctl.rihlah.ke(n); tampil(x); AI.suara.bicara(x.judul + ". " + x.isi.replace(/<[^>]+>/g, " ")); }, 5000); };
      $("#b-ai2").onclick = () => AI.kirimKeChat("Berdasarkan kisah Musa dan Khidir (QS. Al-Kahfi 60–82), bantu saya menyusun 'kontrak belajar' kelas PAI yang memuat adab murid dan etika guru. Ajak saya berdiskusi langkah demi langkah.");
    },
    segitiga: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Metode berikutnya ▶</button><button class="pill" id="b-ai3">👳🏻‍♂️ Uji metode saya</button>`;
      $("#b-next").onclick = () => tampil(ctl.segitiga.lanjut());
      $("#b-ai3").onclick = () => AI.kirimKeChat("Berikan saya satu situasi kelas PAI, lalu minta saya memilih dan menjelaskan metode yang tepat (hikmah, mau'izhah hasanah, atau mujadalah billati hiya ahsan) menurut QS. An-Nahl 125. Beri umpan balik.");
    },
    trilogi: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Putar cincin ▶</button><a class="pill" href="materi.html#topik-2">📖 Stasiun 2</a><button class="pill" id="b-ai4">👳🏻‍♂️ Debat istilah</button>`;
      $("#b-next").onclick = () => tampil(ctl.trilogi.lanjut());
      $("#b-ai4").onclick = () => AI.kirimKeChat("Ajak saya berdebat santun: istilah mana yang paling tepat untuk 'pendidikan Islam'—tarbiyah, ta'lim, atau ta'dib? Ambil posisi berbeda dari saya dan uji argumen saya.");
    },
    darajat: () => {
      aksi.innerHTML = `<button class="pill" id="b-next">Naik tangga ▶</button><button class="pill" id="b-ai5">👳🏻‍♂️ Motivasi belajar</button>`;
      $("#b-next").onclick = () => tampil(ctl.darajat.lanjut());
      $("#b-ai5").onclick = () => AI.kirimKeChat("Bantu saya merancang kegiatan pembuka pelajaran PAI berbasis QS. Al-Mujadilah 11 untuk membangkitkan motivasi belajar siswa SMA di daerah pesisir.");
    }
  };
  function ganti(m) {
    aktif = m; info.classList.remove("tampil");
    MODEL.forEach(k => $("#m-" + k).setAttribute("visible", k === m));
    scene.setAttribute("raycaster", `objects: #m-${m} .klik; far: 20`);
    document.querySelectorAll("#tab button").forEach(b => b.classList.toggle("aktif", b.dataset.m === m));
    AKSI[m]();
    if (innerWidth > 700) tampil(m === "pulau" ? pulau.stasiun[sAktif].ctl.info() : ctl[m].info());
  }
  $("#tab").addEventListener("click", e => { const b = e.target.closest("button"); if (b) ganti(b.dataset.m); });

  /* putar & skala */
  const putar = $("#putar"); let rotY = 0, skala = 1, seret = null, pinch = null;
  const terap = () => { putar.setAttribute("rotation", `0 ${rotY} 0`); putar.setAttribute("scale", `${skala} ${skala} ${skala}`); };
  $("#zin").onclick = () => { skala = Math.min(2.5, skala * 1.2); terap(); };
  $("#zout").onclick = () => { skala = Math.max(.4, skala / 1.2); terap(); };
  $("#rst").onclick = () => { skala = 1; rotY = 0; terap(); };
  scene.addEventListener("pointerdown", e => { seret = { x: e.clientX, r: rotY }; });
  window.addEventListener("pointermove", e => { if (!seret) return; rotY = seret.r + (e.clientX - seret.x) * .5; terap(); });
  window.addEventListener("pointerup", () => seret = null);
  scene.addEventListener("touchmove", e => { if (e.touches.length === 2) { const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); if (pinch) { skala = Math.max(.4, Math.min(2.5, skala * d / pinch)); terap(); } pinch = d; } }, { passive: true });
  scene.addEventListener("touchend", () => pinch = null);

  /* mulai */
  const POS = () => innerHeight > innerWidth ? "0 1.05 -2.9" : "0 1.0 -2.1";
  $("#akar").setAttribute("position", POS());
  $("#akar").setAttribute("rotation", "18 0 0");
  const awal = () => { $("#mulai").style.display = "none"; const m = new URLSearchParams(location.search).get("m"); ganti(MODEL.includes(m) ? m : "pulau"); };
  $("#b-3d").onclick = awal;
  $("#b-cam").onclick = async () => {
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
      const v = $("#cam"); v.srcObject = s; v.style.display = "block"; await v.play().catch(() => {});
      document.body.style.background = "#000"; awal(); AI.toast("AR Kamera aktif — gerakkan ponsel perlahan");
    } catch (e) { AI.toast("Kamera tidak dapat diakses. Beralih ke mode 3D."); awal(); }
  };
  if (navigator.xr && navigator.xr.isSessionSupported) navigator.xr.isSessionSupported("immersive-ar").then(ok => { if (ok) $("#b-xr").style.display = ""; }).catch(() => {});
  $("#b-xr").onclick = () => { awal(); try { scene.enterAR(); AI.toast("Arahkan ke lantai/meja, ketuk untuk meletakkan model"); } catch (e) { AI.toast("WebXR AR gagal dimulai."); } };
  scene.addEventListener("enter-vr", () => { if (scene.is("ar-mode")) { $("#akar").setAttribute("position", "0 .6 -1.2"); $("#akar").setAttribute("rotation", "0 0 0"); } });
  scene.addEventListener("exit-vr", () => { $("#akar").setAttribute("position", POS()); $("#akar").setAttribute("rotation", "18 0 0"); });
  AI.pasangChat();
})();
