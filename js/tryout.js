/* Tryout: 30 soal, 75 menit. Paket bisa dibangun ulang persis dari seed. */
(function (root) {
  const TKA = root.TKA;
  const DURASI = 75 * 60;
  const KOMPOSISI = { bil: 7, alj: 9, geo: 9, dat: 5 };

  function buat(seed) {
    const r = TKA.rng(seed);
    const level = r.shuffle([...Array(9).fill(1), ...Array(12).fill(2), ...Array(9).fill(3)]);
    const tipe = r.shuffle([...Array(20).fill('pg'), ...Array(5).fill('mcma'), ...Array(5).fill('kat')]);
    const soal = [], dipakai = new Set();
    for (const [el, n] of Object.entries(KOMPOSISI)) {
      const topik = r.shuffle(TKA.topics.filter(t => t.elemen === el));
      for (let i = 0; i < n; i++) {
        const id = topik[i % topik.length].id, no = soal.length;
        let s, kunci, coba = 0;
        do {
          s = TKA.soal(id, level[no], r, { type: tipe[no] });
          kunci = s.q + s.options.map(o => o.t).join();
        } while (dipakai.has(kunci) && ++coba < 30);
        dipakai.add(kunci);
        soal.push(s);
      }
    }
    return soal;
  }

  function nilai(soal, jawab) {
    const elemen = {}, topik = new Map();
    let benar = 0;
    soal.forEach((s, i) => {
      const ok = TKA.cek(s, jawab[i]);
      const el = TKA.topik(s.topic).elemen;
      elemen[el] = elemen[el] || { benar: 0, total: 0 };
      elemen[el].total++;
      const t = topik.get(s.topic) || { salah: 0, total: 0 };
      t.total++;
      if (ok) { benar++; elemen[el].benar++; } else t.salah++;
      topik.set(s.topic, t);
    });
    const topikLemah = [...topik].filter(([, t]) => t.salah)
      .sort((a, b) => b[1].salah / b[1].total - a[1].salah / a[1].total || b[1].salah - a[1].salah)
      .map(([id]) => id);
    return { benar, nilai: Math.round(benar / soal.length * 100), elemen, topikLemah };
  }

  TKA.tryout = { buat, nilai, DURASI };
  TKA.sisaDetik = (mulai, sekarang) => Math.max(0, DURASI - Math.floor((sekarang - mulai) / 1000));
})(typeof globalThis !== 'undefined' ? globalThis : this);
