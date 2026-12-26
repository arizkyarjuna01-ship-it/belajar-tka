/* Antrean pengiriman nilai ke Google Apps Script. Tidak ada hasil yang hilang saat offline. */
(function (root) {
  const TKA = root.TKA;

  TKA.kirim = function ({ store, fetch, url, kode }) {
    let jalan = null;
    const antrean = () => store.get('antrean', []);
    const buang = id => store.set('antrean', antrean().filter(h => h.id !== id));

    async function kirimSemua() {
      let terkirim = 0, error;
      if (!url) return { terkirim, sisa: antrean().length, error: 'belum' };
      const dicoba = new Set();
      for (;;) {
        const h = antrean().find(x => !dicoba.has(x.id));
        if (!h) break;
        dicoba.add(h.id);
        let balas;
        try {
          /* text/plain agar Apps Script tidak perlu preflight CORS */
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({ kode: kode(h), hasil: h })
          });
          balas = await res.json();
        } catch { error = 'jaringan'; break; }
        if (balas.ok) { terkirim++; buang(h.id); }
        else if (balas.error === 'data') { error = 'data'; buang(h.id); }
        else error = balas.error === 'kode' ? 'kode' : 'jaringan';
      }
      const sisa = antrean().length;
      return error ? { terkirim, sisa, error } : { terkirim, sisa };
    }

    return {
      tambah(h) { store.set('antrean', [...antrean(), h].slice(-200)); },
      sisa: () => antrean().length,
      proses() {
        if (!jalan) jalan = kirimSemua().finally(() => { jalan = null; });
        return jalan;
      }
    };
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
