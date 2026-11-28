/* MAJMAUL BAHRAIN — logika halaman materi */
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const AI = window.SakaAI, D = window.BAHRAIN, esc = AI.esc, N = D.meta.namaAI;
  $$(".nama-ai").forEach(e => e.textContent = N);
  const LSP = "bahrain_progres";
  const prog = (() => { try { return JSON.parse(localStorage.getItem(LSP)) || {}; } catch (e) { return {}; } })();
  const simpanProg = () => { try { localStorage.setItem(LSP, JSON.stringify(prog)); } catch (e) {} renderGrid(); };
  const selesai = id => prog[id] && prog[id].coba && prog[id].refleksi;
  const TOT = D.topik.length;
  const AR_T = { 2: "trilogi", 6: "segitiga", 7: "rihlah", 10: "darajat" };
  const tautan3D = t => AR_T[t.id] ? [`ar.html?m=${AR_T[t.id]}`, "📱 Lihat model 3D di AR"] : [`index.html?t=${t.id}`, `🥽 Masuk ${t.stasiun} (VR)`];

  $("#subcpmk").textContent = D.meta.cpmk;

  /* ---------- Grid topik ---------- */
  function renderGrid() {
    $("#grid").innerHTML = D.topik.map(t => `
      <button class="kartu ${selesai(t.id) ? "selesai" : ""}" data-id="${t.id}" style="--k:${t.warna}">
        <span class="no">${t.id}</span><div class="ik">${t.ikon}</div>
        <h3>${t.judul}</h3><p>${t.ringkas.replace(/<[^>]+>/g, "").slice(0, 118)}…</p>
        <div class="lok">✦ ${t.stasiun} · ${t.ayat.sumber}</div>
      </button>`).join("");
    const n = D.topik.filter(t => selesai(t.id)).length;
    $("#bar").style.width = (n / TOT * 100) + "%"; $("#persen").textContent = n + "/" + TOT;
    $$("#grid .kartu").forEach(k => k.onclick = () => buka(+k.dataset.id));
  }
  renderGrid();

  /* ---------- Modal ---------- */
  let T = null;
  function buka(id, tab = "pahami") {
    T = D.topik.find(t => t.id === id);
    $("#m-saka").textContent = `Stasiun ${T.id} · ${T.stasiun} · ${T.sub}`;
    $("#m-judul").textContent = `${T.ikon} ${T.judul}`;
    const t3 = tautan3D(T), p = prog[T.id] || {};
    $("#m-body").innerHTML = `
      <div class="tab" data-isi="pahami">
        <div class="kotak"><p style="margin-top:0">${T.ringkas}</p>
          <div class="aksi"><button class="btn btn-kecil btn-putih" data-dengar>🔊 Dengarkan</button><a class="btn btn-kecil btn-primer" href="${t3[0]}">${t3[1]}</a><button class="btn btn-kecil btn-putih" data-tanya>👳🏻‍♂️ Tanya ${N}</button></div></div>
        <div class="kotak"><h4>Poin kunci</h4><ul>${T.poin.map(x => `<li>${x}</li>`).join("")}</ul></div>
        <div class="kotak sumber"><h4>Rujukan</h4><ul>${T.sumber.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>
      <div class="tab" data-isi="hayati">
        <div class="kotak dalil"><div class="arab">${T.ayat.ar}</div><p class="arti">${T.ayat.arti}</p><div class="sumber-dalil">${T.ayat.sumber}</div></div>
        <div class="kotak lokal"><div class="lambang">⚓</div><div><h4>Kearifan lokal Gresik: ${T.lokal.nama}</h4><p style="margin:0">${T.lokal.isi}</p></div></div>
        <div class="kotak"><h4>💭 Tadabbur</h4><p style="margin:0">Lafaz mana dalam ${T.ayat.sumber} yang paling menyentuh Anda sebagai calon guru PAI? Bagaimana nilai <b>${T.lokal.nama}</b> membantu menghidupkannya di kelas?</p></div>
      </div>
      <div class="tab" data-isi="contoh">
        <div class="jenjang">${T.contoh.map(c => `<div class="kotak"><span class="lbl">${c.konteks}</span><p style="margin:0">${c.teks}</p></div>`).join("")}</div>
        <div class="kotak" style="margin-top:14px"><h4>Pertanyaan diskusi (HOTS)</h4><ol>${T.diskusi.map(d => `<li>${d}</li>`).join("")}</ol></div>
      </div>
      <div class="tab" data-isi="coba"><div class="kotak" id="akt"></div></div>
      <div class="tab" data-isi="analisis">
        <div class="kotak">
          <div class="baris" style="justify-content:space-between"><h4 style="margin:0">🧠 Laboratorium Kasus AI</h4><span class="chip ${AI.online() ? "on" : "off"}">${AI.online() ? "Gemini daring" : "Mode offline"}</span></div>
          <p style="margin:8px 0 12px;color:#475569">Langkah: (1) bangkitkan kasus pendidikan, (2) tulis analisis dengan merujuk tafsir ayat, (3) dapatkan umpan balik rubrik dari ${N}.</p>
          <div class="baris"><select class="input" id="jenjang" style="max-width:260px"><option>Kelas PAI SD/MI</option><option>Kelas PAI SMP/MTs</option><option>Kelas PAI SMA/MA</option><option>Pesantren</option><option>Perguruan tinggi</option><option>Keluarga & masyarakat</option></select>
            <button class="btn btn-primer btn-kecil" id="b-kasus">✨ Bangkitkan Kasus</button>
            ${AI.online() ? "" : '<button class="btn btn-hantu btn-kecil" data-setel>⚙️ Aktifkan Gemini</button>'}</div>
          <div class="ai-out" id="o-kasus"></div>
          <label style="display:block;font-weight:700;margin:16px 0 6px">Analisis & rencana edukasi Anda</label>
          <textarea id="jawab" rows="6" placeholder="Identifikasi masalah, kaitkan dengan lafaz ayat dan penafsiran ulama, lalu rumuskan solusi pembelajaran PAI yang kontekstual…">${esc(p.jawab || "")}</textarea>
          <div class="aksi"><button class="btn btn-primer btn-kecil" id="b-nilai">📋 Nilai Analisis Saya</button><button class="btn btn-putih btn-kecil" id="b-dengar-fb" style="display:none">🔊 Dengarkan umpan balik</button></div>
          <div class="ai-out" id="o-nilai"></div>
          <p class="disclaimer">Kasus bersifat simulasi. Umpan balik AI perlu diverifikasi dengan mushaf, kitab tafsir, dan dosen.</p>
        </div>
      </div>
      <div class="tab" data-isi="refleksi">
        <div class="kotak"><h4>📝 Refleksi (3-2-1)</h4><p style="margin:0 0 10px;color:#475569">Tuliskan: <b>3</b> hal yang saya pahami, <b>2</b> hal yang akan saya terapkan saat mengajar PAI, <b>1</b> pertanyaan yang masih tersisa.</p>
          <textarea id="refleksi" rows="7">${esc(p.refleksiTeks || "")}</textarea>
          <div class="aksi"><button class="btn btn-primer btn-kecil" id="b-ref">💾 Simpan Refleksi</button>${T.id < TOT ? `<button class="btn btn-putih btn-kecil" id="b-lanjut">Stasiun berikutnya →</button>` : ""}</div></div>
      </div>`;
    renderAktivitas(); pasangTab(tab);
    $("#modal").classList.add("buka"); $("#modal").setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden";
    $("[data-dengar]").onclick = () => AI.suara.bicara(T.judul + ". " + T.ringkas + ". " + T.poin.join(". "));
    $("[data-tanya]").onclick = () => AI.kirimKeChat(`Jelaskan inti ${T.ayat.sumber} (${T.judul}): lafaz kunci, penafsiran ulama, nilai pendidikan, dan contoh penerapan di kelas PAI di Gresik. Akhiri dengan satu pertanyaan pemantik.`);
    const st = $("[data-setel]"); if (st) st.onclick = () => AI.bukaSetelan();
    $("#b-kasus").onclick = async () => {
      const o = $("#o-kasus"); o.classList.add("tampil"); o.innerHTML = `<span class="memuat"><i></i><i></i><i></i></span> ${N} sedang menyusun kasus…`;
      const r = await AI.kasus(T.id, $("#jenjang").value); o.innerHTML = AI.md(r.teks); o.dataset.kasus = r.teks;
    };
    $("#b-nilai").onclick = async () => {
      const j = $("#jawab").value.trim();
      if (j.split(/\s+/).length < 15) { AI.toast("Tulis analisis minimal ±15 kata dulu, nggih."); return; }
      const soal = $("#o-kasus").dataset.kasus || T.diskusi[0];
      const o = $("#o-nilai"); o.classList.add("tampil"); o.innerHTML = '<span class="memuat"><i></i><i></i><i></i></span> Menilai dengan rubrik…';
      const r = await AI.nilai(T.id, soal, j); o.innerHTML = AI.md(r.teks);
      prog[T.id] = { ...(prog[T.id] || {}), analisis: true, jawab: j }; simpanProg();
      const b = $("#b-dengar-fb"); b.style.display = ""; b.onclick = () => AI.suara.bicara(r.teks);
    };
    $("#b-ref").onclick = () => {
      const v = $("#refleksi").value.trim();
      if (v.length < 30) { AI.toast("Refleksi masih terlalu singkat."); return; }
      prog[T.id] = { ...(prog[T.id] || {}), refleksi: true, refleksiTeks: v }; simpanProg();
      AI.toast(selesai(T.id) ? `Stasiun ${T.id} tuntas! ✓` : "Refleksi tersimpan. Selesaikan juga tab 🧩 Coba."); tandaiTab();
    };
    const l = $("#b-lanjut"); if (l) l.onclick = () => buka(T.id + 1);
    tandaiTab();
  }
  function tandaiTab() {
    const p = prog[T.id] || {};
    $$("#m-tabs button").forEach(b => { const k = b.dataset.tab; b.textContent = b.textContent.replace(" ✓", ""); if ((k === "coba" && p.coba) || (k === "analisis" && p.analisis) || (k === "refleksi" && p.refleksi)) b.textContent += " ✓"; });
  }
  function pasangTab(nama) {
    $$("#m-tabs button").forEach(b => { b.classList.toggle("aktif", b.dataset.tab === nama); b.onclick = () => pasangTab(b.dataset.tab); });
    $$("#m-body .tab").forEach(t => t.classList.toggle("aktif", t.dataset.isi === nama));
  }
  function tutup() { $("#modal").classList.remove("buka"); $("#modal").setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; AI.suara.diam(); }
  $("#modal").addEventListener("click", e => { if (e.target.id === "modal" || e.target.closest("[data-tutup]")) tutup(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") tutup(); });

  /* ---------- Aktivitas ---------- */
  const acakUrut = a => { const b = a.map((x, i) => ({ x, i })); do { for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } } while (b.every((o, k) => o.i === k)); return b; };
  function lulus() { prog[T.id] = { ...(prog[T.id] || {}), coba: true }; simpanProg(); tandaiTab(); AI.toast("Aktivitas tuntas ✓"); }
  function renderAktivitas() {
    const A = T.aktivitas, el = $("#akt");
    let html = `<h4>🧩 ${A.judul}</h4><p style="margin:0 0 8px;color:#1E3A8A">${A.instruksi}</p>`;
    if (A.tipe === "pasang") {
      html += A.item.map((it, i) => `<div class="akt-item" data-i="${i}"><span>${it.t}</span><select aria-label="Jawaban ${i + 1}"><option value="">— pilih —</option>${A.opsi.map(o => `<option>${o}</option>`).join("")}</select></div>`).join("");
      el.innerHTML = html + `<div class="aksi"><button class="btn btn-primer btn-kecil" id="cek">Periksa</button></div><div class="umpan" id="umpan"></div>`;
      $("#cek").onclick = () => {
        let b = 0;
        $$(".akt-item", el).forEach(r => { const ok = $("select", r).value === A.item[r.dataset.i].k; b += ok; r.classList.toggle("benar", ok); r.classList.toggle("salah", !ok); });
        const u = $("#umpan"); u.classList.add("tampil");
        u.innerHTML = b === A.item.length ? `🎉 <b>Sempurna ${b}/${A.item.length}!</b>` : `<b>${b}/${A.item.length} benar.</b> Perhatikan item merah, baca kembali tab 👁️ Pahami, lalu coba lagi.`;
        if (b === A.item.length) lulus();
      };
    } else if (A.tipe === "kasus") {
      el.innerHTML = html + `<div class="kotak" style="background:#EFF6FF">${A.soal}</div>` + A.pilihan.map((p, i) => `<button class="pil" data-i="${i}">${String.fromCharCode(65 + i)}. ${p.t}</button>`).join("") + `<div class="umpan" id="umpan"></div>`;
      $$(".pil", el).forEach(b => b.onclick = () => {
        const p = A.pilihan[b.dataset.i]; $$(".pil", el).forEach(x => x.classList.remove("benar", "salah")); b.classList.add(p.ok ? "benar" : "salah");
        const u = $("#umpan"); u.classList.add("tampil"); u.innerHTML = (p.ok ? "✅ " : "❌ ") + p.fb; if (p.ok) lulus();
      });
    } else {
      let urut = acakUrut(A.item);
      const gambar = () => {
        $("#urut-list").innerHTML = urut.map((o, k) => `<div class="akt-item"><span><b>${k + 1}.</b> ${o.x}</span><span class="urut-btn"><button data-n="${k}" data-d="-1" aria-label="Naik">▲</button><button data-n="${k}" data-d="1" aria-label="Turun">▼</button></span></div>`).join("");
        $$("#urut-list button").forEach(b => b.onclick = () => { const n = +b.dataset.n, m = n + +b.dataset.d; if (m < 0 || m >= urut.length) return; [urut[n], urut[m]] = [urut[m], urut[n]]; gambar(); });
      };
      el.innerHTML = html + `<div id="urut-list"></div><div class="aksi"><button class="btn btn-primer btn-kecil" id="cek">Periksa urutan</button><button class="btn btn-putih btn-kecil" id="acak">↺ Acak ulang</button></div><div class="umpan" id="umpan"></div>`;
      gambar();
      $("#acak").onclick = () => { urut = acakUrut(A.item); gambar(); $("#umpan").classList.remove("tampil"); };
      $("#cek").onclick = () => {
        const rows = $$("#urut-list .akt-item"); let b = 0;
        urut.forEach((o, k) => { const ok = o.i === k; b += ok; rows[k].classList.toggle("benar", ok); rows[k].classList.toggle("salah", !ok); });
        const u = $("#umpan"); u.classList.add("tampil");
        u.innerHTML = b === urut.length ? "🎉 <b>Urutan tepat!</b> Masyaallah, Anda memahami alurnya." : `<b>${b}/${urut.length} posisi tepat.</b> Gunakan ▲▼ untuk memperbaiki.`;
        if (b === urut.length) lulus();
      };
    }
  }

  /* ---------- Laboratorium Tafsir Mauḍū‘ī ---------- */
  const BANK = D.bankAyat, TEMA = D.temaLab;
  let tema = "ilmu", pilih = new Set(), tahap = { 1: true }, urutNuzul = false;
  const LANGKAH = ["Menetapkan tema", "Menghimpun ayat", "Menyusun menurut masa turun (asbāb an-nuzūl)", "Memahami munāsabah", "Menyusun kerangka pembahasan", "Melengkapi dengan hadis", "Mengkaji utuh & menyimpulkan"];
  const relevan = b => b.tema.includes(tema);
  function gambarLangkah() { $("#langkah").innerHTML = LANGKAH.map((l, i) => `<li style="margin:3px 0;${tahap[i + 1] ? "color:#047857;font-weight:700" : "color:#475569"}">${tahap[i + 1] ? "✅" : "⬜"} ${l}</li>`).join(""); }
  function gambarBank() {
    $("#tema").innerHTML = Object.entries(TEMA).map(([k, v]) => `<button class="btn btn-kecil ${k === tema ? "btn-primer" : "btn-putih"}" data-t="${k}">${v}</button>`).join("");
    $$("#tema button").forEach(b => b.onclick = () => { tema = b.dataset.t; pilih.clear(); tahap = { 1: true }; urutNuzul = false; $("#lab-umpan").classList.remove("tampil"); $("#lab-out").classList.remove("tampil"); gambarBank(); });
    $("#bank").innerHTML = BANK.map((b, i) => `<button class="ayat-kartu ${pilih.has(i) ? "pilih" : ""}" data-i="${i}"><span>${pilih.has(i) ? "☑️" : "⬜"}</span><span><b>${b.s}</b><small>${b.r}</small></span></button>`).join("");
    $$("#bank .ayat-kartu").forEach(k => k.onclick = () => { const i = +k.dataset.i; pilih.has(i) ? pilih.delete(i) : pilih.add(i); delete tahap[2]; delete tahap[3]; urutNuzul = false; gambarBank(); });
    gambarHimpun(); gambarLangkah();
  }
  function daftar() { const a = [...pilih].map(i => BANK[i]); return urutNuzul ? a.sort((x, y) => x.n - y.n) : a; }
  function gambarHimpun() {
    const a = daftar();
    $("#himpun").innerHTML = a.length ? a.map(b => `<li style="margin:3px 0"><b>${b.s}</b> — ${b.r} ${urutNuzul ? `<span class="chip ${b.p === "Makkiyah" ? "emas" : ""}" style="font-size:11px">${b.p} · urutan ke-${b.n}</span>` : ""}</li>`).join("") : '<li style="color:#64748B">Belum ada ayat dipilih.</li>';
  }
  $("#cek-himpun").onclick = () => {
    let benar = 0, salah = 0; const total = BANK.filter(relevan).length;
    $$("#bank .ayat-kartu").forEach(k => { const b = BANK[+k.dataset.i], dipilih = pilih.has(+k.dataset.i); k.classList.remove("benar", "salah"); if (dipilih && relevan(b)) { k.classList.add("benar"); benar++; } else if (dipilih) { k.classList.add("salah"); salah++; } else if (relevan(b)) k.style.borderStyle = "dashed"; else k.style.borderStyle = ""; });
    const u = $("#lab-umpan"); u.classList.add("tampil");
    if (benar === total && !salah) { tahap[2] = true; u.innerHTML = `🎉 <b>Tepat! ${benar}/${total} ayat</b> untuk tema “${TEMA[tema]}” terhimpun. Lanjutkan ke langkah ③.`; }
    else u.innerHTML = `<b>${benar}/${total} ayat relevan</b> terpilih${salah ? `, <b>${salah}</b> kurang relevan (merah)` : ""}. Kartu bergaris putus-putus adalah ayat relevan yang belum dipilih.`;
    gambarLangkah();
  };
  $("#urut-nuzul").onclick = () => { if (!pilih.size) { AI.toast("Pilih ayat terlebih dahulu."); return; } urutNuzul = true; if (tahap[2]) tahap[3] = true; gambarHimpun(); gambarLangkah(); AI.toast(tahap[2] ? "Ayat diurutkan menurut masa turun ✓" : "Diurutkan — tetapi lengkapi dulu himpunan ayat yang tepat."); };
  $("#reset-lab").onclick = () => { pilih.clear(); tahap = { 1: true }; urutNuzul = false; $("#lab-umpan").classList.remove("tampil"); $("#lab-out").classList.remove("tampil"); gambarBank(); };
  $("#lab-ai").onclick = async () => {
    const a = daftar(); if (a.length < 2) { AI.toast("Himpun minimal dua ayat dulu, nggih."); return; }
    const o = $("#lab-out"); o.classList.add("tampil"); o.innerHTML = `<span class="memuat"><i></i><i></i><i></i></span> ${N} sedang menyusun kerangka…`;
    const ls = a.map(b => `${b.s} (${b.r}${urutNuzul ? `; ${b.p}` : ""})`).join("; ");
    const r = await AI.tanya(`Saya mahasiswa PAI berlatih tafsir mauḍū‘ī dengan tema "${TEMA[tema]}". Ayat yang saya himpun${urutNuzul ? " (sudah diurutkan menurut masa turun)" : ""}: ${ls}. Dalam ±200 kata, bantu saya: (1) menjelaskan munāsabah/benang merah antarayat, (2) menyusun kerangka pembahasan 4–5 subbab, (3) menyarankan jenis hadis yang perlu dicari tanpa mengarang teks hadis, (4) merumuskan satu kesimpulan konsep Qur'ani dan implikasinya untuk pembelajaran PAI. Akhiri dengan satu pertanyaan kritis.`, {
      fallback: () => `**Kerangka tafsir mauḍū‘ī: ${TEMA[tema]}**\n\n**Munāsabah:** ayat-ayat berikut saling melengkapi dalam membangun konsep ${TEMA[tema].toLowerCase()}:\n${a.map(b => `- ${b.s} — ${b.r}`).join("\n")}\n\n**Kerangka pembahasan:**\n1. Pengertian dan istilah kunci dalam ayat\n2. Analisis lafaz dan penafsiran ulama (Ibnu Kaṡīr, al-Qurṭubī, Ibnu ‘Āsyūr)\n3. Prinsip-prinsip ${TEMA[tema].toLowerCase()} menurut Al-Qur'an\n4. Implementasi dalam pembelajaran PAI kontemporer\n\n**Hadis:** cari hadis sahih yang relevan di kitab hadis induk (Bukhari, Muslim) dan cantumkan takhrijnya.\n\n**Pertanyaan kritis:** apa yang hilang bila tema ini hanya dikaji dari satu ayat?` });
    o.innerHTML = AI.md(r.teks); if (tahap[2] && tahap[3]) { [4, 5, 6, 7].forEach(k => tahap[k] = true); AI.toast("Ketujuh langkah tafsir mauḍū‘ī tuntas ✓"); } else AI.toast("Kerangka tersusun. Tuntaskan langkah ② dan ③ agar semua langkah tercentang."); gambarLangkah();
  };
  gambarBank();

  /* ---------- Halaqah Kasus ---------- */
  const RB = D.halaqah; let ri = 0, rs = 0, rj = false;
  function kartu() {
    rj = false; $("#m-no").textContent = `Kasus ${ri + 1}/${RB.length}`; $("#m-skor").textContent = `Skor ${rs}`;
    $("#m-teks").textContent = RB[ri].s;
    $("#m-opsi").innerHTML = RB[ri].o.map((o, i) => `<button class="pil" data-i="${i}">${String.fromCharCode(65 + i)}. ${o}</button>`).join("");
    $$("#m-opsi .pil").forEach(b => b.onclick = () => {
      if (rj) return; rj = true; const i = +b.dataset.i, ok = i === RB[ri].a; if (ok) rs++;
      b.classList.add(ok ? "benar" : "salah"); $$("#m-opsi .pil")[RB[ri].a].classList.add("benar");
      $("#m-skor").textContent = `Skor ${rs}`;
      const u = $("#m-umpan"); u.classList.add("tampil"); u.innerHTML = (ok ? "✅ <b>Tepat!</b> " : "❌ <b>Belum tepat.</b> ") + RB[ri].p;
      $("#m-lanjut").style.display = ""; $("#m-lanjut").textContent = ri < RB.length - 1 ? "Kasus berikutnya →" : `Selesai · skor ${rs}/${RB.length} — ulangi`;
    });
    $("#m-umpan").classList.remove("tampil"); $("#m-lanjut").style.display = "none";
  }
  $("#m-lanjut").onclick = () => { if (ri < RB.length - 1) ri++; else { ri = 0; rs = 0; } kartu(); };
  $("#m-ai").onclick = () => AI.kirimKeChat(`Bahas persoalan pendidikan ini dalam forum halaqah: "${RB[ri].s}". Ayat apa yang paling relevan, bagaimana penafsiran ulama tentangnya, dan langkah penyelesaian terbaik bagi guru PAI?`);
  kartu();

  /* ---------- Kuis ---------- */
  let qi = 0, skor = 0, jw = [];
  function kuis() {
    const K = D.kuis, el = $("#kuis");
    if (qi >= K.length) {
      const n = Math.round(skor / K.length * 100);
      el.innerHTML = `<div style="text-align:center"><div class="skor">${n}</div><p>Benar ${skor} dari ${K.length} soal</p>
        ${n >= 75 ? `<div class="lencana"><span style="font-size:52px">🏅</span><b style="color:#1D4ED8">Penyelam Mutiara Tafsir</b><small>MAJMAUL BAHRAIN · Tafsir Tarbawi</small></div>` : `<p>Belum mencapai 75. Pelajari kembali stasiun yang terlewat, lalu ulangi, nggih.</p>`}
        <div class="aksi" style="justify-content:center;margin-top:16px"><button class="btn btn-primer" id="ulang">↺ Ulangi</button></div>
        <details style="text-align:left;margin-top:18px"><summary style="cursor:pointer;font-weight:700">Lihat pembahasan</summary><ol>${K.map((q, i) => `<li style="margin:8px 0">${q.q}<br><b style="color:${jw[i] === q.a ? "#047857" : "#be123c"}">${jw[i] === q.a ? "✓" : "✗"} Kunci: ${q.o[q.a]}</b></li>`).join("")}</ol></details></div>`;
      $("#ulang").onclick = () => { qi = 0; skor = 0; jw = []; kuis(); };
      return;
    }
    const q = K[qi];
    el.innerHTML = `<div class="baris" style="justify-content:space-between"><span class="chip">Soal ${qi + 1} / ${K.length}</span><span class="chip">Skor: ${skor}</span></div>
      <div class="bar" style="width:100%;margin:12px 0"><i style="width:${qi / K.length * 100}%"></i></div>
      <p class="kuis-q">${q.q}</p>${q.o.map((o, i) => `<button class="pil" data-i="${i}">${String.fromCharCode(65 + i)}. ${o}</button>`).join("")}`;
    $$(".pil", el).forEach(b => b.onclick = () => {
      const i = +b.dataset.i; jw[qi] = i; $$(".pil", el).forEach(x => x.disabled = true);
      b.classList.add(i === q.a ? "benar" : "salah"); $$(".pil", el)[q.a].classList.add("benar");
      if (i === q.a) skor++; setTimeout(() => { qi++; kuis(); }, 900);
    });
  }
  kuis();

  /* ---------- AI ---------- */
  AI.pasangChat();
  $("#hero-ai").onclick = () => AI.bukaChat();
  $("#nav-ai").onclick = e => { e.preventDefault(); AI.bukaSetelan(); };
  const m = location.hash.match(/topik-(\d+)/); if (m) buka(+m[1]);
})();
