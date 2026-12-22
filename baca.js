// Membaca isi yang sudah tayang. Pengunjung hanya memakai berkas ini: membaca saja, tidak bisa menulis.
import { firebaseConfig } from './firebase-config.js?v=4c770957';

const DASAR = `https://firestore.googleapis.com/v1/projects/${firebaseConfig.projectId}/databases/(default)/documents/portofolio/`;

async function dokumen(id, tunggu) {
  const r = await fetch(`${DASAR}${encodeURIComponent(id)}?key=${firebaseConfig.apiKey}`, { signal: AbortSignal.timeout(tunggu) });
  if (!r.ok) throw new Error(String(r.status));
  return (await r.json()).fields || {};
}

// isi terbaru; kalau belum ada atau sedang tidak terjangkau, halaman memakai isi bawaan
export async function ambilTayang() {
  try {
    const isi = JSON.parse((await dokumen('isi', 6000)).json.stringValue);
    return isi && isi.profil && isi.kontak ? isi : null;
  } catch { return null; }
}

const simpanan = new Map();
export function ambilGambar(id) {
  if (!simpanan.has(id)) {
    simpanan.set(id, (async () => {
      const s = (await dokumen(id, 20000)).data.stringValue;
      if (!/^data:image\/(jpeg|png|webp);base64,/.test(s)) throw new Error('gambar');
      return s;
    })());
    simpanan.get(id).catch(() => simpanan.delete(id));
  }
  return simpanan.get(id);
}
