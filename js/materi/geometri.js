/* Materi elemen Geometri dan Pengukuran. */
(function (root) {
  const TKA = root.TKA;
  const M = TKA.materi = TKA.materi || {};
  const { fr } = TKA.h;
  const rumus = (nama, f, arti, pakai) => ({ nama, f, arti, pakai });
  const c = (level, soal, ...langkah) => ({ level, soal, langkah });
  const contoh = (d, m, k) => [c('Dasar', ...d), c('Menengah', ...m), c('Kompleks', ...k)];

  M.g1 = {
    visual: 'sudut',
    intro: 'Dua garis yang berpotongan, dan dua garis sejajar yang dipotong garis transversal, membentuk pasangan sudut dengan hubungan tetap. Kenali pasangannya, lalu buat persamaan.',
    rumus: [
      rumus('Berpelurus', '∠1 + ∠2 = 180°', [['∠1, ∠2', 'sudut bersebelahan pada garis lurus']], 'Sudut pada satu garis lurus.'),
      rumus('Berpenyiku', '∠1 + ∠2 = 90°', [['∠1, ∠2', 'sudut yang membentuk siku-siku']], 'Sudut di pojok siku-siku.'),
      rumus('Bertolak belakang', '∠1 = ∠3', [['∠1, ∠3', 'sudut berhadapan pada dua garis berpotongan']], 'Bentuk huruf X.'),
      rumus('Sehadap dan berseberangan', 'besarnya SAMA', [['sehadap', 'posisi sama di tiap perpotongan (huruf F)'], ['berseberangan', 'berlawanan sisi transversal (huruf Z)']], 'Hanya jika garisnya sejajar.'),
      rumus('Sepihak', '∠1 + ∠2 = 180°', [['sepihak', 'di sisi transversal yang sama (huruf C)']], 'Hanya jika garisnya sejajar.'),
      rumus('Sudut segitiga', '∠A + ∠B + ∠C = 180° &nbsp; sudut luar C = ∠A + ∠B', [['∠A, ∠B, ∠C', 'sudut dalam segitiga']], 'Mencari sudut yang belum diketahui.')
    ],
    contoh: contoh(
      ['Berapa pelurus sudut 115°?', '180° − 115°.', '= 65°.'],
      ['Sudut sehadap: (3x + 5)° dan 80°. Cari x.', '3x + 5 = 80.', 'x = 25.'],
      ['Sudut dalam sepihak (2x + 15)° dan (3x − 35)°. Berapa sudut yang lebih besar?', '(2x + 15) + (3x − 35) = 180.', '5x = 200, x = 40.', 'Sudutnya 95° dan 85°. Yang lebih besar 95°.']),
    tips: ['Tulis dulu jenis pasangannya: sama besar atau berjumlah 180°?']
  };

  M.g2 = {
    visual: 'pythagoras',
    intro: 'Pada segitiga siku-siku, luas persegi pada sisi miring sama dengan jumlah luas persegi pada dua sisi lainnya. Sisi miring selalu di hadapan sudut siku-siku dan paling panjang.',
    rumus: [
      rumus('Teorema Pythagoras', 'c² = a² + b²', [['c', 'sisi miring (hipotenusa)'], ['a, b', 'dua sisi siku-siku']], 'Mencari sisi miring: c = √(a² + b²).'),
      rumus('Mencari sisi siku-siku', 'a² = c² − b²', [['a', 'sisi yang dicari'], ['b', 'sisi siku-siku lain']], 'Kurangkan, jangan dijumlahkan.'),
      rumus('Tripel Pythagoras', '3-4-5 &nbsp; 5-12-13 &nbsp; 8-15-17 &nbsp; 7-24-25', [['tripel', 'tiga bilangan bulat yang memenuhi rumus, juga kelipatannya']], 'Menjawab cepat tanpa akar.'),
      rumus('Diagonal ruang balok', 'd² = p² + l² + t²', [['d', 'diagonal ruang'], ['p, l, t', 'panjang, lebar, tinggi']], 'Benda terpanjang yang muat di kotak.'),
      rumus('Uji jenis segitiga', 'c² = a² + b² siku; &gt; tumpul; &lt; lancip', [['c', 'sisi terpanjang']], 'Membuktikan segitiga siku-siku.')
    ],
    contoh: contoh(
      ['Sisi siku-siku 6 dan 8. Berapa sisi miringnya?', 'c² = 36 + 64 = 100.', 'c = 10.'],
      ['Tangga 13 m, kaki tangga 5 m dari tembok. Berapa tinggi ujungnya?', 't² = 13² − 5² = 169 − 25 = 144.', 't = 12 m.'],
      ['Trapesium sama kaki: sisi sejajar 10 dan 22 cm, tinggi 8 cm. Berapa kelilingnya?', 'Alas segitiga di tiap ujung = (22 − 10) : 2 = 6.', 'Sisi miring = √(6² + 8²) = 10.', 'Keliling = 10 + 22 + 10 + 10 = 52 cm.']),
    tips: ['Selalu gambar dulu dan tandai sudut siku-sikunya.']
  };

  M.g3 = {
    visual: 'sebangun',
    intro: 'Kongruen berarti bentuk dan ukurannya sama persis. Sebangun berarti bentuknya sama tetapi ukurannya boleh berbeda: sudut bersesuaian sama besar dan sisi bersesuaian sebanding.',
    rumus: [
      rumus('Perbandingan sisi sebangun', `${fr('a′', 'a')} = ${fr('b′', 'b')} = ${fr('c′', 'c')} = k`, [['a, b, c', 'sisi bangun asal'], ['a′, b′, c′', 'sisi bersesuaian'], ['k', 'faktor skala']], 'Foto diperbesar, bayangan pohon.'),
      rumus('Luas dan keliling', 'K′ = k × K &nbsp; L′ = k² × L', [['K, L', 'keliling dan luas asal'], ['K′, L′', 'keliling dan luas baru']], 'Luas naik dengan kuadrat skala.'),
      rumus('Garis sejajar alas', `${fr('DE', 'BC')} = ${fr('AD', 'AB')}`, [['DE', 'garis di dalam segitiga yang sejajar BC'], ['AB', 'seluruh sisi (AD + DB), bukan hanya DB']], 'Soal segitiga bersarang.'),
      rumus('Syarat kongruen segitiga', 'S-S-S, S-Sd-S, Sd-S-Sd, Sd-Sd-S', [['S', 'sisi sama panjang'], ['Sd', 'sudut sama besar']], 'Sudut-sudut-sudut saja TIDAK cukup.')
    ],
    contoh: contoh(
      ['Persegi panjang 4 × 6 diperbesar menjadi lebar 12. Tingginya?', 'k = 12 : 4 = 3.', 'Tinggi = 6 × 3 = 18.'],
      ['DE ∥ BC, AD = 4, DB = 6, DE = 8. Cari BC.', 'AB = 10.', '8 : BC = 4 : 10, jadi BC = 20.'],
      ['Foto 24 × 36 cm ditempel pada karton lebar 30 cm, sisa kiri, kanan, atas 3 cm. Foto sebangun dengan karton. Sisa bawahnya?', 'Sebangun: 24 : 30 = 36 : t, jadi t = 45 cm.', 'Sisa bawah = 45 − 36 − 3 = 6 cm.', 'Selalu cocokkan sisi lebar dengan lebar.']),
    tips: ['Pasangkan sisi yang menghadap sudut yang sama.']
  };

  M.g4 = {
    visual: 'jaring',
    intro: 'Jaring-jaring adalah bangun ruang yang dibuka menjadi bangun datar. Jumlah luas semua bagiannya adalah luas permukaan bangun itu.',
    rumus: [
      rumus('Kubus dan balok', 'L = 6s² &nbsp; L = 2(pl + pt + lt)', [['s', 'rusuk kubus'], ['p, l, t', 'panjang, lebar, tinggi']], 'Membungkus kado, mengecat kotak.'),
      rumus('Tabung', 'L = 2πr(r + t)', [['r', 'jari-jari alas'], ['t', 'tinggi'], ['π', '22/7 atau 3,14']], 'Selimutnya persegi panjang 2πr × t.'),
      rumus('Kerucut', `L = πr(r + s) &nbsp; θ = ${fr('r', 's')} × 360°`, [['s', 'garis pelukis'], ['θ', 'sudut pusat juring selimut']], 'Membuat topi ulang tahun.'),
      rumus('Prisma dan limas', 'prisma: 2 × alas + keliling alas × t; limas: alas + semua sisi tegak', [['alas', 'luas alas'], ['t', 'tinggi prisma']], 'Tenda dan atap.'),
      rumus('Rumus Euler', 'S + T = R + 2', [['S', 'banyak sisi'], ['T', 'banyak titik sudut'], ['R', 'banyak rusuk']], 'Mengecek hitungan sisi dan rusuk.')
    ],
    contoh: contoh(
      ['Luas jaring-jaring kubus rusuk 5 cm?', '6 persegi × 25.', '= 150 cm².'],
      ['Jaring-jaring tabung r = 7, t = 10. Ukuran persegi panjangnya?', 'Panjang = 2 × 22/7 × 7 = 44.', 'Lebar = tinggi = 10.'],
      ['Kotak tanpa tutup 20 × 15 × 10 cm. Berapa karton untuk 5 kotak?', 'Satu kotak: 20×15 + 2(20×10) + 2(15×10) = 1.000 cm².', '5 kotak = 5.000 cm².', 'Ingat: tanpa tutup berarti alas dihitung sekali saja.']),
    tips: ['Bayangkan melipatnya: adakah sisi yang bertumpuk?']
  };

  M.g5 = {
    visual: 'transformasi',
    intro: 'Transformasi memindahkan atau mengubah ukuran bangun pada bidang koordinat: translasi (geser), refleksi (cermin), rotasi (putar), dan dilatasi (perbesar atau perkecil).',
    rumus: [
      rumus('Translasi', '(x, y) → (x + a, y + b)', [['a', 'geser mendatar (+ ke kanan)'], ['b', 'geser tegak (+ ke atas)']], 'Bentuk dan arah tetap.'),
      rumus('Refleksi', 'sumbu-x: (x, −y) &nbsp; sumbu-y: (−x, y)<br>y = x: (y, x) &nbsp; y = −x: (−y, −x)', [['x, y', 'koordinat titik asal']], 'Bayangan cermin.'),
      rumus('Refleksi garis x = h dan y = k', '(2h − x, y) &nbsp; (x, 2k − y)', [['h, k', 'letak garis cermin']], 'Jarak ke cermin sama di kedua sisi.'),
      rumus('Rotasi pusat O', '90°: (−y, x) &nbsp; 180°: (−x, −y) &nbsp; 270°: (y, −x)', [['90°', 'berlawanan arah jarum jam (positif)']], '−90° sama dengan 270°.'),
      rumus('Dilatasi', '(x, y) → (p + k(x − p), q + k(y − q))', [['(p, q)', 'pusat dilatasi'], ['k', 'faktor skala; negatif berarti berseberangan']], 'Luas bayangan = k² × luas asal.')
    ],
    contoh: contoh(
      ['A(2, 3) ditranslasikan (4, −5).', '(2 + 4, 3 − 5).', 'A′(6, −2).'],
      ['B(−3, 5) dirotasi 90° berlawanan jarum jam.', 'Aturan (−y, x).', 'B′(−5, −3).'],
      ['C(5, 4) didilatasi pusat (1, 2) dengan k = 3.', 'Selisih dari pusat: (4, 2).', 'Kali 3: (12, 6).', 'Tambah pusat: C′(13, 8).']),
    tips: ['Kalau lupa aturan rotasi, gambar titik (1, 0) lalu putar.']
  };

  M.g6 = {
    visual: 'luas',
    intro: 'Keliling adalah panjang batas bangun, luas adalah besar daerah di dalamnya. Bangun gabungan dipecah menjadi bangun dasar, lalu ditambah atau dikurangi.',
    rumus: [
      rumus('Persegi panjang', 'L = p × l &nbsp; K = 2(p + l)', [['p', 'panjang'], ['l', 'lebar']], 'Lantai, lapangan, pagar.'),
      rumus('Segitiga', `L = ${fr('1', '2')} × a × t`, [['a', 'alas'], ['t', 'tinggi, tegak lurus alas']], 'Semua jenis segitiga.'),
      rumus('Jajargenjang dan trapesium', `L = a × t &nbsp; L = ${fr('1', '2')} × (a + b) × t`, [['a, b', 'sisi sejajar'], ['t', 'jarak tegak lurus antar sisi sejajar']], 'Atap, lahan miring.'),
      rumus('Belah ketupat dan layang-layang', `L = ${fr('d<sub>1</sub> × d<sub>2</sub>', '2')}`, [['d<sub>1</sub>, d<sub>2</sub>', 'panjang diagonal']], 'Layang-layang.'),
      rumus('Lingkaran', 'L = πr² &nbsp; K = 2πr = πd', [['r', 'jari-jari'], ['d', 'diameter = 2r'], ['π', '22/7 jika r kelipatan 7, selain itu 3,14']], 'Roda, kolam bundar.'),
      rumus('Juring dan busur', `bagian = ${fr('θ', '360°')} × lingkaran penuh`, [['θ', 'sudut pusat']], 'Potongan piza.')
    ],
    contoh: contoh(
      ['Luas dan keliling persegi panjang 12 × 8?', 'L = 96.', 'K = 2 × 20 = 40.'],
      ['Roda berdiameter 70 cm berputar 100 kali. Jarak tempuhnya?', 'K = 22/7 × 70 = 220 cm.', '100 × 220 = 22.000 cm = 220 m.'],
      ['Persegi 28 cm, di dalamnya 4 lingkaran berdiameter 14 cm. Luas di luar lingkaran?', 'Luas persegi = 784.', 'Satu lingkaran = 22/7 × 7 × 7 = 154; empat = 616.', 'Sisa = 784 − 616 = 168 cm².']),
    tips: ['Cek satuan: keliling cm, luas cm². 1 m² = 10.000 cm².']
  };

  M.g7 = {
    visual: 'volume',
    intro: 'Volume adalah banyaknya ruang di dalam bangun. Prisma (termasuk balok, kubus, dan tabung) memakai luas alas × tinggi. Limas dan kerucut sepertiganya.',
    rumus: [
      rumus('Prisma', 'V = L<sub>alas</sub> × t', [['L<sub>alas</sub>', 'luas alas, bentuk apa saja'], ['t', 'tinggi prisma']], 'Balok: p × l × t. Kubus: s³.'),
      rumus('Limas', `V = ${fr('1', '3')} × L<sub>alas</sub> × t`, [['t', 'tinggi tegak dari alas ke puncak']], 'Piramida.'),
      rumus('Bola', `V = ${fr('4', '3')} × π × r³`, [['r', 'jari-jari bola']], 'Bola, tandon bulat.'),
      rumus('Tambahan: tabung dan kerucut', `V = πr²t &nbsp; V = ${fr('1', '3')}πr²t`, [['r', 'jari-jari alas'], ['t', 'tinggi']], 'Tabung adalah prisma beralas lingkaran; kerucut limas beralas lingkaran.'),
      rumus('Satuan', '1 liter = 1 dm³ = 1.000 cm³', [['dm', '10 cm']], 'Soal akuarium dan debit.')
    ],
    contoh: contoh(
      ['Volume balok 10 × 6 × 4?', 'p × l × t.', '= 240 cm³.'],
      ['Limas beralas persegi 12 cm, tinggi 10 cm. Volumenya?', 'Luas alas 144.', 'V = 1/3 × 144 × 10 = 480 cm³.'],
      ['Akuarium 80 × 40 × 50 cm diisi 3/4 penuh dengan debit 4 liter/menit. Berapa lama?', 'Volume penuh = 160.000 cm³ = 160 liter.', '3/4 × 160 = 120 liter.', '120 : 4 = 30 menit.']),
    tips: ['Kalau rusuk dikali k, volume dikali k³.']
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
