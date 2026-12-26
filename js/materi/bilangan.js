/* Materi elemen Bilangan. */
(function (root) {
  const TKA = root.TKA;
  const M = TKA.materi = TKA.materi || {};
  const { fr } = TKA.h;
  const rumus = (nama, f, arti, pakai) => ({ nama, f, arti, pakai });
  const c = (level, soal, ...langkah) => ({ level, soal, langkah });
  const contoh = (d, m, k) => [c('Dasar', ...d), c('Menengah', ...m), c('Kompleks', ...k)];

  M.b1 = {
    visual: 'garisBilangan',
    intro: 'Bilangan real mencakup bilangan bulat (…, −2, −1, 0, 1, 2, …), pecahan atau desimal yang bisa ditulis a/b (rasional), dan yang tidak bisa (irasional, seperti √2 dan π). Semua soal hitungan TKA berdiri di atas aturan ini.',
    rumus: [
      rumus('Urutan operasi', 'kurung → pangkat/akar → × : → + −', [['× :', 'setara, kerjakan dari kiri'], ['+ −', 'setara, kerjakan dari kiri']], 'Setiap kali ada lebih dari satu operasi.'),
      rumus('Tanda pada perkalian dan pembagian', '(−) × (−) = (+) &nbsp; (−) × (+) = (−)', [['(+)', 'bilangan positif'], ['(−)', 'bilangan negatif']], 'Tanda sama hasilnya positif, tanda beda hasilnya negatif.'),
      rumus('Jumlah pecahan', `${fr('a', 'b')} + ${fr('c', 'd')} = ${fr('ad + bc', 'bd')}`, [['a, c', 'pembilang'], ['b, d', 'penyebut, tidak boleh nol']], 'Saat penyebut berbeda, samakan dulu.'),
      rumus('Sifat distributif', 'a × (b + c) = a × b + a × c', [['a', 'pengali di luar kurung'], ['b, c', 'suku di dalam kurung']], 'Mempercepat hitungan, misalnya 7 × 98 = 7 × 100 − 7 × 2.'),
      rumus('Persen', 'p% dari N = ' + fr('p', '100') + ' × N', [['p', 'banyak persen'], ['N', 'nilai keseluruhan']], 'Diskon, untung, rugi, pajak.')
    ],
    contoh: contoh(
      ['Hitung 12 + (−4) × 3.', 'Perkalian dulu: (−4) × 3 = −12.', 'Lalu 12 + (−12) = 0.'],
      [`Hitung ${fr(2, 3)} + ${fr(1, 4)}.`, 'Penyebut sama terkecil adalah 12.', `${fr(8, 12)} + ${fr(3, 12)} = ${fr(11, 12)}.`],
      ['Sepatu Rp200.000 didiskon 20%, lalu didiskon lagi 10%. Berapa harga akhirnya?', 'Diskon pertama: 80% × 200.000 = 160.000.', 'Diskon kedua dihitung dari 160.000: 90% × 160.000 = 144.000.', 'Jadi Rp144.000, bukan Rp140.000 (30% sekaligus).']),
    tips: ['Kerjakan tanda negatif pelan-pelan; tulis kurungnya.', 'Untuk diskon bertingkat, kalikan sisa persennya: 80% × 90% = 72%.']
  };

  M.b2 = {
    visual: 'pangkat',
    intro: 'Pangkat adalah perkalian berulang, akar adalah kebalikannya, dan notasi ilmiah adalah cara singkat menulis bilangan yang sangat besar atau sangat kecil memakai pangkat 10.',
    rumus: [
      rumus('Arti pangkat', 'a<sup>n</sup> = a × a × … × a (n faktor)', [['a', 'basis, bilangan yang dikalikan'], ['n', 'pangkat, banyaknya faktor']], 'Dasar semua sifat pangkat.'),
      rumus('Kali dan bagi basis sama', 'a<sup>m</sup> × a<sup>n</sup> = a<sup>m+n</sup> &nbsp; a<sup>m</sup> : a<sup>n</sup> = a<sup>m−n</sup>', [['a', 'basis yang sama, bukan nol'], ['m, n', 'pangkat']], 'Hanya jika basisnya sama.'),
      rumus('Pangkat dipangkatkan', '(a<sup>m</sup>)<sup>n</sup> = a<sup>m×n</sup>', [['m, n', 'kedua pangkat dikalikan']], 'Misalnya (2³)² = 2⁶.'),
      rumus('Pangkat nol dan negatif', `a<sup>0</sup> = 1 &nbsp; a<sup>−n</sup> = ${fr('1', 'a<sup>n</sup>')}`, [['a', 'bukan nol'], ['−n', 'pangkat negatif berarti kebalikan']], 'Muncul pada notasi ilmiah bilangan kecil.'),
      rumus('Menyederhanakan akar', '√(a × b) = √a × √b', [['a', 'pilih bilangan kuadrat terbesar (4, 9, 16, …)'], ['b', 'sisanya']], 'Misalnya √50 = √25 × √2 = 5√2.'),
      rumus('Merasionalkan', `${fr('a', '√b')} = ${fr('a√b', 'b')}`, [['a', 'pembilang'], ['b', 'bilangan positif di bawah akar']], 'Agar penyebut tidak berbentuk akar.'),
      rumus('Notasi ilmiah', 'a × 10<sup>n</sup>, dengan 1 ≤ a &lt; 10', [['a', 'angka penting di depan'], ['n', 'banyak geseran koma; positif untuk bilangan besar, negatif untuk bilangan kecil']], 'Jarak planet, ukuran sel.')
    ],
    contoh: contoh(
      ['Sederhanakan 3⁴ × 3².', 'Basis sama, pangkat dijumlahkan.', '3⁶ = 729.'],
      ['Sederhanakan √72 + √18.', '√72 = √36 × √2 = 6√2.', '√18 = √9 × √2 = 3√2.', 'Jumlahnya 9√2.'],
      ['Hitung (6 × 10⁵) × (5 × 10⁻²) dalam notasi ilmiah.', 'Kalikan angka: 6 × 5 = 30. Jumlahkan pangkat: 5 + (−2) = 3.', '30 × 10³ belum baku karena 30 ≥ 10.', 'Ubah menjadi 3 × 10⁴.']),
    tips: ['√(a² + b²) tidak sama dengan a + b.', 'Hafalkan kuadrat 1–20 dan pangkat tiga 1–10.']
  };

  M.b3 = {
    visual: 'akar',
    intro: 'Estimasi berarti memperkirakan hasil dengan bilangan yang dibulatkan. Gunanya untuk menjawab cepat dan memeriksa apakah jawaban hitunganmu masuk akal.',
    rumus: [
      rumus('Aturan pembulatan', 'angka berikutnya ≥ 5 → naik; &lt; 5 → tetap', [['angka berikutnya', 'angka tepat di kanan tempat yang dibulatkan']], 'Membulatkan ke satuan, puluhan, ratusan, atau desimal.'),
      rumus('Perkiraan hasil kali', 'a × b ≈ bulat(a) × bulat(b)', [['≈', 'kira-kira sama dengan'], ['bulat', 'dibulatkan ke puluhan atau ratusan']], '49 × 21 ≈ 50 × 20 = 1.000.'),
      rumus('Letak akar', 'jika k² &lt; n &lt; (k+1)², maka k &lt; √n &lt; k+1', [['n', 'bilangan di bawah akar'], ['k', 'bilangan bulat']], 'Memperkirakan akar yang tidak pas.'),
      rumus('Pendekatan akar', '√n ≈ k + ' + fr('n − k²', '2k + 1'), [['k²', 'bilangan kuadrat terdekat di bawah n'], ['2k + 1', 'jarak ke kuadrat berikutnya']], 'Perkiraan satu desimal tanpa kalkulator.')
    ],
    contoh: contoh(
      ['Bulatkan 4.768 ke ratusan terdekat.', 'Lihat angka puluhan: 6.', 'Karena ≥ 5, ratusannya naik: 4.800.'],
      ['Perkirakan √60.', '7² = 49 dan 8² = 64, jadi di antara 7 dan 8.', '√60 ≈ 7 + 11/15 ≈ 7,7.'],
      ['Ani membawa Rp50.000 untuk barang Rp18.900, Rp14.200, dan Rp16.750. Cukupkah?', 'Bulatkan ke atas agar aman: 19.000 + 15.000 + 17.000 = 51.000.', 'Perkiraan atas melebihi, jadi hitung teliti: 18.900 + 14.200 + 16.750 = 49.850.', 'Cukup, sisa Rp150. Jika perkiraan dekat batas, selalu hitung teliti.']),
    tips: ['Baca kata “kira-kira” dan lihat tingkat pembulatan yang diminta.']
  };

  M.b4 = {
    visual: 'pohon',
    intro: 'Faktorisasi prima memecah bilangan asli menjadi perkalian bilangan prima (2, 3, 5, 7, 11, …). Dari sinilah FPB dan KPK ditemukan.',
    rumus: [
      rumus('Faktorisasi prima', 'n = p<sup>a</sup> × q<sup>b</sup> × …', [['n', 'bilangan yang dipecah'], ['p, q', 'bilangan prima'], ['a, b', 'berapa kali prima itu muncul']], 'Buat pohon faktor.'),
      rumus('FPB', 'prima yang SAMA, pangkat TERKECIL', [['FPB', 'faktor persekutuan terbesar']], 'Membagi ke kelompok sebanyak-banyaknya.'),
      rumus('KPK', 'SEMUA prima, pangkat TERBESAR', [['KPK', 'kelipatan persekutuan terkecil']], 'Kejadian yang terjadi bersamaan lagi.'),
      rumus('Hubungan FPB dan KPK', 'FPB(a,b) × KPK(a,b) = a × b', [['a, b', 'dua bilangan asli']], 'Mencari salah satunya dengan cepat.')
    ],
    contoh: contoh(
      ['Faktorisasi prima 84.', '84 = 2 × 42 = 2 × 2 × 21.', '84 = 2² × 3 × 7.'],
      ['Cari FPB dan KPK dari 24 dan 36.', '24 = 2³ × 3 dan 36 = 2² × 3².', 'FPB = 2² × 3 = 12.', 'KPK = 2³ × 3² = 72.'],
      ['Dua lampu menyala tiap 12 dan 18 detik. Dalam 5 menit, berapa kali menyala bersamaan setelah awal?', 'KPK(12, 18) = 36 detik.', '5 menit = 300 detik.', '300 : 36 = 8,33, jadi 8 kali.']),
    tips: ['“Paling banyak kelompok” → FPB. “Bersama lagi” → KPK.']
  };

  M.b5 = {
    visual: 'skala',
    intro: 'Rasio membandingkan dua besaran. Skala adalah rasio antara ukuran gambar dan ukuran sebenarnya, sedangkan laju menunjukkan seberapa cepat suatu besaran berubah.',
    rumus: [
      rumus('Rasio', `a : b = ${fr('a', 'b')}`, [['a, b', 'dua besaran dengan satuan sama']], 'Sederhanakan dengan membagi FPB-nya.'),
      rumus('Skala', `skala = ${fr('jarak pada peta', 'jarak sebenarnya')}`, [['jarak pada peta', 'diukur dalam cm'], ['jarak sebenarnya', 'juga harus dalam cm sebelum dibagi']], '1 km = 100.000 cm.'),
      rumus('Kecepatan', `v = ${fr('s', 't')}`, [['v', 'kecepatan'], ['s', 'jarak'], ['t', 'waktu']], 'Juga s = v × t dan t = s : v.'),
      rumus('Debit', `Q = ${fr('V', 't')}`, [['Q', 'debit'], ['V', 'volume air'], ['t', 'waktu']], 'Mengisi atau mengosongkan bak.'),
      rumus('Laju perubahan', `laju = ${fr('nilai akhir − nilai awal', 'lama waktu')}`, [['nilai', 'besaran yang berubah: suhu, isi, tinggi']], 'Perubahan per satuan waktu.')
    ],
    contoh: contoh(
      ['Sederhanakan rasio 45 : 60.', 'FPB-nya 15.', 'Hasil 3 : 4.'],
      ['Peta berskala 1 : 200.000. Dua desa berjarak 7,5 cm. Berapa km sebenarnya?', '7,5 × 200.000 = 1.500.000 cm.', '1.500.000 : 100.000 = 15 km.'],
      ['A : B = 2 : 3 dan B : C = 4 : 5. Jika jumlah A + B + C = 105, berapa C?', 'Samakan B (KPK 3 dan 4 = 12): A : B : C = 8 : 12 : 15.', 'Jumlah bagian 35, jadi 1 bagian = 3.', 'C = 15 × 3 = 45.']),
    tips: ['Samakan satuan sebelum membuat rasio.']
  };

  M.b6 = {
    visual: 'banding',
    intro: 'Senilai: satu besaran naik, yang lain ikut naik dengan faktor yang sama. Berbalik nilai: satu naik, yang lain turun. Menentukan jenisnya adalah langkah pertama.',
    rumus: [
      rumus('Senilai', `${fr('a<sub>1</sub>', 'b<sub>1</sub>')} = ${fr('a<sub>2</sub>', 'b<sub>2</sub>')}`, [['a<sub>1</sub>, b<sub>1</sub>', 'pasangan yang diketahui'], ['a<sub>2</sub>, b<sub>2</sub>', 'pasangan baru']], 'Barang dan harga, bensin dan jarak.'),
      rumus('Berbalik nilai', 'a<sub>1</sub> × b<sub>1</sub> = a<sub>2</sub> × b<sub>2</sub>', [['a', 'misalnya banyak pekerja'], ['b', 'misalnya lama pekerjaan']], 'Pekerja dan hari, kecepatan dan waktu.'),
      rumus('Sisa pekerjaan', 'pekerjaan = pekerja × hari', [['pekerjaan', 'satuan hari-orang'], ['pekerja, hari', 'yang sedang dihitung']], 'Proyek yang sempat berhenti.')
    ],
    contoh: contoh(
      ['4 kg jeruk Rp60.000. Berapa harga 7 kg?', 'Senilai: 1 kg = 15.000.', '7 kg = Rp105.000.'],
      ['15 pekerja selesai 24 hari. Jika 18 pekerja, berapa hari?', 'Berbalik nilai: 15 × 24 = 18 × x.', 'x = 360 : 18 = 20 hari.'],
      ['Proyek 40 hari untuk 20 pekerja. Setelah 10 hari, berhenti 6 hari. Berapa tambahan pekerja?', 'Sisa pekerjaan = 20 × 30 = 600 hari-orang.', 'Sisa waktu = 40 − 10 − 6 = 24 hari.', 'Perlu 600 : 24 = 25 orang, tambah 5 orang.']),
    tips: ['Tanya dirimu: kalau yang ini ditambah, yang itu jadi lebih banyak atau lebih sedikit?']
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
