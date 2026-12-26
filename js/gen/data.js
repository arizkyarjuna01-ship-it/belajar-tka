/* Generator soal elemen Data dan Peluang. */
(function (root) {
  const TKA = root.TKA;
  const { fmt, fr, F, hasil, satuan } = TKA.h;
  const HARI = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum'];
  const jumlah = a => a.reduce((x, y) => x + y, 0);
  const persen = v => `${fmt(v)}%`;
  const siswa = satuan('siswa');

  const batang = (nilai, label = HARI) => {
    const maks = Math.max(...nilai);
    return `<svg class="fig" viewBox="0 0 260 160" role="img" aria-label="Diagram batang: ${label.map((l, i) => `${l} ${nilai[i]}`).join(', ')}">` +
      nilai.map((v, i) => {
        const h = v / maks * 110, x = 16 + i * 48;
        return `<rect class="batang" x="${x}" y="${132 - h}" width="34" height="${h}"/><text x="${x + 17}" y="${126 - h}" text-anchor="middle">${v}</text><text x="${x + 17}" y="150" text-anchor="middle">${label[i]}</text>`;
      }).join('') + '<path class="garis" d="M8 132 H254"/></svg>';
  };
  const lima = r => r.shuffle([10, 15, 20, 25, 30, 35, 40, 45, 50]).slice(0, 5);

  /* ---------- d1 ---------- */
  TKA.gen.d1 = {
    1: [
      r => {
        const v = lima(r), a = Math.max(...v) - Math.min(...v);
        return { q: 'Diagram menunjukkan banyak buku yang dipinjam. Selisih peminjaman terbanyak dan tersedikit adalah ....', fig: batang(v), a,
          w: [Math.max(...v), Math.min(...v), a + 5, a - 5, a + 10],
          s: [`Terbanyak ${Math.max(...v)}, tersedikit ${Math.min(...v)}.`, `Selisih = ${a}.`] };
      },
      r => {
        const v = lima(r), a = jumlah(v);
        return { q: 'Diagram menunjukkan penjualan roti dalam lima hari. Jumlah seluruh roti yang terjual adalah ....', fig: batang(v), a,
          w: [a + 5, a - 5, a + 10, a - 10],
          s: [`${v.join(' + ')} = ${a}.`] };
      },
      r => {
        const hal = r.pick(['tinggi badan', 'lama belajar di rumah', 'jarak rumah ke sekolah', 'banyak saudara', 'waktu tidur']);
        return { q: `Rani ingin mengumpulkan data tentang ${hal} teman sekelasnya. Pertanyaan yang paling tepat diajukan adalah ....`,
          a: `Berapa ${hal} kamu?`,
          w: [`Apakah ${hal} itu penting?`, `Kamu suka membahas ${hal}, bukan?`, `Mengapa orang membicarakan ${hal}?`],
          s: ['Pertanyaan statistik yang baik jelas, tidak mengarahkan, dan jawabannya berupa data yang bisa diolah.'] };
      }
    ],
    2: [
      r => {
        const u = r.int(2, 10), N = 12 * u, d = r.pick([60, 90, 120, 150]), a = N * d / 360;
        return { q: `Diagram lingkaran menunjukkan hobi ${N} siswa. Juring "membaca" bersudut ${d}°. Banyak siswa yang hobi membaca adalah ....`, a, f: siswa,
          w: [d, N - a, a + u, a - 2, N * d / 180],
          s: [`Banyak = ${fr(`${d}°`, '360°')} × ${N} = ${a} siswa.`] };
      },
      r => {
        const N = r.pick([200, 300, 400, 500]), p = r.pick([35, 40, 45]), q = r.pick([10, 15, 20]), a = N * (p - q) / 100;
        return { q: `Dari ${N} siswa, ${p}% naik sepeda dan ${q}% naik angkutan umum. Selisih banyak pengguna keduanya adalah ....`, a, f: siswa,
          w: [p - q, N * p / 100, N * q / 100, N * (p + q) / 100],
          s: [`Selisih persentase = ${p}% − ${q}% = ${p - q}%.`, `${p - q}% × ${N} = ${a} siswa.`] };
      }
    ],
    3: [
      r => {
        const v1 = r.pick([40, 60, 80, 120, 200]), p = r.pick([10, 20, 25, 50]), v2 = v1 * (100 + p) / 100;
        const data = [v1 - 20, v1, v2, v2 - 10];
        return { q: 'Diagram menunjukkan penjualan koperasi. Persentase kenaikan penjualan dari Februari ke Maret adalah ....',
          fig: batang(data, ['Jan', 'Feb', 'Mar', 'Apr']), a: p, f: persen,
          w: [v2 - v1, Math.round((v2 - v1) / v2 * 100), p + 5, p * 2],
          s: [`Kenaikan = ${v2} − ${v1} = ${v2 - v1}.`, `Persentase = ${fr(v2 - v1, v1)} × 100% = ${p}% (dibagi nilai AWAL).`] };
      },
      r => {
        const [a, b] = r.shuffle([30, 60, 90, 120, 150]).slice(0, 2), u = r.int(3, 12), na = a / 30 * u, nb = b / 30 * u;
        return { q: `Pada diagram lingkaran, juring futsal bersudut ${a}° dan juring basket ${b}°. Jika ${na} siswa memilih futsal, banyak siswa yang memilih basket adalah ....`,
          a: nb, f: siswa, w: [na + (b - a), na, 12 * u, nb + u, Math.round(na * a / b)],
          s: [`${fr('basket', na)} = ${fr(`${b}°`, `${a}°`)}.`, `Basket = ${na} × ${b} : ${a} = ${nb} siswa.`] };
      }
    ],
    s: [
      r => {
        const v = lima(r), maks = Math.max(...v), min = Math.min(...v), t = jumlah(v);
        const hMaks = HARI[v.indexOf(maks)], hMin = HARI[v.indexOf(min)], i = r.int(0, 4);
        return { q: 'Diagram menunjukkan banyak pengunjung perpustakaan.', fig: batang(v),
          benar: [
            [`Pengunjung terbanyak pada hari ${hMaks}.`, `${hMaks}: ${maks}.`],
            [`Total pengunjung ${t} orang.`, `${v.join(' + ')} = ${t}.`],
            [`Selisih terbanyak dan tersedikit ${maks - min} orang.`, `${maks} − ${min}.`],
            [`Pengunjung hari ${HARI[i]} sebanyak ${v[i]} orang.`, 'Dibaca dari diagram.']
          ],
          salah: [
            [`Pengunjung terbanyak pada hari ${hMin}.`, `Itu yang tersedikit.`],
            [`Total pengunjung ${t + 10} orang.`, `Total = ${t}.`],
            [`Selisih terbanyak dan tersedikit ${maks - min + 5} orang.`, `Selisihnya ${maks - min}.`],
            [`Pengunjung hari ${HARI[i]} sebanyak ${v[i] + 5} orang.`, `Yang benar ${v[i]}.`]
          ] };
      }
    ]
  };

  /* ---------- d2 ---------- */
  const acakData = (r, n, lo, hi) => Array.from({ length: n }, () => r.int(lo, hi));
  const median = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
  const urut = a => a.slice().sort((x, y) => x - y).join(', ');
  /* data dengan satu modus yang jelas */
  const bermodus = r => { const v = r.shuffle([4, 5, 6, 7, 8, 9, 10]).slice(0, 5); return r.shuffle([v[0], v[0], ...v]); };
  const tabel = (nilai, f) => `<table class="tabel"><tr><th>Nilai</th>${nilai.map(v => `<td>${v}</td>`).join('')}</tr><tr><th>Frekuensi</th>${f.map(v => `<td>${v}</td>`).join('')}</tr></table>`;

  TKA.gen.d2 = {
    1: [
      r => {
        let d;
        do { d = acakData(r, 5, 50, 95); } while (jumlah(d) % 5);
        const a = jumlah(d) / 5;
        return { q: `Nilai lima siswa: ${d.join(', ')}. Rata-rata (mean) nilai tersebut adalah ....`, a,
          w: [median(d), a + 2, a - 2, a + 5, jumlah(d) / 4],
          s: [`Jumlah = ${jumlah(d)}.`, `Mean = ${jumlah(d)} : 5 = ${a}.`] };
      },
      r => {
        const d = acakData(r, 7, 3, 20), a = median(d);
        return { q: `Median dari data ${d.join(', ')} adalah ....`, a, w: [d[3], a + 1, a - 1, Math.max(...d) - Math.min(...d), a + 2],
          s: [`Urutkan: ${urut(d)}.`, `Median = data ke-4 = ${a}.`] };
      },
      r => {
        const d = bermodus(r), m = d.find(v => d.filter(x => x === v).length === 3);
        return { q: `Modus dari data ${d.join(', ')} adalah ....`, a: m, w: [3, m + 1, m - 1, median(d), Math.max(...d)],
          s: [`Modus = nilai yang paling sering muncul.`, `${m} muncul 3 kali.`] };
      },
      r => {
        const d = acakData(r, 6, 12, 60), a = Math.max(...d) - Math.min(...d);
        return { q: `Jangkauan dari data ${d.join(', ')} adalah ....`, a, w: [Math.max(...d), Math.min(...d), a + 2, a - 1, Math.abs(d[5] - d[0])],
          s: [`Jangkauan = data terbesar − data terkecil = ${Math.max(...d)} − ${Math.min(...d)} = ${a}.`] };
      }
    ],
    2: [
      r => {
        const d = acakData(r, 8, 3, 20), a = median(d), s = d.slice().sort((x, y) => x - y);
        return { q: `Median dari data ${d.join(', ')} adalah ....`, a, w: [(d[3] + d[4]) / 2, s[3], s[4], a + 1, a - 1.5],
          s: [`Urutkan: ${urut(d)}.`, `Data genap: median = (${s[3]} + ${s[4]}) : 2 = ${fmt(a)}.`] };
      },
      r => {
        let f, n, t;
        const nilai = [6, 7, 8, 9];
        do { f = acakData(r, 4, 1, 8); n = jumlah(f); t = jumlah(nilai.map((v, i) => v * f[i])); } while (!Number.isInteger(t * 10 / n));
        const a = t / n;
        return { q: `Perhatikan tabel nilai ulangan berikut. ${tabel(nilai, f)} Rata-ratanya adalah ....`, a, w: [7.5, a + 0.4, a - 0.4, a + 0.8, t / 4],
          s: [`Jumlah (nilai × frekuensi) = ${t}.`, `Banyak data = ${n}.`, `Mean = ${t} : ${n} = ${fmt(a)}.`] };
      },
      r => {
        const m = r.int(70, 85), d = acakData(r, 4, 68, 88), x = 5 * m - jumlah(d);
        return { q: `Rata-rata nilai 5 ulangan Dito adalah ${m}. Empat nilai di antaranya ${d.join(', ')}. Nilai yang kelima adalah ....`, a: x,
          w: [m, x + 5, x - 5, Math.round(jumlah(d) / 4)],
          s: [`Jumlah seluruh nilai = 5 × ${m} = ${5 * m}.`, `Nilai kelima = ${5 * m} − ${jumlah(d)} = ${x}.`] };
      }
    ],
    3: [
      r => {
        let n1, n2, m1, m2, t;
        do { n1 = r.int(2, 8) * 4; n2 = r.int(2, 8) * 4; m1 = r.int(65, 80); m2 = r.int(75, 92); t = n1 * m1 + n2 * m2; }
        while (n1 === n2 || m1 === m2 || !Number.isInteger(t * 10 / (n1 + n2)));
        const a = t / (n1 + n2);
        return { q: `Rata-rata nilai ${n1} siswa kelas A adalah ${m1}, dan ${n2} siswa kelas B adalah ${m2}. Rata-rata gabungannya adalah ....`, a,
          w: [(m1 + m2) / 2, a + 1, a - 1, a + 2.5],
          s: [`Jumlah nilai = ${n1} × ${m1} + ${n2} × ${m2} = ${fmt(t)}.`, `Rata-rata = ${fmt(t)} : ${n1 + n2} = ${fmt(a)}.`, `Jangan hanya merata-ratakan kedua mean bila banyak siswanya berbeda.`] };
      },
      r => {
        const n = r.int(9, 30), m = r.int(65, 80), naik = r.pick([0.5, 1, 1.5, 2]), baru = m + naik, x = baru * (n + 1) - n * m;
        return { q: `Rata-rata nilai ${n} siswa adalah ${m}. Setelah seorang siswa susulan digabung, rata-ratanya menjadi ${fmt(baru)}. Nilai siswa susulan adalah ....`, a: x,
          w: [baru, m + naik * n, x + 5, x - 5],
          s: [`Jumlah awal = ${n} × ${m} = ${fmt(n * m)}.`, `Jumlah baru = ${n + 1} × ${fmt(baru)} = ${fmt(baru * (n + 1))}.`, `Nilai susulan = ${fmt(x)}.`] };
      },
      r => {
        const c = r.int(70, 80), dasar = [-1, 0, 0, 0, 1];
        const sebaran = r.shuffle([2, 5, 9, 13]);
        const nama = ['A', 'B', 'C', 'D'];
        const grup = sebaran.map(s => r.shuffle(dasar.map(v => c + v * s)));
        const i = sebaran.indexOf(2);
        return { q: `Rata-rata empat kelompok sama. ${grup.map((g, k) => `Kelompok ${nama[k]}: ${g.join(', ')}.`).join(' ')} Kelompok dengan nilai paling merata (paling konsisten) adalah ....`,
          a: `Kelompok ${nama[i]}`, w: nama.filter((_, k) => k !== i).map(x => `Kelompok ${x}`),
          s: [`Makin kecil jangkauan, makin merata.`, `Jangkauan: ${sebaran.map((s, k) => `${nama[k]} = ${2 * s}`).join(', ')}.`] };
      }
    ],
    s: [
      r => {
        const d = bermodus(r), mo = d.find(v => d.filter(x => x === v).length === 3), me = median(d), j = Math.max(...d) - Math.min(...d), t = jumlah(d);
        return { q: `Nilai ulangan tujuh siswa: ${d.join(', ')}.`,
          benar: [
            [`Median data adalah ${me}.`, `Urutan: ${urut(d)}.`], [`Modus data adalah ${mo}.`, `${mo} muncul 3 kali.`],
            [`Jangkauan data adalah ${j}.`, 'Terbesar − terkecil.'], [`Jumlah seluruh nilai adalah ${t}.`, 'Dijumlahkan semua.']
          ],
          salah: [
            [`Median data adalah ${me + 1}.`, `Median = ${me}.`], [`Modus data adalah ${mo === 10 ? 4 : mo + 1}.`, `Modus = ${mo}.`],
            [`Jangkauan data adalah ${j + 1}.`, `Jangkauan = ${j}.`], [`Jumlah seluruh nilai adalah ${t + 2}.`, `Jumlahnya ${t}.`]
          ] };
      }
    ]
  };

  /* ---------- d3 ---------- */
  const DADU = [['angka genap', 3], ['angka prima', 3], ['angka faktor dari 6', 4], ['angka lebih dari 4', 2], ['angka kurang dari 3', 2], ['angka lebih dari 1', 5]];
  TKA.gen.d3 = {
    1: [
      r => {
        const [nama, n] = r.pick(DADU);
        return { q: `Sebuah dadu dilempar sekali. Peluang muncul ${nama} adalah ....`, a: F(n, 6),
          w: [F(6 - n, 6), F(1, 6), F(n + 1, 6), F(n - 1, 6), F(n, n + 6), F(1, n)],
          s: [`Ruang sampel dadu: 6 hasil.`, `Hasil yang diminta: ${n}.`, `P = ${hasil(n, 6)}.`] };
      },
      r => {
        const m = r.int(2, 9), b = r.int(2, 9), h = r.int(2, 9), t = m + b + h;
        return { q: `Kantong berisi ${m} kelereng merah, ${b} biru, dan ${h} hijau. Diambil satu secara acak. Peluang terambil kelereng merah adalah ....`, a: F(m, t),
          w: [F(m, b + h), F(b, t), F(h, t), F(t - m, t), F(1, 3), F(1, t), F(m + 1, t)],
          s: [`Total kelereng = ${t}.`, `P(merah) = ${hasil(m, t)}.`] };
      }
    ],
    2: [
      r => {
        const n = r.pick([40, 50, 80, 100, 200]);
        let k;
        do { k = r.int(Math.round(n * 0.3), Math.round(n * 0.7)); } while (2 * k === n);
        const a = (n - k) / n;
        return { q: `Koin dilempar ${n} kali dan sisi angka muncul ${k} kali. Frekuensi relatif munculnya sisi gambar adalah ....`, a,
          w: [k / n, 0.5, (n - k) / 100 + 0.01, a + 0.1],
          s: [`Sisi gambar muncul ${n} − ${k} = ${n - k} kali.`, `Frekuensi relatif = ${fr(n - k, n)} = ${fmt(a)}.`] };
      },
      r => {
        const N = r.pick([20, 30, 40, 50]), k = r.pick([3, 4, 6, 7]), n = Math.floor(N / k);
        return { q: `Kartu bernomor 1 sampai ${N} dikocok, lalu diambil satu. Peluang terambil bilangan kelipatan ${k} adalah ....`, a: F(n, N),
          w: [F(1, k + 1), F(n + 1, N), F(n - 1, N), F(k, N), F(N - n, N)],
          s: [`Kelipatan ${k} sampai ${N}: ada ${n} bilangan.`, `P = ${hasil(n, N)}.`] };
      },
      r => {
        const p = r.int(11, 89) / 100, a = Math.round((1 - p) * 100) / 100;
        return { q: `Peluang hari ini hujan ${fmt(p)}. Peluang hari ini tidak hujan adalah ....`, a, w: [p, 1 + p, a + 0.1, a - 0.1],
          s: [`Peluang komplemen = 1 − peluang kejadian.`, `1 − ${fmt(p)} = ${fmt(a)}.`] };
      }
    ],
    3: [
      r => {
        const [nama, n] = r.pick(DADU), N = 6 * r.int(10, 60), a = N * n / 6;
        return { q: `Sebuah dadu dilempar ${N} kali. Frekuensi harapan muncul ${nama} adalah ....`, a, f: satuan('kali'),
          w: [N / 6, N - a, a + 6, a * 2, N / n],
          s: [`P(${nama}) = ${F(n, 6)}.`, `Frekuensi harapan = peluang × banyak percobaan = ${F(n, 6)} × ${N} = ${a}.`] };
      },
      r => {
        const m = r.int(3, 9), b = r.int(3, 9), x = r.int(2, 6), t = m + b + x;
        return { q: `Kotak berisi ${m} bola merah dan ${b} bola putih. Lalu ditambahkan ${x} bola merah. Peluang terambil bola merah sekarang adalah ....`, a: F(m + x, t),
          w: [F(m, m + b), F(m, t), F(b, t), F(m + x, m + b), F(x, t), F(m + x + 1, t)],
          s: [`Bola merah menjadi ${m + x}, total ${t}.`, `P = ${hasil(m + x, t)}.`] };
      },
      r => {
        const k = r.pick([3, 4, 5]), m = r.int(3, 8), b = r.int(1, m * (k - 1) - 2), tambah = m * k - m - b;
        return { q: `Kantong berisi ${m} kelereng merah dan ${b} kelereng biru. Berapa kelereng biru harus ditambahkan agar peluang terambil merah menjadi ${fr(1, k)}?`, a: tambah,
          w: [m * k, m * k - m, tambah + m, tambah + 2, tambah - 1],
          s: [`${fr(m, 'total')} = ${fr(1, k)}, sehingga total = ${m * k}.`, `Biru tambahan = ${m * k} − ${m} − ${b} = ${tambah}.`] };
      }
    ],
    s: [
      r => {
        const m = r.int(2, 9), b = r.int(2, 9);
        return { q: `Sebuah dadu dilempar sekali. Secara terpisah, satu kelereng diambil dari kantong berisi ${m} merah dan ${b} biru.`,
          benar: [
            [`Peluang dadu menunjukkan angka genap adalah ${F(1, 2)}.`, '2, 4, 6 dari 6 hasil.'],
            ['Peluang dadu menunjukkan angka 7 adalah 0.', 'Kejadian mustahil.'],
            ['Peluang dadu menunjukkan angka kurang dari 7 adalah 1.', 'Kejadian pasti.'],
            [`Peluang dadu menunjukkan angka lebih dari 4 adalah ${F(1, 3)}.`, '5 dan 6.'],
            [`Peluang terambil kelereng merah adalah ${F(m, m + b)}.`, 'Merah dibagi total.']
          ],
          salah: [
            [`Peluang dadu menunjukkan angka 7 adalah ${F(1, 6)}.`, 'Tidak ada angka 7.'],
            [`Peluang dadu menunjukkan angka genap adalah ${F(1, 3)}.`, 'Ada 3 angka genap dari 6.'],
            [`Peluang dadu menunjukkan angka lebih dari 4 adalah ${F(1, 2)}.`, 'Hanya 5 dan 6.'],
            ['Peluang suatu kejadian bisa lebih dari 1.', 'Peluang selalu antara 0 dan 1.'],
            [`Peluang terambil kelereng merah adalah ${F(m, b)}.`, 'Penyebutnya harus total kelereng.']
          ] };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
