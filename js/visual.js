/* Gambar interaktif. Tiap visual: {kontrol, gambar(nilai) -> HTML berisi SVG + keterangan}. */
(function (root) {
  const TKA = root.TKA;
  const { fmt, gcd, fr, F } = TKA.h;

  const svg = (w, h, isi, label) => `<svg class="fig besar" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${isi}</svg>`;
  const ket = teks => `<p class="ket">${teks}</p>`;
  const n2 = v => Math.round(v * 100) / 100;
  const garis = (x1, y1, x2, y2, cls = 'garis') => `<line class="${cls}" x1="${n2(x1)}" y1="${n2(y1)}" x2="${n2(x2)}" y2="${n2(y2)}"/>`;
  const teks = (x, y, t, cls = '', anchor = 'middle') => `<text class="${cls}" x="${n2(x)}" y="${n2(y)}" text-anchor="${anchor}">${t}</text>`;
  const kotak = (x, y, w, h, cls = 'bidang garis') => `<rect class="${cls}" x="${n2(x)}" y="${n2(y)}" width="${n2(Math.max(0, w))}" height="${n2(Math.max(0, h))}"/>`;
  const poli = (pts, cls = 'bidang garis') => `<polygon class="${cls}" points="${pts.map(p => p.map(n2).join(',')).join(' ')}"/>`;
  const bulat = (cx, cy, r, cls = 'bidang garis') => `<circle class="${cls}" cx="${n2(cx)}" cy="${n2(cy)}" r="${n2(r)}"/>`;
  const geser = (id, label, min, max, val, step = 1) => ({ id, label, min, max, val, step });
  const pilih = (id, label, opsi, val = 0) => ({ id, label, pilih: opsi, val });
  const p = v => v < 0 ? `(${fmt(v)})` : fmt(v);

  /* bidang koordinat: dari -10..10, skala 14 px */
  const U = 14, C = 150;
  const X = x => C + x * U, Y = y => C - y * U;
  const bidang = () => {
    let s = '';
    for (let i = -10; i <= 10; i++) s += garis(X(i), Y(-10), X(i), Y(10), 'kisi') + garis(X(-10), Y(i), X(10), Y(i), 'kisi');
    s += garis(X(-10), Y(0), X(10), Y(0)) + garis(X(0), Y(-10), X(0), Y(10));
    for (const i of [-10, -5, 5, 10]) s += teks(X(i), Y(0) + 12, fmt(i), 'kecil') + teks(X(0) - 4, Y(i) + 4, fmt(i), 'kecil', 'end');
    return s + teks(X(10) - 2, Y(0) - 5, 'x', 'kecil') + teks(X(0) + 8, Y(10) + 8, 'y', 'kecil');
  };
  /* garis y = mx + c dipotong ke kotak -10..10 */
  const grafik = (m, c, cls) => {
    const titik = [];
    for (let x = -10; x <= 10.001; x += 0.25) { const y = m * x + c; if (y >= -10 && y <= 10) titik.push(`${n2(X(x))},${n2(Y(y))}`); }
    return titik.length > 1 ? `<polyline class="${cls}" points="${titik.join(' ')}"/>` : '';
  };

  const V = TKA.visual = {};

  V.garisBilangan = {
    kontrol: [geser('a', 'Bilangan pertama', -8, 8, -3), geser('b', 'Ditambah', -8, 8, 7)],
    gambar({ a, b }) {
      const x = v => 160 + v * 9;
      let s = garis(8, 80, 312, 80);
      for (let i = -16; i <= 16; i++) s += garis(x(i), 76, x(i), 84) + (i % 4 === 0 ? teks(x(i), 100, fmt(i), 'kecil') : '');
      const loncat = (dari, ke, tinggi, cls) => `<path class="${cls}" fill="none" d="M${x(dari)} 76 Q${(x(dari) + x(ke)) / 2} ${76 - tinggi} ${x(ke)} 76"/>`;
      s += loncat(0, a, 46, 'aksen') + loncat(a, a + b, 70, 'aksen2') + bulat(x(a + b), 80, 5, 'titik');
      return svg(320, 110, s, 'Lompatan pada garis bilangan') +
        ket(`${p(a)} + ${p(b)} = <b>${fmt(a + b)}</b>. Positif melompat ke kanan, negatif ke kiri.`);
    }
  };

  V.pangkat = {
    kontrol: [geser('a', 'Basis a', 2, 5, 2), geser('n', 'Pangkat n', -3, 6, 3)],
    gambar({ a, n }) {
      let s = '';
      for (let i = -3; i <= 6; i++) {
        const tinggi = Math.max(3, (i + 4) * 12), x = 14 + (i + 3) * 30;
        s += kotak(x, 140 - tinggi, 22, tinggi, i === n ? 'isi-aksen' : 'bidang garis') + teks(x + 11, 156, fmt(i), 'kecil');
      }
      const nilai = n >= 0 ? fmt(a ** n) : fr(1, fmt(a ** -n));
      const urai = n > 0 ? Array(n).fill(a).join(' × ') : n === 0 ? '1' : fr(1, Array(-n).fill(a).join(' × '));
      return svg(320, 165, s, 'Tangga pangkat') +
        ket(`${a}<sup>${fmt(n)}</sup> = ${urai} = <b>${nilai}</b>. Turun satu anak tangga berarti dibagi ${a}.`);
    }
  };

  V.akar = {
    kontrol: [geser('n', 'Bilangan di bawah akar', 2, 144, 50)],
    gambar({ n }) {
      const k = Math.floor(Math.sqrt(n)), v = Math.sqrt(n), x = t => 30 + (t - k) * 260;
      let s = garis(20, 60, 300, 60);
      for (let i = 0; i <= 10; i++) s += garis(x(k + i / 10), 55, x(k + i / 10), 65);
      s += teks(x(k), 85, k) + teks(x(k + 1), 85, k + 1) + bulat(x(v), 60, 7, 'titik') + teks(x(v), 38, `√${n}`);
      return svg(320, 100, s, 'Letak akar pada garis bilangan') +
        ket(v === k ? `√${n} = <b>${k}</b> tepat, karena ${k}² = ${n}.` :
          `${k}² = ${k * k} &lt; ${n} &lt; ${(k + 1) ** 2} = ${k + 1}², jadi √${n} ≈ <b>${fmt(Math.round(v * 10) / 10)}</b>.`);
    }
  };

  V.pohon = {
    kontrol: [geser('n', 'Bilangan', 4, 200, 60)],
    gambar({ n }) {
      const faktor = [];
      let sisa = n, d = 2;
      while (sisa > 1) { if (sisa % d === 0) { faktor.push(d); sisa /= d; } else d++; }
      let s = '', x = 40, y = 24, nilai = n;
      s += teks(x, y, n, 'tebal');
      for (let i = 0; i < faktor.length - 1; i++) {
        const f = faktor[i], hasil = nilai / f;
        s += garis(x - 3, y + 5, x - 18, y + 24) + garis(x + 3, y + 5, x + 28, y + 24) +
          bulat(x - 22, y + 34, 11, 'isi-aksen') + teks(x - 22, y + 38, f, 'di-aksen') + (i === faktor.length - 2
          ? bulat(x + 32, y + 34, 11, 'isi-aksen') + teks(x + 32, y + 38, hasil, 'di-aksen') : teks(x + 32, y + 38, hasil, 'tebal'));
        x += 32; y += 38; nilai = hasil;
      }
      const hitung = faktor.reduce((m, f) => m.set(f, (m.get(f) || 0) + 1), new Map());
      const bentuk = [...hitung].map(([f, e]) => e > 1 ? `${f}<sup>${e}</sup>` : f).join(' × ');
      return svg(320, Math.max(60, y + 26), s, 'Pohon faktor') +
        ket(faktor.length === 1 ? `<b>${n}</b> adalah bilangan prima.` : `${n} = <b>${bentuk}</b>`);
    }
  };

  V.skala = {
    kontrol: [geser('d', 'Jarak pada peta (cm)', 1, 12, 5), pilih('s', 'Skala', ['1 : 100.000', '1 : 250.000', '1 : 500.000', '1 : 1.000.000'], 1)],
    gambar({ d, s }) {
      const S = [100000, 250000, 500000, 1000000][s], km = d * S / 100000;
      let g = kotak(10, 10, 300, 70, 'bidang garis') + garis(30, 45, 30 + d * 21, 45, 'aksen') + bulat(30, 45, 5, 'titik') + bulat(30 + d * 21, 45, 5, 'titik') +
        teks(30, 34, 'A') + teks(30 + d * 21, 34, 'B') + kotak(30, 95, 252, 18, 'kertas garis');
      for (let i = 0; i <= 12; i++) g += garis(30 + i * 21, 95, 30 + i * 21, 104) + teks(30 + i * 21, 127, i, 'kecil');
      return svg(320, 135, g, 'Peta dan penggaris') +
        ket(`${d} cm × ${fmt(S)} = ${fmt(d * S)} cm = <b>${fmt(km)} km</b> di dunia nyata.`);
    }
  };

  V.banding = {
    kontrol: [pilih('j', 'Jenis', ['Senilai', 'Berbalik nilai']), geser('x', 'Nilai x', 1, 12, 3)],
    gambar({ j, x }) {
      const f = t => j === 0 ? 2 * t : 24 / t;
      const px = t => 30 + t * 22, py = v => 150 - v * 5.5;
      let s = garis(30, 150, 305, 150) + garis(30, 150, 30, 10) + teks(302, 167, 'x', 'kecil') + teks(20, 16, 'y', 'kecil');
      const pts = [];
      for (let t = 1; t <= 12; t += 0.25) pts.push(`${n2(px(t))},${n2(py(f(t)))}`);
      s += `<polyline class="aksen" points="${pts.join(' ')}"/>` + bulat(px(x), py(f(x)), 6, 'titik') + teks(px(x), 166, x, 'kecil') +
        teks(px(x) + 10, py(f(x)) - 6, fmt(n2(f(x))), 'tebal', 'start');
      return svg(340, 175, s, 'Grafik perbandingan') +
        ket(j === 0 ? `y = 2x. Saat x = ${x}, y = <b>${2 * x}</b>. Perbandingan y : x selalu 2.` :
          `x × y = 24. Saat x = ${x}, y = <b>${fmt(n2(24 / x))}</b>. Hasil kalinya selalu 24.`);
    }
  };

  V.ubin = {
    kontrol: [geser('a', 'a', 1, 6, 2), geser('b', 'b', 1, 6, 3)],
    gambar({ a, b }) {
      const x = 90, u = 18, A = a * u, B = b * u;
      const s = kotak(30, 25, x, x, 'isi-aksen') + kotak(30 + x, 25, A, x) + kotak(30, 25 + x, x, B) + kotak(30 + x, 25 + x, A, B, 'bidang2 garis') +
        teks(30 + x / 2, 25 + x / 2 + 5, 'x²', 'di-aksen') + teks(30 + x + A / 2, 25 + x / 2 + 5, `${a}x`) +
        teks(30 + x / 2, 25 + x + B / 2 + 5, `${b}x`) + teks(30 + x + A / 2, 25 + x + B / 2 + 5, a * b) +
        teks(30 + x / 2, 17, 'x') + teks(30 + x + A / 2, 17, a) + teks(18, 25 + x / 2, 'x') + teks(18, 25 + x + B / 2, b);
      return svg(260, 30 + x + 6 * u, s, 'Model luas perkalian suku dua') +
        ket(`(x + ${a})(x + ${b}) = x² + ${a}x + ${b}x + ${a * b} = <b>x² + ${a + b}x + ${a * b}</b>`);
    }
  };

  V.pertidaksamaan = {
    kontrol: [pilih('a', 'Koefisien x', ['2', '−2', '3', '−3']), geser('b', 'Konstanta b', -6, 6, 1), geser('c', 'Ruas kanan c', -9, 9, 7)],
    gambar({ a, b, c }) {
      const k = [2, -2, 3, -3][a], t = (c - b) / k, x = v => 160 + v * 17;
      const kanan = k < 0;
      let s = garis(8, 50, 312, 50);
      for (let i = -8; i <= 8; i++) s += garis(x(i), 46, x(i), 54) + (i % 2 === 0 ? teks(x(i), 72, fmt(i), 'kecil') : '');
      const tx = Math.max(8, Math.min(312, x(t)));
      s += garis(tx, 34, kanan ? 312 : 8, 34, 'aksen') + bulat(tx, 34, 5, 'kertas garis') +
        `<path class="titik" d="M${kanan ? 312 : 8} 34 l${kanan ? -9 : 9} -5 v10 z"/>`;
      return svg(320, 80, s, 'Daerah penyelesaian') +
        ket(`${k < 0 ? '−' : ''}${Math.abs(k)}x ${b < 0 ? '−' : '+'} ${Math.abs(b)} &lt; ${fmt(c)} → x ${kanan ? '&gt;' : '&lt;'} <b>${F(c - b, k)}</b>. ` +
          (kanan ? 'Dibagi bilangan negatif, tanda berbalik.' : 'Dibagi bilangan positif, tanda tetap.'));
    }
  };

  V.duaGaris = {
    kontrol: [geser('s', 'Jumlah (x + y)', -6, 10, 6), geser('d', 'Selisih (x − y)', -8, 8, 2)],
    gambar({ s, d }) {
      const x = (s + d) / 2, y = (s - d) / 2;
      return svg(300, 300, bidang() + grafik(-1, s, 'aksen') + grafik(1, -d, 'aksen2') + bulat(X(x), Y(y), 6, 'titik'), 'Titik potong dua garis') +
        ket(`x + y = ${fmt(s)} dan x − y = ${fmt(d)} berpotongan di <b>(${fmt(x)}, ${fmt(y)})</b>. Itulah penyelesaiannya.`);
    }
  };

  V.fungsi = {
    kontrol: [geser('a', 'a (kemiringan)', -3, 3, 2), geser('b', 'b (titik potong y)', -5, 5, 1), geser('x', 'Masukan x', -4, 4, 2)],
    gambar({ a, b, x }) {
      const y = a * x + b, tampak = Math.abs(y) <= 10;
      const s = bidang() + grafik(a, b, 'aksen') + (tampak ? garis(X(x), Y(0), X(x), Y(y), 'putus') + garis(X(0), Y(y), X(x), Y(y), 'putus') + bulat(X(x), Y(y), 6, 'titik') : '');
      return svg(300, 300, s, 'Grafik fungsi linear') +
        ket(`f(x) = ${fmt(a)}x + ${p(b)}. Masukan <b>${fmt(x)}</b> → keluaran f(${fmt(x)}) = <b>${fmt(y)}</b>.`);
    }
  };

  V.barisan = {
    kontrol: [geser('a', 'Suku pertama a', 1, 10, 3), geser('b', 'Beda b', 0, 6, 2), geser('n', 'Banyak suku n', 2, 10, 6)],
    gambar({ a, b, n }) {
      const maks = a + (n - 1) * b, lebar = 300 / n;
      let s = '';
      for (let i = 0; i < n; i++) {
        const u = a + i * b, h = u / maks * 120;
        s += kotak(10 + i * lebar, 140 - h, lebar - 5, h, i === n - 1 ? 'isi-aksen' : 'bidang garis') +
          teks(10 + i * lebar + (lebar - 5) / 2, 135 - h, u, 'kecil') + teks(10 + i * lebar + (lebar - 5) / 2, 155, `U${i + 1}`, 'kecil');
      }
      return svg(320, 162, s, 'Diagram batang suku barisan') +
        ket(`U<sub>${n}</sub> = ${a} + (${n} − 1) × ${b} = <b>${maks}</b>. Jumlah ${n} suku = <b>${fmt(n * (a + maks) / 2)}</b>.`);
    }
  };

  V.sudut = {
    kontrol: [geser('t', 'Kemiringan transversal', 40, 140, 65), pilih('j', 'Sorot pasangan', ['Sehadap', 'Dalam berseberangan', 'Dalam sepihak', 'Bertolak belakang'])],
    gambar({ t, j }) {
      const rad = t * Math.PI / 180, dx = 1 / Math.tan(rad), atas = 60, bawah = 140, cx = 170;
      const xa = cx + dx * 40, xb = cx - dx * 40;
      /* posisi: 0 kanan-atas, 1 kiri-atas, 2 kiri-bawah, 3 kanan-bawah */
      const besar = i => i % 2 === 0 ? t : 180 - t;
      const geserPos = [[20, -9], [-20, -9], [-20, 19], [20, 19]];
      const pasangan = [[['a', 0], ['b', 0]], [['a', 2], ['b', 0]], [['a', 3], ['b', 0]], [['a', 0], ['a', 2]]][j];
      let s = garis(10, atas, 310, atas) + garis(10, bawah, 310, bawah) + garis(cx + dx * 90, 10, cx - dx * 90, 190, 'aksen');
      for (const [g, px, py] of [['a', xa, atas], ['b', xb, bawah]]) {
        for (let i = 0; i < 4; i++) {
          const sorot = pasangan.some(([gg, ii]) => gg === g && ii === i);
          const x = px + geserPos[i][0], y = py + geserPos[i][1];
          if (sorot) s += bulat(x, y - 4, 14, 'isi-aksen');
          s += teks(x, y, `${besar(i)}°`, sorot ? 'di-aksen kecil' : 'kecil');
        }
      }
      const info = [`Sudut sehadap sama besar: ${t}° = ${t}°.`, `Sudut dalam berseberangan sama besar: ${t}° = ${t}°.`,
        `Sudut dalam sepihak berjumlah 180°: ${180 - t}° + ${t}° = 180°.`, `Sudut bertolak belakang sama besar: ${t}° = ${t}°.`][j];
      return svg(320, 200, s, 'Garis sejajar dipotong transversal') + ket(info);
    }
  };

  V.pythagoras = {
    kontrol: [geser('a', 'Sisi a (tegak)', 1, 8, 3), geser('b', 'Sisi b (alas)', 1, 8, 4)],
    gambar({ a, b }) {
      const u = 200 / (a + b + Math.max(a, b)), A = a * u, B = b * u;
      const ox = A + 40, oy = 20 + A + B; /* sudut siku-siku */
      const s = poli([[ox, oy], [ox, oy - A], [ox + B, oy]], 'bidang garis') +
        kotak(ox - A, oy - A, A, A, 'bidang2 garis') + kotak(ox, oy, B, B, 'bidang garis') +
        poli([[ox, oy - A], [ox + B, oy], [ox + B + A, oy - B], [ox + A, oy - A - B]], 'isi-aksen') +
        teks(ox - A / 2, oy - A / 2 + 4, `a² = ${a * a}`, 'kecil') + teks(ox + B / 2, oy + B / 2 + 4, `b² = ${b * b}`, 'kecil') +
        teks(ox + (A + B) / 2, oy - (A + B) / 2 + 4, `c² = ${a * a + b * b}`, 'di-aksen kecil');
      const c = Math.sqrt(a * a + b * b);
      return svg(320, oy + B + 12, s, 'Persegi pada ketiga sisi segitiga siku-siku') +
        ket(`${a}² + ${b}² = ${a * a + b * b}, jadi c ${Number.isInteger(c) ? '=' : '≈'} <b>${fmt(n2(c))}</b>.`);
    }
  };

  V.sebangun = {
    kontrol: [geser('k', 'Faktor skala k', 1, 3, 2, 0.5)],
    gambar({ k }) {
      const u = 16;
      const tri = (x, f) => poli([[x, 170], [x + 4 * u * f, 170], [x, 170 - 3 * u * f]]) +
        teks(x + 2 * u * f, 185, fmt(4 * f), 'kecil') + teks(x - 10, 170 - 1.5 * u * f, fmt(3 * f), 'kecil') + teks(x + 2 * u * f + 10, 165 - 1.6 * u * f, fmt(5 * f), 'kecil');
      return svg(320, 192, tri(20, 1) + tri(115, k), 'Dua segitiga sebangun') +
        ket(`Setiap sisi dikali <b>${fmt(k)}</b>. Keliling: 12 → ${fmt(12 * k)}. Luas: 6 → <b>${fmt(6 * k * k)}</b> (dikali ${fmt(k)}²).`);
    }
  };

  V.jaring = {
    kontrol: [pilih('j', 'Bangun', ['Kubus', 'Tabung', 'Kerucut', 'Prisma segitiga', 'Limas persegi'])],
    gambar({ j }) {
      const s = [
        () => [[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]].map(([x, y]) => kotak(70 + x * 45, 15 + y * 45, 45, 45)).join(''),
        () => kotak(50, 55, 220, 80) + bulat(160, 20, 35) + bulat(160, 170, 35) + teks(160, 100, 'selimut = 2πr × t'),
        () => `<path class="bidang garis" d="M160 15 L60 115 A141 141 0 0 0 260 115 Z"/>` + bulat(160, 190, 33) + teks(160, 95, 'juring'),
        () => kotak(55, 60, 70, 80) + kotak(125, 60, 70, 80) + kotak(195, 60, 70, 80) + poli([[125, 60], [195, 60], [160, 0]]) + poli([[125, 140], [195, 140], [160, 200]]),
        () => kotak(125, 70, 70, 70) + poli([[125, 70], [195, 70], [160, 5]]) + poli([[195, 70], [195, 140], [260, 105]]) + poli([[125, 140], [195, 140], [160, 205]]) + poli([[125, 70], [125, 140], [60, 105]])
      ][j]();
      const info = ['Kubus: 6 persegi kongruen. Luas = 6s².', 'Tabung: 2 lingkaran + 1 persegi panjang (panjangnya = keliling alas).',
        'Kerucut: 1 lingkaran + 1 juring lingkaran.', 'Prisma segitiga: 2 segitiga kongruen + 3 persegi panjang.', 'Limas persegi: 1 persegi + 4 segitiga kongruen.'][j];
      return svg(320, 230, s, 'Jaring-jaring') + ket(info);
    }
  };

  V.transformasi = {
    kontrol: [pilih('j', 'Jenis', ['Translasi', 'Refleksi sumbu-x', 'Refleksi sumbu-y', 'Refleksi y = x', 'Rotasi 90°', 'Rotasi 180°', 'Dilatasi ×2']),
      geser('p', 'Geser x (translasi)', -6, 6, -5), geser('q', 'Geser y (translasi)', -6, 6, -4)],
    gambar({ j, p: gp, q }) {
      const f = [(x, y) => [x + gp, y + q], (x, y) => [x, -y], (x, y) => [-x, y], (x, y) => [y, x], (x, y) => [-y, x], (x, y) => [-x, -y], (x, y) => [2 * x, 2 * y]][j];
      const awal = [[1, 1], [4, 1], [1, 3]], hasil = awal.map(([x, y]) => f(x, y));
      const gbr = (pts, cls) => poli(pts.map(([x, y]) => [X(x), Y(y)]), cls);
      let s = bidang() + (j === 3 ? grafik(1, 0, 'putus') : '') + gbr(awal, 'bidang garis') + gbr(hasil, 'isi-aksen transparan') +
        teks(X(1) - 6, Y(1) + 12, 'A', 'tebal') + teks(X(hasil[0][0]) - 6, Y(hasil[0][1]) + 12, 'A′', 'tebal');
      return svg(300, 300, s, 'Segitiga dan bayangannya') +
        ket(`A(1, 1) → A′(<b>${fmt(hasil[0][0])}, ${fmt(hasil[0][1])}</b>). Bentuk polos = asli, bentuk berwarna = bayangan.`);
    }
  };

  V.luas = {
    kontrol: [pilih('j', 'Bangun', ['Persegi panjang', 'Segitiga', 'Jajargenjang', 'Trapesium', 'Lingkaran']), geser('a', 'Ukuran a', 2, 14, 10), geser('t', 'Ukuran t atau r', 2, 8, 6)],
    gambar({ j, a, t }) {
      const u = 15, A = a * u, T = t * u, x = 40, y = 140;
      let s = '';
      for (let i = 0; i <= 20; i++) s += garis(10 + i * u, 5, 10 + i * u, 155, 'kisi');
      for (let i = 0; i <= 10; i++) s += garis(10, 5 + i * u, 310, 5 + i * u, 'kisi');
      s += [() => kotak(x, y - T, A, T), () => poli([[x, y], [x + A, y], [x + A / 3, y - T]]), () => poli([[x, y], [x + A, y], [x + A + 30, y - T], [x + 30, y - T]]),
        () => poli([[x, y], [x + A, y], [x + A * 0.75, y - T], [x + A * 0.25, y - T]]), () => bulat(160, 80, t * 8.5)][j]();
      const info = [`L = a × t = ${a} × ${t} = <b>${a * t}</b>. K = 2(a + t) = ${2 * (a + t)}.`,
        `L = ${fr(1, 2)} × a × t = <b>${fmt(a * t / 2)}</b>. Setengah dari persegi panjang.`,
        `L = a × t = <b>${a * t}</b>. Potong ujungnya, jadi persegi panjang.`,
        `Sisi atas ${fmt(a / 2)}: L = ${fr(1, 2)} × (${a} + ${fmt(a / 2)}) × ${t} = <b>${fmt((a + a / 2) * t / 2)}</b>.`,
        `r = ${t}: L = πr² ≈ <b>${fmt(n2(3.14 * t * t))}</b>, K = 2πr ≈ ${fmt(n2(6.28 * t))}.`][j];
      return svg(320, 160, s, 'Bangun datar pada kertas berpetak') + ket(info);
    }
  };

  V.volume = {
    kontrol: [pilih('j', 'Bangun', ['Balok dan limas', 'Tabung dan kerucut', 'Bola']), geser('r', 'Lebar alas / jari-jari', 2, 10, 5), geser('t', 'Tinggi', 3, 12, 6)],
    gambar({ j, r, t }) {
      const R = r * 6, T = t * 10, y = 150;
      let s, info;
      if (j === 0) {
        const d = 24;
        s = kotak(30, y - T, 2 * R, T) + poli([[30, y - T], [30 + d, y - T - d / 2], [30 + 2 * R + d, y - T - d / 2], [30 + 2 * R, y - T]]) +
          poli([[30 + 2 * R, y - T], [30 + 2 * R + d, y - T - d / 2], [30 + 2 * R + d, y - d / 2], [30 + 2 * R, y]], 'bidang2 garis') +
          poli([[185, y], [185 + 2 * R, y], [185 + R + d / 2, y - T]], 'isi-aksen') + garis(185 + 2 * R, y, 185 + 2 * R + d, y - d / 2) + garis(185 + 2 * R + d, y - d / 2, 185 + R + d / 2, y - T);
        info = `Alas persegi sisi ${r}, tinggi ${t}. Balok = <b>${r * r * t}</b>. Limas = ${fr(1, 3)} × ${r * r * t} = <b>${fmt(n2(r * r * t / 3))}</b>.`;
      } else if (j === 1) {
        const e = `ry="${n2(R / 4)}"`;
        s = `<path class="bidang garis" d="M${80 - R} ${y - T} V${y} A${R} ${R / 4} 0 0 0 ${80 + R} ${y} V${y - T}"/><ellipse class="bidang2 garis" cx="80" cy="${y - T}" rx="${R}" ${e}/>` +
          `<ellipse class="bidang garis" cx="230" cy="${y}" rx="${R}" ${e}/>` + poli([[230 - R, y], [230, y - T], [230 + R, y]], 'isi-aksen');
        info = `r = ${r}, t = ${t}. Tabung = πr²t ≈ <b>${fmt(n2(3.14 * r * r * t))}</b>. Kerucut = ${fr(1, 3)}-nya ≈ <b>${fmt(n2(3.14 * r * r * t / 3))}</b>.`;
      } else {
        const q = r * 8;
        s = bulat(160, 85, q) + `<ellipse class="putus" fill="none" cx="160" cy="85" rx="${q}" ry="${q / 3}"/>` + garis(160, 85, 160 + q, 85, 'aksen') + teks(160 + q / 2, 79, `r = ${r}`);
        info = `Bola r = ${r}: V = ${fr(4, 3)}πr³ ≈ <b>${fmt(n2(4 / 3 * 3.14 * r ** 3))}</b>. Tinggi tidak dipakai.`;
      }
      return svg(320, 180, s, 'Bangun ruang') + ket(info);
    }
  };

  V.diagram = {
    kontrol: [geser('a', 'Bola', 1, 20, 8), geser('b', 'Voli', 1, 20, 5), geser('c', 'Renang', 1, 20, 4), geser('d', 'Lari', 1, 20, 3)],
    gambar({ a, b, c, d }) {
      const v = [a, b, c, d], nama = ['Bola', 'Voli', 'Renang', 'Lari'], total = a + b + c + d, warna = ['isi-aksen', 'bidang2 garis', 'bidang garis', 'kertas garis'];
      let s = garis(8, 130, 165, 130), sudut = -Math.PI / 2;
      v.forEach((n, i) => {
        s += kotak(14 + i * 38, 130 - n * 5.5, 28, n * 5.5, warna[i]) + teks(28 + i * 38, 125 - n * 5.5, n, 'kecil') + teks(28 + i * 38, 145, nama[i], 'kecil');
        const akhir = sudut + n / total * 2 * Math.PI, P = q => `${n2(245 + 62 * Math.cos(q))} ${n2(80 + 62 * Math.sin(q))}`;
        s += `<path class="${warna[i]}" d="M245 80 L${P(sudut)} A62 62 0 ${akhir - sudut > Math.PI ? 1 : 0} 1 ${P(akhir)} Z"/>`;
        const tengah = (sudut + akhir) / 2;
        s += teks(245 + 42 * Math.cos(tengah), 84 + 42 * Math.sin(tengah), i + 1, i === 0 ? 'di-aksen kecil' : 'kecil');
        sudut = akhir;
      });
      return svg(320, 152, s, 'Diagram batang dan lingkaran') +
        ket(v.map((n, i) => `${i + 1}. ${nama[i]}: ${n} siswa = ${fmt(n2(n / total * 100))}% = ${fmt(n2(n / total * 360))}°`).join('<br>'));
    }
  };

  V.pemusatan = {
    kontrol: [geser('a', 'Data 1', 1, 10, 4), geser('b', 'Data 2', 1, 10, 6), geser('c', 'Data 3', 1, 10, 6), geser('d', 'Data 4', 1, 10, 7), geser('e', 'Data 5', 1, 10, 9)],
    gambar({ a, b, c, d, e }) {
      const v = [a, b, c, d, e], urut = v.slice().sort((x, y) => x - y), x = n => 20 + (n - 1) * 31;
      const mean = v.reduce((p1, q) => p1 + q, 0) / 5, median = urut[2];
      const hitung = urut.reduce((m, n) => m.set(n, (m.get(n) || 0) + 1), new Map()), maks = Math.max(...hitung.values());
      const modus = maks === 1 ? 'tidak ada' : [...hitung].filter(([, f]) => f === maks).map(([n]) => n).join(' dan ');
      let s = garis(10, 110, 310, 110);
      for (let i = 1; i <= 10; i++) s += teks(x(i), 126, i, 'kecil');
      const tumpuk = new Map();
      for (const n of urut) { const k = tumpuk.get(n) || 0; tumpuk.set(n, k + 1); s += bulat(x(n), 98 - k * 18, 8, 'isi-aksen'); }
      s += `<path class="titik" d="M${n2(x(mean))} 132 l-9 14 h18 z"/>` + teks(x(mean), 160, 'mean', 'kecil');
      return svg(320, 165, s, 'Diagram titik') +
        ket(`Urut: ${urut.join(', ')}. Mean <b>${fmt(n2(mean))}</b>, median <b>${median}</b>, modus <b>${modus}</b>, jangkauan <b>${urut[4] - urut[0]}</b>.`);
    }
  };

  V.peluang = {
    kontrol: [geser('n', 'Banyak lemparan dadu', 10, 1000, 30, 10), { id: 'u', label: 'Lempar lagi', tombol: true, val: 1 }],
    gambar({ n, u }) {
      const r = TKA.rng(u * 7919 + n), f = [0, 0, 0, 0, 0, 0];
      for (let i = 0; i < n; i++) f[r.int(0, 5)]++;
      const maks = Math.max(...f);
      let s = garis(10, 130, 310, 130);
      f.forEach((c, i) => {
        const h = c / maks * 105;
        s += kotak(18 + i * 49, 130 - h, 36, h, 'bidang garis') + teks(36 + i * 49, 124 - h, c, 'kecil') + teks(36 + i * 49, 147, `⚀⚁⚂⚃⚄⚅`[i], 'besar');
      });
      const ideal = 130 - (n / 6) / maks * 105;
      s += garis(10, ideal, 310, ideal, 'putus');
      return svg(320, 155, s, 'Frekuensi hasil lemparan dadu') +
        ket(`Frekuensi relatif angka 6: ${f[5]} : ${n} = <b>${fmt(Math.round(f[5] / n * 1000) / 1000)}</b>. Peluang teoretis ${fr(1, 6)} ≈ 0,167 (garis putus-putus). Makin banyak lemparan, makin dekat.`);
    }
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
