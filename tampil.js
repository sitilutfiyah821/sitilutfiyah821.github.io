// Mengubah isi (data) menjadi halaman. Dipakai di peramban dan saat membuat halaman awal.
import { ilustrasi } from './ilustrasi.js?v=4c770957';

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
// ==teks== menjadi stabilo kuning, _teks_ menjadi miring
export const kaya = (s) => esc(s).replace(/==(.+?)==/g, '<mark>$1</mark>').replace(/(^|[\s(“])_([^_]+)_(?=[\s.,;:!?)”]|$)/g, '$1<em>$2</em>');
const paragraf = (s) => String(s || '').split(/\n+/).filter((x) => x.trim()).map((x) => `<p>${kaya(x.trim())}</p>`).join('');

export function rapikanTautan(u) {
  u = String(u || '').trim();
  if (!u) return '';
  if (/^(https?:\/\/|mailto:)/i.test(u)) return u;
  if (/^[a-z][a-z0-9+.-]*:/i.test(u)) return '';
  return 'https://' + u.replace(/^\/+/, '');
}
const nomorWa = (n) => String(n || '').replace(/\D/g, '').replace(/^0/, '62');

// tulisan kecil untuk pembaca layar dan pratinjau; semua tulisan lain ada di isi.kata dan bisa diubah di halaman kelola
const TETAP = {
  id: { menu: 'Menu utama', perbesar: 'Perbesar', gambarBesar: 'Gambar diperbesar', chat: 'Chat lewat WhatsApp', nama: '(nama)', angka: ['Nol', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas', 'Dua belas'], pratinjau: 'Pratinjau. Perubahan ini belum tayang.' },
  en: { menu: 'Main menu', perbesar: 'Enlarge', gambarBesar: 'Enlarged image', chat: 'Chat on WhatsApp', nama: '(name)', angka: ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'], pratinjau: 'Preview. These changes are not live yet.' }
};
const pilih = (v, lang) => (v && typeof v === 'object' ? (String(v[lang] || '').trim() || String(v.id || '').trim() || String(v.en || '').trim()) : String(v ?? '').trim());
// tulisan apa adanya (untuk pesan WhatsApp, email, judul tab)
export function kataAsli(isi, lang) { const o = { ...TETAP[lang] }; for (const k in isi.kata) o[k] = pilih(isi.kata[k], lang); return o; }

// isi lama yang belum punya bagian baru dilengkapi dari isi bawaan
export function lengkapi(isi, awal) {
  const salin = (x) => JSON.parse(JSON.stringify(x));
  for (const k in awal) {
    if (isi[k] === undefined) isi[k] = salin(awal[k]);
    else if (!Array.isArray(awal[k]) && typeof awal[k] === 'object') for (const n in awal[k]) if (isi[k][n] === undefined) isi[k][n] = salin(awal[k][n]);
  }
  for (const c of isi.contoh) {
    const a = c.jenis !== 'gambar' && c.kiri === undefined && awal.contoh.find((x) => x.jenis === c.jenis);
    if (a) for (const n in a) if (!['id', 'jenis', 'judul', 'gambar'].includes(n)) c[n] = salin(a[n]);
  }
  return isi;
}

// hanya butir yang tidak disembunyikan
export const tampak = (daftar) => (daftar || []).filter((x) => x && !x.sembunyi);

function alat(isi, lang, akar) {
  const R = kataAsli(isi, lang), K = {};
  for (const k in R) K[k] = typeof R[k] === 'string' ? esc(R[k]) : R[k];
  const t = (v) => pilih(v, lang);
  const gbr = (src, alt, tambahan = '') => {
    if (!src) return '';
    if (src.startsWith('awan:')) return `<img data-awan="${esc(src.slice(5))}" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt="${esc(alt)}"${tambahan}>`;
    if (/^gambar\/[\w.-]+$/.test(src)) return `<img src="${akar}${src}" alt="${esc(alt)}" loading="lazy"${tambahan}>`;
    return '';
  };
  // tombol atau tautan tanpa tulisan tidak ditampilkan
  const tombol = (tulisan, html) => (tulisan ? html : '');
  const sapaan = esc(tautanWa(isi, R.sapa)), email = esc(tautanEmail(isi, '', ''));
  return { K, R, t, gbr, tombol, sapaan, email };
}

// tanda asal pesan, misalnya [beresin], selalu di paling depan supaya langsung terlihat di daftar chat
const bertanda = (isi, pesan) => { const x = String(isi.kontak.tanda || '').trim(); return (x ? `[${x}] ` : '') + pesan; };
const tautanWa = (isi, pesan) => `https://wa.me/${nomorWa(isi.kontak.wa)}?text=${encodeURIComponent(bertanda(isi, pesan))}`;
function tautanEmail(isi, perihal, badan) {
  const p = bertanda(isi, perihal).trim(), q = [p && 'subject=' + encodeURIComponent(p), badan && 'body=' + encodeURIComponent(badan)].filter(Boolean).join('&');
  return `mailto:${isi.kontak.email}${q ? '?' + q : ''}`;
}

const GELEMBUNG = '<svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" style="flex:none;display:block"><path d="M5 3h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5.2 4.1A.5.5 0 0 1 6 20.7V17H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3z" fill="#fff"/><path d="M7.5 10h.01M12 10h.01M16.5 10h.01" stroke="#0b6b43" stroke-width="2.6" stroke-linecap="round"/></svg>';
const PUTAR = [[-11, 4], [9, -9], [-16, 12], [7, -5], [-8, 14], [18, -8], [-6, 8], [13, -11], [-14, 9], [10, -3]];

function pilihBahasa(lang, keId, keEn) {
  return lang === 'id'
    ? `<span class="bahasa"><strong>ID</strong> / <a href="${keEn}" lang="en" hreflang="en" aria-label="English version">EN</a></span>`
    : `<span class="bahasa"><a href="${keId}" lang="id" hreflang="id" aria-label="Versi bahasa Indonesia">ID</a> / <strong>EN</strong></span>`;
}

function layar(w, { t, gbr }, kelas = '') {
  const alt = w.nama + (t(w.jenis) ? ', ' + t(w.jenis) : '');
  if (!w.gambar) return `<div class="layar kosong ${kelas}" aria-hidden="true">${esc(w.nama)}</div>`;
  if (w.bentuk === 'ponsel') return `<div class="layar ponsel ${kelas}">${gbr(w.gambar, alt)}${w.gambar2 ? gbr(w.gambar2, alt) : ''}</div>`;
  return `<div class="layar ${kelas}">${gbr(w.gambar, alt)}</div>`;
}

const isiJumlah = (s, n, K) => s.replace(/\{jumlah\}/g, K.angka[n] || String(n));

/* ---------- contoh hasil kerja ---------- */
const potong = (s) => s.split('\n').map((b) => b.split('|').map((x) => x.trim())).filter((b) => b[0]);
function isiContoh(c, lang, { t, gbr }) {
  const kanan = (k) => `<div>${t(c.kanan) ? `<h3>${esc(t(c.kanan))}</h3>` : ''}${k}</div>`, kiri = (k, rapat) => `<div>${t(c.kiri) ? `<h3${rapat ? ' style="margin-bottom:4px"' : ''}>${esc(t(c.kiri))}</h3>` : ''}${k}</div>`;
  if (c.jenis === 'sunting') {
    const tanda = kaya(t(c.teks)).replace(/\[-([\s\S]*?)-\]/g, '<del>$1</del>').replace(/\[\+([\s\S]*?)\+\]/g, '<ins>$1</ins>');
    return `<div class="belah">${kiri(`<p class="longgar">${tanda}</p>`)}${kanan(`<p class="longgar">${kaya(t(c.bersih))}</p>${t(c.catatan) ? `<p class="kecil">${kaya(t(c.catatan))}</p>` : ''}`)}</div>`;
  }
  if (c.jenis === 'rekap') {
    const f = (n) => (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, lang === 'en' ? ',' : '.'), angka = (x) => Number(String(x || '').replace(/[^\d-]/g, '')) || 0;
    const data = potong(t(c.baris)).map(([n, r, p]) => [n, angka(r), angka(p)]), kolom = t(c.kolom).split('|').map((x) => x.trim());
    const jr = data.reduce((a, x) => a + x[1], 0), jp = data.reduce((a, x) => a + x[2], 0);
    return `<div class="belah">${kiri(`${t(c.ket) ? `<p class="kecil" style="margin-bottom:14px">${esc(t(c.ket))}</p>` : ''}<table class="rekap"><thead><tr>${[0, 1, 2, 3].map((n) => `<th scope="col">${esc(kolom[n] || '')}</th>`).join('')}</tr></thead><tbody>${data.map(([n, r, p]) => `<tr><th scope="row">${esc(n)}</th><td>${f(r)}</td><td>${f(p)}</td><td>${r - p < 0 ? `<mark>${f(r - p)}</mark>` : f(r - p)}</td></tr>`).join('')}</tbody><tfoot><tr><th scope="row">Total</th><td>${f(jr)}</td><td>${f(jp)}</td><td>${f(jr - jp)}</td></tr></tfoot></table>`, 1)}${kanan(paragraf(t(c.catatan)))}</div>`;
  }
  if (c.jenis === 'jadwal') return `<div class="belah">${kiri(`<ul class="jadwal">${potong(t(c.baris)).map(([a, b, x]) => `<li${x ? ' class="kosong"' : ''}><strong>${esc(a)}</strong><span>${esc(b || '')}</span></li>`).join('')}</ul>`)}${kanan(paragraf(t(c.catatan)))}</div>`;
  return `<div class="belah"><div>${gbr(c.gambar, t(c.judul))}</div><div>${paragraf(t(c.catatan))}</div></div>`;
}

/* ---------- beranda ---------- */
export function beranda(isi, lang, akar, pratinjau = '') {
  const A = alat(isi, lang, akar), { K, R, t, gbr, tombol, sapaan, email } = A;
  const p = isi.profil, k = isi.kontak, x = isi.teks;
  const rumah = lang === 'id' ? akar : akar + 'en/';
  const web = tampak(isi.website), contoh = tampak(isi.contoh), karya = tampak(isi.karya), desain = tampak(isi.desain).filter((d) => d.gambar), video = tampak(isi.video), testi = tampak(isi.testimoni).filter((q) => t(q.kutipan)), layanan = tampak(isi.layanan), langkah = tampak(isi.langkah);
  const huruf = [...R.acak].map((h, i) => (/[\p{L}\p{N}]/u.test(h) ? `<span style="transform:rotate(${PUTAR[i % PUTAR.length][0]}deg) translateY(${PUTAR[i % PUTAR.length][1]}%)">${esc(h)}</span>` : `<span>${h === ' ' ? '&nbsp;' : esc(h)}</span>`)).join('');
  const webBeranda = (web.filter((w) => w.beranda).length ? web.filter((w) => w.beranda) : web).slice(0, 3);
  const cv = rapikanTautan(lang === 'en' ? (p.cvEn || p.cvId) : (p.cvId || p.cvEn));
  const info = [[R.jam, t(k.jam)], [R.balas, t(k.balasan)], [R.kerja, t(k.kerjasama)]].filter((i) => i[1]);
  const fakta = [[R.didik, t(p.pendidikan)], [R.bahasa, t(p.bahasa)], [R.terbit, t(p.terbitan)], [R.alat, t(p.alat)]].filter((i) => i[1]);
  const dl = (d) => d.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${kaya(b)}</dd></div>`).join('');
  const sosial = [['LinkedIn', k.linkedin], ['Instagram', k.instagram], ['Blog', k.blog]].filter((s) => rapikanTautan(s[1]));

  const kartuKarya = (c) => {
    const il = String(c.gambar || '').startsWith('bawaan:') ? ilustrasi[c.gambar.slice(7)] : null;
    const atas = il ? `<div class="gbr" aria-hidden="true" style="background:${il.latar}${il.tengah ? ';align-items:center' : ''}">${il.svg}</div>` : (c.gambar ? `<div class="gbr">${gbr(c.gambar, t(c.judul))}</div>` : '');
    const s = contoh.find((z) => z.id === c.contoh), u = rapikanTautan(c.tautan);
    return `<article class="kartu">${atas}<div class="teks"><h3>${esc(t(c.judul))}</h3>${t(c.tempat) ? `<p class="tempat">${esc(t(c.tempat))}</p>` : ''}${paragraf(t(c.isi))}${s && K.lihatContoh ? `<button type="button" class="tautan" data-contoh="${esc(s.id)}">${K.lihatContoh}</button>` : ''}${u ? `<a class="tautan" href="${esc(u)}" target="_blank" rel="noopener">${esc(t(c.teksTautan) || R.bukaTautan || u)}</a>` : ''}</div></article>`;
  };

  return `${pratinjau ? `<div class="pita">${K.pratinjau}</div>` : ''}
<header class="kepala"><a class="nama" href="${rumah}${pratinjau}">${esc(p.nama)}</a><nav aria-label="${K.menu}">${tombol(K.mLayanan, `<a href="#layanan">${K.mLayanan}</a>`)}${tombol(K.mKarya, `<a href="#karya">${K.mKarya}</a>`)}${tombol(K.mMulai, `<a href="#mulai">${K.mMulai}</a>`)}${tombol(K.mKontak, `<a href="#kontak">${K.mKontak}</a>`)}${pilihBahasa(lang, akar + pratinjau, akar + 'en/' + pratinjau)}</nav></header>
<main id="atas">
<section class="lebar pembuka"><p class="peran">${esc(t(p.peran))}</p>
<h1><span>${K.j1} <span class="baca-saja">${K.acak}</span><span class="acak" aria-hidden="true">${huruf}</span></span><span>${K.j2} <span class="rapi">${K.rapi}<svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none"><path d="M3 10C50 4 120 5 196 8M14 19C70 13 130 14 184 17" fill="none" stroke="#1b3fc4" stroke-width="4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span>${tombol(K.coret, `<span class="coretan" aria-hidden="true">${K.coret}</span>`)}</span></h1>
<div class="bawah-pembuka"><div>${paragraf(t(p.perkenalan))}</div><div class="deret">${tombol(K.minta, `<a class="tombol utama" href="#kontak">${K.minta}</a>`)}${tombol(K.lihatKarya, `<a class="tombol" href="#karya">${K.lihatKarya}</a>`)}</div></div></section>
${layanan.length ? `<section id="layanan" class="putih" data-ubah><div class="lebar"><h2 class="judul-bagian">${K.hLayanan}</h2><div class="layanan">${layanan.map((l) => `<div><h3>${esc(t(l.nama))}</h3><div class="isi">${paragraf(t(l.isi))}</div><p class="alat">${esc(t(l.alat))}</p></div>`).join('')}</div></div></section>` : ''}
${karya.length ? `<section id="karya" class="lebar" data-ubah><h2 class="judul-bagian">${K.hKarya}</h2><div class="kisi-karya">${karya.map(kartuKarya).join('')}</div></section>` : '<span id="karya"></span>'}
${web.length ? `<section id="website" class="putih" data-ubah><div class="lebar"><h2>${K.hWeb}</h2><p class="pengantar">${kaya(isiJumlah(t(x.website), web.length, K))}</p><div class="kisi-tiga">${webBeranda.map((w) => `<a class="ringkas" href="${rumah}website/${pratinjau}">${layar(w, A)}<strong>${esc(w.nama)}</strong><span>${esc(t(w.ringkas) || t(w.jenis))}</span></a>`).join('')}</div>${tombol(K.semuaWeb, `<a class="tombol" style="margin-top:clamp(28px,3vw,40px)" href="${rumah}website/${pratinjau}">${K.semuaWeb}</a>`)}</div></section>` : ''}
${contoh.length ? `<section id="contoh" class="gelap" data-ubah><div class="lebar"><h2>${K.hContoh}</h2><p class="pengantar">${kaya(t(x.contoh))}</p><div class="pilihan" role="tablist" aria-label="${K.hContoh}">${contoh.map((c, i) => `<button type="button" role="tab" id="tab-${esc(c.id)}" aria-controls="isi-${esc(c.id)}" aria-selected="${i === 0}" data-tab="${esc(c.id)}">${esc(t(c.judul))}</button>`).join('')}</div>${contoh.map((c, i) => `<div class="lembar" role="tabpanel" id="isi-${esc(c.id)}" aria-labelledby="tab-${esc(c.id)}"${i ? ' hidden' : ''}>${isiContoh(c, lang, A)}</div>`).join('')}</div></section>` : ''}
${desain.length || video.length ? `<section class="putih" data-ubah><div class="lebar">${desain.length ? `<div id="desain"><div class="dua-sisi"><h2>${K.hDesain}</h2><p>${kaya(t(x.desain))}</p></div><div class="galeri">${desain.map((d, i) => `<button type="button" data-besar="${i}" data-judul="${esc(t(d.judul))}" data-tautan="${esc(rapikanTautan(d.tautan))}" aria-label="${K.perbesar}: ${esc(t(d.judul))}">${gbr(d.gambar, '')}</button>`).join('')}</div></div>` : ''}${video.length ? `<div id="video"${desain.length ? ' class="subbagian"' : ''}><div class="dua-sisi"><h2>${K.hVideo}</h2><p>${kaya(t(x.video))}</p></div><div class="kisi-tiga">${video.map((v) => { const u = rapikanTautan(v.tautan); return `<article class="akun">${v.gambar ? gbr(v.gambar, '', ' class="sampul"') : ''}<div style="min-width:0"><h3>${esc(v.nama)}</h3><p>${esc(t(v.peran))}</p>${u && K.bukaAkun ? `<a class="tautan" style="margin-top:0" href="${esc(u)}" target="_blank" rel="noopener">${K.bukaAkun}</a>` : ''}</div></article>`; }).join('')}</div></div>` : ''}</div></section>` : ''}
${testi.length ? `<section id="testimoni" class="lebar" data-ubah><h2 class="judul-bagian">${K.hTesti}</h2><div class="kisi-tiga">${testi.map((q) => `<figure class="kutipan"><blockquote>${paragraf(t(q.kutipan))}</blockquote><figcaption><strong>${esc(q.nama)}</strong><span>${esc(t(q.jabatan))}</span></figcaption></figure>`).join('')}</div></section>` : ''}
<section id="mulai"${testi.length ? ' class="putih"' : ''} data-ubah><div class="lebar"><h2 class="judul-bagian">${K.hMulai}</h2>${langkah.length ? `<ol class="langkah">${langkah.map((l, i) => `<li><span class="angka" aria-hidden="true">${i + 1}</span><h3>${esc(t(l.judul))}</h3>${paragraf(t(l.isi))}</li>`).join('')}</ol>` : ''}${info.length ? `<dl class="data garis-atas">${dl(info)}</dl>` : ''}</div></section>
<section id="tentang"${testi.length ? '' : ' class="putih"'} data-ubah><div class="lebar tentang">${p.foto ? `<div class="foto">${gbr(p.foto, p.nama)}</div>` : ''}<div class="cerita"><h2>${esc(t(p.judulTentang))}</h2><div class="paragraf">${paragraf(t(p.tentang))}</div><dl class="data">${dl(fakta)}</dl>${cv && K.cv ? `<a class="tombol" href="${esc(cv)}" target="_blank" rel="noopener">${K.cv}</a>` : ''}</div></div></section>
</main>
<footer id="kontak" class="kontak"><div class="lebar"><div class="kontak-isi"><div><h2>${K.ajak}</h2>${paragraf(R.ajakP)}<p>${K.atau}${K.atau ? '<br>' : ''}<a href="${email}">${esc(k.email)}</a></p></div>
<form class="formulir" data-formulir><label>${K.fNama}<input type="text" name="nama" autocomplete="name"></label><label>${K.fButuh}<select name="butuh">${layanan.map((l) => `<option>${esc(t(l.nama))}</option>`).join('')}${tombol(K.lain, `<option>${K.lain}</option>`)}</select></label><label>${K.fCerita}<textarea name="cerita" rows="4"></textarea></label><div class="deret">${tombol(K.fWa, `<a class="tombol hijau" data-kirim="wa" href="${sapaan}" target="_blank" rel="noopener">${K.fWa}</a>`)}${tombol(K.fEm, `<a class="tombol" data-kirim="email" href="${email}">${K.fEm}</a>`)}</div></form></div>
<div class="penutup"><span>${esc(p.nama)}, ${esc(t(k.lokasi))}</span><div>${sosial.map(([a, b]) => `<a href="${esc(rapikanTautan(b))}" target="_blank" rel="noopener">${a}</a>`).join('')}</div></div></div></footer>
<a class="chat" href="${sapaan}" target="_blank" rel="noopener" aria-label="${K.chat}">${GELEMBUNG}${K.chatWa}</a>
<dialog class="besar" aria-label="${K.gambarBesar}"><img alt=""><p></p><div class="deret"><a class="tombol terang" data-geser="tautan" target="_blank" rel="noopener" hidden>${K.lihatDesain}</a><button type="button" class="tombol terang" data-geser="-1">${K.sebelum || '←'}</button><button type="button" class="tombol terang" data-geser="1">${K.berikut || '→'}</button><button type="button" class="tombol kuning" data-geser="0">${K.tutup || '×'}</button></div></dialog>`;
}

/* ---------- halaman website dan aplikasi ---------- */
export function halamanWebsite(isi, lang, akar, pratinjau = '') {
  const A = alat(isi, lang, akar), { K, R, t, gbr, tombol, sapaan, email } = A;
  const p = isi.profil, k = isi.kontak, x = isi.teks;
  const rumah = lang === 'id' ? akar : akar + 'en/';
  const web = tampak(isi.website), utama = web.filter((w) => w.utama), lain = web.filter((w) => !w.utama);
  const poin = (w) => t(w.poin).split(/\n+/).filter((s) => s.trim());
  const aksi = (w) => { const u = rapikanTautan(w.tautan); return (u ? `<a class="tautan" href="${esc(u)}" target="_blank" rel="noopener">${K.bukaApp || esc(u)}</a>` : '') + (t(w.status) ? `<p class="status">${esc(t(w.status))}</p>` : ''); };
  const daftar = (w) => (poin(w).length ? `<ul class="poin">${poin(w).map((s) => `<li>${kaya(s)}</li>`).join('')}</ul>` : '');
  return `${pratinjau ? `<div class="pita">${K.pratinjau}</div>` : ''}
<header class="kepala"><a class="nama" href="${rumah}${pratinjau}">${esc(p.nama)}</a><nav aria-label="${K.menu}">${tombol(K.mBeranda, `<a href="${rumah}${pratinjau}">${K.mBeranda}</a>`)}${tombol(K.mKontak, `<a href="#kontak">${K.mKontak}</a>`)}${pilihBahasa(lang, akar + 'website/' + pratinjau, akar + 'en/website/' + pratinjau)}</nav></header>
<main>
<section class="lebar judul-website" style="padding-top:clamp(36px,5vw,64px)"><h1>${K.webH1}</h1><div data-ubah><p class="teks-besar">${kaya(isiJumlah(t(x.websitePanjang), web.length, K))}</p><p class="redup">${kaya(t(x.websiteCatatan))}</p>
${utama.map((w) => `<article class="unggulan">${layar(w, A)}<div class="bawah"><div><h2>${esc(w.nama)}</h2><p class="jenis">${esc(t(w.jenis))}</p>${paragraf(t(w.isi))}${daftar(w)}${aksi(w)}</div>${w.gambar2 && w.bentuk !== 'ponsel' ? `<div><div class="layar kedua">${gbr(w.gambar2, w.nama)}</div></div>` : ''}</div></article>`).join('')}</div></section>
${lain.length ? `<section class="putih" data-ubah><div class="lebar"><h2>${K.webLain}</h2><p class="pengantar">${kaya(t(x.websiteLain))}</p><div class="kisi-karya">${lain.map((w) => `<article class="kartu bergaris">${layar(w, A)}<div class="teks"><h3>${esc(w.nama)}</h3><p class="tempat">${esc(t(w.jenis))}</p>${paragraf(t(w.isi))}${daftar(w)}${aksi(w)}</div></article>`).join('')}</div></div></section>` : ''}
</main>
<footer id="kontak" class="kontak"><div class="lebar"><h2 style="max-width:760px;font-size:clamp(32px,4.4vw,56px)">${K.webAjak}</h2>${paragraf(R.webAjakP)}<div class="deret">${tombol(K.tanyaWa, `<a class="tombol kuning" href="${sapaan}" target="_blank" rel="noopener">${K.tanyaWa}</a>`)}${tombol(K.kirimEm, `<a class="tombol terang" href="${email}">${K.kirimEm}</a>`)}</div></div></footer>
<a class="chat" href="${sapaan}" target="_blank" rel="noopener" aria-label="${K.chat}">${GELEMBUNG}${K.chatWa}</a>`;
}

export function susunPesan(isi, lang, { nama, butuh, cerita }) {
  const R = kataAsli(isi, lang), nilai = { nama: nama.trim() || R.nama, kebutuhan: butuh, cerita: cerita.trim() };
  const susun = (x) => x.replace(/\{(nama|kebutuhan|cerita)\}/g, (_, k) => nilai[k]).trim();
  return { wa: tautanWa(isi, susun(R.pesan)), email: tautanEmail(isi, susun(R.perihal), susun(R.pesan)) };
}
export const judulTab = (isi, lang, halaman) => { const R = kataAsli(isi, lang); return halaman === 'website' ? `${R.hWeb}, ${isi.profil.nama}` : R.judulTab || isi.profil.nama; };
