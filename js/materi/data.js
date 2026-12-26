/* Materi elemen Data dan Peluang. */
(function (root) {
  const TKA = root.TKA;
  const M = TKA.materi = TKA.materi || {};
  const { fr } = TKA.h;
  const rumus = (nama, f, arti, pakai) => ({ nama, f, arti, pakai });
  const c = (level, soal, ...langkah) => ({ level, soal, langkah });
  const contoh = (d, m, k) => [c('Dasar', ...d), c('Menengah', ...m), c('Kompleks', ...k)];

  M.d1 = {
    visual: 'diagram',
    intro: 'Statistika dimulai dari pertanyaan yang jawabannya beragam, lalu data dikumpulkan, disajikan (tabel, diagram batang, garis, atau lingkaran), dan ditafsirkan.',
    rumus: [
      rumus('Sudut juring', `θ = ${fr('banyak bagian', 'total')} × 360°`, [['θ', 'sudut pusat juring'], ['total', 'seluruh data']], 'Membuat dan membaca diagram lingkaran.'),
      rumus('Persentase', `p = ${fr('banyak bagian', 'total')} × 100%`, [['p', 'persentase bagian']], 'Membandingkan bagian dengan keseluruhan.'),
      rumus('Persentase perubahan', `${fr('nilai baru − nilai lama', 'nilai lama')} × 100%`, [['nilai lama', 'nilai awal sebagai pembagi']], 'Kenaikan atau penurunan pada diagram garis.'),
      rumus('Memilih diagram', 'batang: membandingkan · garis: perubahan waktu · lingkaran: bagian dari total', [['tujuan', 'apa yang ingin ditunjukkan']], 'Menyajikan data dengan tepat.')
    ],
    contoh: contoh(
      ['Dari 40 siswa, 10 suka voli. Berapa persen?', '10 : 40 = 0,25.', '= 25%.'],
      ['Juring seni 72° dari 150 siswa. Berapa siswa?', '72 : 360 = 1/5.', '1/5 × 150 = 30 siswa.'],
      ['Diagram lingkaran: A 120°, B 90°, C sisanya. Jika B = 24 siswa, berapa C?', 'C = 360 − 210 = 150°.', '90° mewakili 24, jadi 30° = 8.', 'C = 5 × 8 = 40 siswa.']),
    tips: ['Baca judul, label sumbu, dan skala sebelum membaca angka.']
  };

  M.d2 = {
    visual: 'pemusatan',
    intro: 'Mean, median, dan modus mewakili “pusat” data. Jangkauan menunjukkan seberapa menyebar. Dua kelompok bisa punya rata-rata sama tetapi penyebaran berbeda.',
    rumus: [
      rumus('Mean (rata-rata)', `x̄ = ${fr('jumlah semua data', 'banyak data')}`, [['x̄', 'mean'], ['jumlah semua data', 'Σx; pada tabel: Σ(nilai × frekuensi)']], 'Data tanpa nilai yang jauh menyimpang.'),
      rumus('Median', 'nilai tengah data terurut', [['ganjil', 'data ke-(n+1)/2'], ['genap', 'rata-rata data ke-n/2 dan ke-(n/2 + 1)']], 'Urutkan dulu! Tahan terhadap nilai ekstrem.'),
      rumus('Modus', 'nilai yang paling sering muncul', [['modus', 'bisa lebih dari satu, bisa tidak ada']], 'Ukuran sepatu paling laku.'),
      rumus('Jangkauan', 'J = x<sub>maks</sub> − x<sub>min</sub>', [['x<sub>maks</sub>', 'data terbesar'], ['x<sub>min</sub>', 'data terkecil']], 'Makin kecil, makin merata.'),
      rumus('Mean gabungan', `x̄ = ${fr('n<sub>1</sub>x̄<sub>1</sub> + n<sub>2</sub>x̄<sub>2</sub>', 'n<sub>1</sub> + n<sub>2</sub>')}`, [['n<sub>1</sub>, n<sub>2</sub>', 'banyak data tiap kelompok'], ['x̄<sub>1</sub>, x̄<sub>2</sub>', 'mean tiap kelompok']], 'Menggabungkan dua kelas.')
    ],
    contoh: contoh(
      ['Data 7, 8, 6, 8, 9, 8, 7. Cari modus dan median.', 'Urut: 6, 7, 7, 8, 8, 8, 9.', 'Modus 8, median data ke-4 = 8.'],
      ['Nilai 6 (2 siswa), 7 (5 siswa), 8 (3 siswa). Meannya?', 'Jumlah = 12 + 35 + 24 = 71.', '71 : 10 = 7,1.'],
      ['Rata-rata 24 siswa 75. Seorang susulan membuat rata-rata menjadi 75,6. Nilainya?', 'Jumlah lama = 24 × 75 = 1.800.', 'Jumlah baru = 25 × 75,6 = 1.890.', 'Nilai susulan = 90.']),
    tips: ['Kalau mean diketahui, ubah dulu menjadi jumlah: jumlah = mean × n.']
  };

  M.d3 = {
    visual: 'peluang',
    intro: 'Peluang mengukur seberapa mungkin suatu kejadian, dari 0 (mustahil) sampai 1 (pasti). Frekuensi relatif adalah hasil percobaan nyata, yang mendekati peluang bila percobaan diperbanyak.',
    rumus: [
      rumus('Peluang kejadian', `P(A) = ${fr('n(A)', 'n(S)')}`, [['P(A)', 'peluang kejadian A'], ['n(A)', 'banyak hasil yang diinginkan'], ['n(S)', 'banyak seluruh hasil yang mungkin']], 'Dadu, koin, kartu, kelereng.'),
      rumus('Komplemen', 'P(bukan A) = 1 − P(A)', [['bukan A', 'semua hasil selain A']], 'Lebih cepat untuk “tidak”.'),
      rumus('Frekuensi relatif', `f<sub>r</sub> = ${fr('banyak kemunculan', 'banyak percobaan')}`, [['f<sub>r</sub>', 'frekuensi relatif']], 'Membaca hasil percobaan.'),
      rumus('Frekuensi harapan', 'F<sub>h</sub> = P(A) × n', [['F<sub>h</sub>', 'perkiraan banyak kemunculan'], ['n', 'banyak percobaan']], 'Memperkirakan hasil banyak percobaan.')
    ],
    contoh: contoh(
      ['Peluang muncul angka ganjil pada dadu?', 'Hasil ganjil: 1, 3, 5.', 'P = 3/6 = 1/2.'],
      ['Koin dilempar 200 kali, angka muncul 92 kali. Frekuensi relatif gambar?', 'Gambar = 108 kali.', '108 : 200 = 0,54.'],
      ['Kantong berisi 4 merah dan 8 putih. Berapa merah harus ditambah agar P(merah) = 1/2?', 'Setelah ditambah x: (4 + x) : (12 + x) = 1 : 2.', '8 + 2x = 12 + x.', 'x = 4.']),
    tips: ['Penyebut adalah SELURUH kemungkinan, bukan yang tidak diinginkan.']
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
