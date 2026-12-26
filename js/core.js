/* Mesin soal: angka acak, format Indonesia, perakitan PG / PG kompleks / Benar-Salah. */
(function (root) {
  const TKA = root.TKA || (root.TKA = {});

  TKA.elemen = [
    { id: 'bil', nama: 'Bilangan', warna: 'var(--bil)' },
    { id: 'alj', nama: 'Aljabar', warna: 'var(--alj)' },
    { id: 'geo', nama: 'Geometri dan Pengukuran', warna: 'var(--geo)' },
    { id: 'dat', nama: 'Data dan Peluang', warna: 'var(--dat)' }
  ];

  TKA.topics = [
    ['b1', 'bil', 'Sifat dan operasi bilangan'],
    ['b2', 'bil', 'Pangkat, akar, notasi ilmiah'],
    ['b3', 'bil', 'Estimasi'],
    ['b4', 'bil', 'Faktorisasi prima'],
    ['b5', 'bil', 'Rasio, skala, laju'],
    ['b6', 'bil', 'Senilai dan berbalik nilai'],
    ['a1', 'alj', 'Bentuk aljabar'],
    ['a2', 'alj', 'Persamaan dan pertidaksamaan'],
    ['a3', 'alj', 'SPLDV'],
    ['a4', 'alj', 'Relasi dan fungsi'],
    ['a5', 'alj', 'Barisan dan deret'],
    ['g1', 'geo', 'Hubungan antarsudut'],
    ['g2', 'geo', 'Teorema Pythagoras'],
    ['g3', 'geo', 'Kongruen dan sebangun'],
    ['g4', 'geo', 'Jaring-jaring bangun ruang'],
    ['g5', 'geo', 'Transformasi geometri'],
    ['g6', 'geo', 'Keliling dan luas'],
    ['g7', 'geo', 'Volume bangun ruang'],
    ['d1', 'dat', 'Penyajian data'],
    ['d2', 'dat', 'Mean, median, modus, jangkauan'],
    ['d3', 'dat', 'Peluang']
  ].map(([id, elemen, judul], i) => ({ id, elemen, judul, no: i + 1 }));

  TKA.topik = id => TKA.topics.find(t => t.id === id);
  TKA.gen = TKA.gen || {};

  /* ---------- acak ---------- */
  TKA.rng = function (seed) {
    let a = seed >>> 0;
    const next = () => {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const int = (lo, hi) => lo + Math.floor(next() * (hi - lo + 1));
    const pick = arr => arr[int(0, arr.length - 1)];
    const shuffle = arr => {
      const x = arr.slice();
      for (let i = x.length - 1; i > 0; i--) {
        const j = int(0, i);
        [x[i], x[j]] = [x[j], x[i]];
      }
      return x;
    };
    return { next, int, pick, shuffle };
  };

  /* ---------- format ---------- */
  const fmt = n => {
    const v = Math.round(n * 10000) / 10000;
    const [utuh, des] = String(Math.abs(v)).split('.');
    const ribu = utuh.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (v < 0 ? '−' : '') + ribu + (des ? ',' + des : '');
  };
  const gcd = (a, b) => b ? gcd(b, a % b) : Math.abs(a);
  const lcm = (a, b) => a / gcd(a, b) * b;
  const fr = (a, b) => `<span class="fr"><span>${a}</span><span class="sr"> per </span><span>${b}</span></span>`;
  /* pecahan paling sederhana */
  const F = (a, b) => {
    const g = gcd(a, b) || 1;
    let p = a / g, q = b / g;
    if (q < 0) { p = -p; q = -q; }
    if (q === 1) return fmt(p);
    return (p < 0 ? '−' : '') + fr(fmt(Math.abs(p)), fmt(q));
  };
  /* "3/6 = 1/2", atau cukup "3/11" bila sudah paling sederhana */
  const hasil = (a, b) => {
    const mentah = fr(fmt(a), fmt(b)), sederhana = F(a, b);
    return mentah === sederhana ? mentah : `${mentah} = ${sederhana}`;
  };
  /* suku aljabar: suku([[2,'x'],[-3,'y'],[5,'']]) -> "2x − 3y + 5" */
  const suku = list => {
    let out = '';
    for (const [k, v] of list) {
      if (!k) continue;
      const mutlak = Math.abs(k);
      const badan = (mutlak === 1 && v ? '' : fmt(mutlak)) + v;
      if (!out) out = (k < 0 ? '−' : '') + badan;
      else out += (k < 0 ? ' − ' : ' + ') + badan;
    }
    return out || '0';
  };
  const sup = (a, b) => `${a}<sup>${b}</sup>`;
  const par = n => n < 0 ? `(${fmt(n)})` : fmt(n);
  const rp = n => 'Rp' + fmt(n);
  const satuan = u => n => `${fmt(n)} ${u}`;

  TKA.h = { fmt, gcd, lcm, fr, F, hasil, suku, sup, par, rp, satuan };

  /* ---------- perakitan soal ---------- */
  function opsiPG(raw, r) {
    const f = raw.f || (x => typeof x === 'number' ? fmt(x) : String(x));
    const kunci = f(raw.a);
    const pakai = new Set([kunci]);
    const salah = [];
    for (const w of r.shuffle(raw.w)) {
      if (typeof w === 'number' && (!Number.isFinite(w) || (raw.a >= 0 && w < 0))) continue;
      const t = f(w);
      if (!pakai.has(t)) { pakai.add(t); salah.push(t); }
      if (salah.length === 3) break;
    }
    /* cadangan bila pengecoh bertabrakan dengan kunci */
    for (let d = 1; salah.length < 3 && typeof raw.a === 'number' && d < 60; d++) {
      const langkah = Number.isInteger(raw.a) ? Math.max(1, Math.round(Math.abs(raw.a) / 20)) : 0.5;
      for (const w of [raw.a + d * langkah, raw.a - d * langkah]) {
        if (raw.a >= 0 && w < 0) continue;
        const t = f(w);
        if (!pakai.has(t) && salah.length < 3) { pakai.add(t); salah.push(t); }
      }
    }
    return r.shuffle([{ t: kunci, benar: true }, ...salah.map(t => ({ t, benar: false }))]);
  }

  function opsiPernyataan(raw, type, r) {
    const uniq = list => [...new Map(list.map(x => [x[0], x])).values()];
    const benar = r.shuffle(uniq(raw.benar)), salah = r.shuffle(uniq(raw.salah));
    const total = type === 'mcma' ? 4 : 3;
    const nb = type === 'mcma' ? r.int(2, 3) : r.int(1, 2);
    const jadi = (arr, v) => arr.map(([t, alasan]) => ({ t, benar: v, alasan }));
    return r.shuffle([...jadi(benar.slice(0, nb), true), ...jadi(salah.slice(0, total - nb), false)]);
  }

  TKA.soal = function (id, level, r, opts = {}) {
    const g = TKA.gen[id];
    let { type, pattern } = opts;
    if (!pattern) {
      const acak = r.next();
      if (!type) type = acak < 0.6 ? 'pg' : acak < 0.8 ? 'mcma' : 'kat';
      pattern = type === 'pg' ? `${level}.${r.int(0, g[level].length - 1)}` : `s.${r.int(0, g.s.length - 1)}`;
    }
    const [grup, idx] = pattern.split('.');
    if (grup === 's') {
      if (type !== 'mcma' && type !== 'kat') type = r.next() < 0.5 ? 'mcma' : 'kat';
      const raw = g.s[idx](r, level);
      const options = opsiPernyataan(raw, type, r);
      return { topic: id, level, pattern, type, q: raw.q, fig: raw.fig || '', options,
        steps: options.map((o, i) => `Pernyataan ${i + 1} ${o.benar ? 'benar' : 'salah'}. ${o.alasan}`) };
    }
    const raw = g[grup][idx](r);
    return { topic: id, level: Number(grup), pattern, type: 'pg', q: raw.q, fig: raw.fig || '',
      options: opsiPG(raw, r), steps: raw.s };
  };

  /* Satu set latihan: pola yang pernah salah muncul lebih dulu. */
  TKA.paket = function (id, level, n, r, retry = []) {
    const g = TKA.gen[id];
    const sah = p => {
      const [grup, i] = p.split('.');
      return (grup === 's' || grup === String(level)) && g[grup] && g[grup][i];
    };
    const rencana = retry.filter(sah).slice(0, n).map(pattern => ({ pattern }));
    const nS = Math.round(n * 0.4);
    const pgPola = r.shuffle(g[level].map((_, i) => `${level}.${i}`));
    const sisa = [];
    for (let i = 0; i < n; i++) {
      if (i < nS) sisa.push({ pattern: `s.${i % g.s.length}`, type: i % 2 ? 'kat' : 'mcma' });
      else sisa.push({ pattern: pgPola[i % pgPola.length] });
    }
    for (const x of r.shuffle(sisa)) if (rencana.length < n) rencana.push(x);
    const dipakai = new Set();
    return rencana.map(opts => {
      let s, kunci, coba = 0;
      do {
        s = TKA.soal(id, level, r, opts);
        kunci = s.q + s.options.map(o => o.t).join('|');
      } while (dipakai.has(kunci) && ++coba < 30);
      dipakai.add(kunci);
      return s;
    });
  };

  TKA.cek = function (s, jawab) {
    if (jawab === undefined || jawab === null) return false;
    if (s.type === 'pg') return Boolean(s.options[jawab] && s.options[jawab].benar);
    if (s.type === 'mcma') return s.options.every((o, i) => o.benar === jawab.includes(i));
    return s.options.every((o, i) => jawab[i] === o.benar);
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
