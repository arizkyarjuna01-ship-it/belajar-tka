/* Generator soal elemen Bilangan. Tiap pola: r -> {q, a (kunci), w (pengecoh), s (langkah), f?, fig?} */
(function (root) {
  const TKA = root.TKA;
  const { fmt, gcd, lcm, fr, F, hasil, sup, par, rp, satuan } = TKA.h;

  /* dua bilangan asli berbeda yang saling prima */
  const koprima = (r, lo, hi) => {
    let m, n;
    do { m = r.int(lo, hi); n = r.int(lo, hi); } while (m === n || gcd(m, n) !== 1);
    return [m, n];
  };
  const pangkatPrima = pairs => pairs.filter(([, e]) => e > 0)
    .map(([p, e]) => e === 1 ? String(p) : sup(p, e)).join(' × ');
  const rasio = (a, b) => `${fmt(a)} : ${fmt(b)}`;

  /* ---------- b1 ---------- */
  TKA.gen.b1 = {
    1: [
      r => {
        const a = r.int(-20, 20), b = r.int(-9, -2), c = r.int(2, 9);
        return { q: `Hasil dari ${par(a)} + ${par(b)} × ${c} adalah ....`, a: a + b * c,
          w: [(a + b) * c, a - b * c, -(a + b * c), a + b + c],
          s: [`Kerjakan perkalian dulu: ${par(b)} × ${c} = ${fmt(b * c)}.`, `Lalu jumlahkan: ${par(a)} + ${par(b * c)} = ${fmt(a + b * c)}.`] };
      },
      r => {
        const q = r.pick([3, 4, 5]), s = r.pick([2, 6, 7]);
        const p = r.int(1, q - 1), t = r.int(1, s - 1);
        const n = p * s + t * q, d = q * s;
        return { q: `Hasil dari ${fr(p, q)} + ${fr(t, s)} adalah ....`, a: F(n, d),
          w: [F(p + t, q + s), F(p * t, q * s), F(n, q + s), F(n + 1, d), F(n - 1, d), F(n, d * 2)],
          s: [`Samakan penyebut menjadi ${d}: ${fr(p * s, d)} + ${fr(t * q, d)}.`, `Hasilnya ${hasil(n, d)}.`] };
      }
    ],
    2: [
      r => {
        const T = r.int(-8, 5), x = r.int(2, 4), h = r.int(2, 6), y = r.int(3, 15);
        const a = T - x * h + y;
        return { q: `Suhu awal sebuah ruang pendingin ${fmt(T)}°C. Suhu turun ${x}°C setiap jam selama ${h} jam, kemudian naik ${y}°C. Suhu akhirnya adalah ....`,
          a, f: v => `${fmt(v)}°C`, w: [T + x * h + y, T - x * h - y, T - x + y, -a, a + x],
          s: [`Total penurunan = ${x} × ${h} = ${x * h}°C.`, `Suhu akhir = ${fmt(T)} − ${x * h} + ${y} = ${fmt(a)}°C.`] };
      },
      r => {
        const U = r.pick([60, 80, 120, 200, 240]) * 1000, p = r.pick([20, 30, 40]);
        const buku = U / 4, tas = U * p / 100, a = U - buku - tas;
        return { q: `Sinta punya ${rp(U)}. Sebanyak ${fr(1, 4)} dari uang itu untuk membeli buku dan ${p}% dari uang awal untuk alat tulis. Sisa uangnya adalah ....`,
          a, f: rp, w: [tas, buku + tas, U - buku, (U - buku) * (100 - p) / 100],
          s: [`Buku = ${fr(1, 4)} × ${rp(U)} = ${rp(buku)}.`, `Alat tulis = ${p}% × ${rp(U)} = ${rp(tas)}.`, `Sisa = ${rp(U)} − ${rp(buku)} − ${rp(tas)} = ${rp(a)}.`] };
      }
    ],
    3: [
      r => {
        const n = r.pick([30, 40]), k = r.int(2, 5), benar = r.int(15, n - k - 3), salah = n - k - benar;
        const S = 4 * benar - salah;
        return { q: `Dalam tes berisi ${n} soal, jawaban benar bernilai 4, salah bernilai −1, dan tidak dijawab bernilai 0. Rani tidak menjawab ${k} soal dan mendapat skor ${S}. Banyak soal yang dijawab benar adalah ....`,
          a: benar, w: [salah, Math.round(S / 4), benar + 2, benar - 2, benar + 1],
          s: [`Soal yang dijawab = ${n} − ${k} = ${n - k}.`, `Misal benar = b, maka salah = ${n - k} − b.`, `4b − (${n - k} − b) = ${S}, sehingga 5b = ${S + n - k} dan b = ${benar}.`] };
      },
      r => {
        const H = r.pick([100, 150, 200, 250, 300, 400]) * 1000, p = r.pick([20, 25, 30, 40, 50]), d = r.pick([10, 20]);
        const t = H * (100 - p) / 100, a = t * (100 - d) / 100;
        return { q: `Sebuah tas seharga ${rp(H)} mendapat diskon ${p}%, lalu diskon tambahan ${d}% dari harga setelah diskon pertama. Harga yang harus dibayar adalah ....`,
          a, f: rp, w: [H * (100 - p - d) / 100, t, H * (p + d) / 100, H - a, a + 5000],
          s: [`Setelah diskon ${p}%: ${100 - p}% × ${rp(H)} = ${rp(t)}.`, `Setelah diskon ${d}%: ${100 - d}% × ${rp(t)} = ${rp(a)}.`, `Ingat: diskon bertingkat tidak boleh dijumlahkan langsung.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(2, 9), b = r.int(11, 20), c = r.int(2, 9);
        const k = r.pick([4, 9, 16, 25, 36, 49, 64, 81]), n = r.pick([2, 3, 5, 6, 7, 10, 11]);
        return { q: 'Perhatikan pernyataan tentang bilangan berikut.',
          benar: [
            [`√${k} termasuk bilangan rasional.`, `√${k} = ${Math.sqrt(k)}, bisa ditulis sebagai pecahan.`],
            [`√${n} termasuk bilangan irasional.`, `${n} bukan bilangan kuadrat, desimalnya tak berulang.`],
            [`−${a} termasuk bilangan bulat.`, 'Bilangan bulat meliputi negatif, nol, dan positif.'],
            [`${a} + ${b} = ${b} + ${a}`, 'Penjumlahan bersifat komutatif.'],
            [`${a} × (${b} + ${c}) = ${a} × ${b} + ${a} × ${c}`, 'Ini sifat distributif.']
          ],
          salah: [
            [`√${k} termasuk bilangan irasional.`, `√${k} = ${Math.sqrt(k)}, jadi rasional.`],
            [`√${n} termasuk bilangan rasional.`, `√${n} tidak bisa ditulis sebagai pecahan.`],
            [`${b} − ${a} = ${a} − ${b}`, 'Pengurangan tidak komutatif.'],
            [`−${b} lebih besar daripada −${a}.`, 'Pada bilangan negatif, angka yang lebih besar justru nilainya lebih kecil.'],
            [`${a} + ${b} × 2 = (${a} + ${b}) × 2`, 'Perkalian dikerjakan sebelum penjumlahan.']
          ] };
      }
    ]
  };

  /* ---------- b2 ---------- */
  TKA.gen.b2 = {
    1: [
      r => {
        const a = r.int(2, 7), m = r.int(2, 7), n = r.int(2, 7);
        return { q: `Bentuk sederhana dari ${sup(a, m)} × ${sup(a, n)} adalah ....`, a: sup(a, m + n),
          w: [sup(a, m * n), sup(a * a, m + n), sup(a, Math.abs(m - n)), sup(a, m + n + 1), sup(a, m + n - 1)],
          s: [`Basisnya sama, jadi pangkat dijumlahkan: ${sup(a, `${m}+${n}`)} = ${sup(a, m + n)}.`] };
      },
      r => {
        const a = r.int(2, 9), m = r.int(7, 11), n = r.int(2, 5);
        return { q: `Bentuk sederhana dari ${sup(a, m)} : ${sup(a, n)} adalah ....`, a: sup(a, m - n),
          w: [sup(a, m + n), sup(a, m * n), sup(1, m - n), sup(a, m - n + 1), sup(a, m - n - 1)],
          s: [`Basisnya sama, jadi pangkat dikurangkan: ${sup(a, `${m}−${n}`)} = ${sup(a, m - n)}.`] };
      },
      r => {
        const a = r.int(6, 20), b = r.int(2, 6);
        return { q: `Nilai dari √${a * a} + ∛${b * b * b} adalah ....`, a: a + b,
          w: [a * b, a + b * b, a - b, a + b + 2],
          s: [`√${a * a} = ${a} karena ${a} × ${a} = ${a * a}.`, `∛${b * b * b} = ${b} karena ${b} × ${b} × ${b} = ${b * b * b}.`, `Jumlahnya ${a + b}.`] };
      }
    ],
    2: [
      r => {
        const k = r.int(2, 7), c = r.pick([2, 3, 5, 6, 7]);
        return { q: `Bentuk sederhana dari √${k * k * c} adalah ....`, a: `${k}√${c}`,
          w: [`${c}√${k}`, `${k * k}√${c}`, `${k}√${c * k}`, `${k + 1}√${c}`],
          s: [`${k * k * c} = ${k * k} × ${c}.`, `√${k * k * c} = √${k * k} × √${c} = ${k}√${c}.`] };
      },
      r => {
        const d = r.int(1, 9) * 10 + r.int(1, 9), e = r.int(3, 7);
        const angka = '0,' + '0'.repeat(e - 1) + d;
        const ni = (m, p) => `${fmt(m)} × ${sup(10, p)}`;
        return { q: `Notasi ilmiah dari ${angka} adalah ....`, a: ni(d / 10, `−${e}`),
          w: [ni(d / 10, e), ni(d / 10, `−${e + 1}`), ni(d, `−${e}`), ni(d / 10, `−${e - 1}`)],
          s: [`Geser koma ${e} tempat ke kanan sampai diperoleh ${fmt(d / 10)}.`, `Karena bilangan asalnya kurang dari 1, pangkatnya negatif: ${ni(d / 10, `−${e}`)}.`] };
      },
      r => {
        const a = r.int(2, 5), n = r.int(2, 3), v = a ** n;
        return { q: `Nilai dari ${sup(a, `−${n}`)} adalah ....`, a: fr(1, v),
          w: [`−${v}`, fr(1, a * n), `−${fr(1, v)}`, `−${a * n}`, String(v)],
          s: [`Pangkat negatif berarti kebalikan: ${sup(a, `−${n}`)} = ${fr(1, sup(a, n))} = ${fr(1, v)}.`] };
      }
    ],
    3: [
      r => {
        const p = r.int(2, 9), q = r.int(Math.ceil(10 / p), 9), m = r.int(2, 6), n = r.int(2, 6);
        const ni = (k, e) => `${fmt(k)} × ${sup(10, e)}`;
        return { q: `Hasil dari (${ni(p, m)}) × (${ni(q, n)}) dalam notasi ilmiah adalah ....`, a: ni(p * q / 10, m + n + 1),
          w: [ni(p * q, m + n + 1), ni(p * q / 10, m + n), ni(p * q / 10, m * n), ni(p + q, m + n)],
          s: [`Kalikan angkanya: ${p} × ${q} = ${p * q}. Jumlahkan pangkat: ${m} + ${n} = ${m + n}.`, `${p * q} × ${sup(10, m + n)} belum baku, ubah menjadi ${ni(p * q / 10, m + n + 1)}.`] };
      },
      r => {
        const c = r.pick([2, 3, 5]), k = r.int(4, 7), n = r.int(2, 3), m = r.int(n + 1, 5), h = k + m - n;
        return { q: `Hasil dari √${c * k * k} + √${c * m * m} − √${c * n * n} adalah ....`, a: `${h}√${c}`,
          w: [`${k + m + n}√${c}`, `${h}√${c * 3}`, `√${c * (k * k + m * m - n * n)}`, `${k * m - n}√${c}`, `${h + 1}√${c}`],
          s: [`Sederhanakan tiap akar: ${k}√${c} + ${m}√${c} − ${n}√${c}.`, `Jumlahkan koefisiennya: (${k} + ${m} − ${n})√${c} = ${h}√${c}.`] };
      },
      r => {
        const b = r.pick([2, 3, 5, 7]), t = r.int(2, 5), a = b * t;
        return { q: `Bentuk rasional dari ${fr(a, `√${b}`)} adalah ....`, a: `${t}√${b}`,
          w: [`${a}√${b}`, `${t}√${a}`, fr(`√${b}`, t), `${b + t}√${b}`, `${t + 1}√${b}`],
          s: [`Kalikan pembilang dan penyebut dengan √${b}: ${fr(`${a}√${b}`, b)}.`, `${a} : ${b} = ${t}, jadi hasilnya ${t}√${b}.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(2, 9), m = r.int(3, 6), n = r.int(2, m - 1);
        return { q: 'Perhatikan sifat bilangan berpangkat dan akar berikut.',
          benar: [
            [`${sup(a, m)} × ${sup(a, n)} = ${sup(a, m + n)}`, 'Perkalian basis sama: pangkat dijumlahkan.'],
            [`${sup(a, m)} : ${sup(a, n)} = ${sup(a, m - n)}`, 'Pembagian basis sama: pangkat dikurangkan.'],
            [`(${sup(a, m)})<sup>${n}</sup> = ${sup(a, m * n)}`, 'Pangkat dipangkatkan: pangkat dikalikan.'],
            [`${sup(a, 0)} = 1`, 'Bilangan bukan nol berpangkat 0 bernilai 1.'],
            [`√${a * a * m * m} = ${a * m}`, `Karena ${a * m} × ${a * m} = ${a * a * m * m}.`]
          ],
          salah: [
            [`${sup(a, m)} × ${sup(a, n)} = ${sup(a, m * n)}`, 'Pangkatnya dijumlahkan, bukan dikalikan.'],
            [`${sup(a, m)} + ${sup(a, n)} = ${sup(a, m + n)}`, 'Tidak ada sifat penjumlahan pangkat seperti itu.'],
            [`(${sup(a, m)})<sup>${n}</sup> = ${sup(a, m + n)}`, 'Pangkatnya dikalikan.'],
            [`${sup(a, 0)} = 0`, 'Hasilnya 1.'],
            [`√(${a * a} + ${m * m}) = ${a + m}`, 'Akar dari penjumlahan tidak bisa dipisah.']
          ] };
      }
    ]
  };

  /* ---------- b3 ---------- */
  TKA.gen.b3 = {
    1: [
      r => {
        const n = r.int(11, 98) * 100 + r.int(1, 99), a = Math.round(n / 100) * 100;
        return { q: `Hasil pembulatan ${fmt(n)} ke ratusan terdekat adalah ....`, a,
          w: [a + 100, a - 100, Math.round(n / 10) * 10, Math.round(n / 1000) * 1000],
          s: [`Lihat angka puluhannya: ${Math.floor(n / 10) % 10}. Jika 5 atau lebih dibulatkan ke atas, selain itu ke bawah.`, `Hasilnya ${fmt(a)}.`] };
      },
      r => {
        const x = r.int(2, 9) * 10, y = r.int(2, 9) * 10;
        const a1 = x + r.pick([-2, -1, 1, 2]), b1 = y + r.pick([-2, -1, 1, 2]);
        return { q: `Perkiraan terbaik hasil ${a1} × ${b1} (bulatkan tiap bilangan ke puluhan terdekat) adalah ....`, a: x * y,
          w: [x * y * 10, x * y / 10, x + y, x * (y + 10), (x + 10) * y],
          s: [`${a1} ≈ ${x} dan ${b1} ≈ ${y}.`, `${x} × ${y} = ${fmt(x * y)}.`] };
      }
    ],
    2: [
      r => {
        const h = [0, 1, 2].map(() => r.int(5, 40) * 1000);
        const asli = h.map(v => v + r.pick([-300, -200, -100, 100, 200, 300]));
        const a = h[0] + h[1] + h[2];
        return { q: `Ibu membeli tiga barang seharga ${asli.map(rp).join(', ')}. Perkiraan total belanja (tiap harga dibulatkan ke ribuan terdekat) adalah ....`,
          a, f: rp, w: [a + 1000, a - 1000, a + 3000, a - 3000, a + 10000],
          s: [`Pembulatan: ${h.map(rp).join(', ')}.`, `Jumlahnya ${rp(a)}.`] };
      },
      r => {
        const k = r.int(4, 14), n = r.int(k * k + 1, (k + 1) * (k + 1) - 1);
        const antara = x => `${x} dan ${x + 1}`;
        return { q: `Nilai √${n} berada di antara bilangan bulat ....`, a: antara(k),
          w: [antara(k - 1), antara(k + 1), antara(k - 2), antara(Math.floor(n / 2))],
          s: [`${k}² = ${k * k} dan ${k + 1}² = ${(k + 1) ** 2}.`, `Karena ${k * k} &lt; ${n} &lt; ${(k + 1) ** 2}, maka √${n} di antara ${k} dan ${k + 1}.`] };
      }
    ],
    3: [
      r => {
        const k = r.int(4, 12), n = r.int(k * k + 2, (k + 1) * (k + 1) - 2);
        const a = Math.round(Math.sqrt(n) * 10) / 10;
        return { q: `Perkiraan √${n} sampai satu angka di belakang koma adalah ....`, a,
          w: [a + 0.4, a - 0.4, a + 0.8, a - 0.8, a + 1.2],
          s: [`√${n} di antara ${k} dan ${k + 1}.`, `Coba kuadratkan ${fmt(a)}: ${fmt(a)}² = ${fmt(Math.round(a * a * 100) / 100)}, paling dekat dengan ${n}.`] };
      },
      r => {
        const p = r.pick([3, 4, 6, 8, 9]) * 1000 - r.pick([100, 200, 250]), M = r.pick([50, 100, 200]) * 1000;
        const a = Math.floor(M / p);
        return { q: `Harga sebuah buku ${rp(p)}. Banyak buku paling banyak yang dapat dibeli dengan ${rp(M)} adalah ....`, a,
          w: [a + 1, a - 1, a + 2, Math.floor(M / (p + 1000))],
          s: [`Perkiraan awal: harga ≈ ${rp(Math.round(p / 1000) * 1000)}.`, `Cek pasti: ${a} × ${rp(p)} = ${rp(a * p)} (cukup), sedangkan ${a + 1} buku = ${rp((a + 1) * p)} (tidak cukup).`] };
      }
    ],
    s: [
      r => {
        const k = r.int(4, 12), n = r.int(k * k + 1, (k + 1) * (k + 1) - 1);
        const x = r.int(3, 9) * 10 + 1, y = r.int(3, 8) * 10 - 1, kira = (x - 1) * (y + 1);
        const a = r.int(20, 89) * 10 + r.int(1, 9), bulat = Math.round(a / 100) * 100;
        return { q: 'Perhatikan perkiraan berikut.',
          benar: [
            [`√${n} berada di antara ${k} dan ${k + 1}.`, `${k}² = ${k * k} dan ${k + 1}² = ${(k + 1) ** 2}.`],
            [`${x} × ${y} kira-kira ${fmt(kira)}.`, `${x - 1} × ${y + 1} = ${fmt(kira)}.`],
            [`√${n} lebih besar daripada ${k}.`, `Karena ${n} &gt; ${k * k}.`],
            [`${a} dibulatkan ke ratusan terdekat menjadi ${bulat}.`, 'Aturan pembulatan ratusan.']
          ],
          salah: [
            [`√${n} berada di antara ${k + 1} dan ${k + 2}.`, `${n} lebih kecil dari ${(k + 1) ** 2}.`],
            [`${x} × ${y} kira-kira ${fmt(kira * 10)}.`, `Terlalu besar 10 kali lipat.`],
            [`√${n} sama dengan ${fmt(n / 2)}.`, 'Akar kuadrat bukan setengah.'],
            [`${a} dibulatkan ke ratusan terdekat menjadi ${bulat + 100}.`, `Yang benar ${bulat}.`]
          ] };
      }
    ]
  };

  /* ---------- b4 ---------- */
  TKA.gen.b4 = {
    1: [
      r => {
        const x = r.int(1, 3), y = r.int(1, 2), p = r.pick([5, 7]), z = r.int(0, 1);
        const n = 2 ** x * 3 ** y * p ** z;
        const t = (i, j, k) => pangkatPrima([[2, i], [3, j], [p, k]]);
        return { q: `Faktorisasi prima dari ${n} adalah ....`, a: t(x, y, z),
          w: [t(x + 1, y, z), t(x, y + 1, z), t(x, y, 1 - z), t(x + 1, y - 1, z), t(x - 1, y + 1, z)],
          s: [`Bagi ${n} berulang kali dengan bilangan prima, mulai dari yang terkecil.`, `Diperoleh ${n} = ${t(x, y, z)}.`] };
      },
      r => {
        const ps = r.shuffle([2, 3, 5, 7, 11]).slice(0, 3).sort((a, b) => a - b);
        const e = [r.int(1, 2), 1, 1];
        const n = ps.reduce((h, p, i) => h * p ** e[i], 1), a = ps[0] + ps[1] + ps[2];
        return { q: `Jumlah semua faktor prima yang berbeda dari ${fmt(n)} adalah ....`, a,
          w: [3, a + ps[0], a + 1, a - 1, a + 2],
          s: [`${fmt(n)} = ${pangkatPrima(ps.map((p, i) => [p, e[i]]))}.`, `Faktor prima berbeda: ${ps.join(', ')}. Jumlahnya ${a}.`] };
      }
    ],
    2: [
      r => {
        const g = r.int(4, 24), [m, n] = koprima(r, 2, 7), a = g * m, b = g * n;
        return { q: `FPB dari ${a} dan ${b} adalah ....`, a: g,
          w: [lcm(a, b), m, n, g * 2, Math.abs(a - b) + g],
          s: [`${a} = ${g} × ${m} dan ${b} = ${g} × ${n}.`, `${m} dan ${n} tidak punya faktor bersama, jadi FPB = ${g}.`] };
      },
      r => {
        const g = r.int(2, 12), [m, n] = koprima(r, 2, 7), a = g * m, b = g * n, k = g * m * n;
        return { q: `KPK dari ${a} dan ${b} adalah ....`, a: k,
          w: [g, a * b, k * 2, a + b],
          s: [`FPB(${a}, ${b}) = ${g}.`, `KPK = ${fr(`${a} × ${b}`, g)} = ${fmt(k)}.`] };
      }
    ],
    3: [
      r => {
        const [a, b, c] = r.shuffle([4, 6, 8, 9, 10, 12, 15]).slice(0, 3);
        const k = lcm(lcm(a, b), c);
        return { q: `Lampu merah menyala tiap ${a} detik, kuning tiap ${b} detik, dan hijau tiap ${c} detik. Jika sekarang menyala bersamaan, ketiganya akan menyala bersamaan lagi setelah ....`,
          a: k, f: satuan('detik'), w: [a + b + c, lcm(a, b), a * b * c, k * 2, k / 2],
          s: [`Kata "bersamaan lagi" berarti mencari KPK.`, `KPK(${a}, ${b}, ${c}) = ${k} detik.`] };
      },
      r => {
        const g = r.int(6, 18);
        return { q: `Panitia punya ${g * 2} apel, ${g * 3} jeruk, dan ${g * 5} pir. Semua buah dibagi ke paket-paket dengan isi yang sama. Banyak paket paling banyak adalah ....`,
          a: g, f: satuan('paket'), w: [g * 30, 10, g * 2, g + 2, g - 2],
          s: [`Kata "paling banyak paket" berarti mencari FPB.`, `FPB(${g * 2}, ${g * 3}, ${g * 5}) = ${g}.`] };
      },
      r => {
        const s = r.pick([20, 30, 40, 50, 60]), [m, n] = koprima(r, 5, 15), P = s * m, L = s * n;
        return { q: `Lantai berukuran ${fmt(P)} cm × ${fmt(L)} cm akan dipasangi ubin persegi terbesar tanpa dipotong. Banyak ubin yang dibutuhkan adalah ....`,
          a: m * n, w: [s, m + n, m * n * 2, (m + n) * 2],
          s: [`Sisi ubin terbesar = FPB(${P}, ${L}) = ${s} cm.`, `Banyak ubin = (${P} : ${s}) × (${L} : ${s}) = ${m} × ${n} = ${m * n}.`] };
      }
    ],
    s: [
      r => {
        const g = r.int(3, 9), [m, n] = koprima(r, 2, 7), a = g * m, b = g * n;
        return { q: `Diketahui bilangan ${a} dan ${b}.`,
          benar: [
            [`FPB dari ${a} dan ${b} adalah ${g}.`, `${a} = ${g} × ${m}, ${b} = ${g} × ${n}.`],
            [`KPK dari ${a} dan ${b} adalah ${g * m * n}.`, `KPK = ${g} × ${m} × ${n}.`],
            [`${a} habis dibagi ${g}.`, `${a} : ${g} = ${m}.`],
            ['2 adalah satu-satunya bilangan prima genap.', 'Bilangan genap lain habis dibagi 2.']
          ],
          salah: [
            [`FPB dari ${a} dan ${b} adalah ${g * m * n}.`, 'Itu adalah KPK.'],
            [`KPK dari ${a} dan ${b} adalah ${g}.`, 'Itu adalah FPB.'],
            [`KPK dari ${a} dan ${b} adalah ${a * b}.`, `Masih harus dibagi FPB (${g}).`],
            ['1 adalah bilangan prima.', 'Bilangan prima punya tepat dua faktor.'],
            ['Semua bilangan prima adalah ganjil.', '2 prima dan genap.']
          ] };
      }
    ]
  };

  /* ---------- b5 ---------- */
  TKA.gen.b5 = {
    1: [
      r => {
        const S = r.pick([100000, 200000, 250000, 500000, 1000000]), d = r.int(3, 12), a = d * S / 100000;
        return { q: `Sebuah peta berskala 1 : ${fmt(S)}. Jarak dua kota pada peta ${d} cm. Jarak sebenarnya adalah ....`,
          a, f: satuan('km'), w: [a * 10, a / 10, a * 100, a + 5],
          s: [`Jarak sebenarnya = jarak peta × penyebut skala = ${d} × ${fmt(S)} = ${fmt(d * S)} cm.`, `${fmt(d * S)} cm = ${fmt(a)} km (dibagi 100.000).`] };
      },
      r => {
        const g = r.int(3, 12), [m, n] = koprima(r, 2, 9);
        return { q: `Bentuk paling sederhana dari rasio ${m * g} : ${n * g} adalah ....`, a: rasio(m, n),
          w: [rasio(n, m), rasio(m + 1, n), rasio(m, n + 1), rasio(m * g, n)],
          s: [`Bagi kedua bilangan dengan FPB-nya, yaitu ${g}.`, `Hasilnya ${m} : ${n}.`] };
      }
    ],
    2: [
      r => {
        const km = r.pick([5, 10, 15, 20, 30, 45]), cm = r.pick([2, 4, 5]), x = km * 100000 / cm;
        return { q: `Jarak sebenarnya ${km} km digambar pada peta sepanjang ${cm} cm. Skala peta tersebut adalah ....`, a: `1 : ${fmt(x)}`,
          w: [`1 : ${fmt(x / 10)}`, `1 : ${fmt(x * 10)}`, `1 : ${fmt(x / 100)}`, `1 : ${fmt(x * 2)}`],
          s: [`${km} km = ${fmt(km * 100000)} cm.`, `Skala = ${cm} : ${fmt(km * 100000)} = 1 : ${fmt(x)}.`] };
      },
      r => {
        const v = r.int(4, 8) * 10, t = r.pick([1.5, 2, 2.5]), t2 = r.int(3, 6);
        return { q: `Sebuah mobil menempuh ${fmt(v * t)} km dalam ${fmt(t)} jam. Dengan kecepatan yang sama, waktu untuk menempuh ${fmt(v * t2)} km adalah ....`,
          a: t2, f: satuan('jam'), w: [t2 + 0.5, t2 - 0.5, t2 + 1, t2 * t],
          s: [`Kecepatan = ${fmt(v * t)} : ${fmt(t)} = ${v} km/jam.`, `Waktu = ${fmt(v * t2)} : ${v} = ${t2} jam.`] };
      }
    ],
    3: [
      r => {
        const m = r.int(2, 5), n = m + r.int(1, 4), k = r.int(3, 12) * 1000;
        const a = (m + n) * k;
        return { q: `Perbandingan uang Ani dan Budi ${m} : ${n}. Selisih uang mereka ${rp((n - m) * k)}. Jumlah uang mereka adalah ....`,
          a, f: rp, w: [n * k, m * k, (n - m) * k * 2, a + k, a - k],
          s: [`Selisih bagian = ${n} − ${m} = ${n - m}, sehingga 1 bagian = ${rp(k)}.`, `Jumlah bagian = ${m + n}, jadi jumlah uang = ${m + n} × ${rp(k)} = ${rp(a)}.`] };
      },
      r => {
        const [a, b] = koprima(r, 2, 7), [c, d] = koprima(r, 2, 7);
        const g = gcd(a * c, b * d), x = a * c / g, y = b * d / g;
        return { q: `Jika A : B = ${a} : ${b} dan B : C = ${c} : ${d}, maka A : C = ....`, a: rasio(x, y),
          w: [[a, d], [y, x], [a * d, b * c], [a + c, b + d], [x + 1, y], [x, y + 1]].filter(([p, q]) => p * y !== q * x).map(([p, q]) => rasio(p, q)),
          s: [`${fr('A', 'C')} = ${fr('A', 'B')} × ${fr('B', 'C')} = ${fr(a, b)} × ${fr(c, d)}.`, `= ${fr(a * c, b * d)}, disederhanakan menjadi ${x} : ${y}.`] };
      },
      r => {
        const laju = r.int(3, 12), v0 = r.int(2, 10) * 5, t1 = r.int(3, 6), T = r.int(t1 + 4, 20);
        const v1 = v0 + laju * t1, target = v0 + laju * T;
        return { q: `Bak sudah berisi ${v0} liter lalu diisi dengan laju tetap. Setelah ${t1} menit isinya ${v1} liter. Sejak awal pengisian, isi bak menjadi ${target} liter setelah ....`,
          a: T, f: satuan('menit'), w: [Math.round(target / laju), T - t1, T + 2, Math.round(target * t1 / v1)],
          s: [`Laju = (${v1} − ${v0}) : ${t1} = ${laju} liter/menit.`, `Waktu = (${target} − ${v0}) : ${laju} = ${T} menit.`] };
      }
    ],
    s: [
      r => {
        const g = r.int(2, 9), [m, n] = koprima(r, 2, 9), S = r.pick([500, 2000, 5000]);
        const v = r.int(4, 8) * 10, t = r.int(2, 5);
        return { q: 'Perhatikan pernyataan tentang rasio, skala, dan laju berikut.',
          benar: [
            [`Rasio ${m * g} : ${n * g} senilai dengan ${m} : ${n}.`, `Keduanya dibagi ${g}.`],
            ['Skala 1 : 100.000 berarti 1 cm pada peta mewakili 1 km.', '100.000 cm = 1 km.'],
            [`Skala 1 : ${fmt(S)} berarti 1 cm pada peta mewakili ${S / 100} m.`, `${fmt(S)} cm = ${S / 100} m.`],
            [`Dengan kecepatan ${v} km/jam, dalam ${t} jam ditempuh ${v * t} km.`, 'Jarak = kecepatan × waktu.']
          ],
          salah: [
            [`Rasio ${m * g} : ${n * g} senilai dengan ${n} : ${m}.`, 'Urutannya terbalik.'],
            ['Skala 1 : 100.000 berarti 1 cm pada peta mewakili 100 km.', 'Yang benar 1 km.'],
            [`Skala 1 : ${fmt(S)} berarti 1 cm pada peta mewakili ${fmt(S)} m.`, `Yang benar ${fmt(S)} cm.`],
            [`Dengan kecepatan ${v} km/jam, dalam ${t} jam ditempuh ${v + t} km.`, 'Jarak = kecepatan × waktu, bukan dijumlahkan.'],
            [`Rasio ${m} : ${n} senilai dengan ${m + g} : ${n + g}.`, 'Menambah bilangan yang sama mengubah rasio.']
          ] };
      }
    ]
  };

  /* ---------- b6 ---------- */
  TKA.gen.b6 = {
    1: [
      r => {
        const n1 = r.int(3, 6), p = r.int(3, 9) * 1000, n2 = r.int(8, 15);
        return { q: `Harga ${n1} buku tulis ${rp(n1 * p)}. Harga ${n2} buku yang sama adalah ....`, a: n2 * p, f: rp,
          w: [(n1 + n2) * p, (n2 - n1) * p, n2 * p + p, n2 * p - p],
          s: [`Senilai: makin banyak buku, makin mahal.`, `Harga 1 buku = ${rp(n1 * p)} : ${n1} = ${rp(p)}. Harga ${n2} buku = ${rp(n2 * p)}.`] };
      },
      r => {
        const total = r.pick([48, 72, 96, 120]), [w1, w2] = r.shuffle([4, 6, 8, 12]).slice(0, 2).sort((a, b) => a - b);
        const d1 = total / w1, d2 = total / w2;
        return { q: `Suatu pekerjaan selesai dalam ${d1} hari oleh ${w1} pekerja. Agar selesai dalam ${d2} hari, banyak pekerja yang dibutuhkan adalah ....`,
          a: w2, f: satuan('orang'), w: [w2 - w1, Math.round(w1 * d2 / d1), w2 + 2, w2 - 1, w2 + w1],
          s: [`Berbalik nilai: makin singkat waktunya, makin banyak pekerja.`, `${w1} × ${d1} = x × ${d2}, sehingga x = ${w2}.`] };
      }
    ],
    2: [
      r => {
        const k = r.int(10, 15), a = r.int(3, 6), b = r.int(8, 15);
        return { q: `Sebuah motor memerlukan ${a} liter bensin untuk ${k * a} km. Bensin yang diperlukan untuk ${k * b} km adalah ....`,
          a: b, f: satuan('liter'), w: [b + 1, b - 1, b + a, b * 2],
          s: [`1 liter menempuh ${k * a} : ${a} = ${k} km.`, `${k * b} : ${k} = ${b} liter.`] };
      },
      r => {
        const total = r.pick([120, 180, 240, 360]), [n, n2] = r.shuffle([10, 12, 15, 20, 30]).slice(0, 2).sort((a, b) => a - b);
        const h = total / n, a = total / n2;
        return { q: `Persediaan pakan cukup untuk ${n} ekor ayam selama ${h} hari. Jika ditambah ${n2 - n} ekor, persediaan itu cukup untuk ....`,
          a, f: satuan('hari'), w: [h * n2 / n, h - (n2 - n), a + 2, a - 1],
          s: [`Jumlah ayam menjadi ${n2}. Berbalik nilai: ${n} × ${h} = ${n2} × x.`, `x = ${total} : ${n2} = ${a} hari.`] };
      }
    ],
    3: [
      r => {
        let n, d, k, l, baru;
        do {
          n = r.pick([8, 10, 12, 15, 16, 18, 20, 24]); d = r.pick([30, 36, 40, 45, 60]);
          k = r.int(5, 20); l = r.int(3, 12);
          baru = n * (d - k) / (d - k - l);
        } while (!(d - k - l > 0 && Number.isInteger(baru) && baru > n));
        return { q: `Proyek direncanakan selesai ${d} hari oleh ${n} pekerja. Setelah ${k} hari bekerja, proyek berhenti ${l} hari. Agar tetap selesai tepat waktu, tambahan pekerja yang diperlukan adalah ....`,
          a: baru - n, f: satuan('orang'), w: [baru, baru - n + 2, baru - n + 4, l, Math.abs(baru - n - 1)],
          s: [`Sisa pekerjaan = ${n} × (${d} − ${k}) = ${n * (d - k)} hari-orang.`, `Sisa waktu = ${d} − ${k} − ${l} = ${d - k - l} hari.`, `Pekerja dibutuhkan = ${n * (d - k)} : ${d - k - l} = ${baru}, jadi tambahannya ${baru - n} orang.`] };
      },
      r => {
        const u = r.int(2, 8), p = r.int(3, 6), h = r.int(3, 6), p2 = r.int(7, 12), h2 = r.int(7, 10);
        const q1 = u * p * h, a = u * p2 * h2;
        return { q: `${p} orang dapat membuat ${q1} kerajinan dalam ${h} hari. Dengan kecepatan sama, ${p2} orang dalam ${h2} hari dapat membuat ....`,
          a, w: [u * p2 * h, u * p * h2, q1 + (p2 - p) + (h2 - h), a / 2, a + u * p2],
          s: [`Hasil 1 orang dalam 1 hari = ${q1} : (${p} × ${h}) = ${u}.`, `Hasil = ${u} × ${p2} × ${h2} = ${fmt(a)}.`] };
      }
    ],
    s: [
      r => {
        const a = r.int(3, 7), p = r.int(2, 9) * 1000, w = r.int(3, 8), d = r.int(4, 10) * 2;
        return { q: 'Perhatikan pernyataan tentang perbandingan berikut.',
          benar: [
            ['Banyak barang dan total harga (harga satuan tetap) adalah perbandingan senilai.', 'Keduanya naik bersama.'],
            ['Kecepatan dan waktu tempuh untuk jarak yang sama adalah berbalik nilai.', 'Makin cepat, waktunya makin singkat.'],
            [`Jika ${a} buku harganya ${rp(a * p)}, maka ${2 * a} buku harganya ${rp(2 * a * p)}.`, 'Banyak buku 2 kali, harga 2 kali.'],
            [`Jika ${w} pekerja perlu ${d} hari, maka ${2 * w} pekerja perlu ${d / 2} hari (kecepatan sama).`, 'Pekerja 2 kali, waktu setengahnya.']
          ],
          salah: [
            ['Banyak pekerja dan lama penyelesaian suatu pekerjaan adalah perbandingan senilai.', 'Itu berbalik nilai.'],
            ['Jarak tempuh dan bensin yang dipakai adalah berbalik nilai.', 'Itu senilai.'],
            [`Jika ${w} pekerja perlu ${d} hari, maka ${2 * w} pekerja perlu ${2 * d} hari (kecepatan sama).`, `Yang benar ${d / 2} hari.`],
            [`Jika ${a} buku harganya ${rp(a * p)}, maka ${2 * a} buku harganya ${rp(a * p + p)}.`, `Yang benar ${rp(2 * a * p)}.`]
          ] };
      }
    ]
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
