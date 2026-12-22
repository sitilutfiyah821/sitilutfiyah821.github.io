// Penyimpanan untuk halaman kelola: login Google dan Firestore.
import { firebaseConfig, emailAdmin } from '../firebase-config.js?v=4c770957';
import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-app.js';
import { getAuth, GoogleAuthProvider, signInWithPopup, onAuthStateChanged, signOut } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-auth.js';
import { getFirestore, doc, getDoc, setDoc, writeBatch } from 'https://www.gstatic.com/firebasejs/13.2.0/firebase-firestore.js';

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const publik = (id) => doc(db, 'portofolio', id);
const pribadi = (uid, id) => doc(db, 'users', uid, 'apps', id);
const baca = async (ref) => { const s = await getDoc(ref); return s.exists() ? s.data() : null; };

export const pantauAkun = (cb) => onAuthStateChanged(auth, (u) => cb(u ? { uid: u.uid, email: u.email, admin: u.email === emailAdmin && u.emailVerified } : null));
export const masuk = () => { const p = new GoogleAuthProvider(); p.setCustomParameters({ login_hint: emailAdmin, prompt: 'select_account' }); return signInWithPopup(auth, p); };
export const keluar = () => signOut(auth);

// semua gambar unggahan yang dipakai di dalam isi
export const gambarDipakai = (json) => new Set([...String(json || '').matchAll(/"awan:([\w-]+)"/g)].map((m) => m[1]));

// draf lengkap (termasuk yang disembunyikan) hanya bisa dibaca akun Nira
export async function muat(uid) {
  const d = await baca(pribadi(uid, 'portofolio'));
  if (d) return { isi: JSON.parse(d.json), diubah: d.diubah };
  const p = await baca(publik('isi'));
  return p ? { isi: JSON.parse(p.json), diubah: p.diubah } : null;
}
export const muatSebelumnya = async (uid) => { const d = await baca(pribadi(uid, 'portofolio-sebelumnya')); return d ? { isi: JSON.parse(d.json), diubah: d.diubah } : null; };
export const waktuTerakhir = async (uid) => (await baca(pribadi(uid, 'portofolio')))?.diubah || 0;

// simpan draf dan tayangkan sekaligus: berhasil semua atau tidak sama sekali
export async function tayangkan(uid, lengkap, untukUmum) {
  const [lama, lebihLama] = await Promise.all([baca(pribadi(uid, 'portofolio')), baca(pribadi(uid, 'portofolio-sebelumnya'))]);
  const diubah = Date.now(), json = JSON.stringify(lengkap), b = writeBatch(db);
  b.set(pribadi(uid, 'portofolio'), { json, diubah });
  if (lama) b.set(pribadi(uid, 'portofolio-sebelumnya'), { json: lama.json, diubah: lama.diubah });
  b.set(publik('isi'), { json: JSON.stringify(untukUmum), diubah });
  // hapus gambar yang tidak lagi dipakai, baik di versi baru maupun versi sebelumnya
  const pakai = new Set([...gambarDipakai(json), ...gambarDipakai(lama?.json)]);
  if (lama) for (const id of gambarDipakai(lebihLama?.json)) if (!pakai.has(id)) b.delete(publik(id));
  await b.commit();
  return diubah;
}

export async function unggahGambar(data) {
  const id = 'g-' + [...crypto.getRandomValues(new Uint8Array(12))].map((x) => x.toString(16).padStart(2, '0')).join('');
  await setDoc(publik(id), { data });
  return 'awan:' + id;
}

export function pesanGalat(e) {
  const k = e?.code || '';
  if (/permission-denied/.test(k)) return 'Belum bisa disimpan: akun ini belum diizinkan mengubah website.';
  if (/unavailable|network|deadline/.test(k) || !navigator.onLine) return 'Belum tersimpan karena internet terputus. Coba lagi saat sudah tersambung.';
  if (/popup-closed|cancelled-popup/.test(k)) return 'Jendela login ditutup sebelum selesai.';
  if (/popup-blocked/.test(k)) return 'Jendela login diblokir peramban. Izinkan pop-up untuk halaman ini, lalu coba lagi.';
  return 'Terjadi kendala (' + (k || e?.message || 'tidak diketahui') + '). Coba lagi.';
}
