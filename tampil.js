// Mengubah isi (data) menjadi halaman. Dipakai di peramban dan saat membuat halaman awal.
import { ilustrasi } from './ilustrasi.js';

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

const KATA = {
  id: {
    kunci: 'id', layanan: 'Layanan', karya: 'Karya', mulai: 'Cara mulai', kontak: 'Kontak', beranda: 'Beranda', menu: 'Menu utama', lewati: 'Langsung ke isi',
    j1: 'Kirim yang', acak: 'berantakan', j2: 'terima yang', rapi: 'rapi.', coret: 'sudah dicek!',
    minta: 'Minta bantuan', lihatKarya: 'Lihat karya', hLayanan: 'Yang bisa saya kerjakan', hKarya: 'Pekerjaan yang sudah selesai',
    hWeb: 'Website dan aplikasi', semuaWeb: 'Lihat semua website', hContoh: 'Contoh hasil kerja', lihatContoh: 'Lihat contoh hasilnya', bukaTautan: 'Buka tautan',
    hDesain: 'Desain Canva', perbesar: 'Perbesar', sebelum: 'Sebelumnya', berikut: 'Berikutnya', tutup: 'Tutup', gambarBesar: 'Gambar diperbesar', lihatDesain: 'Buka karya',
    hVideo: 'Konten video', bukaAkun: 'Buka akun', hTesti: 'Kata mereka yang pernah bekerja dengan saya', hMulai: 'Cara mulai bekerja sama',
    langkah: [['Ceritakan kebutuhan', 'Lewat WhatsApp, email, atau formulir di bawah.'], ['Sepakati tugasnya', 'Kita tentukan daftar tugas, tenggat, dan biaya sejak awal.'], ['Coba satu tugas', 'Mulai dari satu tugas kecil supaya Anda bisa menilai hasilnya.'], ['Lanjut rutin', 'Kalau cocok, kita lanjutkan per proyek atau per bulan.']],
    jam: 'Jam kerja', balas: 'Balasan pesan', kerja: 'Bentuk kerja sama', didik: 'Pendidikan', bahasa: 'Bahasa', terbit: 'Tulisan terbit', alat: 'Alat sehari-hari', cv: 'Unduh CV (PDF)',
    ajak: 'Ada yang perlu dirapikan?', ajakP: 'Isi formulir singkat ini. Pesannya langsung tersusun di WhatsApp atau email Anda, tinggal dikirim.', atau: 'Atau tulis ke',
    fNama: 'Nama', fButuh: 'Yang dibutuhkan', fCerita: 'Ceritakan tugas dan tenggatnya', fWa: 'Kirim lewat WhatsApp', fEm: 'Kirim lewat email', lain: 'Lainnya',
    sapa: 'Halo Siti Lutfiyah, saya melihat portofolio Anda dan ingin bertanya.', chat: 'Chat lewat WhatsApp',
    pesan: (n, b, c) => `Halo Siti Lutfiyah, saya ${n || '(nama)'}.\nSaya butuh bantuan untuk: ${b}.${c ? '\n\n' + c : ''}`, perihal: 'Permintaan bantuan: ',
    webH1: 'Website dan aplikasi yang saya buat', webLain: 'Alat kerja harian', bukaApp: 'Buka aplikasi', webAjak: 'Butuh alat kecil untuk pekerjaan Anda?', webAjakP: 'Ceritakan apa yang sekarang masih dikerjakan manual. Saya bantu merancang alat yang pas.', tanyaWa: 'Tanya lewat WhatsApp', kirimEm: 'Kirim email',
    angka: ['Nol', 'Satu', 'Dua', 'Tiga', 'Empat', 'Lima', 'Enam', 'Tujuh', 'Delapan', 'Sembilan', 'Sepuluh', 'Sebelas', 'Dua belas'],
    judul: 'Siti Lutfiyah, virtual assistant', judulWeb: 'Website dan aplikasi, Siti Lutfiyah', pratinjau: 'Pratinjau. Perubahan ini belum tayang.'
  },
  en: {
    kunci: 'en', layanan: 'Services', karya: 'Work', mulai: 'How to start', kontak: 'Contact', beranda: 'Home', menu: 'Main menu', lewati: 'Skip to content',
    j1: 'Send it', acak: 'messy', j2: 'get it back', rapi: 'neat.', coret: 'all checked!',
    minta: 'Ask for help', lihatKarya: 'See my work', hLayanan: 'What I can do', hKarya: 'Finished work',
    hWeb: 'Websites and apps', semuaWeb: 'See all websites', hContoh: 'Sample work', lihatContoh: 'See a sample result', bukaTautan: 'Open link',
    hDesain: 'Canva design', perbesar: 'Enlarge', sebelum: 'Previous', berikut: 'Next', tutup: 'Close', gambarBesar: 'Enlarged image', lihatDesain: 'Open the design',
    hVideo: 'Video content', bukaAkun: 'Open account', hTesti: 'From people I have worked with', hMulai: 'How to start',
    langkah: [['Tell me what you need', 'By WhatsApp, email or the form below.'], ['Agree on the work', 'We settle the task list, deadline and fee up front.'], ['Try one task', 'Start with one small task so you can judge the result.'], ['Keep going', 'If it’s a good fit, we continue by project or by month.']],
    jam: 'Working hours', balas: 'Replies', kerja: 'Ways to work together', didik: 'Education', bahasa: 'Languages', terbit: 'Published writing', alat: 'Everyday tools', cv: 'Download CV (PDF)',
    ajak: 'Need something tidied up?', ajakP: 'Fill in this short form. It opens in WhatsApp or your email as a finished message, ready to send.', atau: 'Or write to',
    fNama: 'Name', fButuh: 'What you need', fCerita: 'Describe the task and deadline', fWa: 'Send by WhatsApp', fEm: 'Send by email', lain: 'Something else',
    sapa: 'Hello Siti Lutfiyah, I saw your portfolio and have a question.', chat: 'Chat on WhatsApp',
    pesan: (n, b, c) => `Hello Siti Lutfiyah, I am ${n || '(name)'}.\nI need help with: ${b}.${c ? '\n\n' + c : ''}`, perihal: 'Help request: ',
    webH1: 'Websites and apps I have made', webLain: 'Everyday work tools', bukaApp: 'Open the app', webAjak: 'Need a small tool for your work?', webAjakP: 'Tell me what you still do by hand. I’ll help design a tool that fits.', tanyaWa: 'Ask on WhatsApp', kirimEm: 'Send an email',
    angka: ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'],
    judul: 'Siti Lutfiyah, virtual assistant', judulWeb: 'Websites and apps, Siti Lutfiyah', pratinjau: 'Preview. These changes are not live yet.'
  }
};
export const kata = (lang) => KATA[lang] || KATA.id;

// hanya butir yang tidak disembunyikan
export const tampak = (daftar) => (daftar || []).filter((x) => x && !x.sembunyi);

function alat(isi, lang, akar) {
  const K = kata(lang);
  // teks dua bahasa: pakai bahasa halaman, kalau kosong pakai bahasa Indonesia
  const t = (v) => (v && typeof v === 'object' ? (String(v[lang] || '').trim() || String(v.id || '').trim() || String(v.en || '').trim()) : String(v ?? '').trim());
  const gbr = (src, alt, tambahan = '') => {
    if (!src) return '';
    if (src.startsWith('awan:')) return `<img data-awan="${esc(src.slice(5))}" src="data:image/gif;base64,R0lGODlhAQABAAAAACwAAAAAAQABAAA=" alt="${esc(alt)}"${tambahan}>`;
    if (/^gambar\/[\w.-]+$/.test(src)) return `<img src="${akar}${src}" alt="${esc(alt)}" loading="lazy"${tambahan}>`;
    return '';
  };
  const wa = nomorWa(isi.kontak.wa);
  const tautWa = (p) => `https://wa.me/${wa}?text=${encodeURIComponent(p)}`;
  return { K, t, gbr, wa, tautWa };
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

/* ---------- contoh hasil kerja bawaan ---------- */
function contohBawaan(jenis, lang) {
  const en = lang === 'en';
  if (jenis === 'sunting') return `<div class="belah"><div><h3>${en ? 'With tracked changes (Indonesian text)' : 'Dengan tanda suntingan'}</h3><p class="longgar" lang="id"><del>Dalam konteks daripada penelitian ini, dapat dilihat</del> <ins>Penelitian ini menunjukkan</ins> bahwa media sosial <del>adalah merupakan salah satu faktor yang mana mempengaruhi terhadap</del> <ins>ikut memengaruhi</ins> cara berpakaian santri <del>dikarenakan para santri</del> <ins>karena mereka</ins> sering melihat <del>konten-konten yang ada</del> <ins>konten di sana</ins>.</p></div><div><h3>${en ? 'Clean version' : 'Hasil bersih'}</h3><p class="longgar" lang="id">Penelitian ini menunjukkan bahwa media sosial ikut memengaruhi cara berpakaian santri karena mereka sering melihat konten di sana.</p><p class="kecil">${en ? 'Cut from 30 words to 18. The spelling is corrected and the meaning stays the same.' : 'Dari 30 kata menjadi 18 kata. Ejaan mengikuti KBBI, dan maknanya tetap.'}</p></div></div>`;
  if (jenis === 'rekap') {
    const f = (n) => (n < 0 ? '−' : '') + String(Math.abs(n)).replace(/\B(?=(\d{3})+$)/g, en ? ',' : '.');
    const data = [[en ? 'Catering' : 'Konsumsi', 2500, 2350], [en ? 'Speakers' : 'Narasumber', 3000, 3000], [en ? 'Printing' : 'Cetak materi', 800, 920], [en ? 'Photography' : 'Dokumentasi', 700, 700], [en ? 'Supplies' : 'Perlengkapan', 1000, 640]];
    const baris = data.map(([n, r, p]) => `<tr><th scope="row">${n}</th><td>${f(r)}</td><td>${f(p)}</td><td>${r - p < 0 ? `<mark>${f(r - p)}</mark>` : f(r - p)}</td></tr>`).join('');
    const jr = data.reduce((a, x) => a + x[1], 0), jp = data.reduce((a, x) => a + x[2], 0);
    return `<div class="belah"><div><h3 style="margin-bottom:4px">${en ? 'One-day seminar budget' : 'Anggaran seminar sehari'}</h3><p class="kecil" style="margin-bottom:14px">${en ? 'In thousands of rupiah' : 'Dalam ribuan rupiah'}</p><table class="rekap"><thead><tr><th scope="col">${en ? 'Item' : 'Pos'}</th><th scope="col">${en ? 'Planned' : 'Rencana'}</th><th scope="col">${en ? 'Spent' : 'Terpakai'}</th><th scope="col">${en ? 'Left' : 'Sisa'}</th></tr></thead><tbody>${baris}</tbody><tfoot><tr><th scope="row">Total</th><td>${f(jr)}</td><td>${f(jp)}</td><td>${f(jr - jp)}</td></tr></tfoot></table></div><div><h3>${en ? 'Note to the client' : 'Catatan untuk klien'}</h3><p>${en ? 'Printing went Rp120,000 over plan. Leftover supplies money covers it, so Rp390,000 of the budget remains.' : 'Biaya cetak melebihi rencana Rp120.000. Kelebihannya tertutup oleh sisa perlengkapan, jadi anggaran masih tersisa Rp390.000.'}</p><p>${en ? 'Your decision: return the remainder, or use it to print the final report?' : 'Yang perlu Anda putuskan: sisa dana dikembalikan, atau dipakai untuk cetak laporan akhir?'}</p></div></div>`;
  }
  if (jenis === 'jadwal') {
    const h = en ? [['Monday', '09:00 Team meeting'], ['Tuesday', '10:00 Free, can be offered', 1], ['Wednesday', '13:00 Podcast recording'], ['Thursday', '14:00 Free, can be offered', 1], ['Friday', 'Monthly report due']]
      : [['Senin', '09.00 Rapat tim'], ['Selasa', '10.00 Kosong, bisa ditawarkan', 1], ['Rabu', '13.00 Rekaman podcast'], ['Kamis', '14.00 Kosong, bisa ditawarkan', 1], ['Jumat', 'Tenggat laporan bulanan']];
    const p = en ? ['Good morning, Mr. Dimas. Thank you for contacting Ms. Rina.', 'She can meet online next week on Tuesday at 10:00 or Thursday at 14:00 (UTC+7), for about 30 minutes. Which suits you better?', 'Once you choose, I’ll send the invitation and link.']
      : ['Selamat pagi, Pak Dimas. Terima kasih sudah menghubungi Ibu Rina.', 'Pekan depan beliau bisa bertemu daring pada Selasa pukul 10.00 atau Kamis pukul 14.00 WIB, sekitar 30 menit. Mana yang lebih cocok untuk Bapak?', 'Setelah Bapak memilih, saya kirimkan undangan dan tautannya.'];
    return `<div class="belah"><div><h3>${en ? 'Next week’s schedule, Ms. Rina' : 'Jadwal pekan depan, Ibu Rina'}</h3><ul class="jadwal">${h.map(([a, b, c]) => `<li${c ? ' class="kosong"' : ''}><strong>${a}</strong><span>${b}</span></li>`).join('')}</ul></div><div><h3>${en ? 'Reply to a meeting request' : 'Balasan untuk permintaan bertemu'}</h3>${p.map((x) => `<p>${x}</p>`).join('')}</div></div>`;
  }
  return '';
}

/* ---------- beranda ---------- */
export function beranda(isi, lang, akar, pratinjau = '') {
  const A = alat(isi, lang, akar), { K, t, gbr, tautWa } = A;
  const p = isi.profil, k = isi.kontak, x = isi.teks;
  const rumah = lang === 'id' ? akar : akar + 'en/';
  const web = tampak(isi.website), contoh = tampak(isi.contoh), karya = tampak(isi.karya), desain = tampak(isi.desain).filter((d) => d.gambar), video = tampak(isi.video), testi = tampak(isi.testimoni).filter((q) => t(q.kutipan)), layanan = tampak(isi.layanan);
  const huruf = [...K.acak].map((h, i) => `<span style="transform:rotate(${PUTAR[i % PUTAR.length][0]}deg) translateY(${PUTAR[i % PUTAR.length][1]}%)">${h}</span>`).join('');
  const webBeranda = (web.filter((w) => w.beranda).length ? web.filter((w) => w.beranda) : web).slice(0, 3);
  const cv = rapikanTautan(lang === 'en' ? (p.cvEn || p.cvId) : (p.cvId || p.cvEn));
  const info = [[K.jam, t(k.jam)], [K.balas, t(k.balasan)], [K.kerja, t(k.kerjasama)]].filter((i) => i[1]);
  const fakta = [[K.didik, t(p.pendidikan)], [K.bahasa, t(p.bahasa)], [K.terbit, t(p.terbitan)], [K.alat, t(p.alat)]].filter((i) => i[1]);
  const dl = (d) => d.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${kaya(b)}</dd></div>`).join('');
  const sosial = [['LinkedIn', k.linkedin], ['Instagram', k.instagram], ['Blog', k.blog]].filter((s) => rapikanTautan(s[1]));

  const kartuKarya = (c) => {
    const il = String(c.gambar || '').startsWith('bawaan:') ? ilustrasi[c.gambar.slice(7)] : null;
    const atas = il ? `<div class="gbr" aria-hidden="true" style="background:${il.latar}${il.tengah ? ';align-items:center' : ''}">${il.svg}</div>` : (c.gambar ? `<div class="gbr">${gbr(c.gambar, t(c.judul))}</div>` : '');
    const s = contoh.find((z) => z.id === c.contoh), u = rapikanTautan(c.tautan);
    return `<article class="kartu">${atas}<div class="teks"><h3>${esc(t(c.judul))}</h3>${t(c.tempat) ? `<p class="tempat">${esc(t(c.tempat))}</p>` : ''}${paragraf(t(c.isi))}${s ? `<button type="button" class="tautan" data-contoh="${esc(s.id)}">${K.lihatContoh}</button>` : ''}${u ? `<a class="tautan" href="${esc(u)}" target="_blank" rel="noopener">${esc(t(c.teksTautan) || K.bukaTautan)}</a>` : ''}</div></article>`;
  };
  const isiContoh = (c) => (c.jenis === 'gambar'
    ? `<div class="belah"><div>${gbr(c.gambar, t(c.judul))}</div><div>${paragraf(t(c.catatan))}</div></div>` : contohBawaan(c.jenis, lang));

  return `${pratinjau ? `<div class="pita">${K.pratinjau}</div>` : ''}
<header class="kepala"><a class="nama" href="${rumah}${pratinjau}">${esc(p.nama)}</a><nav aria-label="${K.menu}"><a href="#layanan">${K.layanan}</a><a href="#karya">${K.karya}</a><a href="#mulai">${K.mulai}</a><a href="#kontak">${K.kontak}</a>${pilihBahasa(lang, akar + pratinjau, akar + 'en/' + pratinjau)}</nav></header>
<main id="atas">
<section class="lebar pembuka"><p class="peran">${esc(t(p.peran))}</p>
<h1><span>${K.j1} <span class="baca-saja">${K.acak},</span><span class="acak" aria-hidden="true">${huruf}<span>,</span></span></span><span>${K.j2} <span class="rapi">${K.rapi}<svg aria-hidden="true" viewBox="0 0 200 24" preserveAspectRatio="none"><path d="M3 10C50 4 120 5 196 8M14 19C70 13 130 14 184 17" fill="none" stroke="#1b3fc4" stroke-width="4" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></span><span class="coretan" aria-hidden="true">${K.coret}</span></span></h1>
<div class="bawah-pembuka"><div>${paragraf(t(p.perkenalan))}</div><div class="deret"><a class="tombol utama" href="#kontak">${K.minta}</a><a class="tombol" href="#karya">${K.lihatKarya}</a></div></div></section>
${layanan.length ? `<section id="layanan" class="putih" data-ubah><div class="lebar"><h2 class="judul-bagian">${K.hLayanan}</h2><div class="layanan">${layanan.map((l) => `<div><h3>${esc(t(l.nama))}</h3><div class="isi">${paragraf(t(l.isi))}</div><p class="alat">${esc(t(l.alat))}</p></div>`).join('')}</div></div></section>` : ''}
${karya.length ? `<section id="karya" class="lebar" data-ubah><h2 class="judul-bagian">${K.hKarya}</h2><div class="kisi-karya">${karya.map(kartuKarya).join('')}</div></section>` : '<span id="karya"></span>'}
${web.length ? `<section id="website" class="putih" data-ubah><div class="lebar"><h2>${K.hWeb}</h2><p class="pengantar">${kaya(isiJumlah(t(x.website), web.length, K))}</p><div class="kisi-tiga">${webBeranda.map((w) => `<a class="ringkas" href="${rumah}website/${pratinjau}">${layar(w, A)}<strong>${esc(w.nama)}</strong><span>${esc(t(w.ringkas) || t(w.jenis))}</span></a>`).join('')}</div><a class="tombol" style="margin-top:clamp(28px,3vw,40px)" href="${rumah}website/${pratinjau}">${K.semuaWeb}</a></div></section>` : ''}
${contoh.length ? `<section id="contoh" class="gelap" data-ubah><div class="lebar"><h2>${K.hContoh}</h2><p class="pengantar">${kaya(t(x.contoh))}</p><div class="pilihan" role="tablist" aria-label="${K.hContoh}">${contoh.map((c, i) => `<button type="button" role="tab" id="tab-${esc(c.id)}" aria-controls="isi-${esc(c.id)}" aria-selected="${i === 0}" data-tab="${esc(c.id)}">${esc(t(c.judul))}</button>`).join('')}</div>${contoh.map((c, i) => `<div class="lembar" role="tabpanel" id="isi-${esc(c.id)}" aria-labelledby="tab-${esc(c.id)}"${i ? ' hidden' : ''}>${isiContoh(c)}</div>`).join('')}</div></section>` : ''}
${desain.length || video.length ? `<section class="putih" data-ubah><div class="lebar">${desain.length ? `<div id="desain"><div class="dua-sisi"><h2>${K.hDesain}</h2><p>${kaya(t(x.desain))}</p></div><div class="galeri">${desain.map((d, i) => `<button type="button" data-besar="${i}" data-judul="${esc(t(d.judul))}" data-tautan="${esc(rapikanTautan(d.tautan))}" aria-label="${K.perbesar}: ${esc(t(d.judul))}">${gbr(d.gambar, '')}</button>`).join('')}</div></div>` : ''}${video.length ? `<div id="video"${desain.length ? ' class="subbagian"' : ''}><div class="dua-sisi"><h2>${K.hVideo}</h2><p>${kaya(t(x.video))}</p></div><div class="kisi-tiga">${video.map((v) => { const u = rapikanTautan(v.tautan); return `<article class="akun">${v.gambar ? gbr(v.gambar, '', ' class="sampul"') : ''}<div style="min-width:0"><h3>${esc(v.nama)}</h3><p>${esc(t(v.peran))}</p>${u ? `<a class="tautan" style="margin-top:0" href="${esc(u)}" target="_blank" rel="noopener">${K.bukaAkun}</a>` : ''}</div></article>`; }).join('')}</div></div>` : ''}</div></section>` : ''}
${testi.length ? `<section id="testimoni" class="lebar" data-ubah><h2 class="judul-bagian">${K.hTesti}</h2><div class="kisi-tiga">${testi.map((q) => `<figure class="kutipan"><blockquote>${paragraf(t(q.kutipan))}</blockquote><figcaption><strong>${esc(q.nama)}</strong><span>${esc(t(q.jabatan))}</span></figcaption></figure>`).join('')}</div></section>` : ''}
<section id="mulai"${testi.length ? ' class="putih"' : ''} data-ubah><div class="lebar"><h2 class="judul-bagian">${K.hMulai}</h2><ol class="langkah">${K.langkah.map(([a, b], i) => `<li><span class="angka" aria-hidden="true">${i + 1}</span><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol>${info.length ? `<dl class="data garis-atas">${dl(info)}</dl>` : ''}</div></section>
<section id="tentang"${testi.length ? '' : ' class="putih"'} data-ubah><div class="lebar tentang">${p.foto ? `<div class="foto">${gbr(p.foto, p.nama)}</div>` : ''}<div class="cerita"><h2>${esc(t(p.judulTentang))}</h2><div class="paragraf">${paragraf(t(p.tentang))}</div><dl class="data">${dl(fakta)}</dl>${cv ? `<a class="tombol" href="${esc(cv)}" target="_blank" rel="noopener">${K.cv}</a>` : ''}</div></div></section>
</main>
<footer id="kontak" class="kontak"><div class="lebar"><div class="kontak-isi"><div><h2>${K.ajak}</h2><p>${K.ajakP}</p><p>${K.atau}<br><a href="mailto:${esc(k.email)}">${esc(k.email)}</a></p></div>
<form class="formulir" data-formulir><label>${K.fNama}<input type="text" name="nama" autocomplete="name"></label><label>${K.fButuh}<select name="butuh">${layanan.map((l) => `<option>${esc(t(l.nama))}</option>`).join('')}<option>${K.lain}</option></select></label><label>${K.fCerita}<textarea name="cerita" rows="4"></textarea></label><div class="deret"><a class="tombol hijau" data-kirim="wa" href="${esc(tautWa(K.sapa))}" target="_blank" rel="noopener">${K.fWa}</a><a class="tombol" data-kirim="email" href="mailto:${esc(k.email)}">${K.fEm}</a></div></form></div>
<div class="penutup"><span>${esc(p.nama)}, ${esc(t(k.lokasi))}</span><div>${sosial.map(([a, b]) => `<a href="${esc(rapikanTautan(b))}" target="_blank" rel="noopener">${a}</a>`).join('')}</div></div></div></footer>
<a class="chat" href="${esc(tautWa(K.sapa))}" target="_blank" rel="noopener" aria-label="${K.chat}">${GELEMBUNG}Chat WA</a>
<dialog class="besar" aria-label="${K.gambarBesar}"><img alt=""><p></p><div class="deret"><a class="tombol terang" data-geser="tautan" target="_blank" rel="noopener" hidden>${K.lihatDesain}</a><button type="button" class="tombol terang" data-geser="-1">${K.sebelum}</button><button type="button" class="tombol terang" data-geser="1">${K.berikut}</button><button type="button" class="tombol kuning" data-geser="0">${K.tutup}</button></div></dialog>`;
}

/* ---------- halaman website dan aplikasi ---------- */
export function halamanWebsite(isi, lang, akar, pratinjau = '') {
  const A = alat(isi, lang, akar), { K, t, gbr, tautWa } = A;
  const p = isi.profil, k = isi.kontak, x = isi.teks;
  const rumah = lang === 'id' ? akar : akar + 'en/';
  const web = tampak(isi.website), utama = web.filter((w) => w.utama), lain = web.filter((w) => !w.utama);
  const poin = (w) => t(w.poin).split(/\n+/).filter((s) => s.trim());
  const aksi = (w) => { const u = rapikanTautan(w.tautan); return (u ? `<a class="tautan" href="${esc(u)}" target="_blank" rel="noopener">${K.bukaApp}</a>` : '') + (t(w.status) ? `<p class="status">${esc(t(w.status))}</p>` : ''); };
  const daftar = (w) => (poin(w).length ? `<ul class="poin">${poin(w).map((s) => `<li>${kaya(s)}</li>`).join('')}</ul>` : '');
  return `${pratinjau ? `<div class="pita">${K.pratinjau}</div>` : ''}
<header class="kepala"><a class="nama" href="${rumah}${pratinjau}">${esc(p.nama)}</a><nav aria-label="${K.menu}"><a href="${rumah}${pratinjau}">${K.beranda}</a><a href="#kontak">${K.kontak}</a>${pilihBahasa(lang, akar + 'website/' + pratinjau, akar + 'en/website/' + pratinjau)}</nav></header>
<main>
<section class="lebar judul-website" style="padding-top:clamp(36px,5vw,64px)"><h1>${K.webH1}</h1><div data-ubah><p class="teks-besar">${kaya(isiJumlah(t(x.websitePanjang), web.length, K))}</p><p class="redup">${kaya(t(x.websiteCatatan))}</p>
${utama.map((w) => `<article class="unggulan">${layar(w, A)}<div class="bawah"><div><h2>${esc(w.nama)}</h2><p class="jenis">${esc(t(w.jenis))}</p>${paragraf(t(w.isi))}${daftar(w)}${aksi(w)}</div>${w.gambar2 && w.bentuk !== 'ponsel' ? `<div><div class="layar kedua">${gbr(w.gambar2, w.nama)}</div></div>` : ''}</div></article>`).join('')}</div></section>
${lain.length ? `<section class="putih" data-ubah><div class="lebar"><h2>${K.webLain}</h2><p class="pengantar">${kaya(t(x.websiteLain))}</p><div class="kisi-karya">${lain.map((w) => `<article class="kartu bergaris">${layar(w, A)}<div class="teks"><h3>${esc(w.nama)}</h3><p class="tempat">${esc(t(w.jenis))}</p>${paragraf(t(w.isi))}${daftar(w)}${aksi(w)}</div></article>`).join('')}</div></div></section>` : ''}
</main>
<footer id="kontak" class="kontak"><div class="lebar"><h2 style="max-width:760px;font-size:clamp(32px,4.4vw,56px)">${K.webAjak}</h2><p>${K.webAjakP}</p><div class="deret"><a class="tombol kuning" href="${esc(tautWa(K.sapa))}" target="_blank" rel="noopener">${K.tanyaWa}</a><a class="tombol terang" href="mailto:${esc(k.email)}">${K.kirimEm}</a></div></div></footer>
<a class="chat" href="${esc(tautWa(K.sapa))}" target="_blank" rel="noopener" aria-label="${K.chat}">${GELEMBUNG}Chat WA</a>`;
}

export const susunPesan = (isi, lang, { nama, butuh, cerita }) => {
  const K = kata(lang), pesan = K.pesan(nama.trim(), butuh, cerita.trim());
  return {
    wa: `https://wa.me/${nomorWa(isi.kontak.wa)}?text=${encodeURIComponent(pesan)}`,
    email: `mailto:${isi.kontak.email}?subject=${encodeURIComponent(K.perihal + butuh)}&body=${encodeURIComponent(pesan)}`
  };
};
