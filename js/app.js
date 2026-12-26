/* Antarmuka: rute, tampilan, dan interaksi. */
(function () {
  const TKA = window.TKA, config = window.TKA_CONFIG || {};
  const app = document.getElementById('app');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const acak = () => (Math.random() * 4294967296) >>> 0;
  const LEVEL = ['', 'Dasar', 'Menengah', 'Kompleks'];
  const HURUF = 'ABCD';
  const elemen = id => TKA.elemen.find(e => e.id === id);

  let backend = null;
  try { backend = window.localStorage; } catch { /* diblokir */ }
  const store = TKA.store(backend);
  let murid = store.get('murid', null);
  const kunci = awalan => `${awalan}:${TKA.kunciMurid(murid)}`;
  const kemajuan = () => store.get(kunci('p'), {});
  const riwayat = () => store.get(kunci('to-riwayat'), []);

  const pengirim = TKA.kirim({
    store, url: config.URL_NILAI || '', fetch: (...a) => window.fetch(...a),
    kode: h => store.get('kode:' + TKA.rapikanKelas(h.kelas), '')
  });
  let statusKirim = '';
  async function sinkron() {
    if (!config.URL_NILAI || !pengirim.sisa()) { statusKirim = ''; return; }
    const r = await pengirim.proses();
    statusKirim = r.error || '';
    const el = document.getElementById('status-kirim');
    if (el) el.innerHTML = pesanKirim();
  }
  function pesanKirim() {
    if (!config.URL_NILAI) return 'Pengiriman nilai ke guru belum dipasang. Nilaimu hanya tersimpan di perangkat ini.';
    const n = pengirim.sisa();
    if (!n) return statusKirim === 'data' ? 'Ada hasil yang ditolak server. Beri tahu gurumu.' : 'Semua nilai sudah terkirim ke guru.';
    if (statusKirim === 'kode') return `${n} hasil belum terkirim: <b>kode kelas salah</b>. Perbaiki di halaman Nilaiku.`;
    return `${n} hasil belum terkirim. Akan dicoba lagi saat internet tersambung.`;
  }
  function laporkan(data) {
    pengirim.tambah({
      id: `${Date.now().toString(36)}-${acak().toString(36)}`, waktu: new Date().toISOString(),
      kelas: TKA.rapikanKelas(murid.kelas), absen: Number(murid.absen), nama: murid.nama, catatan: '', ...data
    });
    sinkron();
  }

  /* ---------- komponen soal ---------- */
  const jawabLengkap = (s, j) => s.type === 'pg' ? j !== undefined && j !== null
    : s.type === 'mcma' ? Array.isArray(j) && j.length > 0
      : Array.isArray(j) && s.options.every((_, i) => typeof j[i] === 'boolean');

  function htmlSoal(s, j, buka) {
    let isi;
    if (s.type === 'kat') {
      isi = s.options.map((o, i) => {
        const pilih = j ? j[i] : undefined;
        const kelas = buka ? (pilih === o.benar ? 'benar' : 'salah') : '';
        const tombol = (v, label) => `<button type="button" data-act="kat" data-i="${i}" data-v="${v ? 1 : 0}" aria-pressed="${pilih === v}" ${buka ? 'disabled' : ''}>${label}</button>`;
        return `<div class="pernyataan ${kelas}"><div>${o.t}</div><div class="dua">${tombol(true, 'Benar')}${tombol(false, 'Salah')}</div>` +
          (buka ? `<small>Jawaban: <b>${o.benar ? 'Benar' : 'Salah'}</b></small>` : '') + '</div>';
      }).join('');
    } else {
      isi = s.options.map((o, i) => {
        const dipilih = s.type === 'pg' ? j === i : Array.isArray(j) && j.includes(i);
        const kelas = buka ? (o.benar ? 'benar' : dipilih ? 'salah' : '') : '';
        const cap = buka && (o.benar || dipilih) ? `<span class="sr">${o.benar ? 'jawaban benar' : 'pilihanmu salah'}</span>` : '';
        return `<button type="button" class="${kelas}" data-act="${s.type}" data-i="${i}" aria-pressed="${dipilih}" ${buka ? 'disabled' : ''}><span class="bulat">${HURUF[i]}</span><span>${o.t}${cap}</span></button>`;
      }).join('');
    }
    const petunjuk = { pg: 'Pilih satu jawaban.', mcma: 'Pilih SEMUA jawaban yang benar (bisa lebih dari satu).', kat: 'Tentukan Benar atau Salah untuk tiap pernyataan.' }[s.type];
    return `<div class="tanya">${s.q}</div>${s.fig || ''}<p class="petunjuk">${petunjuk}</p><div class="opsi ${s.type === 'mcma' ? 'kotak' : ''}">${isi}</div>`;
  }
  const htmlPembahasan = s => `<ol class="langkah">${s.steps.map(l => `<li>${l}</li>`).join('')}</ol>`;

  /* mengubah jawaban berdasarkan tombol yang ditekan */
  function jawabBaru(s, j, btn) {
    const i = Number(btn.dataset.i);
    if (s.type === 'pg') return i;
    if (s.type === 'mcma') { const a = Array.isArray(j) ? j : []; return a.includes(i) ? a.filter(x => x !== i) : [...a, i]; }
    const a = Array.isArray(j) ? j.slice() : [null, null, null];
    a[i] = btn.dataset.v === '1';
    return a;
  }

  /* ---------- daftar murid ---------- */
  function halDaftar() {
    const m = murid || {};
    app.innerHTML = `<h1>Belajar TKA Matematika</h1>
      <p>21 topik lengkap, latihan yang tidak habis, dan tryout 30 soal seperti ujian.</p>
      <form class="lembar" id="daftar">
        <label>Nama panggilan<input name="nama" maxlength="40" required autocomplete="nickname" value="${esc(m.nama || '')}"></label>
        <label>Nomor absen<input name="absen" type="number" inputmode="numeric" min="1" max="60" required value="${esc(m.absen || '')}"></label>
        <label>Kelas<small>Contoh: 9A</small><input name="kelas" maxlength="12" required autocapitalize="characters" value="${esc(m.kelas || '')}"></label>
        ${config.URL_NILAI ? `<label>Kode kelas<small>Dari gurumu</small><input name="kode" maxlength="12" required autocapitalize="characters" autocomplete="off" value="${esc(m.kelas ? store.get('kode:' + TKA.rapikanKelas(m.kelas), '') : '')}"></label>
        <p class="redup">Nama, absen, kelas, dan nilaimu dikirim ke gurumu.</p>` : ''}
        <button class="utama" type="submit">Mulai belajar</button>
      </form>`;
    document.getElementById('daftar').addEventListener('submit', e => {
      e.preventDefault();
      const f = new FormData(e.target);
      const nama = String(f.get('nama')).trim(), kelas = TKA.rapikanKelas(f.get('kelas')), absen = Math.round(Number(f.get('absen')));
      if (!nama || !kelas || !(absen >= 1 && absen <= 60)) return;
      murid = { nama, kelas, absen };
      latihan = null;
      store.set('murid', murid);
      if (config.URL_NILAI) store.set('kode:' + kelas, String(f.get('kode')).trim().toUpperCase());
      sinkron();
      if (location.hash === '#/daftar') location.hash = '#/'; else tampil();
    });
  }

  /* ---------- beranda ---------- */
  function halBeranda() {
    const p = kemajuan();
    const tuntas = TKA.topics.filter(t => p[t.id] && p[t.id].tuntas).length;
    const lanjut = TKA.topics.find(t => p[t.id] && !p[t.id].tuntas) || TKA.topics.find(t => !p[t.id] || !p[t.id].tuntas);
    const sisaHari = Math.ceil((new Date((config.TANGGAL_TKA || '2027-03-29') + 'T00:00:00') - Date.now()) / 86400000);
    app.innerHTML = `<h1>Halo, ${esc(murid.nama)}</h1>
      <p><b>${tuntas} dari 21 topik tuntas.</b> ${sisaHari > 0 ? `TKA tinggal ${sisaHari} hari lagi.` : ''}</p>
      <div class="peta" aria-label="Peta penguasaan topik">${TKA.topics.map(t => {
        const k = p[t.id];
        return `<a href="#/topik/${t.id}/pahami" style="--el:${elemen(t.elemen).warna}" class="${k && k.tuntas ? 'tuntas' : k ? 'mulai' : ''}" aria-label="${t.no}. ${t.judul}${k && k.tuntas ? ', tuntas' : ''}">${t.no}</a>`;
      }).join('')}</div>
      <p class="redup">Bulatan menjadi kuning kalau kamu menjawab benar minimal 9 dari 10 soal level Kompleks.</p>
      <div class="baris">${lanjut ? `<a class="tombol utama" href="#/topik/${lanjut.id}/${p[lanjut.id] ? 'latihan' : 'pahami'}">Lanjutkan: ${lanjut.judul}</a>` : '<a class="tombol utama" href="#/tryout">Semua tuntas. Ikuti tryout</a>'}</div>
      ${TKA.elemen.map(e => `<h2 style="color:${e.warna}">${e.nama}</h2><ul class="topik-daftar">${TKA.topics.filter(t => t.elemen === e.id).map(t =>
        `<li><a href="#/topik/${t.id}/pahami" style="--el:${e.warna}"><b>${t.no}</b><span>${t.judul}</span>${p[t.id] && p[t.id].tuntas ? '<span class="tanda">Tuntas</span>' : ''}</a></li>`).join('')}</ul>`).join('')}`;
  }

  /* ---------- topik ---------- */
  function halTopik(id, tab) {
    const t = TKA.topik(id);
    if (!t) return halBeranda();
    const m = TKA.materi[id], e = elemen(t.elemen);
    app.style.setProperty('--el', e.warna);
    app.innerHTML = `<p class="redup"><a href="#/">Semua topik</a> / ${e.nama}</p><h1>${t.no}. ${t.judul}</h1>
      <nav class="tab" aria-label="Bagian topik">${[['pahami', 'Pahami'], ['rumus', 'Rumus'], ['contoh', 'Contoh'], ['latihan', 'Latihan']]
        .map(([k, n]) => `<a href="#/topik/${id}/${k}" data-ganti="1" ${k === tab ? 'aria-current="page"' : ''}>${n}</a>`).join('')}</nav>
      <div id="isi"></div>`;
    const isi = document.getElementById('isi');
    if (tab === 'rumus') {
      isi.innerHTML = m.rumus.map(x => `<section class="lembar"><h3>${x.nama}</h3><div class="rumus-isi">${x.f}</div>
        <dl>${x.arti.map(([s, a]) => `<dt>${s}</dt><dd>${a}</dd>`).join('')}</dl><p class="redup"><b>Dipakai untuk:</b> ${x.pakai}</p></section>`).join('');
    } else if (tab === 'contoh') {
      isi.innerHTML = m.contoh.map((c, i) => `<section class="lembar"><div class="level">${c.level}</div><p class="tanya">${c.soal}</p>
        <ol class="langkah" id="langkah-${i}"></ol><button type="button" data-act="langkah" data-c="${i}" data-n="0">Tampilkan langkah 1</button></section>`).join('');
    } else if (tab === 'latihan') {
      gambarLatihan(id);
    } else {
      const vis = TKA.visual[m.visual];
      isi.innerHTML = `<p>${m.intro}</p><h2>Coba sendiri</h2><div class="kanvas"><div id="gambar" aria-live="polite"></div><div class="kontrol">${vis.kontrol.map(k =>
        k.pilih ? `<label>${k.label}<select data-k="${k.id}">${k.pilih.map((o, i) => `<option value="${i}" ${i === k.val ? 'selected' : ''}>${o}</option>`).join('')}</select></label>`
          : k.tombol ? `<button type="button" data-k="${k.id}" data-v="${k.val}">${k.label}</button>`
            : `<label>${k.label}: <output>${k.val}</output><input type="range" data-k="${k.id}" min="${k.min}" max="${k.max}" step="${k.step}" value="${k.val}"></label>`).join('')}</div></div>
        <h2>Ingat ini</h2>${m.tips.map(x => `<p class="info">${x}</p>`).join('')}
        <div class="baris"><a class="tombol utama" href="#/topik/${id}/latihan" data-ganti="1">Latihan topik ini</a></div>`;
      const wadah = isi.querySelector('.kontrol'), gambar = document.getElementById('gambar');
      const gambarUlang = () => {
        const v = {};
        wadah.querySelectorAll('[data-k]').forEach(el => { v[el.dataset.k] = Number(el.tagName === 'BUTTON' ? el.dataset.v : el.value); });
        gambar.innerHTML = vis.gambar(v);
      };
      wadah.addEventListener('input', ev => {
        const o = ev.target.parentElement.querySelector('output');
        if (o) o.textContent = ev.target.value.replace('-', '−');
        gambarUlang();
      });
      wadah.addEventListener('click', ev => {
        const b = ev.target.closest('button[data-k]');
        if (b) { b.dataset.v = Number(b.dataset.v) + 1; gambarUlang(); }
      });
      gambarUlang();
    }
  }

  /* ---------- latihan ---------- */
  let latihan = null;

  function mulaiSet(id, level) {
    const salah = ((kemajuan()[id] || {}).salah || {})[level] || [];
    latihan = { id, level, soal: TKA.paket(id, level, 10, TKA.rng(acak()), salah), i: 0, jawab: undefined, buka: false, hasil: [], mulai: Date.now() };
    gambarLatihan(id);
  }

  function gambarLatihan(id) {
    const isi = document.getElementById('isi');
    const L = latihan && latihan.id === id ? latihan : null;
    if (!L) {
      const k = kemajuan()[id];
      isi.innerHTML = `<p>Satu set berisi 10 soal baru. Soal yang pernah salah akan muncul lagi dengan angka berbeda.</p>
        <div class="pilih-level">${[1, 2, 3].map(l => `<button type="button" data-act="level" data-l="${l}"><span class="level">${LEVEL[l]}</span><span>${k && k.terbaik[l] !== undefined ? `Terbaik ${k.terbaik[l]} dari 10` : 'Belum dicoba'}</span></button>`).join('')}</div>
        ${k && k.tuntas ? '<p class="info">Topik ini sudah tuntas. Ulangi sesekali supaya tidak lupa.</p>' : ''}`;
      return;
    }
    if (L.i >= L.soal.length) {
      const benar = L.hasil.filter(h => h.benar).length;
      const tuntas = L.level === 3 && benar >= TKA.TUNTAS_MIN;
      isi.innerHTML = `<section class="lembar"><div class="skor">${benar * 10}</div><h2>${benar} dari 10 benar di level ${LEVEL[L.level]}</h2>
        <p>${tuntas ? 'Topik ini tuntas. Bagus sekali.' : L.level < 3 ? (benar >= 8 ? `Sudah kuat. Naik ke level ${LEVEL[L.level + 1]}.` : 'Baca lagi pembahasannya, lalu ulangi level ini.') : 'Butuh minimal 9 benar untuk tuntas. Coba lagi, soal yang salah akan muncul lagi.'}</p>
        <p class="redup" id="status-kirim">${pesanKirim()}</p>
        <div class="baris"><button type="button" class="utama" data-act="level" data-l="${L.level}">10 soal baru</button>
        ${L.level < 3 && benar >= 8 ? `<button type="button" data-act="level" data-l="${L.level + 1}">Naik level</button>` : ''}
        <button type="button" data-act="keluar">Pilih level</button></div></section>`;
      return;
    }
    const s = L.soal[L.i], benar = L.buka && TKA.cek(s, L.jawab);
    isi.innerHTML = `<div class="kepala-soal"><span>Soal ${L.i + 1} dari 10, level ${LEVEL[L.level]}</span><button type="button" data-act="keluar">Berhenti</button></div>
      <div class="maju"><i style="width:${(L.i + (L.buka ? 1 : 0)) * 10}%"></i></div>
      <section class="lembar">${htmlSoal(s, L.jawab, L.buka)}
      ${L.buka ? `<div class="umpan ${benar ? 'benar' : 'salah'}" role="status"><h3>${benar ? 'Benar' : 'Belum tepat'}</h3>${htmlPembahasan(s)}</div>
        <div class="baris"><button type="button" class="utama" data-act="lanjut">${L.i === 9 ? 'Lihat nilai' : 'Soal berikutnya'}</button></div>`
        : `<div class="baris"><button type="button" class="utama" data-act="periksa" ${jawabLengkap(s, L.jawab) ? '' : 'disabled'}>Periksa jawaban</button></div>`}
      </section>`;
  }

  function selesaiSet() {
    const L = latihan;
    const benar = L.hasil.filter(h => h.benar).length;
    store.set(kunci('p'), TKA.catatLatihan(kemajuan(), L.id, L.level, L.hasil));
    laporkan({ jenis: 'latihan', topik: TKA.topik(L.id).judul, level: L.level, benar, jumlah: 10, nilai: benar * 10,
      durasi: Math.min(86400, Math.round((Date.now() - L.mulai) / 1000)) });
  }

  /* ---------- tryout ---------- */
  let to = null, detak = null, paketTo = null;
  const simpanTo = () => store.set(kunci('to'), to);

  function paket(seed) {
    if (!paketTo || paketTo.seed !== seed) paketTo = { seed, soal: TKA.tryout.buat(seed) };
    return paketTo.soal;
  }

  function halTryout() {
    to = store.get(kunci('to'), null);
    if (to && !to.selesai && TKA.sisaDetik(to.mulai, Date.now()) === 0) selesaiTryout();
    if (!to) {
      const r = riwayat();
      app.innerHTML = `<h1>Tryout</h1><section class="lembar"><p><b>30 soal, 75 menit</b>, seperti TKA Matematika SMP. Isinya Bilangan 7, Aljabar 9, Geometri 9, Data dan Peluang 5.</p>
        <p>Jawaban tersimpan otomatis. Kalau halaman tertutup, waktu tetap berjalan dan kamu bisa melanjutkan. Siapkan kertas coretan.</p>
        <div class="baris"><button type="button" class="utama" data-act="to-mulai">Mulai tryout</button></div></section>
        ${r.length ? `<p>Nilai tryout terakhirmu: <b>${r[r.length - 1].nilai}</b>.</p>` : ''}`;
      return;
    }
    if (to.selesai) return gambarHasil();
    gambarTryout();
    clearInterval(detak);
    detak = setInterval(() => {
      const jam = document.getElementById('jam');
      if (!jam || !to || to.selesai) return clearInterval(detak);
      const sisa = TKA.sisaDetik(to.mulai, Date.now());
      jam.textContent = waktu(sisa);
      jam.classList.toggle('mepet', sisa <= 300);
      if (!sisa) { selesaiTryout(); gambarHasil(); window.scrollTo(0, 0); }
    }, 1000);
  }
  const waktu = d => `${String(Math.floor(d / 60)).padStart(2, '0')}:${String(d % 60).padStart(2, '0')}`;

  function gambarTryout() {
    const soal = paket(to.seed), s = soal[to.i], sisa = TKA.sisaDetik(to.mulai, Date.now());
    const terisi = soal.filter((x, i) => jawabLengkap(x, to.jawab[i])).length;
    const ragu = to.ragu.filter(Boolean).length;
    app.innerHTML = `<div class="jam"><span>Soal <b>${to.i + 1}</b>/30</span><b id="jam" class="${sisa <= 300 ? 'mepet' : ''}" role="timer">${waktu(sisa)}</b></div>
      <section class="lembar">${htmlSoal(s, to.jawab[to.i], false)}</section>
      <div class="baris tiga"><button type="button" data-act="to-ke" data-i="${to.i - 1}" ${to.i === 0 ? 'disabled' : ''}>Sebelumnya</button>
        <button type="button" data-act="to-ragu" aria-pressed="${Boolean(to.ragu[to.i])}">${to.ragu[to.i] ? 'Batal ragu' : 'Tandai ragu'}</button>
        <button type="button" class="utama" data-act="to-ke" data-i="${to.i + 1}" ${to.i === 29 ? 'disabled' : ''}>Berikutnya</button></div>
      <div class="nomor">${soal.map((x, i) => `<button type="button" data-act="to-ke" data-i="${i}" class="${to.ragu[i] ? 'ragu' : jawabLengkap(x, to.jawab[i]) ? 'isi' : ''}" ${i === to.i ? 'aria-current="step"' : ''} aria-label="Soal ${i + 1}${to.ragu[i] ? ', ragu' : jawabLengkap(x, to.jawab[i]) ? ', terjawab' : ''}">${i + 1}</button>`).join('')}</div>
      <p class="redup">Terjawab ${terisi}/30. Ragu ${ragu}. Hitam = terjawab, kuning = ragu.</p>
      ${to.tanya ? `<div class="info gawat"><p><b>Kumpulkan sekarang?</b> ${30 - terisi ? `${30 - terisi} soal belum dijawab.` : 'Semua soal sudah dijawab.'}</p>
        <div class="baris"><button type="button" class="utama" data-act="to-kumpul">Ya, kumpulkan</button><button type="button" data-act="to-batal">Kembali</button></div></div>`
        : '<div class="baris"><button type="button" data-act="to-tanya">Selesai dan kumpulkan</button></div>'}`;
  }

  function selesaiTryout() {
    if (!to || to.selesai) return;
    const soal = paket(to.seed), h = TKA.tryout.nilai(soal, to.jawab);
    to.selesai = Date.now();
    to.tanya = false;
    const durasi = Math.min(TKA.tryout.DURASI, Math.round((to.selesai - to.mulai) / 1000));
    simpanTo();
    store.set(kunci('to-riwayat'), [...riwayat(), { waktu: to.selesai, nilai: h.nilai, benar: h.benar }].slice(-50));
    clearInterval(detak);
    laporkan({ jenis: 'tryout', topik: 'Tryout', level: 0, benar: h.benar, jumlah: 30, nilai: h.nilai, durasi,
      catatan: h.topikLemah.map(id => TKA.topik(id).judul).join('; ').slice(0, 300) });
  }

  function gambarHasil() {
    const soal = paket(to.seed), h = TKA.tryout.nilai(soal, to.jawab);
    app.innerHTML = `<h1>Hasil tryout</h1><section class="lembar"><div class="skor">${h.nilai}</div><p><b>${h.benar} dari 30 benar.</b> ${h.nilai >= 95 ? 'Target tercapai. Pertahankan.' : 'Target kelas 95 sampai 100. Kejar topik di bawah ini.'}</p>
      <p class="redup" id="status-kirim">${pesanKirim()}</p></section>
      <h2>Per elemen</h2>${TKA.elemen.map(e => {
        const x = h.elemen[e.id];
        return `<div class="batang-el" style="--el:${e.warna}">${e.nama}: <b>${x.benar}/${x.total}</b><div class="maju"><i style="width:${x.benar / x.total * 100}%"></i></div></div>`;
      }).join('')}
      ${h.topikLemah.length ? `<h2>Perlu dilatih lagi</h2><ul class="topik-daftar">${h.topikLemah.map(id => {
        const t = TKA.topik(id);
        return `<li><a href="#/topik/${id}/latihan" style="--el:${elemen(t.elemen).warna}"><b>${t.no}</b><span>${t.judul}</span></a></li>`;
      }).join('')}</ul>` : ''}
      <h2>Pembahasan</h2>${soal.map((s, i) => `<details data-soal="${i}"><summary>Soal ${i + 1}: ${TKA.cek(s, to.jawab[i]) ? 'benar' : jawabLengkap(s, to.jawab[i]) ? 'salah' : 'tidak lengkap'}</summary><div></div></details>`).join('')}
      <div class="baris"><button type="button" class="utama" data-act="to-baru">Tryout baru</button></div>`;
    app.querySelectorAll('details[data-soal]').forEach(d => d.addEventListener('toggle', () => {
      const i = Number(d.dataset.soal), isi = d.querySelector('div');
      if (d.open && !isi.innerHTML) isi.innerHTML = htmlSoal(soal[i], to.jawab[i], true) + htmlPembahasan(soal[i]);
    }));
  }

  /* ---------- nilaiku ---------- */
  function halNilai() {
    const p = kemajuan(), r = riwayat().slice().reverse();
    const sel = (id, l) => p[id] && p[id].terbaik[l] !== undefined ? `${p[id].terbaik[l]}` : '–';
    app.innerHTML = `<h1>Nilaiku</h1><p>${esc(murid.nama)}, kelas ${esc(murid.kelas)}, absen ${esc(murid.absen)}</p>
      <p class="info" id="status-kirim">${pesanKirim()}</p>
      ${!store.awet() ? '<p class="info gawat">Perangkat ini tidak mengizinkan penyimpanan (mungkin mode privat). Kemajuanmu hilang kalau halaman ditutup.</p>' : ''}
      ${config.URL_NILAI && pengirim.sisa() ? `<form id="kode" class="lembar"><label>Kode kelas<input name="kode" maxlength="12" autocapitalize="characters" autocomplete="off" value="${esc(store.get('kode:' + murid.kelas, ''))}"></label><button type="submit">Simpan dan kirim ulang</button></form>` : ''}
      <h2>Tryout</h2>${r.length ? `<div class="gulir"><table class="nilai"><tr><th>Waktu</th><th>Benar</th><th>Nilai</th></tr>${r.map(x => `<tr><td>${new Date(x.waktu).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' })}</td><td>${x.benar}/30</td><td><b>${x.nilai}</b></td></tr>`).join('')}</table></div>` : '<p>Belum ada. <a href="#/tryout">Coba tryout pertama.</a></p>'}
      <h2>Latihan (benar terbanyak dari 10)</h2><div class="gulir"><table class="nilai"><tr><th>Topik</th><th>Dasar</th><th>Menengah</th><th>Kompleks</th></tr>${TKA.topics.map(t =>
        `<tr><td><a href="#/topik/${t.id}/latihan">${t.no}. ${t.judul}</a>${p[t.id] && p[t.id].tuntas ? ' <span class="tanda">Tuntas</span>' : ''}</td><td>${sel(t.id, 1)}</td><td>${sel(t.id, 2)}</td><td>${sel(t.id, 3)}</td></tr>`).join('')}</table></div>
      <div class="baris"><a class="tombol" href="#/daftar">Ganti murid atau perbaiki data</a></div>`;
    const f = document.getElementById('kode');
    if (f) f.addEventListener('submit', e => {
      e.preventDefault();
      store.set('kode:' + murid.kelas, String(new FormData(f).get('kode')).trim().toUpperCase());
      sinkron().then(halNilai);
    });
  }

  /* ---------- aksi ---------- */
  app.addEventListener('click', e => {
    const ganti = e.target.closest('a[data-ganti]');
    if (ganti) { e.preventDefault(); location.replace(ganti.getAttribute('href')); return; }
    const b = e.target.closest('button[data-act]');
    if (!b) return;
    const act = b.dataset.act, rute = location.hash.split('/'), id = rute[2];
    /* gambar ulang tanpa kehilangan fokus keyboard */
    const ulang = fn => {
      const sel = `button[data-act="${act}"]` + ['i', 'v'].map(k => b.dataset[k] !== undefined ? `[data-${k}="${b.dataset[k]}"]` : '').join('');
      fn();
      const baru = app.querySelector(sel);
      if (baru) baru.focus({ preventScroll: true });
    };

    if (act === 'langkah') {
      const c = TKA.materi[id].contoh[b.dataset.c], n = Number(b.dataset.n);
      document.getElementById('langkah-' + b.dataset.c).insertAdjacentHTML('beforeend', `<li>${c.langkah[n]}</li>`);
      b.dataset.n = n + 1;
      if (n + 1 >= c.langkah.length) b.remove(); else b.textContent = `Tampilkan langkah ${n + 2}`;
    } else if (act === 'level') {
      mulaiSet(id, Number(b.dataset.l));
      window.scrollTo(0, 0);
    } else if (act === 'keluar') {
      latihan = null; gambarLatihan(id);
    } else if (['pg', 'mcma', 'kat'].includes(act)) {
      if (rute[1] === 'tryout') {
        if (!TKA.sisaDetik(to.mulai, Date.now())) return halTryout();
        to.jawab[to.i] = jawabBaru(paket(to.seed)[to.i], to.jawab[to.i], b);
        simpanTo(); ulang(gambarTryout);
      } else {
        latihan.jawab = jawabBaru(latihan.soal[latihan.i], latihan.jawab, b);
        ulang(() => gambarLatihan(id));
      }
    } else if (act === 'periksa') {
      const s = latihan.soal[latihan.i];
      latihan.buka = true;
      latihan.hasil.push({ pattern: s.pattern, benar: TKA.cek(s, latihan.jawab) });
      /* dicatat saat soal ke-10 diperiksa, supaya tidak hilang bila halaman ditutup */
      if (latihan.hasil.length === latihan.soal.length) selesaiSet();
      gambarLatihan(id);
    } else if (act === 'lanjut') {
      latihan.i++; latihan.jawab = undefined; latihan.buka = false;
      gambarLatihan(id);
      document.getElementById('isi').scrollIntoView();
    } else if (act === 'to-mulai') {
      to = { seed: acak(), mulai: Date.now(), jawab: [], ragu: [], i: 0 };
      simpanTo(); halTryout(); window.scrollTo(0, 0);
    } else if (act === 'to-ke') {
      to.i = Number(b.dataset.i); to.tanya = false; simpanTo(); gambarTryout(); window.scrollTo(0, 0);
    } else if (act === 'to-ragu') {
      to.ragu[to.i] = !to.ragu[to.i]; simpanTo(); ulang(gambarTryout);
    } else if (act === 'to-tanya' || act === 'to-batal') {
      to.tanya = act === 'to-tanya'; simpanTo(); gambarTryout();
      window.scrollTo(0, document.body.scrollHeight);
    } else if (act === 'to-kumpul') {
      selesaiTryout(); gambarHasil(); window.scrollTo(0, 0);
    } else if (act === 'to-baru') {
      store.hapus(kunci('to')); to = null; halTryout(); window.scrollTo(0, 0);
    }
  });

  function tampil() {
    const [, hal = '', id, tab] = location.hash.split('/');
    app.style.removeProperty('--el');
    const nav = hal === 'tryout' ? 'tryout' : hal === 'nilai' ? 'nilai' : 'belajar';
    document.querySelectorAll('.nav a').forEach(a => a.dataset.nav === nav ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
    clearInterval(detak);
    /* tryout yang waktunya habis dikumpulkan walau murid membuka halaman lain */
    if (murid) {
      const t = store.get(kunci('to'), null);
      if (t && !t.selesai && !TKA.sisaDetik(t.mulai, Date.now())) { to = t; selesaiTryout(); }
    }
    /* kode kelas wajib ada bila pengiriman nilai sudah dipasang */
    if (!murid || hal === 'daftar' || (config.URL_NILAI && !store.get('kode:' + murid.kelas, ''))) halDaftar();
    else if (hal === 'topik') halTopik(id, tab || 'pahami');
    else if (hal === 'tryout') halTryout();
    else if (hal === 'nilai') halNilai();
    else halBeranda();
  }

  let ruteLama = '';
  window.addEventListener('hashchange', () => {
    const baru = location.hash.split('/').slice(0, 3).join('/');
    tampil();
    /* pindah tab dalam topik yang sama tidak menggulung ke atas */
    if (baru !== ruteLama) { window.scrollTo(0, 0); app.focus({ preventScroll: true }); }
    ruteLama = baru;
  });
  window.addEventListener('online', sinkron);
  ruteLama = location.hash.split('/').slice(0, 3).join('/');
  tampil();
  sinkron();
})();
