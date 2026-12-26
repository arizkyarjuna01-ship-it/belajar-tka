/* Penyimpanan di perangkat dan catatan kemajuan belajar. */
(function (root) {
  const TKA = root.TKA;

  /* Jatuh ke memori bila penyimpanan perangkat tidak bisa dipakai (mode privat, penuh). */
  TKA.store = function (backend) {
    const memori = new Map();
    let awet = Boolean(backend);
    const k = x => 'tka:' + x;
    return {
      get(key, def) {
        let mentah = memori.get(k(key));
        if (mentah === undefined && backend) {
          try { mentah = backend.getItem(k(key)); } catch { awet = false; }
        }
        if (mentah === undefined || mentah === null) return def;
        try { return JSON.parse(mentah); } catch { return def; }
      },
      set(key, nilai) {
        const mentah = JSON.stringify(nilai);
        try {
          if (!backend) throw new Error('tanpa penyimpanan');
          backend.setItem(k(key), mentah);
          memori.delete(k(key));
        } catch { awet = false; memori.set(k(key), mentah); }
      },
      hapus(key) {
        memori.delete(k(key));
        if (backend) { try { backend.removeItem(k(key)); } catch { awet = false; } }
      },
      awet: () => awet
    };
  };

  TKA.rapikanKelas = s => String(s).trim().toUpperCase().replace(/\s+/g, ' ');
  TKA.kunciMurid = m => `${TKA.rapikanKelas(m.kelas)}|${Number(m.absen)}`;

  TKA.TUNTAS_MIN = 9;

  /* hasil: [{pattern, benar}] dari satu set latihan */
  TKA.catatLatihan = function (kemajuan, id, level, hasil) {
    const lama = kemajuan[id] || { terbaik: {}, salah: {}, set: 0, tuntas: false };
    const benar = hasil.filter(h => h.benar).length;
    return {
      ...kemajuan,
      [id]: {
        set: lama.set + 1,
        terbaik: { ...lama.terbaik, [level]: Math.max(benar, lama.terbaik[level] || 0) },
        salah: { ...lama.salah, [level]: [...new Set(hasil.filter(h => !h.benar).map(h => h.pattern))] },
        tuntas: lama.tuntas || (level === 3 && hasil.length >= 10 && benar >= TKA.TUNTAS_MIN)
      }
    };
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
