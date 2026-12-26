/* Generator soal elemen Aljabar. */
(function (root) {
  const TKA = root.TKA;
  const { fmt, fr, suku, sup, rp, satuan } = TKA.h;
  const X2 = 'x<sup>2</sup>';
  const nol = (r, lo, hi) => { let v; do { v = r.int(lo, hi); } while (v === 0); return v; };
  const lin = (a, b) => suku([[a, 'x'], [b, '']]);
  const xy = (a, b) => suku([[a, 'x'], [b, 'y']]);
  const kuad = (a, b, c) => suku([[a, X2], [b, 'x'], [c, '']]);
  const kurung = k => `(x ${k < 0 ? '−' : '+'} ${Math.abs(k)})`;
  const faktor = (u, v) => [u, v].sort((a, b) => a - b).map(kurung).join('');
  const x_ = v => `x = ${fmt(v)}`;
  const balik = { '&gt;': '&lt;', '&lt;': '&gt;', '≥': '≤', '≤': '≥' };

  /* ---------- a1 ---------- */
  TKA.gen.a1 = {
    1: [
      r => {
        let a, b, c, d;
        do { a = nol(r, -9, 9); b = nol(r, -9, 9); c = nol(r, -9, 9); d = nol(r, -9, 9); } while (a + c === 0 || b + d === 0);
        return { q: `Bentuk sederhana dari ${xy(a, b)} ${c < 0 ? '−' : '+'} ${suku([[Math.abs(c), 'x']])} ${d < 0 ? '−' : '+'} ${suku([[Math.abs(d), 'y']])} adalah ....`,
          a: xy(a + c, b + d),
          w: [xy(a - c, b + d), xy(a + c, b - d), xy(a + b, c + d), suku([[a + b + c + d, 'xy']]), xy(a + c + 1, b + d), xy(a + c, b + d - 1)],
          s: [`Gabungkan suku sejenis: koefisien x = ${fmt(a)} + (${fmt(c)}) = ${fmt(a + c)}.`, `Koefisien y = ${fmt(b)} + (${fmt(d)}) = ${fmt(b + d)}.`, `Hasil: ${xy(a + c, b + d)}.`] };
      },
      r => {
        const k = r.pick([-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7]), a = r.int(2, 8), b = nol(r, -9, 9);
        return { q: `Hasil dari ${fmt(k)}(${lin(a, b)}) adalah ....`, a: lin(k * a, k * b),
          w: [lin(k * a, b), lin(k + a, k + b), lin(k * a, -k * b), lin(a, k * b), lin(-k * a, k * b)],
          s: [`Kalikan ${fmt(k)} ke setiap suku di dalam kurung (sifat distributif).`, `Hasil: ${lin(k * a, k * b)}.`] };
      }
    ],
    2: [
      r => {
        let a, b;
        do { a = nol(r, -9, 9); b = nol(r, -9, 9); } while (a + b === 0);
        return { q: `Hasil dari ${kurung(a)}${kurung(b)} adalah ....`, a: kuad(1, a + b, a * b),
          w: [kuad(1, a * b, a + b), kuad(1, 0, a * b), kuad(1, a + b, -a * b), kuad(1, a - b, a * b), kuad(1, -(a + b), a * b)],
          s: [`Kalikan tiap suku: x·x + x·(${fmt(b)}) + (${fmt(a)})·x + (${fmt(a)})(${fmt(b)}).`, `Gabungkan: ${kuad(1, a + b, a * b)}.`] };
      },
      r => {
        let a, c;
        do { a = r.int(2, 9); c = r.int(2, 9); } while (a === c);
        const b = nol(r, -9, 9), d = nol(r, -9, 9);
        return { q: `Hasil dari (${lin(a, b)}) − (${lin(c, d)}) adalah ....`, a: lin(a - c, b - d),
          w: [lin(a - c, b + d), lin(a + c, b + d), lin(a + c, b - d), lin(c - a, d - b), lin(a - c, b - d + 1)],
          s: [`Tanda minus membalik semua tanda di kurung kedua.`, `(${fmt(a)} − ${fmt(c)})x + (${fmt(b)} − (${fmt(d)})) = ${lin(a - c, b - d)}.`] };
      }
    ],
    3: [
      r => {
        let a, b;
        do { a = nol(r, -9, 9); b = nol(r, -9, 9); } while (a + b === 0);
        return { q: `Bentuk faktor dari ${kuad(1, a + b, a * b)} adalah ....`, a: faktor(a, b),
          w: [faktor(-a, -b), faktor(a, -b), faktor(-a, b), faktor(1, a * b), faktor(a + 1, b - 1), faktor(a - 1, b + 1)],
          s: [`Cari dua bilangan yang hasil kalinya ${fmt(a * b)} dan jumlahnya ${fmt(a + b)}.`, `Bilangannya ${fmt(a)} dan ${fmt(b)}.`, `Faktornya ${faktor(a, b)}.`] };
      },
      r => {
        const d = r.int(2, 8), s = d + r.int(3, 12);
        return { q: `Diketahui x + y = ${s} dan x − y = ${d}. Nilai ${sup('x', 2)} − ${sup('y', 2)} adalah ....`, a: s * d,
          w: [s + d, s * s - d * d, s * s, s - d, s * d + d],
          s: [`${sup('x', 2)} − ${sup('y', 2)} = (x + y)(x − y).`, `= ${s} × ${d} = ${s * d}.`] };
      },
      r => {
        const a = r.int(2, 4), c = r.int(2, 4), b = r.int(1, 6), d = r.int(1, 6);
        const p = a * c, m = b * c - a * d, k = -b * d;
        return { q: `Hasil dari (${lin(a, b)})(${lin(c, -d)}) adalah ....`, a: kuad(p, m, k),
          w: [kuad(p, b * c + a * d, k), kuad(p, 0, k), kuad(p, m, -k), kuad(a + c, m, k), kuad(p, b - d, k), kuad(p, m, b - d)],
          s: [`Kalikan: ${fmt(a)}x·${fmt(c)}x, ${fmt(a)}x·(−${d}), ${b}·${fmt(c)}x, dan ${b}·(−${d}).`, `Gabungkan suku x: ${fmt(b * c)}x − ${fmt(a * d)}x.`, `Hasil: ${kuad(p, m, k)}.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(3, 7), b = r.int(2, 9);
        return { q: 'Perhatikan operasi bentuk aljabar berikut.',
          benar: [
            [`${a}(x + ${b}) = ${a}x + ${a * b}`, 'Sifat distributif.'],
            [`(x + ${b})<sup>2</sup> = ${kuad(1, 2 * b, b * b)}`, 'Kuadrat suku dua punya suku tengah 2ab.'],
            [`${a}x + ${b}x = ${a + b}x`, 'Suku sejenis dijumlahkan koefisiennya.'],
            [`x × x = ${X2}`, 'Perkalian variabel sama menjadi pangkat.']
          ],
          salah: [
            [`${a}(x + ${b}) = ${a}x + ${b}`, `${b} juga harus dikali ${a}.`],
            [`(x + ${b})<sup>2</sup> = ${kuad(1, 0, b * b)}`, `Suku tengah ${2 * b}x hilang.`],
            [`${a}x + ${b}x = ${a + b}${X2}`, 'Pangkat tidak berubah saat menjumlahkan.'],
            ['x × x = 2x', `x × x = ${X2}; yang 2x adalah x + x.`]
          ] };
      }
    ]
  };

  /* ---------- a2 ---------- */
  TKA.gen.a2 = {
    1: [
      r => {
        const a = r.int(2, 9), x = r.int(-9, 12), b = nol(r, -20, 20), c = a * x + b;
        return { q: `Penyelesaian dari ${lin(a, b)} = ${fmt(c)} adalah ....`, a: x, f: x_,
          w: [(c + b) / a, c - b, -x, x + 1, x - 1],
          s: [`Pindahkan ${fmt(b)} ke ruas kanan: ${fmt(a)}x = ${fmt(c)} − (${fmt(b)}) = ${fmt(a * x)}.`, `Bagi dengan ${a}: x = ${fmt(x)}.`] };
      },
      r => {
        const a = r.int(2, 8), k = r.int(2, 12), b = nol(r, -15, 15), c = a * k + b, t = r.pick(Object.keys(balik));
        const jadi = (tanda, v) => `x ${tanda} ${fmt(v)}`;
        return { q: `Penyelesaian dari ${lin(a, b)} ${t} ${fmt(c)} adalah ....`, a: jadi(t, k),
          w: [jadi(balik[t], k), jadi(t, c - b), jadi(balik[t], -k), jadi(t, k + 2), jadi(t, k - 1)],
          s: [`${fmt(a)}x ${t} ${fmt(c)} − (${fmt(b)}) = ${fmt(a * k)}.`, `Bagi dengan ${a} (positif, tanda tetap): x ${t} ${k}.`] };
      }
    ],
    2: [
      r => {
        let a, c;
        do { a = r.int(3, 9); c = r.int(1, 8); } while (a === c);
        const x = r.int(-6, 10), b = nol(r, -15, 15), d = a * x + b - c * x;
        return { q: `Nilai x yang memenuhi ${lin(a, b)} = ${lin(c, d)} adalah ....`, a: x, f: x_,
          w: [-x, x + 2, x - 1, (d - b) / (a + c), x + 1],
          s: [`Kumpulkan x di kiri: ${fmt(a)}x − ${fmt(c)}x = ${fmt(d)} − (${fmt(b)}).`, `${fmt(a - c)}x = ${fmt(d - b)}, sehingga x = ${fmt(x)}.`] };
      },
      r => {
        const b = r.int(2, 6), c = r.int(3, 9), a = r.int(1, b * c - 1);
        return { q: `Jika ${fr(`x + ${a}`, b)} = ${c}, maka nilai x adalah ....`, a: b * c - a, f: x_,
          w: [b * c + a, (c - a) * b, c - a, b + c - a, b * c - a + 1],
          s: [`Kalikan kedua ruas dengan ${b}: x + ${a} = ${b * c}.`, `x = ${b * c} − ${a} = ${b * c - a}.`] };
      },
      r => {
        const a = r.int(2, 7), k = nol(r, -8, 8), b = nol(r, -12, 12), c = b - a * k;
        const jadi = (t, v) => `x ${t} ${fmt(v)}`;
        return { q: `Penyelesaian dari ${lin(-a, b)} &lt; ${fmt(c)} adalah ....`, a: jadi('&gt;', k),
          w: [jadi('&lt;', k), jadi('&gt;', -k), jadi('&lt;', -k), jadi('&gt;', k + 1)],
          s: [`−${a}x &lt; ${fmt(c)} − (${fmt(b)}) = ${fmt(c - b)}.`, `Bagi dengan −${a}: karena negatif, tanda dibalik.`, `x &gt; ${fmt(k)}.`] };
      }
    ],
    3: [
      r => {
        const p = r.int(2, 6) * 1000, n = r.int(4, 12), B = r.int(8, 20) * 1000, sisa = r.int(1, p / 1000 - 1) * 1000;
        const M = B + n * p + sisa;
        return { q: `Dina membawa ${rp(M)}. Ia membeli 1 buku seharga ${rp(B)} dan beberapa pulpen seharga ${rp(p)} per buah. Banyak pulpen paling banyak yang dapat dibeli adalah ....`,
          a: n, w: [n + 1, Math.floor(M / p), n - 1, n + 2],
          s: [`Model: ${fmt(B)} + ${fmt(p)}x ≤ ${fmt(M)}.`, `${fmt(p)}x ≤ ${fmt(M - B)}, sehingga x ≤ ${fmt(Math.round((M - B) / p * 100) / 100)}.`, `Banyak pulpen harus bilangan cacah, jadi paling banyak ${n}.`] };
      },
      r => {
        const l = r.int(5, 15), k = r.int(2, 9), K = 2 * (2 * l + k), a = l * (l + k);
        return { q: `Panjang sebuah persegi panjang ${k} cm lebih dari lebarnya. Jika kelilingnya ${K} cm, luasnya adalah ....`,
          a, f: satuan('cm²'), w: [l * l, (l + k) * (l + k), K * k, a + l, a - k],
          s: [`Misal lebar = x, panjang = x + ${k}.`, `2(x + x + ${k}) = ${K}, sehingga x = ${l}.`, `Luas = ${l + k} × ${l} = ${a} cm².`] };
      },
      r => {
        const m = r.int(5, 40) * 2 + 1, S = 3 * m + 6;
        return { q: `Jumlah tiga bilangan ganjil berurutan adalah ${S}. Bilangan terbesar di antaranya adalah ....`,
          a: m + 4, w: [m, m + 2, m + 6, m + 8],
          s: [`Misal bilangannya n, n + 2, n + 4.`, `3n + 6 = ${S}, sehingga n = ${m}.`, `Bilangan terbesar = ${m + 4}.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(2, 5), k = r.int(2, 8), b = r.int(1, 9), c = a * k + b;
        return { q: `Perhatikan persamaan dan pertidaksamaan yang memuat ${lin(a, b)}.`,
          benar: [
            [`Penyelesaian ${lin(a, b)} = ${c} adalah x = ${k}.`, `${a} × ${k} + ${b} = ${c}.`],
            [`x = ${k} memenuhi ${lin(a, b)} ≥ ${c}.`, `Nilainya tepat ${c}, dan ≥ membolehkan sama.`],
            ['Jika kedua ruas pertidaksamaan dikali bilangan negatif, tandanya dibalik.', 'Aturan dasar pertidaksamaan.'],
            [`−x &lt; ${b} setara dengan x &gt; −${b}.`, 'Dikali −1, tanda dibalik.']
          ],
          salah: [
            [`Penyelesaian ${lin(a, b)} = ${c} adalah x = ${k + 1}.`, `Jika x = ${k + 1}, nilainya ${a * (k + 1) + b}.`],
            [`x = ${k} memenuhi ${lin(a, b)} &gt; ${c}.`, `Nilainya sama dengan ${c}, tidak lebih besar.`],
            ['Jika kedua ruas pertidaksamaan dikali bilangan negatif, tandanya tetap.', 'Tandanya harus dibalik.'],
            [`−x &lt; ${b} setara dengan x &lt; −${b}.`, 'Tanda harus dibalik menjadi &gt;.']
          ] };
      }
    ]
  };

  /* ---------- a3 ---------- */
  TKA.gen.a3 = {
    1: [
      r => {
        const y = r.int(3, 30), x = y + r.int(2, 25), s = x + y, d = x - y;
        return { q: `Jumlah dua bilangan adalah ${s} dan selisihnya ${d}. Bilangan yang lebih besar adalah ....`,
          a: x, w: [y, s - d, s + d, x + 1],
          s: [`x + y = ${s} dan x − y = ${d}.`, `Jumlahkan kedua persamaan: 2x = ${s + d}, sehingga x = ${x}.`] };
      },
      r => {
        const k = r.int(2, 6), x = r.int(3, 12), s = x + k * x;
        return { q: `Diketahui y = ${k}x dan x + y = ${s}. Nilai x adalah ....`,
          a: x, w: [k * x, s / k, s - k, x + 2],
          s: [`Substitusikan y: x + ${k}x = ${s}.`, `${k + 1}x = ${s}, sehingga x = ${x}.`] };
      }
    ],
    2: [
      r => sistem(r, (x, y) => ({ tanya: 'x + y', a: x + y, w: [x - y, x * y, x, y, x + y + 2, x + y - 1] })),
      r => {
        const p = r.int(2, 5), q = r.int(2, 5);
        return sistem(r, (x, y) => ({ tanya: xy(p, q), a: p * x + q * y, w: [p * y + q * x, p * x - q * y, x + y, p * x + q * y + p, p * x + q * y - q] }));
      }
    ],
    3: [
      r => {
        const D = r.int(5, 9) * 5000, A = r.int(2, D / 5000 - 1) * 5000, m = r.int(3, 6), n = r.int(3, 6);
        const t = m * D + n * A;
        return { q: `Harga tiket 2 dewasa dan 3 anak ${rp(2 * D + 3 * A)}. Harga tiket 1 dewasa dan 2 anak ${rp(D + 2 * A)}. Harga tiket ${m} dewasa dan ${n} anak adalah ....`,
          a: t, f: rp, w: [m * A + n * D, (m + n) * D, t + 5000, t - 5000, t + 10000],
          s: [`2d + 3a = ${fmt(2 * D + 3 * A)} dan d + 2a = ${fmt(D + 2 * A)}.`, `Dari sini d = ${rp(D)} dan a = ${rp(A)}.`, `${m}d + ${n}a = ${rp(t)}.`] };
      },
      r => {
        const ayam = r.int(5, 30), kambing = r.int(4, 20), k = ayam + kambing, kaki = 2 * ayam + 4 * kambing;
        return { q: `Di kandang ada ayam dan kambing sebanyak ${k} ekor. Jumlah seluruh kakinya ${kaki}. Banyak kambing adalah ....`,
          a: kambing, f: satuan('ekor'), w: [ayam, Math.floor(kaki / 4), kambing + 2, kambing - 2],
          s: [`a + k = ${k} dan 2a + 4k = ${kaki}.`, `Kalikan persamaan pertama dengan 2 lalu kurangkan: 2k = ${kaki - 2 * k}.`, `k = ${kambing}.`] };
      },
      r => {
        const motor = r.int(20, 60), mobil = r.int(10, 30), n = motor + mobil, uang = 2000 * motor + 5000 * mobil;
        return { q: `Tarif parkir motor Rp2.000 dan mobil Rp5.000. Dari ${n} kendaraan diperoleh ${rp(uang)}. Banyak mobil yang parkir adalah ....`,
          a: mobil, f: satuan('mobil'), w: [motor, mobil + 5, mobil - 5, Math.floor(uang / 5000)],
          s: [`m + c = ${n} dan 2.000m + 5.000c = ${fmt(uang)}.`, `${fmt(uang)} − 2.000 × ${n} = 3.000c.`, `c = ${mobil}.`] };
      }
    ],
    s: [
      r => {
        const y = r.int(2, 9), x = y + r.int(1, 8);
        return { q: `Diketahui sistem persamaan x + y = ${x + y} dan x − y = ${x - y}.`,
          benar: [
            [`Nilai x adalah ${x}.`, `2x = ${2 * x}.`],
            [`Nilai y adalah ${y}.`, `y = ${x + y} − ${x}.`],
            [`Nilai x × y adalah ${x * y}.`, `${x} × ${y} = ${x * y}.`],
            [`Nilai 2x + y adalah ${2 * x + y}.`, `2 × ${x} + ${y}.`]
          ],
          salah: [
            [`Nilai x adalah ${y}.`, `x = ${x}.`],
            [`Nilai y adalah ${x}.`, `y = ${y}.`],
            [`Nilai x × y adalah ${x * y + x}.`, `x × y = ${x * y}.`],
            [`Nilai 2x + y adalah ${x + 2 * y}.`, `Itu nilai x + 2y.`]
          ] };
      }
    ]
  };

  function sistem(r, tanya) {
    let a, b, c, d;
    do { a = r.int(1, 5); b = r.int(1, 5); c = r.int(1, 5); d = r.int(1, 5); } while (a * d === b * c);
    const x = r.int(2, 9), y = r.int(1, 9), e = a * x + b * y, f = c * x - d * y;
    const t = tanya(x, y);
    return { q: `Diketahui ${xy(a, b)} = ${fmt(e)} dan ${xy(c, -d)} = ${fmt(f)}. Nilai ${t.tanya} adalah ....`,
      a: t.a, w: t.w,
      s: [`Eliminasi salah satu variabel (samakan koefisiennya) atau pakai substitusi.`, `Diperoleh x = ${x} dan y = ${y}.`, `Jadi ${t.tanya} = ${fmt(t.a)}.`] };
  }

  /* ---------- a4 ---------- */
  TKA.gen.a4 = {
    1: [
      r => {
        const a = nol(r, -6, 9), b = nol(r, -12, 12), k = r.int(2, 8), h = a * k + b;
        return { q: `Diketahui f(x) = ${lin(a, b)}. Nilai f(${k}) adalah ....`, a: h,
          w: [a + k + b, a * (k + b), a * k - b, a + b * k, h + a],
          s: [`Ganti x dengan ${k}: f(${k}) = ${fmt(a)} × ${k} + (${fmt(b)}).`, `= ${fmt(h)}.`] };
      },
      r => {
        const [p, q, s] = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
        const h = (...ps) => `{${ps.map(([x, y]) => `(${x}, ${y})`).join(', ')}}`;
        return { q: 'Himpunan pasangan berurutan berikut yang merupakan fungsi adalah ....', a: h([1, p], [2, q], [3, s]),
          w: [h([1, p], [1, q], [3, s]), h([2, p], [3, q], [2, s]), h([3, p], [3, q], [3, s])],
          s: ['Fungsi: setiap anggota domain (angka pertama) hanya punya satu pasangan.', 'Pilihan yang benar tidak mengulang angka pertama.'] };
      },
      r => {
        const a = r.int(2, 6), b = nol(r, -8, 8), D = [-1, 0, 1, 2];
        const hp = arr => `{${arr.map(fmt).join(', ')}}`;
        const R = D.map(x => a * x + b);
        return { q: `Fungsi f(x) = ${lin(a, b)} memiliki domain ${hp(D)}. Range fungsi itu adalah ....`, a: hp(R),
          w: [hp(R.map(v => v + 1)), hp(D.map(x => a * x - b)), hp(D.map(x => x + b)), hp(R.map(v => v - a))],
          s: [`Hitung f untuk tiap anggota domain: ${D.map((x, i) => `f(${fmt(x)}) = ${fmt(R[i])}`).join(', ')}.`, `Range = ${hp(R)}.`] };
      }
    ],
    2: [
      r => {
        const a = r.int(2, 8), b = nol(r, -12, 12), k = r.int(2, 12), v = a * k + b;
        return { q: `Diketahui f(x) = ${lin(a, b)}. Jika f(k) = ${fmt(v)}, nilai k adalah ....`, a: k,
          w: [a * v + b, (v + b) / a, k + 1, k - 1, k + 2],
          s: [`${fmt(a)}k + (${fmt(b)}) = ${fmt(v)}.`, `${fmt(a)}k = ${fmt(a * k)}, sehingga k = ${k}.`] };
      },
      r => {
        const a = nol(r, -7, 8), b = nol(r, -10, 10), p = r.int(2, 6), m = a * p + b;
        return { q: `Fungsi f(x) = ax ${b < 0 ? '−' : '+'} ${Math.abs(b)} dan f(${p}) = ${fmt(m)}. Nilai a adalah ....`, a,
          w: [(m + b) / p, -a, a + 1, a - 1, m - b],
          s: [`a × ${p} + (${fmt(b)}) = ${fmt(m)}.`, `a × ${p} = ${fmt(a * p)}, sehingga a = ${fmt(a)}.`] };
      }
    ],
    3: [
      r => {
        const a = nol(r, -5, 7), b = nol(r, -9, 9), p = r.int(1, 3), q = p + r.int(2, 4), k = q + r.int(3, 8);
        const f = x => a * x + b, h = f(k);
        return { q: `Fungsi f(x) = ax + b dengan f(${p}) = ${fmt(f(p))} dan f(${q}) = ${fmt(f(q))}. Nilai f(${k}) adalah ....`, a: h,
          w: [f(k) + a, f(k) - a, f(p) + f(q), a * k - b, -h],
          s: [`a = (${fmt(f(q))} − (${fmt(f(p))})) : (${q} − ${p}) = ${fmt(a)}.`, `b = ${fmt(f(p))} − ${fmt(a)} × ${p} = ${fmt(b)}.`, `f(${k}) = ${fmt(h)}.`] };
      },
      r => {
        const awal = r.int(5, 10) * 1000, per = r.int(3, 7) * 1000, d1 = r.int(2, 4), d2 = d1 + r.int(2, 4), d3 = d2 + r.int(3, 8);
        const c = d => awal + per * d;
        return { q: `Ongkos ojek terdiri dari tarif awal dan tarif per km. Jarak ${d1} km dikenai ${rp(c(d1))} dan ${d2} km dikenai ${rp(c(d2))}. Ongkos untuk ${d3} km adalah ....`,
          a: c(d3), f: rp, w: [per * d3, c(d3) + per, c(d3) - per, c(d1) + c(d2), awal * d3],
          s: [`Tarif per km = (${fmt(c(d2))} − ${fmt(c(d1))}) : (${d2} − ${d1}) = ${rp(per)}.`, `Tarif awal = ${rp(c(d1))} − ${d1} × ${rp(per)} = ${rp(awal)}.`, `Ongkos ${d3} km = ${rp(awal)} + ${d3} × ${rp(per)} = ${rp(c(d3))}.`] };
      },
      r => {
        const a = r.int(2, 7), b = nol(r, -9, 9), p = r.int(1, 3), q = p + r.int(2, 4);
        const f = x => a * x + b;
        return { q: `Fungsi f(x) = ax + b dengan f(${p}) = ${fmt(f(p))} dan f(${q}) = ${fmt(f(q))}. Nilai a + b adalah ....`, a: a + b,
          w: [a - b, b - a, a * b, f(p) + f(q), a + b + 2],
          s: [`Selisih persamaan: ${q - p}a = ${fmt(f(q) - f(p))}, sehingga a = ${a}.`, `b = ${fmt(b)}. Jadi a + b = ${fmt(a + b)}.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(2, 6), b = a + r.int(1, 6), k = r.int(2, 7);
        return { q: `Diketahui f(x) = ${lin(a, b)}.`,
          benar: [
            [`f(0) = ${b}`, `${a} × 0 + ${b} = ${b}.`],
            [`f(${k}) = ${a * k + b}`, `${a} × ${k} + ${b}.`],
            [`Jika f(x) = ${a * (k + 1) + b}, maka x = ${k + 1}.`, `${a} × ${k + 1} + ${b} = ${a * (k + 1) + b}.`],
            ['Pada fungsi, setiap anggota domain punya tepat satu pasangan.', 'Itu definisi fungsi.']
          ],
          salah: [
            [`f(0) = ${a}`, `f(0) = ${b}.`],
            [`f(${k}) = ${a * k - b}`, `f(${k}) = ${a * k + b}.`],
            [`Jika f(x) = ${a * (k + 1) + b}, maka x = ${k + 3}.`, `x = ${k + 1}.`],
            ['Pada fungsi, satu anggota domain boleh punya dua pasangan.', 'Tidak boleh.']
          ] };
      }
    ]
  };

  /* ---------- a5 ---------- */
  const deret = (a, b, n = 4) => Array.from({ length: n }, (_, i) => fmt(a + i * b)).join(', ');
  TKA.gen.a5 = {
    1: [
      r => {
        const a = r.int(2, 15), b = r.int(2, 9), h = a + 4 * b;
        return { q: `Suku berikutnya dari barisan ${deret(a, b)}, ... adalah ....`, a: h,
          w: [h + b, h + 1, h - 1, a + 3 * b + a],
          s: [`Selisih antarsuku tetap, yaitu ${b}.`, `Suku berikutnya = ${a + 3 * b} + ${b} = ${h}.`] };
      },
      r => {
        const a = r.int(2, 15), b = r.int(3, 9), n = r.int(10, 30), h = a + (n - 1) * b;
        return { q: `Suku ke-${n} dari barisan ${deret(a, b)}, ... adalah ....`, a: h,
          w: [a + n * b, a + (n - 2) * b, n * b, a * n + b],
          s: [`a = ${a}, b = ${b}.`, `U<sub>n</sub> = a + (n − 1)b = ${a} + ${n - 1} × ${b} = ${h}.`] };
      }
    ],
    2: [
      r => {
        const a = r.int(2, 12), b = r.int(2, 8), n = r.int(5, 10) * 2, h = n / 2 * (2 * a + (n - 1) * b);
        return { q: `Jumlah ${n} suku pertama deret ${[0, 1, 2].map(i => a + i * b).join(' + ')} + ... adalah ....`, a: h,
          w: [a + (n - 1) * b, n * (2 * a + (n - 1) * b), n / 2 * (a + (n - 1) * b), h + n, h - b],
          s: [`a = ${a}, b = ${b}, n = ${n}.`, `S<sub>n</sub> = ${fr('n', 2)} × (2a + (n − 1)b).`, `= ${n / 2} × (${2 * a} + ${(n - 1) * b}) = ${fmt(h)}.`] };
      },
      r => {
        const a = r.int(2, 5), q = r.pick([2, 3]), n = r.int(5, 7), h = a * q ** (n - 1);
        return { q: `Suku ke-${n} dari barisan geometri ${a}, ${a * q}, ${a * q * q}, ... adalah ....`, a: h,
          w: [a * q ** n, a * q * (n - 1), a + (n - 1) * q, a * q ** (n - 2)],
          s: [`Rasio r = ${a * q} : ${a} = ${q}.`, `U<sub>n</sub> = a × r<sup>n−1</sup> = ${a} × ${q}<sup>${n - 1}</sup> = ${fmt(h)}.`] };
      }
    ],
    3: [
      r => {
        const a = r.int(2, 20), b = r.int(2, 9), p = r.int(2, 4), q = p + r.int(3, 5), k = r.int(15, 25);
        const U = n => a + (n - 1) * b;
        return { q: `Suku ke-${p} barisan aritmetika adalah ${U(p)} dan suku ke-${q} adalah ${U(q)}. Suku ke-${k} adalah ....`, a: U(k),
          w: [U(k + 1), U(k - 1), U(p) + U(q), k * b],
          s: [`b = (${U(q)} − ${U(p)}) : (${q} − ${p}) = ${b}.`, `a = ${U(p)} − ${p - 1} × ${b} = ${a}.`, `U<sub>${k}</sub> = ${a} + ${k - 1} × ${b} = ${U(k)}.`] };
      },
      r => {
        const a = r.int(10, 20), b = r.int(2, 5), n = r.int(5, 8) * 2, h = n / 2 * (2 * a + (n - 1) * b);
        return { q: `Aula memiliki ${n} baris kursi. Baris pertama berisi ${a} kursi dan setiap baris berikutnya ${b} kursi lebih banyak. Jumlah seluruh kursi adalah ....`,
          a: h, f: satuan('kursi'), w: [a + (n - 1) * b, n * a, h + n * b, h - n, n * (a + (n - 1) * b)],
          s: [`Ini deret aritmetika dengan a = ${a}, b = ${b}, n = ${n}.`, `S<sub>${n}</sub> = ${n / 2} × (${2 * a} + ${n - 1} × ${b}) = ${fmt(h)}.`] };
      },
      r => {
        const a = r.int(3, 20) * 5, m = r.pick([10, 15, 20, 30]), k = r.int(4, 6), h = a * 2 ** k;
        return { q: `Bakteri membelah menjadi 2 setiap ${m} menit. Jika mula-mula ada ${a} bakteri, banyak bakteri setelah ${m * k} menit adalah ....`,
          a: h, w: [a * 2 * k, a * 2 ** (k - 1), a * 2 ** (k + 1), a + 2 ** k],
          s: [`Banyak pembelahan = ${m * k} : ${m} = ${k} kali.`, `Jumlah = ${a} × 2<sup>${k}</sup> = ${fmt(h)}.`] };
      }
    ],
    s: [
      r => {
        const b = r.int(2, 8), a = b + r.int(1, 9);
        return { q: `Diketahui barisan ${deret(a, b)}, ...`,
          benar: [
            [`Beda barisan itu adalah ${b}.`, `${a + b} − ${a} = ${b}.`],
            [`Suku ke-6 adalah ${a + 5 * b}.`, 'U6 = a + 5b.'],
            [`Rumus suku ke-n adalah ${a} + (n − 1) × ${b}.`, 'Rumus barisan aritmetika.'],
            [`Jumlah 3 suku pertama adalah ${3 * a + 3 * b}.`, `${a} + ${a + b} + ${a + 2 * b}.`]
          ],
          salah: [
            [`Beda barisan itu adalah ${a}.`, `Beda = ${b}.`],
            [`Suku ke-6 adalah ${a + 6 * b}.`, `U6 = ${a + 5 * b}.`],
            [`Rumus suku ke-n adalah ${a} + n × ${b}.`, 'Seharusnya (n − 1).'],
            [`Jumlah 3 suku pertama adalah ${3 * a + 2 * b}.`, `Yang benar ${3 * a + 3 * b}.`]
          ] };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
