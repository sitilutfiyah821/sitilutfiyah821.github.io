// Halaman publik: ambil isi terbaru, tampilkan, dan jalankan tombol-tombolnya.
import { beranda, halamanWebsite, susunPesan, lengkapi, judulTab } from './tampil.js?v=4c770957';
import { ambilTayang, ambilGambar } from './baca.js?v=4c770957';

const wadah = document.getElementById('situs');
const { lang, halaman, akar } = wadah.dataset;
const pratinjau = new URLSearchParams(location.search).has('pratinjau');
let isi = null;

function gambarAwan() {
  const daftar = wadah.querySelectorAll('img[data-awan]');
  const pasang = async (img) => { try { img.src = await ambilGambar(img.dataset.awan); } catch { /* biarkan latar kosong */ } };
  if (!('IntersectionObserver' in window)) { daftar.forEach(pasang); return; }
  const amati = new IntersectionObserver((e) => e.forEach((x) => { if (x.isIntersecting) { amati.unobserve(x.target); pasang(x.target); } }), { rootMargin: '600px' });
  daftar.forEach((i) => amati.observe(i));
}

function gambarUlang(baru) {
  isi = baru;
  wadah.innerHTML = (halaman === 'website' ? halamanWebsite : beranda)(isi, lang, akar, pratinjau ? '?pratinjau' : '');
  document.title = judulTab(isi, lang, halaman);
  gambarAwan();
}

const awalSiap = fetch(new URL('isi-awal.json?v=4c770957', import.meta.url)).then((r) => r.json());

async function mulai() {
  if (pratinjau) {
    try { gambarUlang(lengkapi(JSON.parse(localStorage.getItem('porto-pratinjau')), await awalSiap)); } catch { gambarUlang(await awalSiap); }
    return;
  }
  const tenggat = setTimeout(() => document.documentElement.classList.remove('menunggu'), 3000);
  const hasil = await ambilTayang();
  clearTimeout(tenggat);
  if (hasil) gambarUlang(lengkapi(hasil, await awalSiap)); else isi = await awalSiap;
}
mulai().catch(() => {}).finally(() => {
  document.documentElement.classList.remove('menunggu');
  if (location.hash.length > 1) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
});

/* ---------- contoh hasil kerja ---------- */
function bukaTab(id, fokus) {
  wadah.querySelectorAll('[data-tab]').forEach((b) => { const ya = b.dataset.tab === id; b.setAttribute('aria-selected', ya); b.tabIndex = ya ? 0 : -1; if (ya && fokus) b.focus(); });
  wadah.querySelectorAll('.lembar').forEach((l) => { l.hidden = l.id !== 'isi-' + id; });
}

/* ---------- gambar desain diperbesar ---------- */
let ke = 0;
function perbesar(n) {
  const semua = [...wadah.querySelectorAll('[data-besar]')], d = wadah.querySelector('dialog.besar');
  ke = (n + semua.length) % semua.length;
  const b = semua[ke], u = b.dataset.tautan, a = d.querySelector('[data-geser=tautan]');
  const g = b.querySelector('img'), besar = d.querySelector('img');
  besar.src = g.src; besar.alt = b.dataset.judul;
  if (g.dataset.awan) ambilGambar(g.dataset.awan).then((s) => { if (semua[ke] === b) besar.src = s; }).catch(() => {});
  d.querySelector('p').textContent = b.dataset.judul;
  a.hidden = !u; if (u) a.href = u;
  if (!d.open) d.showModal();
}

document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-tab],[data-contoh],[data-besar],[data-geser]');
  if (!el) { if (e.target.matches?.('dialog.besar')) e.target.close(); return; }
  if (el.dataset.tab) bukaTab(el.dataset.tab);
  else if (el.dataset.contoh) { bukaTab(el.dataset.contoh); document.getElementById('contoh')?.scrollIntoView(); }
  else if (el.dataset.besar) perbesar(+el.dataset.besar);
  else if (el.dataset.geser === '0') el.closest('dialog').close();
  else if (el.dataset.geser !== 'tautan') perbesar(ke + +el.dataset.geser);
});
document.addEventListener('keydown', (e) => {
  const geser = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!geser) return;
  if (wadah.querySelector('dialog.besar[open]')) perbesar(ke + geser);
  else if (e.target.dataset?.tab) {
    const t = [...wadah.querySelectorAll('[data-tab]')], i = t.indexOf(e.target);
    bukaTab(t[(i + geser + t.length) % t.length].dataset.tab, true);
  }
});

/* ---------- formulir kontak: menyusun pesan WhatsApp dan email ---------- */
document.addEventListener('input', (e) => {
  const f = e.target.closest?.('[data-formulir]');
  if (!f || !isi) return;
  const p = susunPesan(isi, lang, { nama: f.nama.value, butuh: f.butuh.value, cerita: f.cerita.value });
  for (const a of f.querySelectorAll('[data-kirim]')) a.href = p[a.dataset.kirim];
});
document.addEventListener('submit', (e) => { if (e.target.matches('[data-formulir]')) { e.preventDefault(); e.target.querySelector('[data-kirim]')?.click(); } });
