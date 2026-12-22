// Halaman kelola: tambah, ubah, urutkan, sembunyikan, dan hapus isi website.
import * as awan from './awan.js?v=4c770957';
import { ambilGambar } from '../baca.js?v=4c770957';
import { ilustrasi } from '../ilustrasi.js?v=4c770957';
import { esc, rapikanTautan, lengkapi } from '../tampil.js?v=4c770957';

const $ = (s, a = document) => a.querySelector(s);
const layar = $('#kelola');
const acakId = () => Math.random().toString(36).slice(2, 9);
const salin = (o) => JSON.parse(JSON.stringify(o));
const dua = () => ({ id: '', en: '' });

/* ---------- bentuk isian tiap bagian ---------- */
const BAGIAN = {
  karya: {
    nama: 'Pekerjaan', satuan: 'pekerjaan', ket: 'Kartu di bagian “Pekerjaan yang sudah selesai”.', judul: (x) => x.judul.id, sub: (x) => x.tempat.id,
    baru: () => ({ judul: dua(), tempat: dua(), isi: dua(), gambar: '', tautan: '', teksTautan: dua(), contoh: '' }),
    isian: [['judul', 'dua', 'Judul', { wajib: 1, contoh: 'Data dan dana sekolah yang lolos audit' }], ['tempat', 'dua', 'Tempat dan tahun', { contoh: 'LPIT An Najiyah Tuban, 2024–2026' }], ['isi', 'panjang', 'Cerita singkat', { wajib: 1, stabilo: 1 }], ['gambar', 'gambar', 'Gambar', { bawaan: 1 }], ['tautan', 'tautan', 'Tautan (boleh kosong)'], ['teksTautan', 'dua', 'Tulisan pada tautan', { contoh: 'Buka laporan' }], ['contoh', 'pilihContoh', 'Hubungkan ke contoh hasil kerja']]
  },
  website: {
    nama: 'Website', satuan: 'website', ket: 'Muncul di halaman “Website dan aplikasi”.', judul: (x) => x.nama, sub: (x) => x.jenis.id + (x.beranda ? ' · tampil di beranda' : ''),
    baru: () => ({ nama: '', jenis: dua(), ringkas: dua(), isi: dua(), poin: dua(), gambar: '', gambar2: '', bentuk: 'laptop', tautan: '', status: dua(), utama: false, beranda: false }),
    isian: [['nama', 'teks', 'Nama website', { wajib: 1 }], ['jenis', 'dua', 'Jenis', { contoh: 'Pelacak pekerjaan lepas' }], ['isi', 'panjang', 'Fungsinya', { wajib: 1, stabilo: 1 }], ['tautan', 'tautan', 'Alamat website (boleh kosong)'], ['status', 'dua', 'Catatan di bawahnya', { contoh: 'Demo tersedia jika diminta' }], ['gambar', 'gambar', 'Tangkapan layar'], ['gambar2', 'gambar', 'Tangkapan layar kedua (boleh kosong)'], ['bentuk', 'pilih', 'Bentuk tangkapan layar', { opsi: [['laptop', 'Laptop (melebar)'], ['ponsel', 'Ponsel (tegak)']] }], ['poin', 'panjang', 'Daftar poin (satu baris satu poin, boleh kosong)'], ['beranda', 'centang', 'Tampilkan di beranda (paling banyak 3 yang terlihat)'], ['ringkas', 'dua', 'Kalimat pendek untuk beranda'], ['utama', 'centang', 'Tampilkan besar di paling atas']]
  },
  desain: {
    nama: 'Desain', satuan: 'desain', ket: 'Gambar kecil di bagian “Desain Canva”. Pengunjung bisa memperbesarnya.', judul: (x) => x.judul.id, sub: () => '',
    baru: () => ({ judul: dua(), gambar: '', tautan: '' }),
    isian: [['gambar', 'gambar', 'Gambar', { wajib: 1 }], ['judul', 'dua', 'Judul', { wajib: 1, contoh: 'Flyer kajian tematik' }], ['tautan', 'tautan', 'Tautan ke Canva atau Instagram (boleh kosong)']]
  },
  video: {
    nama: 'Akun video', satuan: 'akun', ket: 'Akun yang pernah kamu buatkan kontennya. Bagian ini baru muncul di website setelah ada akunnya.', judul: (x) => x.nama, sub: (x) => x.peran.id,
    baru: () => ({ nama: '', peran: dua(), gambar: '', tautan: '' }),
    isian: [['nama', 'teks', 'Nama akun', { wajib: 1, contoh: '@namaakun' }], ['peran', 'dua', 'Platform dan yang kamu kerjakan', { wajib: 1, contoh: 'Instagram, naskah dan edit video' }], ['tautan', 'tautan', 'Tautan akun', { wajib: 1 }], ['gambar', 'gambar', 'Sampul (tegak, boleh kosong)']]
  },
  testimoni: {
    nama: 'Testimoni', satuan: 'testimoni', ket: 'Tulis kutipan asli dan minta izin dulu kepada orangnya. Bagian ini baru muncul setelah ada kutipan.', judul: (x) => x.nama, sub: (x) => x.kutipan.id,
    baru: () => ({ kutipan: dua(), nama: '', jabatan: dua() }),
    isian: [['kutipan', 'panjang', 'Kutipan', { wajib: 1 }], ['nama', 'teks', 'Nama', { wajib: 1 }], ['jabatan', 'dua', 'Jabatan dan lembaga']]
  },
  layanan: {
    nama: 'Layanan', satuan: 'layanan', ket: 'Daftar “Yang bisa saya kerjakan”. Juga menjadi pilihan di formulir kontak.', judul: (x) => x.nama.id, sub: (x) => x.alat.id,
    baru: () => ({ nama: dua(), isi: dua(), alat: dua() }),
    isian: [['nama', 'dua', 'Nama layanan', { wajib: 1 }], ['isi', 'panjang', 'Penjelasan', { wajib: 1 }], ['alat', 'dua', 'Alat yang dipakai', { contoh: 'Excel, Google Workspace' }]]
  },
  contoh: {
    nama: 'Contoh kerja', satuan: 'contoh', ket: 'Tiga contoh awal dibuat Claude dengan data tiruan. Tambahkan versi buatanmu sendiri, lalu hapus atau sembunyikan yang lama.', judul: (x) => x.judul.id, sub: (x) => (x.jenis === 'gambar' ? 'Gambar buatanmu' : 'Contoh awal'),
    baru: () => ({ jenis: 'gambar', judul: dua(), gambar: '', catatan: dua() }),
    isian: [['judul', 'dua', 'Judul tombol', { wajib: 1 }], ['gambar', 'gambar', 'Gambar hasil kerja', { untuk: ['gambar'] }],
      ['kiri', 'dua', 'Judul sebelah kiri', { untuk: ['sunting', 'rekap', 'jadwal'] }], ['ket', 'dua', 'Keterangan tabel', { untuk: ['rekap'] }],
      ['teks', 'panjang', 'Naskah dengan tanda suntingan', { untuk: ['sunting'], ket: 'Tulis [-kata lama-] untuk coretan dan [+kata baru+] untuk perbaikan.' }],
      ['kolom', 'dua', 'Judul kolom tabel', { untuk: ['rekap'], ket: 'Pisahkan dengan garis tegak: Pos | Rencana | Terpakai | Sisa' }],
      ['baris', 'panjang', 'Isi tabel', { untuk: ['rekap'], ket: 'Satu baris satu pos: Konsumsi | 2500 | 2350. Sisa dan total dihitung otomatis.' }],
      ['baris', 'panjang', 'Isi jadwal', { untuk: ['jadwal'], ket: 'Satu baris satu hari: Senin | 09.00 Rapat tim. Tambahkan | tandai di akhir baris untuk memberi warna kuning.' }],
      ['kanan', 'dua', 'Judul sebelah kanan', { untuk: ['sunting', 'rekap', 'jadwal'] }], ['bersih', 'panjang', 'Hasil bersih', { untuk: ['sunting'] }],
      ['catatan', 'panjang', 'Penjelasan di sebelah kanan']]
  },
  langkah: {
    nama: 'Cara mulai', satuan: 'langkah', ket: 'Langkah bernomor di bagian “Cara mulai bekerja sama”. Nomornya mengikuti urutan di sini.', judul: (x) => x.judul.id, sub: (x) => x.isi.id,
    baru: () => ({ judul: dua(), isi: dua() }),
    isian: [['judul', 'dua', 'Judul langkah', { wajib: 1 }], ['isi', 'panjang', 'Penjelasan']]
  }
};
const K = (kunci, label, o) => ['kata.' + kunci, 'dua', label, o];
// judul, kalimat pengantar, dan tombol di tiap bagian yang berisi daftar
const TULISAN = {
  layanan: [K('hLayanan', 'Judul bagian')],
  karya: [K('hKarya', 'Judul bagian'), K('lihatContoh', 'Tombol ke contoh hasil kerja'), K('bukaTautan', 'Tulisan tautan, jika tidak diisi di kartunya')],
  website: [K('hWeb', 'Judul di beranda'), ['teks.website', 'panjang', 'Kalimat di beranda', { ket: '{jumlah} otomatis menjadi banyaknya website.' }], K('semuaWeb', 'Tombol di beranda'), K('webH1', 'Judul halaman website'), ['teks.websitePanjang', 'panjang', 'Kalimat pembuka halaman website'], ['teks.websiteCatatan', 'dua', 'Catatan tentang gambar'], K('webLain', 'Judul daftar website'), ['teks.websiteLain', 'panjang', 'Kalimat di atas daftar website'], K('bukaApp', 'Tulisan tautan ke website'), K('webAjak', 'Ajakan di bagian bawah'), ['kata.webAjakP', 'panjang', 'Kalimat ajakan'], K('tanyaWa', 'Tombol WhatsApp'), K('kirimEm', 'Tombol email')],
  contoh: [K('hContoh', 'Judul bagian'), ['teks.contoh', 'panjang', 'Kalimat pengantar']],
  desain: [K('hDesain', 'Judul bagian'), ['teks.desain', 'panjang', 'Kalimat pengantar'], K('lihatDesain', 'Tombol ke karya asli'), K('sebelum', 'Tombol gambar sebelumnya'), K('berikut', 'Tombol gambar berikutnya'), K('tutup', 'Tombol tutup')],
  video: [K('hVideo', 'Judul bagian'), ['teks.video', 'panjang', 'Kalimat pengantar'], K('bukaAkun', 'Tulisan tautan ke akun')],
  testimoni: [K('hTesti', 'Judul bagian')],
  langkah: [K('hMulai', 'Judul bagian'), ['kontak.jam', 'dua', 'Jam kerja', { contoh: 'Senin–Jumat, 08.00–17.00 WIB' }], ['kontak.balasan', 'dua', 'Lama membalas pesan', { contoh: 'Paling lama 3 jam pada jam kerja' }], ['kontak.kerjasama', 'dua', 'Bentuk kerja sama'], K('jam', 'Label jam kerja'), K('balas', 'Label lama membalas'), K('kerja', 'Label bentuk kerja sama')]
};
const LEMBAR = {
  pembuka: {
    nama: 'Pembuka', ket: 'Bagian paling atas website.', kelompok: [
      ['Judul besar', [K('j1', 'Baris 1, bagian biasa'), K('acak', 'Baris 1, kata yang hurufnya acak', { maks: 16, ket: 'Pakai satu kata pendek supaya muat di layar ponsel.' }), K('j2', 'Baris 2, bagian biasa'), K('rapi', 'Baris 2, kata yang bergaris bawah', { maks: 16 }), K('coret', 'Catatan tulisan tangan', { ket: 'Kosongkan kedua kolom untuk menghilangkannya.' })]],
      ['Perkenalan', [['profil.peran', 'dua', 'Posisi, di atas judul besar'], ['profil.perkenalan', 'panjang', 'Kalimat perkenalan'], K('minta', 'Tombol biru'), K('lihatKarya', 'Tombol kedua')]]]
  },
  tentang: {
    nama: 'Tentang', ket: 'Bagian perkenalan diri dan CV.', kelompok: [
      ['Cerita', [['profil.foto', 'gambar', 'Foto profil (tegak)'], ['profil.judulTentang', 'dua', 'Judul'], ['profil.tentang', 'panjang', 'Cerita']]],
      ['Data diri', [K('didik', 'Label 1'), ['profil.pendidikan', 'dua', 'Isi 1'], K('bahasa', 'Label 2'), ['profil.bahasa', 'dua', 'Isi 2'], K('terbit', 'Label 3'), ['profil.terbitan', 'dua', 'Isi 3'], K('alat', 'Label 4'), ['profil.alat', 'dua', 'Isi 4']]],
      ['CV', [['profil.cvId', 'tautan', 'Tautan CV bahasa Indonesia', { ket: 'Tombol CV baru muncul setelah diisi. Pastikan berkas di Drive bisa dibuka siapa saja dan tidak memuat alamat rumah.' }], ['profil.cvEn', 'tautan', 'Tautan CV bahasa Inggris'], K('cv', 'Tulisan tombol CV')]]]
  },
  kontak: {
    nama: 'Kontak dan pesan', ket: 'Bagian biru di bawah, formulir, dan pesan yang masuk ke WhatsApp atau email.', kelompok: [
      ['Pesan yang masuk', [['kontak.tanda', 'teks', 'Tanda asal pesan', { ket: 'Muncul paling depan di setiap pesan dari website ini, misalnya [beresin] Halo Siti Lutfiyah, … Kosongkan kalau tidak perlu.' }], ['kata.sapa', 'panjang', 'Pesan dari tombol chat'], ['kata.pesan', 'panjang', 'Pesan dari formulir', { ket: '{nama}, {kebutuhan}, dan {cerita} otomatis diganti dengan isian klien.' }], K('perihal', 'Judul email')]],
      ['Alamat kontak', [['kontak.wa', 'teks', 'Nomor WhatsApp', { contoh: '6281234567890' }], ['kontak.email', 'teks', 'Email'], ['kontak.lokasi', 'dua', 'Lokasi'], ['kontak.linkedin', 'tautan', 'LinkedIn'], ['kontak.instagram', 'tautan', 'Instagram'], ['kontak.blog', 'tautan', 'Blog']]],
      ['Tulisan', [K('ajak', 'Judul'), ['kata.ajakP', 'panjang', 'Kalimat di bawah judul'], K('atau', 'Kalimat di atas alamat email'), K('chatWa', 'Tombol chat yang selalu terlihat')]],
      ['Formulir', [K('fNama', 'Kolom nama'), K('fButuh', 'Kolom kebutuhan'), K('lain', 'Pilihan terakhir di kolom kebutuhan'), K('fCerita', 'Kolom cerita'), K('fWa', 'Tombol kirim WhatsApp'), K('fEm', 'Tombol kirim email')]]]
  },
  menu: {
    nama: 'Menu dan nama', ket: 'Tulisan di baris paling atas dan di tab peramban.', kelompok: [
      ['Nama', [['profil.nama', 'teks', 'Nama di website'], K('judulTab', 'Judul di tab peramban')]],
      ['Menu', [K('mLayanan', 'Menu layanan'), K('mKarya', 'Menu karya'), K('mMulai', 'Menu cara mulai'), K('mKontak', 'Menu kontak'), K('mBeranda', 'Menu beranda, di halaman website')]]]
  }
};
// urutan menu mengikuti urutan bagian di website
const URUT = ['pembuka', 'layanan', 'karya', 'website', 'contoh', 'desain', 'video', 'testimoni', 'langkah', 'tentang', 'kontak', 'menu'];

/* ---------- keadaan ---------- */
let akun = null, D = null, dasar = 0, tayang = '', tab = 'karya', buka = null, hapus = null, sibuk = false, kabar = null, bentrok = false, adaLama = false, bukaTulisan = false;
const berubah = () => JSON.stringify(D) !== tayang;
const ambil = (jalur, o = D) => jalur.split('.').reduce((a, k) => a?.[k], o);
function taruh(jalur, nilai) { const k = jalur.split('.'), akhir = k.pop(); ambil(k.join('.'), D)[akhir] = nilai; catat(); }
function catat() {
  try { if (berubah()) localStorage.setItem('porto-draf', JSON.stringify({ dasar, isi: D })); else localStorage.removeItem('porto-draf'); } catch { /* penyimpanan penuh */ }
  bilah();
}
function beri(teks, jenis = 'baik', aksi = null) { kabar = { teks, jenis, aksi }; bilah(); }

function kurang(jenis, x) {
  return BAGIAN[jenis].isian.filter(([k, tipe, , o]) => o?.wajib && (!o.untuk || o.untuk.includes(x.jenis)) && !String(tipe === 'dua' || tipe === 'panjang' ? x[k]?.id : x[k] || '').trim()).map((i) => i[2].toLowerCase());
}
function untukUmum() {
  const o = salin(D);
  for (const b of Object.keys(BAGIAN)) o[b] = o[b].filter((x) => !x.sembunyi && !kurang(b, x).length).map(({ sembunyi, ...x }) => x);
  return o;
}

/* ---------- tampilan ---------- */
function gambarMini(src) {
  if (!src) return '';
  if (src.startsWith('bawaan:')) { const i = ilustrasi[src.slice(7)]; return i ? `<span class="mini" style="background:${i.latar}">${i.svg}</span>` : ''; }
  return src.startsWith('awan:') ? `<img class="mini" alt="" data-awan="${esc(src.slice(5))}">` : `<img class="mini" alt="" src="../${esc(src)}">`;
}
function pasangGambar() { layar.querySelectorAll('img[data-awan]:not([src])').forEach(async (g) => { try { g.src = await ambilGambar(g.dataset.awan); } catch { g.alt = 'Gambar belum termuat'; } }); }

function isian(jalur, tipe, label, o = {}) {
  const v = ambil(jalur), id = 'i-' + jalur.replace(/\W/g, '-'), ket = o.ket ? `<p class="ket">${esc(o.ket)}</p>` : '', w = o.wajib ? ' <span class="wajib">wajib</span>' : '', m = o.maks ? ` maxlength="${o.maks}"` : '', c = o.contoh ? ` placeholder="Contoh: ${esc(o.contoh)}"` : '';
  if (tipe === 'dua' || tipe === 'panjang') {
    const kotak = (b, nama) => { const i = `${id}-${b}`; return `<div><label for="${i}">${nama}</label>${tipe === 'dua' ? `<input id="${i}" data-isi="${jalur}.${b}" value="${esc(v?.[b])}"${b === 'id' ? c : ''}${m}>` : `<textarea id="${i}" data-isi="${jalur}.${b}" rows="4">${esc(v?.[b])}</textarea>`}</div>`; };
    return `<fieldset class="isian"><legend>${esc(label)}${w}</legend>${o.stabilo ? `<button type="button" class="kecil" data-stabilo="${id}">Beri stabilo kuning</button>` : ''}<div class="berdua">${kotak('id', 'Indonesia')}${kotak('en', 'Inggris')}</div>${ket}</fieldset>`;
  }
  if (tipe === 'centang') return `<label class="isian centang"><input type="checkbox" data-centang="${jalur}"${v ? ' checked' : ''}> ${esc(label)}</label>`;
  if (tipe === 'pilih' || tipe === 'pilihContoh') {
    const opsi = tipe === 'pilih' ? o.opsi : [['', 'Tidak dihubungkan'], ...D.contoh.map((x) => [x.id, x.judul.id])];
    return `<div class="isian"><label for="${id}">${esc(label)}</label><select id="${id}" data-isi="${jalur}">${opsi.map(([a, b]) => `<option value="${esc(a)}"${a === (v || '') ? ' selected' : ''}>${esc(b)}</option>`).join('')}</select></div>`;
  }
  if (tipe === 'gambar') return `<div class="isian"><span class="label">${esc(label)}${w}</span><div class="gambar">${gambarMini(v) || '<span class="mini tanpa">Belum ada</span>'}<div class="tombol-gambar"><label class="tombol">${v ? 'Ganti gambar' : 'Pilih gambar'}<input type="file" accept="image/*" class="baca-saja" data-unggah="${jalur}"></label>${v ? `<button type="button" class="kecil" data-lepas="${jalur}">Lepas gambar</button>` : ''}${o.bawaan ? `<select data-isi="${jalur}" data-segar aria-label="Atau pakai ilustrasi"><option value="${esc(v)}">Atau pakai ilustrasi…</option>${Object.entries(ilustrasi).map(([a, b]) => `<option value="bawaan:${a}">${b.nama}</option>`).join('')}</select>` : ''}</div></div>${ket}</div>`;
  return `<div class="isian"><label for="${id}">${esc(label)}${w}</label><input id="${id}" data-isi="${jalur}" value="${esc(v)}"${tipe === 'tautan' ? ' inputmode="url" placeholder="https://"' : c}>${ket}</div>`;
}

// isi kolom judul pada baris; dipakai juga untuk memperbaruinya sambil mengetik
function judulBaris(b, x) {
  const S = BAGIAN[b], kr = kurang(b, x);
  return `<strong>${esc(S.judul(x) || `(${S.satuan} baru)`)}</strong><span>${esc(S.sub(x))}</span>${x.sembunyi ? '<em class="tanda">Disembunyikan</em>' : ''}${kr.length ? `<em class="tanda perlu">Belum tampil: isi ${esc(kr.join(', '))}</em>` : ''}`;
}
function daftar(b) {
  const S = BAGIAN[b], isi = D[b];
  return `<div class="kepala-bagian"><div><h2>${S.nama}</h2><p class="ket">${S.ket}</p></div><button type="button" class="tombol utama" data-tambah>Tambah ${S.satuan}</button></div>
<details class="tulisan"${bukaTulisan ? ' open' : ''}><summary>${b === 'langkah' ? 'Ubah judul, jam kerja, dan tulisan bagian ini' : 'Ubah judul dan tulisan bagian ini'}</summary><div>${TULISAN[b].map((x) => isian(...x)).join('')}</div></details>
${isi.length ? `<ul class="daftar">${isi.map((x, i) => {
    const mini = 'gambar' in S.baru() && (x.jenis === undefined || x.jenis === 'gambar'), judul = S.judul(x) || `(${S.satuan} baru)`;
    return `<li class="${x.sembunyi ? 'redup' : ''}"><div class="baris${mini ? '' : ' polos'}">${mini ? gambarMini(x.gambar) || '<span class="mini tanpa"></span>' : ''}<div class="judul">${judulBaris(b, x)}</div>
<div class="aksi"><button type="button" data-naik="${i}" aria-label="Naikkan ${esc(judul)}"${i ? '' : ' disabled'}>↑</button><button type="button" data-turun="${i}" aria-label="Turunkan ${esc(judul)}"${i < isi.length - 1 ? '' : ' disabled'}>↓</button><button type="button" data-sembunyi="${i}">${x.sembunyi ? 'Tampilkan' : 'Sembunyikan'}</button><button type="button" data-ubah="${x.id}" aria-expanded="${buka === x.id}">${buka === x.id ? 'Tutup' : 'Ubah'}</button><button type="button" class="merah" data-hapus="${x.id}">Hapus</button></div></div>
${hapus === x.id ? `<div class="yakin" role="alert"><span>Hapus “${esc(judul)}”?</span><button type="button" class="tombol bahaya" data-ya="${i}">Ya, hapus</button><button type="button" class="tombol" data-tidak>Batal</button></div>` : ''}
${buka === x.id ? `<div class="editor"><p class="ket" style="margin-bottom:16px">Kolom Inggris boleh kosong. Halaman Inggris akan memakai teks Indonesia.</p>${S.isian.filter(([, , , o]) => !o?.untuk || o.untuk.includes(x.jenis)).map(([k, t, l, o]) => isian(`${b}.${i}.${k}`, t, l, o)).join('')}<button type="button" class="tombol" data-ubah="${x.id}">Selesai mengubah</button></div>` : ''}</li>`;
  }).join('')}</ul>` : `<p class="kosong">Belum ada ${S.satuan}. Tekan “Tambah ${S.satuan}” untuk mulai.</p>`}`;
}
const lembar = (l) => `<div class="kepala-bagian"><div><h2>${LEMBAR[l].nama}</h2><p class="ket">${LEMBAR[l].ket}</p></div></div>${LEMBAR[l].kelompok.map(([n, i]) => `<section class="kelompok"><h3>${n}</h3>${i.map((x) => isian(...x)).join('')}</section>`).join('')}${l === 'menu' && adaLama ? '<section class="kelompok"><h3>Cadangan</h3><p class="ket">Kembali ke isi yang tayang sebelum perubahan terakhir. Setelah dimuat, periksa dulu lalu tekan Tayangkan.</p><button type="button" class="tombol" data-lama>Muat versi sebelumnya</button></section>' : ''}`;

function tampil() {
  if (!akun) {
    layar.innerHTML = `<main class="masuk"><h1>Kelola portofolio</h1><p>Hanya Nira yang bisa masuk ke halaman ini.</p>${kabar ? `<p class="galat" role="alert">${esc(kabar.teks)}</p>` : ''}<button type="button" class="tombol utama" data-masuk>Masuk dengan Google</button><a href="../">Kembali ke website</a></main>`;
    return;
  }
  if (!akun.admin) {
    layar.innerHTML = `<main class="masuk"><h1>Akun ini tidak bisa mengubah website</h1><p>Kamu masuk sebagai ${esc(akun.email)}. Pakai akun Google milik Nira.</p><button type="button" class="tombol utama" data-keluar>Ganti akun</button><a href="../">Kembali ke website</a></main>`;
    return;
  }
  if (!D) { layar.innerHTML = `<main class="masuk"><p role="status">${esc(kabar?.teks || 'Memuat isi website…')}</p>${kabar ? '<button type="button" class="tombol" data-ulang>Coba lagi</button>' : ''}</main>`; return; }
  const menu = URUT.map((k) => [k, BAGIAN[k] || LEMBAR[k]]).map(([k, x]) => `<button type="button" data-tab="${k}"${tab === k ? ' aria-current="page"' : ''}>${x.nama}${D[k] instanceof Array ? ` <span>${D[k].length}</span>` : ''}</button>`).join('');
  layar.innerHTML = `<header class="atas"><h1>Kelola portofolio</h1><div><a href="../" target="_blank" rel="noopener">Lihat website</a><button type="button" class="kecil" data-keluar title="Ikut keluar dari One for All di perangkat ini">Keluar</button></div></header>
<div class="isi"><nav aria-label="Bagian">${menu}</nav><main id="ruang">${BAGIAN[tab] ? daftar(tab) : lembar(tab)}</main></div><div class="bilah" id="bilah"></div>`;
  bilah(); pasangGambar();
}
function bilah() {
  const b = $('#bilah'); if (!b) return;
  const u = berubah();
  b.innerHTML = `<p role="status" class="${kabar?.jenis || ''}">${esc(kabar?.teks || (u ? 'Ada perubahan yang belum tayang.' : 'Semua perubahan sudah tayang.'))}${kabar?.aksi ? ` <button type="button" class="kecil" data-urung>Urungkan</button>` : ''}</p>
<div>${bentrok ? '<button type="button" class="tombol" data-terbaru>Muat yang terbaru</button><button type="button" class="tombol utama" data-tayang="paksa">Tetap tayangkan ini</button>' : `<button type="button" class="tombol" data-batal${u && !sibuk ? '' : ' disabled'}>Batalkan perubahan</button><button type="button" class="tombol" data-lihat>Pratinjau</button><button type="button" class="tombol utama" data-tayang${u && !sibuk ? '' : ' disabled'}>${sibuk ? 'Menayangkan…' : 'Tayangkan'}</button>`}</div>`;
}

/* ---------- memuat dan menayangkan ---------- */
async function muat() {
  D = null; kabar = null; tampil();
  try {
    const [m, lama] = await Promise.all([awan.muat(akun.uid), awan.muatSebelumnya(akun.uid)]);
    const awal = await (await fetch('../isi-awal.json?v=4c770957')).json();
    D = m ? m.isi : awal; dasar = m?.diubah || 0; adaLama = !!lama;
    lengkapi(D, awal); tayang = JSON.stringify(D);
    const simpan = JSON.parse(localStorage.getItem('porto-draf') || 'null');
    if (simpan && simpan.dasar === dasar && JSON.stringify(lengkapi(simpan.isi, awal)) !== tayang) { D = simpan.isi; kabar = { teks: 'Perubahan yang belum tayang dipulihkan.', jenis: 'baik' }; }
    tampil();
  } catch (e) { D = null; kabar = { teks: awan.pesanGalat(e) }; tampil(); }
}
async function tayangkan(paksa) {
  sibuk = true; kabar = null; bilah();
  try {
    if (!paksa && (await awan.waktuTerakhir(akun.uid)) > dasar) { bentrok = true; sibuk = false; beri('Ada versi lebih baru dari perangkat lain.', 'perlu'); return; }
    const kirim = JSON.stringify(D);
    dasar = await awan.tayangkan(akun.uid, JSON.parse(kirim), untukUmum());
    tayang = kirim; bentrok = false; sibuk = false; adaLama = true;
    catat(); beri('Sudah tayang. Buka “Lihat website” untuk memeriksanya.');
  } catch (e) { sibuk = false; beri(awan.pesanGalat(e), 'galat'); }
}

/* ---------- gambar: dikecilkan dulu supaya website tetap cepat ---------- */
async function kecilkan(berkas) {
  const g = await createImageBitmap(berkas).catch(() => { throw Object.assign(new Error(), { teks: 'Berkas ini tidak bisa dibaca sebagai gambar. Pakai JPG, PNG, atau WebP.' }); });
  let sisi = 1400, mutu = 0.85;
  for (;;) {
    const s = Math.min(1, sisi / Math.max(g.width, g.height)), k = document.createElement('canvas');
    k.width = Math.max(1, Math.round(g.width * s)); k.height = Math.max(1, Math.round(g.height * s));
    const c = k.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, k.width, k.height); c.drawImage(g, 0, 0, k.width, k.height);
    const d = k.toDataURL('image/jpeg', mutu);
    if (d.length < 700000 || sisi < 500) return d;
    if (mutu > 0.7) mutu -= 0.08; else sisi *= 0.8;
  }
}
async function unggah(input) {
  const jalur = input.dataset.unggah, f = input.files[0]; if (!f) return;
  const tombol = input.closest('label'); tombol.classList.add('sibuk'); tombol.firstChild.textContent = 'Mengunggah…';
  try { const id = await awan.unggahGambar(await kecilkan(f)); taruh(jalur, id); kabar = null; } catch (e) { kabar = { teks: e.teks || awan.pesanGalat(e), jenis: 'galat' }; }
  segarkan();
}

/* menggambar ulang tanpa kehilangan posisi */
function segarkan(fokus) { const y = scrollY; tampil(); scrollTo(0, y); if (fokus) $(fokus)?.focus(); }

layar.addEventListener('input', (e) => { const j = e.target.dataset.isi; if (j && !('segar' in e.target.dataset)) {
  kabar = null; taruh(j, e.target.value);
  const li = e.target.closest('.daftar>li'); if (li) $('.judul', li).innerHTML = judulBaris(tab, ambil(j.split('.').slice(0, 2).join('.')));
} });
layar.addEventListener('change', (e) => {
  const d = e.target.dataset;
  if (d.unggah) unggah(e.target);
  else if (d.centang) { kabar = null; taruh(d.centang, e.target.checked); }
  else if ('segar' in d) { taruh(d.isi, e.target.value); segarkan(); }
  else if (d.isi && e.target.inputMode === 'url' && e.target.value.trim()) {
    const u = rapikanTautan(e.target.value); e.target.value = u; taruh(d.isi, u); if (!u) beri('Tautan itu tidak bisa dipakai. Awali dengan https://', 'galat');
  }
});
layar.addEventListener('click', async (e) => {
  const el = e.target.closest('button,a'); if (!el || el.disabled) return;
  const d = el.dataset, L = D?.[tab];
  if ('masuk' in d) { try { kabar = null; await awan.masuk(); } catch (x) { kabar = { teks: awan.pesanGalat(x) }; tampil(); } }
  else if ('keluar' in d) { await awan.keluar(); }
  else if ('ulang' in d) muat();
  else if (d.tab) { tab = d.tab; buka = hapus = null; bukaTulisan = false; kabar = null; tampil(); scrollTo(0, 0); }
  else if ('tambah' in d) { const x = { id: acakId(), ...BAGIAN[tab].baru() }; if (tab === 'langkah') L.push(x); else L.unshift(x); buka = x.id; hapus = null; kabar = null; catat(); segarkan('.editor input, .editor textarea'); }
  else if (d.ubah) { buka = buka === d.ubah ? null : d.ubah; hapus = null; segarkan(`[data-ubah="${d.ubah}"]`); }
  else if (d.naik || d.turun) { const i = +(d.naik ?? d.turun), j = d.naik ? i - 1 : i + 1; [L[i], L[j]] = [L[j], L[i]]; kabar = null; catat(); segarkan(`[data-${d.naik ? 'naik' : 'turun'}="${j}"]`); }
  else if (d.sembunyi) { const x = L[+d.sembunyi]; if (x.sembunyi) delete x.sembunyi; else x.sembunyi = true; kabar = null; catat(); segarkan(`[data-sembunyi="${d.sembunyi}"]`); }
  else if (d.hapus) { hapus = d.hapus; buka = null; segarkan('.yakin .tombol'); }
  else if ('tidak' in d) { hapus = null; segarkan(); }
  else if (d.ya) { const i = +d.ya, x = L[i], b = tab; L.splice(i, 1); hapus = null; catat(); kabar = { teks: `“${BAGIAN[b].judul(x) || 'Tanpa judul'}” dihapus. Tekan Tayangkan supaya hilang dari website.`, jenis: 'baik', aksi: () => { D[b].splice(i, 0, x); kabar = null; catat(); segarkan(); } }; segarkan(); }
  else if ('urung' in d) kabar?.aksi?.();
  else if (d.lepas) { taruh(d.lepas, ''); segarkan(); }
  else if (d.stabilo) {
    const a = [$(`#${d.stabilo}-id`), $(`#${d.stabilo}-en`)].find((x) => x.selectionEnd > x.selectionStart);
    if (!a) { beri('Pilih dulu kata-katanya di kotak cerita, lalu tekan tombol stabilo.', 'perlu'); return; }
    a.setRangeText(`==${a.value.slice(a.selectionStart, a.selectionEnd)}==`); a.dispatchEvent(new Event('input', { bubbles: true })); a.focus();
  }
  else if ('lihat' in d) { localStorage.setItem('porto-pratinjau', JSON.stringify(untukUmum())); window.open('../?pratinjau', 'porto-pratinjau'); }
  else if ('batal' in d) { const dulu = salin(D); D = JSON.parse(tayang); buka = hapus = null; catat(); kabar = { teks: 'Perubahan dibatalkan.', jenis: 'baik', aksi: () => { D = dulu; kabar = null; catat(); segarkan(); } }; segarkan(); }
  else if ('tayang' in d) tayangkan(d.tayang === 'paksa');
  else if ('terbaru' in d) { localStorage.removeItem('porto-draf'); bentrok = false; muat(); }
  else if ('lama' in d) { const l = await awan.muatSebelumnya(akun.uid); if (l) { D = lengkapi(l.isi, await (await fetch('../isi-awal.json?v=4c770957')).json()); catat(); beri('Versi sebelumnya sudah dimuat. Periksa, lalu tekan Tayangkan.'); segarkan(); } }
});
layar.addEventListener('toggle', (e) => { if (e.target.matches('details.tulisan')) bukaTulisan = e.target.open; }, true);
addEventListener('beforeunload', (e) => { if (sibuk) e.preventDefault(); });

awan.pantauAkun((a) => { akun = a; if (a?.admin) muat(); else { D = null; tampil(); } });
