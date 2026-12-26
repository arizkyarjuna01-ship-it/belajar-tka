/* Generator soal elemen Geometri dan Pengukuran. */
(function (root) {
  const TKA = root.TKA;
  const { fmt, fr, rp, satuan } = TKA.h;
  const nol = (r, lo, hi) => { let v; do { v = r.int(lo, hi); } while (v === 0); return v; };
  const derajat = v => `${fmt(v)}°`;
  const cm = satuan('cm'), cm2 = satuan('cm²'), cm3 = satuan('cm³'), m2 = satuan('m²');

  /* ---------- gambar ---------- */
  const svg = (w, h, isi, label) => `<svg class="fig" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${isi}</svg>`;
  const tulis = (x, y, t, anchor = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anchor}">${t}</text>`;
  const siku = (alas, tegak, miring) => svg(220, 150,
    `<path class="bidang" d="M40 125 L40 25 L190 125 Z"/><path class="garis" fill="none" d="M40 111 h14 v14"/>` +
    tulis(34, 80, tegak, 'end') + tulis(115, 143, alas) + tulis(126, 68, miring, 'start'), 'Segitiga siku-siku');
  const sejajar = (atas, bawah) => svg(240, 150,
    `<path class="garis" fill="none" d="M15 45 H225 M15 110 H225 M80 10 L160 145"/>` +
    tulis(112, 62, atas, 'start') + tulis(140, 102, bawah, 'start'), 'Dua garis sejajar dipotong garis transversal');

  /* ---------- g1 ---------- */
  TKA.gen.g1 = {
    1: [
      r => {
        const a = r.int(25, 155);
        return { q: `Besar pelurus dari sudut ${a}° adalah ....`, a: 180 - a, f: derajat, w: [Math.abs(90 - a), 360 - a, a, 180 - a + 10],
          s: ['Dua sudut berpelurus jumlahnya 180°.', `180° − ${a}° = ${180 - a}°.`] };
      },
      r => {
        const a = r.int(15, 75);
        return { q: `Besar penyiku dari sudut ${a}° adalah ....`, a: 90 - a, f: derajat, w: [180 - a, 360 - a, a, 90 - a + 10],
          s: ['Dua sudut berpenyiku jumlahnya 90°.', `90° − ${a}° = ${90 - a}°.`] };
      },
      r => {
        const a = r.int(30, 80), b = r.int(30, 80), c = 180 - a - b;
        return { q: `Dua sudut sebuah segitiga besarnya ${a}° dan ${b}°. Besar sudut ketiga adalah ....`, a: c, f: derajat,
          w: [a + b, 360 - a - b, c + 10, c - 10],
          s: ['Jumlah sudut segitiga 180°.', `180° − ${a}° − ${b}° = ${c}°.`] };
      }
    ],
    2: [
      r => {
        const x = r.int(8, 25), k = r.int(2, 5), c = r.int(5, 25), m = k * x + c;
        const nama = r.pick(['sehadap', 'dalam berseberangan']);
        return { q: `Dua garis sejajar dipotong garis transversal. Sepasang sudut ${nama} besarnya (${k}x + ${c})° dan ${m}°. Nilai x adalah ....`, a: x,
          w: [(m + c) / k, (180 - m - c) / k, x + 5, x - 3, x + 2],
          s: [`Sudut ${nama} sama besar.`, `${k}x + ${c} = ${m}, sehingga x = ${x}.`] };
      },
      r => {
        const x = r.int(10, 25), a = r.int(4, 6), c = r.int(1, 3), d = r.int(5, 30), b = c * x + d - a * x, v = a * x + b;
        const bentuk = (k, t) => TKA.h.suku([[k, 'x'], [t, '']]);
        return { q: `Dua sudut bertolak belakang besarnya (${bentuk(a, b)})° dan (${bentuk(c, d)})°. Besar sudut tersebut adalah ....`, a: v, f: derajat,
          w: [180 - v, x, v + 10, v - 10, Math.abs(90 - v)],
          s: ['Sudut bertolak belakang sama besar.', `${bentuk(a, b)} = ${bentuk(c, d)}, sehingga x = ${x}.`, `Besar sudut = ${v}°.`] };
      }
    ],
    3: [
      r => {
        let x, A, a, c, b;
        do { x = r.int(10, 30); a = r.int(2, 4); c = r.int(2, 4); b = r.int(5, 30); A = a * x + b; } while (A <= 40 || A >= 140 || A === 90 || 180 - A - c * x === 0);
        const d = 180 - A - c * x, besar = Math.max(A, 180 - A);
        const e1 = TKA.h.suku([[a, 'x'], [b, '']]), e2 = TKA.h.suku([[c, 'x'], [d, '']]);
        return { q: `Garis sejajar dipotong transversal. Sepasang sudut dalam sepihak besarnya (${e1})° dan (${e2})°. Besar sudut yang lebih besar adalah ....`,
          fig: sejajar(`(${e1})°`, `(${e2})°`), a: besar, f: derajat, w: [180 - besar, x, besar + 10, 90, besar - 8],
          s: ['Sudut dalam sepihak jumlahnya 180°.', `(${e1}) + (${e2}) = 180, sehingga x = ${x}.`, `Sudutnya ${A}° dan ${180 - A}°. Yang lebih besar ${besar}°.`] };
      },
      r => {
        const [p, q, s] = r.pick([[2, 3, 4], [1, 2, 3], [3, 4, 5], [2, 3, 7], [4, 5, 6], [1, 4, 5]]);
        const k = 180 / (p + q + s), a = s * k;
        return { q: `Perbandingan besar sudut-sudut sebuah segitiga ${p} : ${q} : ${s}. Besar sudut terbesar adalah ....`, a, f: derajat,
          w: [p * k, q * k, a + k, 360 * s / (p + q + s)],
          s: [`Jumlah bagian = ${p + q + s}, jadi 1 bagian = 180° : ${p + q + s} = ${fmt(k)}°.`, `Sudut terbesar = ${s} × ${fmt(k)}° = ${fmt(a)}°.`] };
      },
      r => {
        const a = r.int(35, 70), b = r.int(40, 75), E = a + b;
        return { q: `Sudut luar sebuah segitiga besarnya ${E}°. Salah satu sudut dalam yang tidak bersisian dengannya ${a}°. Besar sudut dalam tidak bersisian yang lain adalah ....`,
          a: b, f: derajat, w: [180 - E, E, 180 - a, b + 10],
          s: ['Sudut luar = jumlah dua sudut dalam yang tidak bersisian dengannya.', `${E}° − ${a}° = ${b}°.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(25, 75);
        return { q: 'Perhatikan pernyataan tentang sudut berikut.',
          benar: [
            [`Pelurus sudut ${a}° adalah ${180 - a}°.`, 'Berpelurus berjumlah 180°.'],
            [`Penyiku sudut ${a}° adalah ${90 - a}°.`, 'Berpenyiku berjumlah 90°.'],
            ['Sudut yang bertolak belakang sama besar.', 'Sifat dua garis berpotongan.'],
            ['Jumlah sudut dalam segitiga adalah 180°.', 'Sifat segitiga.']
          ],
          salah: [
            [`Pelurus sudut ${a}° adalah ${90 - a}°.`, 'Itu penyikunya.'],
            [`Penyiku sudut ${a}° adalah ${180 - a}°.`, 'Itu pelurusnya.'],
            ['Pada garis sejajar, sudut dalam sepihak selalu sama besar.', 'Jumlahnya 180°, tidak selalu sama.'],
            ['Pada garis sejajar, sudut sehadap berjumlah 180°.', 'Sudut sehadap sama besar.']
          ] };
      }
    ]
  };

  /* ---------- g2 ---------- */
  const TRIPEL = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];
  const tripel = (r, maxK = 4) => { const t = r.pick(TRIPEL), k = r.int(1, maxK); return t.map(v => v * k); };
  TKA.gen.g2 = {
    1: [
      r => {
        const [a, b, c] = tripel(r);
        return { q: `Segitiga siku-siku memiliki sisi siku-siku ${a} cm dan ${b} cm. Panjang sisi miringnya adalah ....`,
          fig: siku(`${b} cm`, `${a} cm`, '?'), a: c, f: cm, w: [a + b, c + 2, c - 1, Math.abs(b - a)],
          s: [`c² = a² + b² = ${a}² + ${b}² = ${fmt(a * a + b * b)}.`, `c = √${fmt(a * a + b * b)} = ${c} cm.`] };
      },
      r => {
        const [a, b, c] = tripel(r);
        return { q: `Segitiga siku-siku memiliki sisi miring ${c} cm dan salah satu sisi siku-siku ${a} cm. Panjang sisi siku-siku lainnya adalah ....`,
          fig: siku('?', `${a} cm`, `${c} cm`), a: b, f: cm, w: [c - a, c + a, b + 2, b - 1],
          s: [`b² = c² − a² = ${c}² − ${a}² = ${fmt(c * c - a * a)}.`, `b = ${b} cm.`] };
      }
    ],
    2: [
      r => {
        const [a, b, c] = tripel(r, 2);
        return { q: `Tangga sepanjang ${c} dm disandarkan ke tembok. Jarak kaki tangga ke tembok ${a} dm. Tinggi ujung atas tangga dari lantai adalah ....`,
          fig: siku(`${a} dm`, '?', `${c} dm`), a: b, f: satuan('dm'), w: [c - a, c + a, b + 2, b - 2],
          s: ['Tembok, lantai, dan tangga membentuk segitiga siku-siku; tangga adalah sisi miring.', `t = √(${c}² − ${a}²) = ${b} dm.`] };
      },
      r => {
        const [a, b, c] = tripel(r, 3);
        return { q: `Sebuah persegi panjang memiliki panjang ${b} cm dan diagonal ${c} cm. Luas persegi panjang itu adalah ....`,
          a: a * b, f: cm2, w: [b * c, a * b / 2, 2 * (a + b), a * c],
          s: [`Lebar = √(${c}² − ${b}²) = ${a} cm.`, `Luas = ${b} × ${a} = ${fmt(a * b)} cm².`] };
      }
    ],
    3: [
      r => {
        const [a, b, c] = tripel(r, 3), u1 = r.int(1, a - 1);
        return { q: `Kapal berlayar ${u1} km ke utara, lalu ${b} km ke timur, lalu ${a - u1} km ke utara lagi. Jarak kapal dari titik awal adalah ....`,
          a: c, f: satuan('km'), w: [a + b, c + 4, b + u1, c - 2],
          s: [`Total ke utara = ${u1} + ${a - u1} = ${a} km, ke timur = ${b} km.`, `Jarak = √(${a}² + ${b}²) = ${c} km.`] };
      },
      r => {
        const [a, b, c] = tripel(r, 3), p = r.int(5, 15), K = p + (p + b) + a + c;
        return { q: `Trapesium siku-siku memiliki sisi sejajar ${p} cm dan ${p + b} cm serta tinggi ${a} cm. Keliling trapesium itu adalah ....`,
          a: K, f: cm, w: [K - c, K + c - b, p + p + b + a + a, K + 4],
          s: [`Sisi miring = √(${a}² + ${b}²) = ${c} cm (selisih sisi sejajar = ${b} cm).`, `Keliling = ${p} + ${p + b} + ${a} + ${c} = ${K} cm.`] };
      },
      r => {
        const q = r.pick([[1, 2, 2, 3], [2, 3, 6, 7], [3, 4, 12, 13], [4, 4, 7, 9], [2, 6, 9, 11]]), k = r.int(1, 3);
        const [p, l, t, d] = q.map(v => v * k);
        return { q: `Balok berukuran ${p} cm × ${l} cm × ${t} cm. Panjang diagonal ruangnya adalah ....`, a: d, f: cm,
          w: [p + l + t, d + 2, d - 1, Math.max(p, l, t)],
          s: [`d² = p² + l² + t² = ${p * p} + ${l * l} + ${t * t} = ${d * d}.`, `d = ${d} cm.`] };
      }
    ],
    s: [
      r => {
        const [a, b, c] = tripel(r, 3);
        return { q: `Perhatikan segitiga dengan sisi ${a} cm, ${b} cm, dan ${c} cm.`,
          fig: siku(`${b} cm`, `${a} cm`, `${c} cm`),
          benar: [
            ['Segitiga tersebut siku-siku.', `${a}² + ${b}² = ${c}².`],
            [`Berlaku ${c}² = ${a}² + ${b}².`, 'Teorema Pythagoras.'],
            [`Segitiga bersisi ${2 * a}, ${2 * b}, ${2 * c} juga siku-siku.`, 'Kelipatan tripel Pythagoras tetap tripel.'],
            [`Berlaku ${a} = √(${c}² − ${b}²).`, 'Bentuk lain rumus Pythagoras.']
          ],
          salah: [
            [`Segitiga bersisi ${a}, ${b}, ${c + 1} juga siku-siku.`, `${a}² + ${b}² ≠ ${c + 1}².`],
            [`Berlaku ${c} = ${a} + ${b}.`, 'Yang dijumlahkan adalah kuadratnya.'],
            [`Berlaku ${a} = ${c} − ${b}.`, 'Harus lewat selisih kuadrat lalu diakarkan.'],
            [`Berlaku ${a} = √(${c}² + ${b}²).`, 'Untuk sisi siku-siku, kuadratnya dikurangkan.']
          ] };
      }
    ]
  };

  /* ---------- g3 ---------- */
  TKA.gen.g3 = {
    1: [
      r => {
        const w = r.int(2, 8), h = w + r.int(1, 5), k = r.int(2, 5);
        return { q: `Foto berukuran lebar ${w} cm dan tinggi ${h} cm diperbesar sebangun. Jika lebar hasil perbesaran ${w * k} cm, tingginya adalah ....`,
          a: h * k, f: cm, w: [h + w * k - w, w * k + 1, h * k + k, h * k - k],
          s: [`Faktor skala = ${w * k} : ${w} = ${k}.`, `Tinggi = ${h} × ${k} = ${h * k} cm.`] };
      },
      r => {
        const a = r.int(3, 9), b = r.int(3, 9), c = r.int(Math.abs(a - b) + 1, a + b - 1), k = r.int(2, 4), K = a + b + c;
        return { q: `Segitiga A bersisi ${a} cm, ${b} cm, ${c} cm. Segitiga B sebangun dengan A dan sisi yang bersesuaian dengan ${a} cm panjangnya ${a * k} cm. Keliling segitiga B adalah ....`,
          a: K * k, f: cm, w: [K + a * k - a, K, K * k * k, K * k + k],
          s: [`Faktor skala = ${a * k} : ${a} = ${k}.`, `Keliling B = ${k} × keliling A = ${k} × ${K} = ${K * k} cm.`] };
      }
    ],
    2: [
      r => {
        const t = r.pick([1, 1.5, 2]), s = r.pick([2, 3, 4]), k = r.int(3, 8);
        return { q: `Tongkat setinggi ${fmt(t)} m memiliki bayangan ${s} m. Pada saat yang sama bayangan pohon ${s * k} m. Tinggi pohon adalah ....`,
          a: t * k, f: satuan('m'), w: [s * k - s + t, s * k * s / t, t * k + 2, t * k - 1],
          s: [`Sebangun: ${fr('tinggi pohon', s * k)} = ${fr(fmt(t), s)}.`, `Tinggi pohon = ${fmt(t)} × ${k} = ${fmt(t * k)} m.`] };
      },
      r => {
        const a = r.int(2, 6), m = r.int(1, 3), d = r.int(3, 9), b = a * m, BC = d * (m + 1);
        return { q: `Pada segitiga ABC, titik D di AB dan E di AC dengan DE sejajar BC. AD = ${a} cm, DB = ${b} cm, dan DE = ${d} cm. Panjang BC adalah ....`,
          fig: svg(220, 150, `<path class="bidang" d="M110 15 L20 130 L200 130 Z"/><path class="garis" fill="none" d="M70 66 L150 66"/>` +
            tulis(110, 11, 'A') + tulis(14, 144, 'B') + tulis(207, 144, 'C') + tulis(58, 70, 'D') + tulis(162, 70, 'E'), 'Segitiga ABC dengan DE sejajar BC'),
          a: BC, f: cm, w: [d * b / a, d + b, BC + d, BC - 1],
          s: [`Segitiga ADE sebangun dengan ABC.`, `${fr('DE', 'BC')} = ${fr('AD', 'AB')} = ${fr(a, a + b)}.`, `BC = ${d} × ${a + b} : ${a} = ${BC} cm.`] };
      }
    ],
    3: [
      r => {
        const [W, H] = r.pick([[20, 30], [30, 60], [40, 60], [30, 45], [20, 40]]), m = r.int(2, 4);
        const fw = W - 2 * m, fh = fw * H / W, x = H - m - fh;
        return { q: `Sebuah foto ditempel pada karton ${W} cm × ${H} cm (lebar × tinggi). Sisa karton di kiri, kanan, dan atas foto masing-masing ${m} cm. Jika foto dan karton sebangun, sisa karton di bawah foto adalah ....`,
          fig: svg(160, 200, `<rect class="garis bidang" x="30" y="10" width="100" height="170"/><rect class="garis kertas" x="42" y="22" width="76" height="126"/>` +
            tulis(80, 196, `${W} cm`) + tulis(80, 169, 'x = ?') + tulis(36, 95, m) + tulis(124, 95, m) + tulis(80, 19, m), 'Foto di atas karton'),
          a: x, f: cm, w: [m, x + m, x + 1, H - fh, x - 1],
          s: [`Lebar foto = ${W} − 2 × ${m} = ${fw} cm.`, `Tinggi foto = ${fw} × ${H} : ${W} = ${fmt(fh)} cm.`, `Sisa bawah = ${H} − ${m} − ${fmt(fh)} = ${fmt(x)} cm.`] };
      },
      r => {
        const s = r.int(3, 8), k = r.int(2, 4), A = r.int(8, 30);
        return { q: `Dua bangun sebangun memiliki sisi bersesuaian ${s} cm dan ${s * k} cm. Jika luas bangun kecil ${A} cm², luas bangun besar adalah ....`,
          a: A * k * k, f: cm2, w: [A * k, A * k * k * k, A + (s * k - s), A * 2 * k + A],
          s: [`Faktor skala = ${k}.`, `Perbandingan luas = (faktor skala)² = ${k * k}.`, `Luas besar = ${A} × ${k * k} = ${A * k * k} cm².`] };
      }
    ],
    s: [
      () => ({ q: 'Perhatikan pernyataan tentang kekongruenan dan kesebangunan.',
        benar: [
          ['Dua segitiga kongruen jika ketiga pasang sisinya sama panjang.', 'Syarat sisi-sisi-sisi.'],
          ['Dua segitiga kongruen jika dua pasang sisi dan sudut apitnya sama.', 'Syarat sisi-sudut-sisi.'],
          ['Dua segitiga kongruen jika dua pasang sudut dan sisi di antaranya sama.', 'Syarat sudut-sisi-sudut.'],
          ['Dua persegi selalu sebangun.', 'Semua sudut 90° dan perbandingan sisinya sama.'],
          ['Dua lingkaran selalu sebangun.', 'Bentuknya selalu sama.']
        ],
        salah: [
          ['Dua segitiga pasti kongruen jika ketiga sudutnya sama besar.', 'Itu hanya menjamin sebangun.'],
          ['Dua persegi panjang selalu sebangun.', 'Perbandingan panjang dan lebarnya bisa berbeda.'],
          ['Dua segitiga sama kaki selalu sebangun.', 'Besar sudutnya bisa berbeda.'],
          ['Dua bangun yang sebangun pasti kongruen.', 'Ukurannya bisa berbeda.']
        ] })
    ]
  };

  /* ---------- g4 ---------- */
  const RUANG = [['kubus', 6, 12, 8], ['prisma segitiga', 5, 9, 6], ['prisma segilima', 7, 15, 10], ['prisma segienam', 8, 18, 12],
    ['limas segitiga', 4, 6, 4], ['limas segiempat', 5, 8, 5], ['limas segilima', 6, 10, 6], ['limas segienam', 7, 12, 7]];
  const JARING = [['2 lingkaran kongruen dan 1 persegi panjang', 'tabung'], ['1 lingkaran dan 1 juring lingkaran', 'kerucut'],
    ['2 segitiga kongruen dan 3 persegi panjang', 'prisma segitiga'], ['1 persegi dan 4 segitiga kongruen', 'limas segiempat'],
    ['6 persegi kongruen', 'kubus'], ['4 segitiga sama sisi', 'limas segitiga']];
  TKA.gen.g4 = {
    1: [
      r => {
        const [nama, s, u, t] = r.pick(RUANG), [apa, nilai, lain] = r.pick([['sisi', s, [u, t]], ['rusuk', u, [s, t]]]);
        return { q: `Banyak ${apa} pada ${nama} adalah ....`, a: nilai, w: [...lain, nilai + 1, nilai - 1, nilai + 2],
          s: [`${nama[0].toUpperCase() + nama.slice(1)} memiliki ${s} sisi, ${u} rusuk, dan ${t} titik sudut.`] };
      },
      r => {
        const [isi, nama] = r.pick(JARING);
        return { q: `Sebuah jaring-jaring terdiri atas ${isi}. Bangun ruang yang terbentuk adalah ....`, a: nama,
          w: r.shuffle(JARING.map(j => j[1]).filter(n => n !== nama)),
          s: [`Jaring-jaring dengan ${isi} membentuk ${nama}.`] };
      }
    ],
    2: [
      r => {
        const R = 7 * r.int(1, 3), K = 2 * 22 * R / 7;
        return { q: `Jaring-jaring tabung berjari-jari ${R} cm dibuat. Panjang persegi panjang selimutnya (π = ${fr(22, 7)}) adalah ....`,
          a: K, f: cm, w: [K / 2, 22 * R * R / 7, R * 2, K * 2],
          s: ['Panjang selimut = keliling lingkaran alas.', `2 × ${fr(22, 7)} × ${R} = ${K} cm.`] };
      },
      r => {
        const p = r.int(8, 20), l = r.int(4, p - 1), t = r.int(3, 10), L = 2 * (p * l + p * t + l * t);
        return { q: `Luas seluruh jaring-jaring balok berukuran ${p} cm × ${l} cm × ${t} cm adalah ....`,
          a: L, f: cm2, w: [p * l * t, L / 2, 4 * (p + l + t), 6 * p * l, L + p * l],
          s: [`Luas = 2(pl + pt + lt).`, `= 2(${p * l} + ${p * t} + ${l * t}) = ${fmt(L)} cm².`] };
      },
      r => {
        const s = r.int(3, 15);
        return { q: `Luas jaring-jaring sebuah kubus adalah ${fmt(6 * s * s)} cm². Panjang rusuk kubus itu adalah ....`,
          a: s, f: cm, w: [s * s, s * 2, s + 1, s + 2],
          s: [`6 × s² = ${fmt(6 * s * s)}, sehingga s² = ${s * s}.`, `s = ${s} cm.`] };
      }
    ],
    3: [
      r => {
        const [R, S, th] = r.pick([[7, 14, 180], [5, 15, 120], [3, 12, 90], [4, 10, 144], [6, 10, 216], [8, 12, 240], [9, 12, 270]]);
        return { q: `Kerucut memiliki jari-jari alas ${R} cm dan garis pelukis ${S} cm. Besar sudut pusat juring pada jaring-jaringnya adalah ....`,
          a: th, f: derajat, w: [360 - th, th / 2, th + 30, th - 30],
          s: ['Panjang busur juring = keliling alas.', `${fr('θ', '360°')} × 2πs = 2πr, sehingga θ = ${fr('r', 's')} × 360°.`, `θ = ${fr(R, S)} × 360° = ${th}°.`] };
      },
      r => {
        const p = r.int(12, 25), l = r.int(8, 11), t = r.int(3, 8), n = r.int(3, 10);
        const satu = p * l + 2 * p * t + 2 * l * t;
        return { q: `Akan dibuat ${n} kotak tanpa tutup berukuran ${p} cm × ${l} cm × ${t} cm (tinggi ${t} cm). Luas karton minimal yang diperlukan adalah ....`,
          a: n * satu, f: cm2, w: [n * 2 * (p * l + p * t + l * t), satu, n * p * l * t, n * (satu - p * l)],
          s: [`Tanpa tutup: pl + 2pt + 2lt = ${fmt(satu)} cm².`, `Untuk ${n} kotak: ${n} × ${fmt(satu)} = ${fmt(n * satu)} cm².`] };
      },
      r => {
        const R = 7, t = r.int(8, 25), L = 154 + 44 * t;
        return { q: `Kaleng berbentuk tabung tanpa tutup berjari-jari ${R} cm dan tinggi ${t} cm. Luas bahan yang diperlukan (π = ${fr(22, 7)}) adalah ....`,
          a: L, f: cm2, w: [L + 154, 44 * t, 154 * t, L - 77],
          s: ['Bahan = 1 alas + selimut.', `πr² = 154 cm², 2πrt = 44 × ${t} = ${44 * t} cm².`, `Total = ${fmt(L)} cm².`] };
      }
    ],
    s: [
      () => ({ q: 'Perhatikan pernyataan tentang jaring-jaring bangun ruang.',
        benar: [
          ['Jaring-jaring kubus terdiri atas 6 persegi kongruen.', 'Kubus punya 6 sisi persegi.'],
          ['Selimut tabung berbentuk persegi panjang.', 'Jika direntangkan menjadi persegi panjang.'],
          ['Panjang selimut tabung sama dengan keliling alasnya.', 'Selimut membungkus alas.'],
          ['Selimut kerucut berbentuk juring lingkaran.', 'Jari-jari juring = garis pelukis.'],
          ['Prisma segitiga memiliki 5 sisi.', '2 segitiga dan 3 persegi panjang.']
        ],
        salah: [
          ['6 persegi yang berderet dalam satu baris adalah jaring-jaring kubus.', 'Persegi akan bertumpuk saat dilipat.'],
          ['Selimut kerucut berbentuk segitiga.', 'Bentuknya juring lingkaran.'],
          ['Limas segiempat memiliki 6 sisi.', 'Hanya 5 sisi.'],
          ['Jaring-jaring tabung hanya memiliki 1 lingkaran.', 'Ada 2: alas dan tutup.']
        ] })
    ]
  };

  /* ---------- g5 ---------- */
  const titik = (x, y) => `(${fmt(x)}, ${fmt(y)})`;
  const acakTitik = r => { let a, b; do { a = nol(r, -8, 8); b = nol(r, -8, 8); } while (Math.abs(a) === Math.abs(b)); return [a, b]; };
  const lain = (a, b) => [titik(-a, b), titik(a, -b), titik(-a, -b), titik(b, a), titik(-b, a), titik(b, -a), titik(-b, -a), titik(a, b)];
  TKA.gen.g5 = {
    1: [
      r => {
        const [a, b] = acakTitik(r), p = nol(r, -7, 7), q = nol(r, -7, 7), h = titik(a + p, b + q);
        return { q: `Titik A${titik(a, b)} ditranslasikan oleh (${fmt(p)}, ${fmt(q)}). Bayangannya adalah ....`, a: h,
          w: [titik(a - p, b - q), titik(a + q, b + p), titik(p - a, q - b), titik(a + p, b - q), titik(a - p, b + q)],
          s: [`Translasi: (x + a, y + b).`, `(${fmt(a)} + (${fmt(p)}), ${fmt(b)} + (${fmt(q)})) = ${h}.`] };
      },
      r => {
        const [a, b] = acakTitik(r), sumbuX = r.next() < 0.5, h = sumbuX ? titik(a, -b) : titik(-a, b);
        return { q: `Bayangan titik P${titik(a, b)} oleh refleksi terhadap sumbu-${sumbuX ? 'x' : 'y'} adalah ....`, a: h,
          w: lain(a, b).filter(t => t !== h),
          s: [sumbuX ? 'Refleksi sumbu-x: (x, y) → (x, −y).' : 'Refleksi sumbu-y: (x, y) → (−x, y).', `Hasilnya ${h}.`] };
      }
    ],
    2: [
      r => {
        const [a, b] = acakTitik(r), [sudut, h, aturan] = r.pick([
          ['90°', titik(-b, a), '(−y, x)'], ['180°', titik(-a, -b), '(−x, −y)'], ['270°', titik(b, -a), '(y, −x)']]);
        return { q: `Titik Q${titik(a, b)} dirotasi ${sudut} berlawanan arah jarum jam dengan pusat O(0, 0). Bayangannya adalah ....`, a: h,
          w: lain(a, b).filter(t => t !== h),
          s: [`Rotasi ${sudut}: (x, y) → ${aturan}.`, `Hasilnya ${h}.`] };
      },
      r => {
        const [a, b] = acakTitik(r), sama = r.next() < 0.5, h = sama ? titik(b, a) : titik(-b, -a);
        return { q: `Bayangan titik R${titik(a, b)} oleh refleksi terhadap garis y = ${sama ? '' : '−'}x adalah ....`, a: h,
          w: lain(a, b).filter(t => t !== h),
          s: [sama ? 'Refleksi y = x: (x, y) → (y, x).' : 'Refleksi y = −x: (x, y) → (−y, −x).', `Hasilnya ${h}.`] };
      },
      r => {
        const [a, b] = acakTitik(r), k = nol(r, -5, 5), h = titik(2 * k - a, b);
        return { q: `Bayangan titik S${titik(a, b)} oleh refleksi terhadap garis x = ${fmt(k)} adalah ....`, a: h,
          w: [titik(a, 2 * k - b), titik(2 * k + a, b), titik(k - a, b), titik(-a, b), titik(a + 2 * k, -b)],
          s: ['Refleksi garis x = h: (x, y) → (2h − x, y).', `(2 × ${fmt(k)} − (${fmt(a)}), ${fmt(b)}) = ${h}.`] };
      }
    ],
    3: [
      r => {
        const [a, b] = acakTitik(r), p = nol(r, -4, 4), q = nol(r, -4, 4), k = r.pick([2, 3, -2]);
        const h = titik(p + k * (a - p), q + k * (b - q));
        return { q: `Titik T${titik(a, b)} didilatasi dengan pusat P${titik(p, q)} dan faktor skala ${fmt(k)}. Bayangannya adalah ....`, a: h,
          w: [titik(k * a, k * b), titik(p + k * a, q + k * b), titik(a + k, b + k), titik(k * (a - p), k * (b - q)), titik(p - k * (a - p), q - k * (b - q))],
          s: ['Dilatasi pusat (p, q): (p + k(x − p), q + k(y − q)).', `Hasilnya ${h}.`] };
      },
      r => {
        const [a, b] = acakTitik(r), [c, d] = acakTitik(r), p = nol(r, -6, 6), q = nol(r, -6, 6), h = titik(c + p, d + q);
        return { q: `Suatu translasi memindahkan titik A${titik(a, b)} ke A'${titik(a + p, b + q)}. Bayangan titik B${titik(c, d)} oleh translasi yang sama adalah ....`, a: h,
          w: [titik(c - p, d - q), titik(c + q, d + p), titik(c + a, d + b), titik(c + p, d - q), titik(c - p, d + q)],
          s: [`Vektor translasi = A' − A = (${fmt(p)}, ${fmt(q)}).`, `B' = B + (${fmt(p)}, ${fmt(q)}) = ${h}.`] };
      },
      r => {
        const p = r.int(3, 10), l = r.int(2, 8), k = r.int(2, 4), L = p * l * k * k;
        return { q: `Persegi panjang ${p} cm × ${l} cm didilatasi dengan faktor skala ${k}. Luas bayangannya adalah ....`, a: L, f: cm2,
          w: [p * l * k, p * l, 2 * k * (p + l), L + p * l],
          s: [`Setiap sisi dikali ${k}: ${p * k} cm × ${l * k} cm.`, `Luas = ${fmt(L)} cm² (yaitu ${k}² kali luas awal).`] };
      }
    ],
    s: [
      r => {
        const [a, b] = acakTitik(r), t = titik(a, b);
        return { q: `Titik A${t} dikenai beberapa transformasi secara terpisah (rotasi berpusat di O).`,
          benar: [
            [`Refleksi terhadap sumbu-x menghasilkan ${titik(a, -b)}.`, '(x, y) → (x, −y).'],
            [`Refleksi terhadap sumbu-y menghasilkan ${titik(-a, b)}.`, '(x, y) → (−x, y).'],
            [`Rotasi 180° menghasilkan ${titik(-a, -b)}.`, '(x, y) → (−x, −y).'],
            [`Dilatasi pusat O faktor 2 menghasilkan ${titik(2 * a, 2 * b)}.`, '(x, y) → (2x, 2y).']
          ],
          salah: [
            [`Refleksi terhadap sumbu-x menghasilkan ${titik(-a, b)}.`, 'Yang berubah tanda adalah y.'],
            [`Refleksi terhadap sumbu-y menghasilkan ${titik(a, -b)}.`, 'Yang berubah tanda adalah x.'],
            [`Rotasi 180° menghasilkan ${titik(b, a)}.`, 'Hasilnya (−x, −y).'],
            [`Dilatasi pusat O faktor 2 menghasilkan ${titik(a + 2, b + 2)}.`, 'Dilatasi mengalikan, bukan menambah.']
          ] };
      }
    ]
  };

  /* ---------- g6 ---------- */
  const lingkaranDiPersegi = (s, setengah) => setengah
    ? svg(160, 190, `<path class="garis bidang" d="M30 80 A50 50 0 0 1 130 80 L130 180 L30 180 Z"/><path class="garis" fill="none" stroke-dasharray="4 4" d="M30 80 H130"/>` + tulis(80, 172, `${s} cm`), 'Persegi dengan setengah lingkaran di atasnya')
    : svg(160, 160, `<rect class="garis bidang" x="20" y="10" width="120" height="120"/><circle class="garis kertas" cx="80" cy="70" r="60"/>` + tulis(80, 150, `${s} cm`), 'Lingkaran di dalam persegi');
  TKA.gen.g6 = {
    1: [
      r => {
        const p = r.int(8, 30), l = r.int(3, p - 1);
        return { q: `Persegi panjang memiliki panjang ${p} cm dan lebar ${l} cm. Luasnya adalah ....`, a: p * l, f: cm2,
          w: [2 * (p + l), p * l / 2, p + l, p * l + p],
          s: [`L = p × l = ${p} × ${l} = ${p * l} cm².`] };
      },
      r => {
        const a = r.int(3, 15) * 2, t = r.int(5, 20);
        return { q: `Luas segitiga dengan alas ${a} cm dan tinggi ${t} cm adalah ....`, a: a * t / 2, f: cm2,
          w: [a * t, a + t, a * t / 4, a * t / 2 + t],
          s: [`L = ${fr(1, 2)} × a × t = ${fr(1, 2)} × ${a} × ${t} = ${a * t / 2} cm².`] };
      },
      r => {
        const R = 7 * r.int(1, 4), luas = r.next() < 0.5, K = 44 * R / 7, L = 22 * R * R / 7;
        return { q: `${luas ? 'Luas' : 'Keliling'} lingkaran berjari-jari ${R} cm (π = ${fr(22, 7)}) adalah ....`,
          a: luas ? L : K, f: luas ? cm2 : cm, w: luas ? [K, L * 4, L / 2, L * 2] : [L, K / 2, K * 2, K + R],
          s: [luas ? `L = πr² = ${fr(22, 7)} × ${R} × ${R} = ${fmt(L)} cm².` : `K = 2πr = 2 × ${fr(22, 7)} × ${R} = ${K} cm.`] };
      }
    ],
    2: [
      r => {
        const a = r.int(5, 15), b = a + r.int(2, 10), t = r.int(2, 8) * 2, L = (a + b) * t / 2;
        return { q: `Trapesium memiliki sisi sejajar ${a} cm dan ${b} cm serta tinggi ${t} cm. Luasnya adalah ....`, a: L, f: cm2,
          w: [(a + b) * t, a * b * t / 2, b * t, L + t],
          s: [`L = ${fr(1, 2)} × (a + b) × t = ${fr(1, 2)} × ${a + b} × ${t} = ${L} cm².`] };
      },
      r => {
        const k = r.int(1, 5), d1 = 6 * k, d2 = 8 * k;
        return { q: `Belah ketupat memiliki diagonal ${d1} cm dan ${d2} cm. Kelilingnya adalah ....`, a: 20 * k, f: cm,
          w: [d1 + d2, d1 * d2 / 2, 2 * (d1 + d2), 5 * k],
          s: [`Setengah diagonal: ${d1 / 2} cm dan ${d2 / 2} cm.`, `Sisi = √(${d1 / 2}² + ${d2 / 2}²) = ${5 * k} cm.`, `Keliling = 4 × ${5 * k} = ${20 * k} cm.`] };
      },
      r => {
        const R = 7 * r.int(1, 4), K = 22 * R / 7 + 2 * R;
        return { q: `Keliling bangun setengah lingkaran berjari-jari ${R} cm (π = ${fr(22, 7)}) adalah ....`, a: K, f: cm,
          w: [22 * R / 7, 44 * R / 7, 44 * R / 7 + 2 * R, 11 * R * R / 7],
          s: ['Keliling = busur setengah lingkaran + diameter.', `= πr + 2r = ${22 * R / 7} + ${2 * R} = ${K} cm.`] };
      }
    ],
    3: [
      r => {
        const k = r.int(1, 3), s = 14 * k, setengah = 77 * k * k, L = s * s + setengah;
        return { q: `Bangun gabungan terdiri dari persegi bersisi ${s} cm dan setengah lingkaran pada salah satu sisinya (π = ${fr(22, 7)}). Luasnya adalah ....`,
          fig: lingkaranDiPersegi(s, true), a: L, f: cm2, w: [s * s + 2 * setengah, s * s, s * s - setengah, s * s + 4 * setengah],
          s: [`Luas persegi = ${s}² = ${s * s} cm².`, `Setengah lingkaran (r = ${s / 2}) = ${setengah} cm².`, `Total = ${fmt(L)} cm².`] };
      },
      r => {
        const k = r.int(1, 3), s = 14 * k, O = 154 * k * k, L = s * s - O;
        return { q: `Lingkaran digambar di dalam persegi bersisi ${s} cm sehingga menyentuh keempat sisinya (π = ${fr(22, 7)}). Luas daerah persegi di luar lingkaran adalah ....`,
          fig: lingkaranDiPersegi(s, false), a: L, f: cm2, w: [O, s * s, s * s + O, L * 2],
          s: [`Luas persegi = ${s * s} cm², luas lingkaran (r = ${s / 2}) = ${O} cm².`, `Selisihnya ${fmt(L)} cm².`] };
      },
      r => {
        const p = r.int(10, 25), l = r.int(6, p - 1), w = r.int(1, 3), L = (p + 2 * w) * (l + 2 * w) - p * l, h = r.int(3, 9) * 10000;
        return { q: `Kolam ${p} m × ${l} m dikelilingi jalan selebar ${w} m. Biaya pemasangan jalan ${rp(h)} per m². Total biayanya adalah ....`,
          a: L * h, f: rp, w: [((p + w) * (l + w) - p * l) * h, (p + 2 * w) * (l + 2 * w) * h, 2 * (p + l) * w * h, p * l * h],
          s: [`Luas luar = ${p + 2 * w} × ${l + 2 * w} = ${(p + 2 * w) * (l + 2 * w)} m².`, `Luas jalan = ${(p + 2 * w) * (l + 2 * w)} − ${p * l} = ${L} m².`, `Biaya = ${L} × ${rp(h)} = ${rp(L * h)}.`] };
      }
    ],
    s: [
      r => {
        const s = r.int(5, 12);
        return { q: `Perhatikan persegi bersisi ${s} cm dan lingkaran berjari-jari 7 cm (π = ${fr(22, 7)}).`,
          benar: [
            [`Luas persegi ${s * s} cm².`, 'L = s².'], [`Keliling persegi ${4 * s} cm.`, 'K = 4s.'],
            ['Luas lingkaran 154 cm².', '22/7 × 7 × 7.'], ['Keliling lingkaran 44 cm.', '2 × 22/7 × 7.'],
            ['Jika sisi persegi dikali 2, luasnya menjadi 4 kali.', '(2s)² = 4s².']
          ],
          salah: [
            [`Luas persegi ${4 * s} cm².`, 'Itu kelilingnya.'], [`Keliling persegi ${2 * s} cm.`, `K = ${4 * s} cm.`],
            ['Luas lingkaran 44 cm².', 'Itu nilai kelilingnya.'], ['Keliling lingkaran 154 cm.', 'Itu nilai luasnya.'],
            ['Jika sisi persegi dikali 2, luasnya menjadi 2 kali.', 'Menjadi 4 kali.']
          ] };
      }
    ]
  };

  /* ---------- g7 ---------- */
  TKA.gen.g7 = {
    1: [
      r => {
        const p = r.int(6, 20), l = r.int(3, 12), t = r.int(3, 15);
        return { q: `Volume balok berukuran ${p} cm × ${l} cm × ${t} cm adalah ....`, a: p * l * t, f: cm3,
          w: [2 * (p * l + p * t + l * t), p * l * t / 3, p + l + t, p * l * t + p * l],
          s: [`V = p × l × t = ${p} × ${l} × ${t} = ${fmt(p * l * t)} cm³.`] };
      },
      r => {
        const a = r.int(2, 8) * 2, ts = r.int(4, 12), t = r.int(8, 20), V = a * ts / 2 * t;
        return { q: `Prisma tegak beralas segitiga dengan alas ${a} cm dan tinggi segitiga ${ts} cm. Tinggi prisma ${t} cm. Volumenya adalah ....`, a: V, f: cm3,
          w: [a * ts * t, V / 3, a + ts + t, V + a * t],
          s: [`Luas alas = ${fr(1, 2)} × ${a} × ${ts} = ${a * ts / 2} cm².`, `V = luas alas × tinggi = ${a * ts / 2} × ${t} = ${fmt(V)} cm³.`] };
      },
      r => {
        const s = r.int(4, 15), t = r.int(2, 8) * 3, V = s * s * t / 3;
        return { q: `Volume limas persegi dengan sisi alas ${s} cm dan tinggi ${t} cm adalah ....`, a: V, f: cm3,
          w: [s * s * t, s * s * t / 2, 4 * s * t / 3, V + s * s],
          s: [`V = ${fr(1, 3)} × luas alas × tinggi.`, `= ${fr(1, 3)} × ${s * s} × ${t} = ${fmt(V)} cm³.`] };
      }
    ],
    2: [
      r => {
        const t = r.int(5, 30);
        return { q: `Volume tabung berjari-jari 7 cm dan tinggi ${t} cm (π = ${fr(22, 7)}) adalah ....`, a: 154 * t, f: cm3,
          w: [44 * t, 154 * t / 3, 22 * t, 154 * t * 2],
          s: [`V = πr²t = ${fr(22, 7)} × 7 × 7 × ${t} = ${fmt(154 * t)} cm³.`] };
      },
      r => {
        const R = r.pick([3, 6, 9, 12]), V = Math.round(4 / 3 * 3.14 * R ** 3 * 100) / 100;
        return { q: `Volume bola berjari-jari ${R} cm (π = 3,14) adalah ....`, a: V, f: cm3,
          w: [V / 4, V * 3 / 4, Math.round(4 * 3.14 * R * R * 100) / 100, V * 2],
          s: [`V = ${fr(4, 3)} × π × r³.`, `= ${fr(4, 3)} × 3,14 × ${R ** 3} = ${fmt(V)} cm³.`] };
      },
      r => {
        const t = r.int(3, 12) * 3, V = 154 * t / 3;
        return { q: `Volume kerucut berjari-jari 7 cm dan tinggi ${t} cm (π = ${fr(22, 7)}) adalah ....`, a: V, f: cm3,
          w: [154 * t, V * 2, 44 * t / 3, V + 154],
          s: [`V = ${fr(1, 3)} × πr²t = ${fr(1, 3)} × 154 × ${t} = ${fmt(V)} cm³.`] };
      }
    ],
    3: [
      r => {
        const p = r.int(6, 14), l = r.int(4, 10), t = r.int(5, 12), tl = r.int(1, 5) * 3, V = p * l * t + p * l * tl / 3;
        return { q: `Bangun gabungan: balok ${p} cm × ${l} cm × ${t} cm, di atasnya limas beralas sama dengan tinggi ${tl} cm. Volume gabungannya adalah ....`,
          a: V, f: cm3, w: [p * l * (t + tl), p * l * t, p * l * tl / 3, V + p * l],
          s: [`Balok = ${fmt(p * l * t)} cm³.`, `Limas = ${fr(1, 3)} × ${p * l} × ${tl} = ${fmt(p * l * tl / 3)} cm³.`, `Total = ${fmt(V)} cm³.`] };
      },
      r => {
        let p, l, t, d, V;
        do { p = r.pick([50, 60, 80, 100]); l = r.pick([30, 40, 50]); t = r.pick([30, 40, 50, 60]); d = r.pick([2, 3, 4, 5, 6]); V = p * l * t / 1000; } while (!Number.isInteger(V / d));
        return { q: `Akuarium berukuran ${p} cm × ${l} cm × ${t} cm diisi penuh dengan debit ${d} liter per menit. Waktu yang diperlukan adalah ....`,
          a: V / d, f: satuan('menit'), w: [V, V * d, V / d * 10, V / d + 5],
          s: [`Volume = ${fmt(p * l * t)} cm³ = ${fmt(V)} liter.`, `Waktu = ${fmt(V)} : ${d} = ${fmt(V / d)} menit.`] };
      },
      r => {
        const s = r.int(2, 6), k = r.int(2, 4), V = s ** 3;
        return { q: `Volume sebuah kubus ${V} cm³. Jika setiap rusuknya diperbesar ${k} kali, volumenya menjadi ....`, a: V * k ** 3, f: cm3,
          w: [V * k, V * k * k, V + k ** 3, 6 * (s * k) ** 2],
          s: [`Volume sebanding dengan pangkat tiga rusuk.`, `V baru = ${k}³ × ${V} = ${fmt(V * k ** 3)} cm³.`] };
      }
    ],
    s: [
      r => {
        const a = r.pick([3, 4, 5, 7, 8, 9]);
        return { q: 'Perhatikan pernyataan tentang volume bangun ruang.',
          benar: [
            [`Volume kubus berusuk ${a} cm adalah ${a ** 3} cm³.`, 'V = s³.'],
            ['Volume limas = 1/3 × luas alas × tinggi.', 'Rumus limas.'],
            ['Volume prisma = luas alas × tinggi.', 'Rumus prisma.'],
            ['Jika jari-jari bola dikali 2, volumenya menjadi 8 kali.', '2³ = 8.'],
            ['1 liter sama dengan 1.000 cm³.', '1 liter = 1 dm³.']
          ],
          salah: [
            [`Volume kubus berusuk ${a} cm adalah ${6 * a * a} cm³.`, 'Itu luas permukaannya.'],
            ['Volume limas = luas alas × tinggi.', 'Harus dikali 1/3.'],
            ['Jika jari-jari bola dikali 2, volumenya menjadi 2 kali.', 'Menjadi 8 kali.'],
            ['1 liter sama dengan 100 cm³.', '1 liter = 1.000 cm³.']
          ] };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
