/* Materi elemen Aljabar. */
(function (root) {
  const TKA = root.TKA;
  const M = TKA.materi = TKA.materi || {};
  const { fr } = TKA.h;
  const rumus = (nama, f, arti, pakai) => ({ nama, f, arti, pakai });
  const c = (level, soal, ...langkah) => ({ level, soal, langkah });
  const contoh = (d, m, k) => [c('Dasar', ...d), c('Menengah', ...m), c('Kompleks', ...k)];

  M.a1 = {
    visual: 'ubin',
    intro: 'Bentuk aljabar memakai huruf (variabel) untuk bilangan yang belum diketahui. Pada 3x + 5: 3 adalah koefisien, x variabel, dan 5 konstanta. Suku sejenis punya variabel dan pangkat yang sama.',
    rumus: [
      rumus('Distributif', 'a(b + c) = ab + ac', [['a', 'pengali di luar'], ['b, c', 'suku di dalam kurung']], 'Membuka kurung.'),
      rumus('Komutatif dan asosiatif', 'a + b = b + a &nbsp; (a + b) + c = a + (b + c)', [['a, b, c', 'bilangan atau suku apa saja']], 'Mengatur ulang agar suku sejenis berdekatan. Berlaku juga untuk ×, tidak untuk − dan :.'),
      rumus('Kuadrat suku dua', '(a ± b)² = a² ± 2ab + b²', [['a², b²', 'kuadrat masing-masing suku'], ['2ab', 'suku tengah yang sering terlupa']], '(x + 3)² = x² + 6x + 9.'),
      rumus('Selisih dua kuadrat', 'a² − b² = (a + b)(a − b)', [['a, b', 'akar dari masing-masing suku']], 'Memfaktorkan x² − 25 atau menghitung 51² − 49².'),
      rumus('Faktorisasi x² + bx + c', 'x² + bx + c = (x + p)(x + q)', [['p + q', 'harus sama dengan b'], ['p × q', 'harus sama dengan c']], 'Mencari dua bilangan yang pas.')
    ],
    contoh: contoh(
      ['Sederhanakan 5a + 3b − 2a + 4b.', 'Suku a: 5a − 2a = 3a.', 'Suku b: 3b + 4b = 7b. Hasil 3a + 7b.'],
      ['Jabarkan (2x − 3)(x + 5).', '2x·x + 2x·5 − 3·x − 3·5.', '= 2x² + 7x − 15.'],
      ['Diketahui x + y = 10 dan xy = 21. Berapa x² + y²?', '(x + y)² = x² + 2xy + y².', '100 = x² + y² + 42.', 'x² + y² = 58.']),
    tips: ['Tanda minus di depan kurung membalik SEMUA tanda di dalamnya.']
  };

  M.a2 = {
    visual: 'pertidaksamaan',
    intro: 'Persamaan menyatakan dua ruas sama besar (=). Pertidaksamaan memakai &lt;, &gt;, ≤, atau ≥. Menyelesaikannya berarti mencari nilai variabel yang membuat pernyataan itu benar.',
    rumus: [
      rumus('Bentuk umum', 'ax + b = c', [['a', 'koefisien, bukan nol'], ['x', 'variabel yang dicari'], ['b, c', 'konstanta']], 'x = (c − b) : a.'),
      rumus('Aturan neraca', 'lakukan operasi yang SAMA pada kedua ruas', [['operasi', '+, −, ×, atau : (bukan nol)']], 'Cara aman memindahkan suku.'),
      rumus('Balik tanda', 'jika −x &lt; a, maka x &gt; −a', [['a', 'bilangan apa saja']], 'Saat mengali atau membagi dengan bilangan negatif.'),
      rumus('Kata kunci', '“paling banyak” ≤ &nbsp; “paling sedikit” ≥', [['≤', 'tidak lebih dari'], ['≥', 'tidak kurang dari']], 'Menerjemahkan soal cerita.')
    ],
    contoh: contoh(
      ['Selesaikan 3x + 4 = 19.', '3x = 15.', 'x = 5.'],
      ['Selesaikan 5 − 2x ≥ 11.', '−2x ≥ 6.', 'Dibagi −2, tanda dibalik: x ≤ −3.'],
      ['Panjang persegi panjang 5 cm lebih dari lebarnya dan kelilingnya paling banyak 50 cm. Berapa lebar terbesar?', 'Lebar x, panjang x + 5.', '2(2x + 5) ≤ 50, jadi 4x ≤ 40.', 'x ≤ 10. Lebar terbesar 10 cm.']),
    tips: ['Cek jawaban dengan memasukkan kembali ke soal.']
  };

  M.a3 = {
    visual: 'duaGaris',
    intro: 'SPLDV adalah dua persamaan linear dengan dua variabel yang harus benar bersamaan. Di grafik, penyelesaiannya adalah titik potong dua garis.',
    rumus: [
      rumus('Bentuk umum', 'ax + by = c &nbsp; dan &nbsp; dx + ey = f', [['x, y', 'variabel yang dicari'], ['a, b, d, e', 'koefisien'], ['c, f', 'konstanta']], 'Model soal cerita dua hal yang tidak diketahui.'),
      rumus('Substitusi', 'y = … &nbsp;→ masukkan ke persamaan lain', [['substitusi', 'mengganti variabel dengan bentuk yang setara']], 'Enak jika ada variabel berkoefisien 1.'),
      rumus('Eliminasi', 'samakan koefisien, lalu + atau −', [['eliminasi', 'menghilangkan satu variabel']], 'Tanda sama dikurangkan, tanda beda dijumlahkan.'),
      rumus('Jumlah dan selisih', `x = ${fr('S + D', '2')} &nbsp; y = ${fr('S − D', '2')}`, [['S', 'x + y'], ['D', 'x − y']], 'Jalan pintas soal jumlah-selisih.')
    ],
    contoh: contoh(
      ['x + y = 9 dan x − y = 3.', 'Jumlahkan: 2x = 12, x = 6.', 'y = 9 − 6 = 3.'],
      ['2x + 3y = 16 dan x + y = 7.', 'Kalikan persamaan kedua dengan 2: 2x + 2y = 14.', 'Kurangkan: y = 2, lalu x = 5.'],
      ['3 pensil dan 2 buku Rp19.000; 5 pensil dan 4 buku Rp35.000. Berapa 1 pensil + 1 buku?', '3p + 2b = 19.000 (×2): 6p + 4b = 38.000.', 'Kurangi 5p + 4b = 35.000: p = 3.000.', 'b = 5.000, jadi p + b = Rp8.000.']),
    tips: ['Tulis arti x dan y sebelum membuat persamaan.', 'Baca lagi yang ditanya: sering bukan hanya x.']
  };

  M.a4 = {
    visual: 'fungsi',
    intro: 'Relasi memasangkan anggota dua himpunan. Fungsi adalah relasi khusus: setiap anggota domain (masukan) punya tepat satu pasangan di kodomain. Himpunan hasil yang terpakai disebut range.',
    rumus: [
      rumus('Fungsi linear', 'f(x) = ax + b', [['x', 'masukan (anggota domain)'], ['f(x)', 'keluaran (bayangan)'], ['a', 'kemiringan: perubahan f tiap x naik 1'], ['b', 'nilai f(0), titik potong sumbu-y']], 'Tarif, tabungan, konversi satuan.'),
      rumus('Mencari a dari dua titik', `a = ${fr('f(q) − f(p)', 'q − p')}`, [['p, q', 'dua masukan berbeda'], ['f(p), f(q)', 'keluarannya']], 'Lalu b = f(p) − a × p.'),
      rumus('Banyak pemetaan', 'banyak fungsi A → B = n(B)<sup>n(A)</sup>', [['n(A)', 'banyak anggota domain'], ['n(B)', 'banyak anggota kodomain']], 'Menghitung kemungkinan fungsi.'),
      rumus('Penyajian', 'diagram panah, pasangan berurutan, tabel, grafik', [['(x, y)', 'x dipasangkan dengan y']], 'Empat cara menunjukkan relasi yang sama.')
    ],
    contoh: contoh(
      ['f(x) = 3x − 2. Berapa f(4)?', 'Ganti x dengan 4.', '3 × 4 − 2 = 10.'],
      ['f(x) = 2x + 5 dan f(k) = 17. Cari k.', '2k + 5 = 17.', 'k = 6.'],
      ['f(x) = ax + b, f(2) = 1 dan f(5) = 10. Cari f(8).', 'a = (10 − 1) : (5 − 2) = 3.', 'b = 1 − 3 × 2 = −5.', 'f(8) = 24 − 5 = 19.']),
    tips: ['Fungsi boleh punya dua masukan dengan keluaran sama, tetapi tidak sebaliknya.']
  };

  M.a5 = {
    visual: 'barisan',
    intro: 'Barisan adalah urutan bilangan berpola. Deret adalah jumlah suku-sukunya. Aritmetika bertambah dengan beda tetap, geometri dikali dengan rasio tetap.',
    rumus: [
      rumus('Suku ke-n aritmetika', 'U<sub>n</sub> = a + (n − 1)b', [['U<sub>n</sub>', 'suku ke-n'], ['a', 'suku pertama'], ['b', 'beda = U<sub>2</sub> − U<sub>1</sub>'], ['n', 'nomor suku']], 'Kursi per baris, tabungan tetap.'),
      rumus('Jumlah n suku aritmetika', `S<sub>n</sub> = ${fr('n', '2')} (2a + (n − 1)b) = ${fr('n', '2')} (a + U<sub>n</sub>)`, [['S<sub>n</sub>', 'jumlah n suku pertama'], ['U<sub>n</sub>', 'suku terakhir']], 'Total kursi, total tabungan.'),
      rumus('Suku ke-n geometri', 'U<sub>n</sub> = a × r<sup>n−1</sup>', [['r', 'rasio = U<sub>2</sub> : U<sub>1</sub>']], 'Bakteri membelah, lipatan kertas.'),
      rumus('Jumlah n suku geometri', `S<sub>n</sub> = a × ${fr('r<sup>n</sup> − 1', 'r − 1')}`, [['r', 'rasio, tidak sama dengan 1']], 'Total dari pertumbuhan berlipat.')
    ],
    contoh: contoh(
      ['Suku ke-10 dari 4, 7, 10, …', 'a = 4, b = 3.', 'U10 = 4 + 9 × 3 = 31.'],
      ['Jumlah 20 suku pertama 2 + 5 + 8 + …', 'a = 2, b = 3, n = 20.', 'S20 = 10 × (4 + 57) = 610.'],
      ['U3 = 11 dan U8 = 31. Berapa S10?', 'b = (31 − 11) : (8 − 3) = 4.', 'a = 11 − 2 × 4 = 3.', 'S10 = 5 × (6 + 36) = 210.']),
    tips: ['Ditanya “suku ke-” pakai U; ditanya “jumlah seluruh” pakai S.']
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
