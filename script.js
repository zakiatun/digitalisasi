(() => {
const STORAGE_KEY = 'pid_ai_pengimbasan_v13_forms';

const NOTES = {
  "cover": "Sapa hangat bapak/ibu guru peserta dari berbagai jenjang dan mata pelajaran. Perkenalkan diri sebagai Zakiatun Nufus, S.Kom. dari SMKN 1 Air Naningan. Sampaikan bahwa hari ini kita akan belajar memanfaatkan Perangkat Interaktif Digital (PID) bersama AI secara praktis dan fleksibel sesuai kebutuhan kelas masing-masing.",
  "profil": "Perkenalkan diri dengan hangat dan rendah hati: Zakiatun Nufus, S.Kom., alumni S1 Ilmu Komputer UNILA (2016–2021), pernah mengabdi sebagai guru honor TKJ di SMKN 1 Kotaagung Barat sejak 2021, dan kini bertugas sebagai Guru PPPK Produktif RPL di SMKN 1 Air Naningan sejak 2024. Tekankan bahwa sesi ini adalah ruang berbagi sesama rekan guru.",
  "beranda": "Ini adalah peta navigasi materi. Bapak/ibu bisa mengklik kartu mana saja untuk melompat langsung ke sesi yang diinginkan, terutama saat sesi tanya jawab.",
  "alur": "Jelaskan alur lengkap hari ini dalam 6 langkah runtut: (1) menyamakan pola pikir berteman dengan AI untuk PID, (2) membedah CP BSKAP menjadi TP & ATP, (3) menyusun RPM / Modul Ajar sesuai kebutuhan guru, (4) membuat MPI berbasis web untuk layar PID, (5) Microteaching — beberapa peserta maju mempraktikkan karya RPM & MPI di layar PID untuk diuji coba dan diberi masukan bersama, dan (6) mengunggah karya ke Drive serta melengkapi RTL simpel.",
  "berteman": "Validasi kondisi peserta yang beragam: bagi yang baru kenal AI, tidak perlu takut karena cukup pakai bahasa sehari-hari. Bagi yang sudah mahir, AI menjadi akselerator untuk menyiapkan media visual, permainan edukatif, hingga simulasi interaktif di semua jenjang dan mata pelajaran.",
  "pid": "Ajak guru merefleksikan penggunaan PID di sekolah masing-masing. Sayang sekali jika layar sentuh besar PID hanya dipakai menayangkan PPT statis. Dengan MPI buatan sendiri lewat AI, siswa bisa maju menyentuh layar, menggeser komponen, dan mendapat umpan balik instan.",
  "ide-mpi": "Tunjukkan 9 jenis MPI yang masing-masing punya bentuk dan fungsi belajar berbeda—tidak seragam semua: Game/Kuis, Simulasi/Animasi, Modul/Slide beranotasi, Tutorial Step-by-Step, Latihan/Drill, Peta Konsep/Infografis, Flashcard 3D, Lab Virtual, dan Papan Permainan (Board Game/Spinner). Klik kartu mana saja untuk langsung meracik prompt khususnya!",
  "ekosistem": "Jelaskan bahwa ketiga AI (Gemini, ChatGPT, dan Claude) semuanya memiliki versi gratis yang sangat mumpuni. Gemini dan ChatGPT sangat luwes untuk membedah CP BSKAP, merumuskan materi kontekstual sesuai karakter siswa, dan menyusun RPM / Modul Ajar. Sementara untuk merender MPI berbasis web (HTML), peserta bisa memakai Claude (Artifacts), Gemini (Canvas), atau ChatGPT (Canvas).",
  "racik-cp": "Tahap 1: ajak peserta memilih jenjang & mata pelajaran masing-masing, menyalin kutipan CP BSKAP, mengisi konteks sekolah serta data pengesahan, lalu memilih format Word/PDF. Hasil akhirnya adalah Dokumen Utuh Analisis Materi Esensial, TP & ATP siap cetak.",
  "racik-rpm": "Tahap 2: susun RPM / Modul Ajar sesuai kebutuhan masing-masing guru—tidak harus per 1 TP! Boleh 1 TP, gabungan beberapa TP dalam 1 bab/tema, 1 pertemuan harian, atau 1 proyek lintas mapel. Data pengesahan otomatis tersinkron dengan Tahap 1.",
  "racik-mpi": "Tahap 3: guru bisa langsung melampirkan file RPM/Modul Ajar (.docx/.pdf) di chat Claude, Gemini, atau ChatGPT, ATAU memilih mode Tanpa File lalu menuliskan jenjang, mata pelajaran, dan materi yang diinginkan. AI akan menyesuaikan bahasa dan interaksi MPI dengan usia siswa.",
  "demo-uji": "Sesi Microteaching & Uji Coba Bersama: undang 2–3 perwakilan peserta maju memperagakan RPM dan MPI buatannya langsung di layar PID, sementara peserta lain ikut menyentuh layar berperan sebagai murid. Evaluasi bersama 4 hal utama (tampilan, materi, respons sentuh/seret, simpan offline), lalu gunakan tombol Salin Prompt Revisi PID jika ada yang perlu disempurnakan.",
  "unggah-rtl": "Arahkan peserta memindai QR Code atau membuka tautan Google Drive untuk mengunggah file RPM dan MPI hasil karya hari ini. Bagikan lembar Form RTL cetak untuk diisi tulis tangan dan ditandatangani sebagai komitmen implementasi di sekolah masing-masing.",
  "penutup": "Ucapkan terima kasih dan buka sesi diskusi/foto bersama. Ingatkan kontak IG @za.kiatun, LinkedIn zakiatunnufus, dan WA 0812-7379-0050 jika bapak/ibu guru ingin berdiskusi lanjutan setelah pengimbasan."
};

const vp = document.getElementById('viewport');
const stage = document.getElementById('stage');
const slides = [...stage.children];
const ids = slides.map(s => s.id);
let cur = 0;

const titleOf = s => {
  if (s.id === 'cover') return 'Sampul';
  if (s.id === 'berteman') return 'Berteman dengan AI';
  if (s.id === 'penutup') return 'Terima Kasih';
  const h = s.querySelector('h2');
  if (h) return h.textContent.trim();
  return s.id;
};

const eyebrowOf = s => {
  if (s.id === 'cover') return 'Pembuka';
  if (s.id === 'penutup') return 'Penutup';
  return '';
};

function isFluidMode() {
  return window.innerWidth < 1024 || window.innerHeight < 520;
}

function fit() {
  const fluid = isFluidMode();
  document.documentElement.dataset.layout = fluid ? 'fluid' : 'stage';
  if (fluid) {
    stage.style.transform = '';
    return;
  }
  const W = vp.clientWidth;
  const H = vp.clientHeight;
  if (!W || !H) return;
  const k = Math.min(W / 1920, H / 1080);
  stage.style.transform = `translate(${(W - 1920 * k) / 2}px, ${(H - 1080 * k) / 2}px) scale(${k})`;
}

/* ---------- Slide Picker ---------- */
const pickerEl = document.getElementById('slide-picker');
function buildSlidePicker() {
  pickerEl.innerHTML = '';
  slides.forEach((s, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'sp-item';
    btn.dataset.go = s.id;
    const num = String(idx + 1).padStart(2, '0');
    const eb = eyebrowOf(s);
    const title = titleOf(s);
    btn.innerHTML =
      `<span class="sp-num">${num}</span>` +
      `<span class="sp-meta">${eb ? `<span class="sp-eb">${eb}</span>` : ''}<span class="sp-t">${title}</span></span>`;
    pickerEl.appendChild(btn);
  });
}

function updateSlidePicker() {
  pickerEl.querySelectorAll('.sp-item').forEach((btn, idx) => {
    btn.classList.toggle('cur', idx === cur);
    btn.setAttribute('aria-current', idx === cur ? 'true' : 'false');
  });
}

function go(i) {
  if (typeof i === 'string') i = ids.indexOf(i);
  if (i < 0) return;
  i = Math.max(0, Math.min(slides.length - 1, i));
  if (document.activeElement && stage.contains(document.activeElement)) {
    document.activeElement.blur();
  }
  slides[cur].classList.remove('active');
  cur = i;
  const s = slides[cur];
  void s.offsetWidth;
  s.classList.add('active');
  if (isFluidMode()) vp.scrollTop = 0;

  const iTitle = document.getElementById('i-title');
  if (iTitle) iTitle.textContent = titleOf(s);
  document.getElementById('i-num').textContent = `${cur + 1} / ${slides.length}`;
  document.getElementById('prog').style.width = ((cur + 1) / slides.length * 100) + '%';
  document.getElementById('notes-t').textContent = NOTES[s.id] || 'Tidak ada catatan untuk slide ini.';
  document.getElementById('b-prev').disabled = cur === 0;
  document.getElementById('b-next').disabled = cur === slides.length - 1;
  updateSlidePicker();
  try { history.replaceState(null, '', '#s-' + s.id); } catch (e) {}
}

function toast(t) {
  const el = document.getElementById('toast');
  el.textContent = t;
  el.classList.add('show');
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove('show'), 2400);
}

function flashCopied(btn, outEl) {
  if (btn) {
    if (!btn.dataset.origLabel) btn.dataset.origLabel = btn.textContent;
    btn.textContent = '✓ Tersalin!';
    btn.classList.add('copied');
    clearTimeout(btn._copyTimer);
    btn._copyTimer = setTimeout(() => {
      btn.textContent = btn.dataset.origLabel;
      btn.classList.remove('copied');
    }, 1800);
  }
  if (outEl) {
    outEl.classList.add('copied');
    clearTimeout(outEl._copyTimer);
    outEl._copyTimer = setTimeout(() => outEl.classList.remove('copied'), 1200);
  }
}

async function copyText(t, btn, outEl) {
  let ok = false;
  try {
    await navigator.clipboard.writeText(t);
    ok = true;
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = t;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand('copy'); } catch (err) {}
    ta.remove();
  }
  if (ok) {
    flashCopied(btn, outEl);
    toast('Prompt disalin! Tempel di Gemini, ChatGPT, atau Claude dengan Ctrl + V');
  } else {
    toast('Gagal menyalin otomatis. Silakan blok teks lalu Ctrl + C');
  }
}

/* ---------- Defaults & Persistence ---------- */
const CP_DEF = {
  'cp-jenjang': 'SMA / MA Kelas X (Fase E)',
  'cp-mapel': 'Matematika',
  'cp-semester': 'Ganjil (Semester 1)',
  'cp-tahun': '2026/2027',
  'cp-jp': '54 JP / Semester',
  'cp-elemen': 'Bilangan — Eksponen dan Logaritma',
  'cp-teks': 'Di akhir fase E, peserta didik dapat menggeneralisasi sifat-sifat bilangan berpangkat (termasuk bilangan pangkat pecahan) serta menerapkan konsep eksponen dan logaritma untuk menyelesaikan masalah kontekstual.',
  'cp-konteks': 'Siswa kelas X dengan tingkat kemampuan numerasi beragam, terbiasa menggunakan ponsel, dan lebih cepat memahami konsep abstrak melalui visualisasi grafik serta kasus nyata pertumbuhan/keuangan sehari-hari.',
  'cp-jumlah': '3 sampai 5 Tujuan Pembelajaran (TP) yang disusun menjadi Alur Tujuan Pembelajaran (ATP) berurutan dari mudah ke kompleks (1 Elemen / 1 Bab)',
  'cp-fokus': 'mengaitkan materi dengan kehidupan sehari-hari, lingkungan sekitar, dan pengalaman nyata peserta didik',
  'cp-style': 'formal-klasik',
  'cp-catatan': '',
  'cp-sekolah': '',
  'cp-ttd': '',
  'cp-penulis': '',
  'cp-ks': ''
};

const RPM_DEF = {
  'rpm-jenjang': 'SMA / MA Kelas X (Fase E)',
  'rpm-mapel': 'Matematika',
  'rpm-cakupan': 'gabungan beberapa Tujuan Pembelajaran (TP) sekaligus dalam 1 Bab / 1 Topik / 1 Tema secara terpadu',
  'rpm-materi': 'Fungsi Eksponen, Pertumbuhan & Peluruhan dalam Kehidupan Nyata',
  'rpm-pertemuan': '2 Pertemuan (Pertemuan 1–2)',
  'rpm-waktu': '4 JP (2 x 2 JP @ 45 menit)',
  'rpm-tp': '1) Peserta didik mampu menggeneralisasi sifat-sifat bilangan berpangkat dan fungsi eksponen; 2) Peserta didik mampu memodelkan dan menyelesaikan masalah kontekstual pertumbuhan serta peluruhan menggunakan eksponen.',
  'rpm-siswa': 'Peserta didik kelas X memiliki kesiapan numerasi beragam, aktif saat mengeksplorasi grafik interaktif dan berdiskusi kelompok di depan layar sentuh PID.',
  'rpm-model': 'Pembelajaran Mendalam (Deep Learning: Berkesadaran, Bermakna, Menggembirakan)',
  'rpm-style': 'formal-klasik',
  'rpm-media': 'Perangkat Interaktif Digital (PID), MPI interaktif, papan tulis, LKPD cetak, alat tulis & grafik',
  'rpm-sekolah': '',
  'rpm-ttd': '',
  'rpm-penulis': '',
  'rpm-ks': ''
};

const RPM_DIM_DEF = [false, false, true, true, true, false, false, true];
const RPM_ASES_DEF = [true, true, false, true, true];

const MPI_DEF = {
  'mpi-papan': 'Roda Putar (Spin Wheel) warna-warni yang memicu kartu tantangan dari RPM',
  'mpi-rpm-ref': 'SMA / MA Kelas X (Fase E) · Mata Pelajaran Matematika — Topik: Fungsi Eksponen, Pertumbuhan & Peluruhan dalam Kehidupan Nyata.',
  'mpi-mode': 'Dual Mode: tersedia pilihan 1 Pemain (layar penuh) atau 2, 3, hingga 4 Pemain/Tim SERENTAK dalam tampilan Split-Screen (layar terbelah menjadi 2/3/4 kolom sejajar sesuai jumlah pemain agar semua bermain bersamaan tanpa bergantian)',
  'mpi-gaya': 'adaptif',
  'mpi-audio': 'efek suara sintetis ringan Web Audio API (klik, benar, salah, selesai) tanpa file MP3 + tombol Mute',
  'mpi-tema': ''
};

const RADIO_DEF = {
  'cp-file-opt': 'dokumen Microsoft Word (.docx) utuh siap unduh, siap edit, dan siap cetak',
  'rpm-file-opt': 'dokumen Microsoft Word (.docx) utuh siap unduh, siap edit, dan siap cetak',
  'mpi-ai-opt': 'Claude (buat dalam bentuk Artifact HTML tunggal)',
  'mpi-sumber-opt': 'lampir'
};

const MPI_STYLE_PRESETS = {
  'adaptif': {
    label: 'Adaptif & Kreatif',
    swatches: ['#FF8800', '#1A3DFF', '#00A859', '#7C2CF3', '#FFC845'],
    fontLabel: 'AI Pilih 2 Google Fonts Sesuai Mapel',
    emojis: '✨🎯📚💡🏆',
    palette: null
  },
  'cobalt-pop': {
    label: 'Cobalt Editorial Pop',
    swatches: ['#1A3DFF', '#111111', '#DCE0FB', '#F4F3EE', '#9FA8F8'],
    fontLabel: 'Anton / Oswald + Plus Jakarta Sans',
    emojis: '⚡💡🎯📘✨',
    palette: 'latar Cream bersih #F7F6F2 & #EFECE6, teks Ink hitam tegas #111111, aksen utama Cobalt Blue #1A3DFF, aksen lembut Haze #DCE0FB & Soft Periwinkle #9FA8F8',
    typo: 'judul utama huruf kapital padat & tegas pakai Google Fonts "Anton" (atau "Oswald" ExtraBold) dengan warna Cobalt Blue #1A3DFF, dipadukan teks isi geometris bersih "Plus Jakarta Sans"',
    vibe: 'editorial ilustrasi garis hitam bersih dengan garis aksen biru dinamis, kartu bersih sudut membulat, terasa cerdas dan modern'
  },
  'sticker-retro': {
    label: 'Playful Sticker Retro',
    swatches: ['#F7C95B', '#8BE48B', '#5C3D2E', '#FDF9EF', '#EF4444'],
    fontLabel: 'Fredoka + Space Mono / Nunito',
    emojis: '🧸🌟✏️📚🎉',
    palette: 'latar Cream hangat #FDF9EF, teks Cokelat Kopi #5C3D2E, kartu utama Kuning Madu #F7C95B berborder cokelat tebal 3px #5C3D2E, sorotan stabilo teks Hijau Mint #8BE48B & Persik #F9BD60, tombol aksi Hijau #22C55E & Merah #EF4444',
    typo: 'judul membulat gemas pakai Google Fonts "Fredoka" Bold, dipadukan teks bergaya catatan/mesin tik ramah "Space Mono" atau "Nunito" dengan kata kunci diberi sorotan stabilo warna pastel',
    vibe: 'scrapbook / stiker retro lucu dengan outline cokelat tebal, sudut membulat besar, dan badge ceria yang bikin siswa betah'
  },
  'earthy-olive': {
    label: 'Earthy Olive Botanical',
    swatches: ['#FDFDFB', '#F7F5F0', '#D7A48F', '#B9A367', '#615726'],
    fontLabel: 'Instrument Serif + Montserrat',
    emojis: '🌿🍃🌻🪴📖',
    palette: 'latar Ivory #FDFDFB, permukaan Linen lembut #F7F5F0, aksen Terracotta Soft #D7A48F, Ochre Gold #B9A367, dan teks/aksen utama Olive Tua #615726',
    typo: 'judul anggun editorial pakai Google Fonts "Instrument Serif" (warna Olive #615726), dipadukan teks isi & tombol rapi "Montserrat"',
    vibe: 'tenang, organik, bersih dengan garis pemisah horizontal tipis berwarna #D7A48F dan ruang napas luas'
  },
  'terracotta-sea': {
    label: 'Terracotta & Sea Editorial',
    swatches: ['#FDF8F1', '#E2795F', '#2E2E2E', '#7CA7B7', '#FFFFFF'],
    fontLabel: 'Playfair Display + Inter',
    emojis: '🏺🌊🧭🗺️✨',
    palette: 'latar Ivory hangat #FDF8F1, kartu putih #FFFFFF, aksen Terracotta #E2795F, teks Charcoal #2E2E2E, dan aksen pendukung Sea Blue #7CA7B7',
    typo: 'judul berkelas pakai Google Fonts "Playfair Display" (Regular, Medium & Italic), dipadukan teks isi & UI super bersih "Inter"',
    vibe: 'hangat, editorial modern, ramah dibaca dengan kartu putih berbayangan halus dan badge warna Terracotta & Sea Blue'
  },
  'espresso-dark': {
    label: 'Espresso Dark Editorial',
    swatches: ['#191512', '#A68A73', '#F5F0E9', '#D85B38', '#26201B'],
    fontLabel: 'Fraunces + Inter',
    emojis: '🔥✨🏆📜🎯',
    palette: 'latar Dark Espresso #191512, panel/kartu gelap hangat #241E1A berborder tipis rgba(245,240,233,0.14), teks Canvas Cream #F5F0E9, aksen Signature Taupe #A68A73, dan tombol sorotan Terracotta Flavor #D85B38',
    typo: 'judul serif hangat berkarakter pakai Google Fonts "Fraunces" (tebal & miring), dipadukan teks terang tajam "Inter"',
    vibe: 'mode gelap hangat, fokus, premium dan nyaman di mata pada ruang kelas dengan pencahayaan redup atau layar PID besar'
  },
  'literary-plum': {
    label: 'Literary Plum & Lilac',
    swatches: ['#4E2547', '#A884A2', '#F4EFE9', '#241D22', '#DED3DC'],
    fontLabel: 'Cormorant Garamond + DM Sans',
    emojis: '📖✒️🌸🔖💭',
    palette: 'latar Lilac lembut #EAE2E8 & Paper #F4EFE9, teks Ink gelap #241D22, aksen utama Chapter Deep Plum #4E2547, dan aksen sekunder Bookmark Mauve #A884A2',
    typo: 'judul puitis elegan pakai Google Fonts "Cormorant Garamond" (Bold & Italic), dipadukan UI modern bersih "DM Sans"',
    vibe: 'nuansa buku/sastra modern yang lembut namun tegas karakternya, cocok untuk bahasa, literasi, sejarah, dan bacaan'
  },
  'neon-kinetic': {
    label: 'Neon Kinetic Energy',
    swatches: ['#0D0E12', '#C7F500', '#22E3DF', '#7C2CF3', '#E8E8E4'],
    fontLabel: 'Space Grotesk',
    emojis: '🚀⚡🎮🏅💥',
    palette: 'latar Stone terang #E8E8E4 & putih #FFFFFF, teks Ink pekat #0D0E12, serta blok aksen energik Lime #C7F500, Motion Cyan #22E3DF, dan Focus Purple #7C2CF3 (jaga kontras teks tetap tajam!)',
    typo: 'tipografi geometris tegas tight-tracking pakai Google Fonts "Space Grotesk" (Bold & ExtraBold untuk judul, Medium untuk isi)',
    vibe: 'dinamis, sporty, penuh energi untuk kuis cepat, kompetisi split-screen, dan gim interaktif'
  },
  'fresh-emerald': {
    label: 'Fresh Emerald Clean',
    swatches: ['#00A859', '#E8F7F0', '#4094F7', '#FEB241', '#252C32'],
    fontLabel: 'Be Vietnam Pro',
    emojis: '🌱✅🧪📊🎯',
    palette: 'latar bersih #EFF1F2 & kartu putih #FFFFFF, permukaan mint #E8F7F0, aksen utama Emerald Green #00A859, pendukung Sky Blue #4094F7, Warm Yellow #FEB241, Coral #EF4444, dan teks Slate #252C32',
    typo: 'seluruh judul dan teks antarmuka memakai Google Fonts "Be Vietnam Pro" (Regular, Medium, Bold) yang ekstra jernih dan modern',
    vibe: 'bersih seperti aplikasi belajar SaaS modern, sangat rapi untuk simulasi, drill, dan laboratorium virtual'
  },
  'ai-mono': {
    label: 'AI Tech Mono & Sky',
    swatches: ['#FFFFFF', '#14191F', '#0EA5E9', '#2563EB', '#E0F2FE'],
    fontLabel: 'Space Mono + Inter',
    emojis: '🤖💻⚙️🧠⚡',
    palette: 'latar putih murni #FFFFFF, teks gelap tajam #14191F, aksen Electric Sky Blue #0EA5E9 & Royal Blue #2563EB, serta sorotan biru lembut #E0F2FE',
    typo: 'judul tegas beraksen italic biru pakai Google Fonts "Space Mono" (Bold & Bold Italic), dipadukan teks isi super bersih "Inter"',
    vibe: 'modern minimalis ala produk AI & teknologi, tombol pil biru bercahaya lembut, sangat jernih di layar PID'
  },
  'orange-navy': {
    label: 'Vibrant Orange & Navy',
    swatches: ['#F96A27', '#FFD5C1', '#FFFFFF', '#475467', '#101828'],
    fontLabel: 'Outfit / Plus Jakarta Sans',
    emojis: '🧡🎯🏗️🛠️⭐',
    palette: 'latar putih bersih #FFFFFF, aksen utama Oranye Cerah #F96A27, Soft Peach #FFD5C1, Slate Netral #98A2B3 & #475467, serta teks/header Deep Navy #101828',
    typo: 'tipografi geometris bulat & ramah mata pakai Google Fonts "Outfit" (atau "Plus Jakarta Sans" Bold/Medium — setara Gilroy)',
    vibe: 'profesional, energik, ramah di mata, sangat kontras dan tegas dibaca dari seluruh ruangan kelas'
  },
  'pop-arcade': {
    label: 'Pop Arcade Vibrant',
    swatches: ['#FFC845', '#5B3DF5', '#FF6FB5', '#00B87C', '#1A103D'],
    fontLabel: 'Fredoka + Nunito',
    emojis: '🎨🎈🎲👑🌈',
    palette: 'latar terang bersih dengan header/blok Kuning Cerah #FFC845, aksen Electric Violet #5B3DF5, Bubblegum Pink #FF6FB5, Fresh Mint #00B87C, dan teks gelap kontras #1A103D',
    typo: 'judul tebal playful pakai Google Fonts "Fredoka" Bold, dipadukan teks ramah membulat "Nunito" Bold/SemiBold',
    vibe: 'ceria ala gim arcade edukatif dengan bentuk gelombang/titik dekoratif yang seru untuk anak & gim beregu'
  },
  'bio-violet': {
    label: 'Cyber Bio-Violet',
    swatches: ['#EADDFA', '#BA78E5', '#5358E1', '#0E114C', '#484972'],
    fontLabel: 'DM Sans / Plus Jakarta Sans',
    emojis: '🔮🧬✨🪐💫',
    palette: 'latar putih bersih #FFFFFF dengan aksen soft glass Lilac #EADDFA, Orchid #BA78E5, Electric Indigo #5358E1, Muted Indigo #484972, dan teks Deep Midnight #0E114C',
    typo: 'tipografi neo-grotesque halus & futuristik pakai Google Fonts "DM Sans" (atau "Plus Jakarta Sans" — setara PP Mori)',
    vibe: 'halus, berkilau lembut (glassmorphism ringan), sangat elegan untuk sains, biologi, astronomi, dan simulasi'
  },
  'yellow-studio': {
    label: 'Bold Yellow Studio',
    swatches: ['#FEF066', '#000000', '#9E9E9E', '#F3F5EF', '#FFFFFF'],
    fontLabel: 'Syne + Inter',
    emojis: '⭐⚡📣🏆🎯',
    palette: 'latar Off-White #F3F5EF & kartu putih #FFFFFF, aksen utama Kuning Terang #FEF066, teks & tombol Hitam Pekat #000000, serta abu netral #9E9E9E',
    typo: 'judul lebar ultra-tebal pakai Google Fonts "Syne" ExtraBold (setara Druk Wide), dipadukan teks & UI super bersih "Inter" (setara SF Pro)',
    vibe: 'editorial berani dengan kontras hitam-kuning yang sangat kuat dan langsung terbaca jelas dari bangku paling belakang'
  }
};

const MPI_DEMO_URL = {
  'game-kuis': 'examples/01-game-kuis.html',
  'simulasi': 'examples/02-simulasi.html',
  'modul-slide': 'examples/03-modul-slide.html',
  'tutorial': 'examples/04-tutorial.html',
  'drill': 'examples/05-drill.html',
  'infografis': 'examples/06-infografis.html',
  'flashcard': 'examples/07-flashcard.html',
  'lab-virtual': 'examples/08-lab-virtual.html',
  'board-game': 'examples/09-board-game.html'
};

const MPI_BLUEPRINTS = {
  'game-kuis': {
    badge: '01 · Game / Kuis',
    name: 'Game Edukasi / Kuis Interaktif',
    preview: '<b>Bentuk khas:</b> Arena kuis cepat — jika 2–4 pemain, layar otomatis <b>terbelah (Split-Screen)</b> menjadi 2–4 kolom sejajar agar semua pemain bermain serentak tanpa bergantian!',
    usesMode: true,
    usesPapan: false,
    qtyLabel: 'Jumlah Soal Kuis',
    qtyOptions: [
      { label: '5 Soal Cepat (5–10 menit)', value: '5 soal kuis cepat pilihan ganda/interaktif lengkap penjelasan singkat 1 kalimat' },
      { label: '8 Soal Bervariasi', value: '8 soal kuis bervariasi (pilihan ganda, benar-salah, tebak cepat) dengan skor & streak' },
      { label: '10 Soal Lengkap', value: '10 soal kuis lengkap dengan papan skor dan podium pemenang' }
    ],
    focus:
      `- Bentuk Utama: Arena kuis/gim kompetitif bertempo cepat (bukan modul bacaan!).\n` +
      `- Alur Ringkas (3 layar saja): (1) Layar Mulai pilih jumlah pemain (1 Pemain, atau 2 / 3 / 4 Pemain Split-Screen) → (2) Arena Kuis dengan tombol jawaban besar, indikator skor, bonus streak, dan umpan balik cepat → (3) Podium Peringkat Akhir & tombol Main Lagi.\n` +
      `- ATURAN WAJIB MULTI-PEMAIN (SPLIT-SCREEN): Jika pemain memilih 2, 3, atau 4 pemain/tim, WAJIB membelah layar menjadi 2, 3, atau 4 kolom sejajar (CSS Grid Split-Screen) sesuai jumlah pemain — setiap kolom memiliki area soal (urutan acak mandiri), tombol jawaban sentuh sendiri, dan skor mandiri sehingga semua pemain bermain SERENTAK bersamaan di layar multi-touch PID (JANGAN dibuat bergantian satu per satu!).\n` +
      `- Batasan Anti-Penuh: JANGAN membuat halaman bacaan materi panjang atau presentasi—langsung fokus pada pertanyaan & tantangan seru dari materi.`
  },
  'simulasi': {
    badge: '02 · Simulasi / Animasi',
    name: 'Simulasi / Animasi Interaktif',
    preview: '<b>Bentuk khas:</b> 1 kanvas visual/animasi dinamis (SVG/Canvas) dengan slider & tombol variabel yang langsung mengubah simulasi secara real-time di layar PID.',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Kompleksitas Variabel & Preset',
    qtyOptions: [
      { label: 'Ringkas (2–3 Variabel + 2 Preset)', value: '2–3 kontrol variabel (slider/toggle) dan 2 preset skenario utama agar fokus dan mudah dipahami' },
      { label: 'Kaya Interaksi (3–4 Variabel + 3 Preset)', value: '3–4 kontrol variabel (slider/toggle) lengkap dengan 3 preset skenario dan indikator angka real-time' }
    ],
    focus:
      `- Bentuk Utama: Dashboard simulasi visual 1 layar utama (tanpa slide panjang dan tanpa kuis pilihan ganda!).\n` +
      `- Komponen Utama: (1) Area Kanvas Animasi Dinamis (SVG atau HTML5 Canvas) yang memvisualisasikan fenomena/proses dari RPM secara hidup, (2) Panel Kontrol Variabel (slider, tombol sakelar, Play/Pause/Reset, dan preset skenario), serta (3) Indikator angka/status sebab-akibat secara real-time + catatan singkat 1–2 kalimat tentang apa yang sedang terjadi.\n` +
      `- Batasan Anti-Penuh: Fokus 100% pada eksplorasi sebab-akibat visual—JANGAN mengubahnya menjadi kuis atau presentasi teks.`
  },
  'modul-slide': {
    badge: '03 · Modul / Slide',
    name: 'Modul Pembelajaran / Slide Interaktif',
    preview: '<b>Bentuk khas:</b> Salindia ajar ringkas dengan navigasi tombol, tab konsep padat, dan toolbar pena/coretan langsung untuk stylus PID.',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Slide Materi',
    qtyOptions: [
      { label: 'Ringkas (4–5 Slide Fokus)', value: '4–5 slide fokus (1 konsep inti per slide + 1 cek pemahaman singkat di slide terakhir)' },
      { label: 'Lengkap (6–8 Slide Terstruktur)', value: '6–8 slide terstruktur lengkap menu lompat bab dan 1 cek pemahaman singkat di akhir' }
    ],
    focus:
      `- Bentuk Utama: Salindia/modul ajar interaktif ringkas (1 konsep kunci per slide).\n` +
      `- Komponen Utama: Navigasi tombol Sebelumnya/Berikutnya (wajib juga bisa dikontrol dengan tombol panah Kiri ← dan Kanan → di keyboard) + menu lompat bab, kartu/tab ringkas agar teks tidak menumpuk, **toolbar anotasi stylus bawaan (pena warna, stabilo, penghapus, bersihkan coretan)** langsung di atas slide, dan 1 cek pemahaman singkat di slide terakhir.\n` +
      `- Batasan Anti-Penuh: Jaga teks tetap padat (maksimal 3–4 poin pendek per slide)—JANGAN membuat tembok teks panjang.`
  },
  'tutorial': {
    badge: '04 · Tutorial Step-by-Step',
    name: 'Tutorial Interaktif (Langkah demi Langkah)',
    preview: '<b>Bentuk khas:</b> Panduan bertahap (Stepper) — siswa wajib menyelesaikan aksi/cek singkat pada Langkah 1 sebelum lanjut ke Langkah 2, dilengkapi tombol Petunjuk (Hint).',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Langkah Panduan',
    qtyOptions: [
      { label: '4–5 Langkah Inti', value: '4–5 langkah prosedur inti berurutan dengan aksi/cek mini di tiap langkah' },
      { label: '6–8 Langkah Detail', value: '6–8 langkah prosedur detail bertahap lengkap tombol Petunjuk (Hint) di tiap langkah' }
    ],
    focus:
      `- Bentuk Utama: Panduan praktik terstruktur langkah-demi-langkah (Guided Stepper Walkthrough).\n` +
      `- Komponen Utama: Progress bar langkah di bagian atas (Langkah 1 → 2 → 3 → dst.), instruksi singkat + ilustrasi/area praktik di tiap langkah, tombol **Petunjuk (Hint)** jika siswa bingung, dan gerbang aksi mini (klik elemen yang tepat / urutkan langkah / lengkapi isian) agar siswa benar-benar mempraktikkan langkah saat ini sebelum lanjut ke langkah berikutnya.\n` +
      `- Batasan Anti-Penuh: Wajib berupa urutan prosedur logis yang berkesinambungan—JANGAN dibuat seperti kuis soal acak atau slide pasif.`
  },
  'drill': {
    badge: '05 · Latihan / Drill',
    name: 'Latihan Soal / Drill Interaktif',
    preview: '<b>Bentuk khas:</b> Bank latihan bersih berjenjang (Mudah → Sedang → HOTS) dengan Hint, pembahasan instan, pelacak akurasi, dan mode "Ulangi Soal yang Salah".',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Soal Latihan',
    qtyOptions: [
      { label: '6 Soal Berjenjang (Mudah → HOTS)', value: '6 soal latihan berjenjang (2 Mudah, 2 Sedang, 2 HOTS) lengkap Hint dan pembahasan instan' },
      { label: '10 Soal Penguasaan Tuntas', value: '10 soal latihan berjenjang lengkap pelacak akurasi (%) dan mode Ulangi Soal yang Salah' }
    ],
    focus:
      `- Bentuk Utama: Antarmuka latihan penguasaan soal (Mastery Drill) yang bersih, fokus, dan bebas distraksi.\n` +
      `- Komponen Utama: Pemilih level kesulitan (Mudah · Sedang · HOTS), tampilan 1 soal jernih per layar, tombol **Petunjuk (Hint)**, pembahasan instan setiap selesai menjawab, indikator akurasi (%), serta tombol wajib **"Ulangi Soal yang Salah"** agar siswa berlatih sampai tuntas.\n` +
      `- Batasan Anti-Penuh: JANGAN tambahkan roda putar, animasi gim berlebihan, atau slide materi panjang—fokus murni pada latihan & perbaikan kesalahan.`
  },
  'infografis': {
    badge: '06 · Peta Konsep / Infografis',
    name: 'Peta Konsep / Diagram / Infografis Interaktif',
    preview: '<b>Bentuk khas:</b> 1 kanvas bagan/peta konsep visual besar dengan titik sentuh (hotspot/node) yang membuka kartu penjelasan detail — eksplorasi bebas tanpa kuis panjang.',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Simpul / Titik Hotspot',
    qtyOptions: [
      { label: '5–6 Titik Utama (Lega di PID)', value: '5–6 simpul/hotspot utama agar bagan visual tetap besar, lega, dan jelas terbaca dari belakang' },
      { label: '7–9 Titik Detail + Filter', value: '7–9 simpul/hotspot detail lengkap tombol Filter Kategori dan sorot hubungan antarbagian' }
    ],
    focus:
      `- Bentuk Utama: 1 kanvas visual utama yang besar dan jernih (peta konsep bercabang, diagram alur/proses, atau poster anatomi/bagan SVG sesuai materi RPM).\n` +
      `- Komponen Utama: Simpul/titik sentuh (hotspot) yang jelas dan mudah disentuh jari; saat diklik/sentuh, muncul panel/kartu detail (penjelasan singkat, contoh nyata, dan hubungan antarbagian), dilengkapi tombol Filter/Sorot Kategori dan Reset Tampilan.\n` +
      `- Batasan Anti-Penuh: JANGAN memecahnya jadi slide presentasi atau kuis panjang—biarkan siswa bebas mengeksplorasi dari 1 peta visual utama.`
  },
  'flashcard': {
    badge: '07 · Flashcard 3D',
    name: 'Flashcard / Kartu Pintar Interaktif',
    preview: '<b>Bentuk khas:</b> 1 kartu besar bolak-balik 3D (Flip-Card) di tengah layar — depan istilah/pertanyaan, belakang jawaban/contoh, dengan tombol "Sudah Paham" vs "Ulangi".',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Kartu Flashcard',
    qtyOptions: [
      { label: '6–8 Kartu Konsep Inti', value: '6–8 kartu flashcard konsep/istilah inti dari RPM' },
      { label: '10–12 Kartu Lengkap', value: '10–12 kartu flashcard lengkap untuk penguasaan materi menyeluruh' }
    ],
    focus:
      `- Bentuk Utama: Aplikasi Flashcard 3D minimalis yang sangat bersih dan cepat dipakai di layar sentuh PID.\n` +
      `- Komponen Utama: 1 kartu besar di tengah layar yang berbalik mulus (CSS 3D flip) saat disentuh (sisi depan: istilah/ikon/pertanyaan singkat; sisi belakang: definisi/jawaban/contoh dari RPM), dua tombol aksi besar **"Perlu Diulang"** dan **"Sudah Paham"**, tombol **Acak Kartu**, serta pelacak penguasaan (mis. 4/8 Dikuasai) hingga semua kartu dikuasai.\n` +
      `- Batasan Anti-Penuh: JANGAN tambahkan slide materi panjang, timer kompetitif, atau kuis pilihan ganda—murni pengalaman flashcard yang tajam.`
  },
  'lab-virtual': {
    badge: '08 · Lab Virtual',
    name: 'Eksperimen Virtual / Laboratorium Interaktif',
    preview: '<b>Bentuk khas:</b> Meja praktikum virtual 3 area — Rak Alat/Bahan, Area Uji Coba/Perakitan interaktif, dan Tabel Pengamatan otomatis + kesimpulan praktikum.',
    usesMode: false,
    usesPapan: false,
    qtyLabel: 'Jumlah Skenario Percobaan',
    qtyOptions: [
      { label: '2–3 Percobaan Inti', value: '2–3 skenario percobaan praktikum inti dengan pencatatan hasil ke tabel pengamatan otomatis' },
      { label: '4–5 Variasi Uji Coba', value: '4–5 variasi uji coba/kombinasi alat & bahan lengkap tabel perbandingan hasil dan kesimpulan' }
    ],
    focus:
      `- Bentuk Utama: Meja kerja praktikum/eksperimen virtual dalam 1 layar terpadu (berbeda dari simulasi biasa karena ada prosedur praktikum & pencatatan data).\n` +
      `- Komponen Utama: (1) **Rak Alat / Bahan / Komponen** yang bisa dipilih (tap-to-place / drag) ke meja kerja, (2) **Meja Uji Coba / Perakitan** yang merespons kombinasi atau pengujian siswa secara visual/terukur, (3) **Tabel Hasil Pengamatan Mini** yang otomatis mencatat tiap percobaan + tombol Reset Meja dan kotak Kesimpulan Singkat.\n` +
      `- Batasan Anti-Penuh: JANGAN dibuat jadi kuis teks biasa atau presentasi slide—wajib terasa seperti kegiatan praktikum memilih alat, menguji, dan mengamati hasil.`
  },
  'board-game': {
    badge: '09 · Papan Permainan',
    name: 'Papan Permainan Edukatif',
    preview: '<b>Bentuk khas:</b> Papan permainan visual (Roda Putar / Jalur Bidak / Drag-Drop) dengan tampilan <b>Split-Screen 2–4 kolom sejajar</b> agar semua pemain/tim bermain serentak tanpa menunggu giliran!',
    usesMode: true,
    usesPapan: true,
    qtyLabel: 'Jumlah Kartu Tantangan',
    qtyOptions: [
      { label: '6–8 Tantangan Cepat', value: '6–8 kartu tantangan singkat agar 1 putaran permainan selesai cepat di kelas' },
      { label: '10–12 Tantangan Lengkap', value: '10–12 kartu tantangan bervariasi untuk permainan beregu penuh' }
    ],
    focus:
      `- Bentuk Utama: Papan permainan visual interaktif yang dirancang khusus untuk layar sentuh multi-touch PID.\n` +
      `- ATURAN WAJIB MULTI-PEMAIN (SPLIT-SCREEN): Jika pemain memilih 2, 3, atau 4 pemain/tim, WAJIB membelah layar menjadi 2, 3, atau 4 kolom sejajar (CSS Grid Split-Screen) sesuai jumlah pemain — setiap kolom memiliki papan/roda putar/area main mandiri, kartu tantangan sendiri, dan papan skor sendiri sehingga semua pemain bisa memutar & menjawab SERENTAK tanpa menunggu giliran!\n` +
      `- Batasan Anti-Penuh: JANGAN buat jadi halaman bacaan atau formulir soal datar—tampilan utama harus berupa papan permainan / roda putar yang langsung seru dimainkan bersamaan.`
  }
};

const ALL_FIELD_IDS = [...Object.keys(CP_DEF), ...Object.keys(RPM_DEF), ...Object.keys(MPI_DEF), 'mpi-jumlah'];
const CHECK_GROUPS = ['rpmdim', 'rpmases', 'mpijenis'];
const RADIO_GROUPS = Object.keys(RADIO_DEF);

function getSelectedMpiKeys() {
  const checked = [...document.querySelectorAll('input[name="mpijenis"]:checked')].map(c => c.value);
  return checked.length ? checked : ['game-kuis'];
}

function setOnlyMpiKey(key) {
  const target = MPI_BLUEPRINTS[key] ? key : 'game-kuis';
  document.querySelectorAll('input[name="mpijenis"]').forEach(c => {
    c.checked = (c.value === target);
  });
}

function getRadioVal(name) {
  const checked = document.querySelector(`input[name="${name}"]:checked`);
  return checked ? checked.value : RADIO_DEF[name];
}

function setRadioVal(name, val) {
  const target = [...document.querySelectorAll(`input[name="${name}"]`)].find(r => r.value === val);
  if (target) target.checked = true;
}

function saveFormState() {
  try {
    const fields = {};
    ALL_FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) fields[id] = el.value;
    });
    const checks = {};
    CHECK_GROUPS.forEach(name => {
      checks[name] = [...document.querySelectorAll(`input[name="${name}"]`)].map(c => c.checked);
    });
    const radios = {};
    RADIO_GROUPS.forEach(name => {
      radios[name] = getRadioVal(name);
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ fields, checks, radios }));
  } catch (e) {}
}

function loadFormState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (data.checks) {
      CHECK_GROUPS.forEach(name => {
        if (Array.isArray(data.checks[name])) {
          document.querySelectorAll(`input[name="${name}"]`).forEach((c, idx) => {
            if (typeof data.checks[name][idx] === 'boolean') c.checked = data.checks[name][idx];
          });
        }
      });
      if (!document.querySelector('input[name="mpijenis"]:checked')) setOnlyMpiKey('game-kuis');
    }
    syncMpiDynamicControls(false);
    if (data.fields) {
      ALL_FIELD_IDS.forEach(id => {
        const el = document.getElementById(id);
        if (!el || typeof data.fields[id] !== 'string') return;
        if (el.tagName === 'SELECT') {
          const valid = [...el.options].some(o => o.value === data.fields[id]);
          if (valid) el.value = data.fields[id];
        } else {
          el.value = data.fields[id];
        }
      });
    }
    if (data.radios) {
      RADIO_GROUPS.forEach(name => {
        if (typeof data.radios[name] === 'string') setRadioVal(name, data.radios[name]);
      });
    }
  } catch (e) {}
}

/* ---------- Preset Gaya Dokumen Utuh Siap Cetak (Analisis CP & RPM) ---------- */
const DOC_STYLE_PRESETS = {
  'formal-klasik': {
    label: 'Formal Dinas Klasik',
    swatches: ['#FFFFFF', '#111827', '#E5E7EB', '#4B5563'],
    fontLabel: 'Times New Roman 12 pt · Hemat Tinta',
    badge: '📄 Resmi',
    typo: 'Gunakan font formal standar kedinasan Indonesia yaitu Times New Roman, ukuran teks isi 12 pt, judul/subjudul 14 pt tebal dengan spasi rapi (1,15–1,5).',
    design: 'Klasik resmi, rapi & hemat tinta — dominan latar putih bersih dengan teks hitam pekat, garis aksen tipis/ganda di bawah judul & subbab, shading header tabel abu-abu sangat muda (5–10%), garis batas tabel halus, serta ruang kosong (whitespace) lega. Hindari blok latar gelap agar tetap tajam saat dicetak hitam-putih maupun difotokopi.'
  },
  'modern-navy': {
    label: 'Modern Akademik Navy',
    swatches: ['#FFFFFF', '#1E3A5F', '#DBEAFE', '#475569'],
    fontLabel: 'Calibri / Arial 11 pt · Biru Navy',
    badge: '📘 Modern',
    typo: 'Gunakan font sans-serif modern bersih yaitu Calibri (atau Arial), ukuran teks isi 11 pt hitam gelap (#1E293B), judul utama 15 pt tebal Biru Navy (#1E3A5F), dan subjudul 12–13 pt tebal dengan spasi 1,15–1,3.',
    design: 'Elegan, modern & tetap hemat tinta (ink-friendly) — dominan latar putih bersih, garis aksen horizontal dan judul berwarna Biru Navy (#1E3A5F), shading header tabel biru sangat lembut (#EFF6FF / #DBEAFE) dengan teks gelap kontras, serta kotak sorotan berborder kiri Biru Navy untuk poin penting seperti TP dan Pemahaman Bermakna.'
  },
  'clean-emerald': {
    label: 'Editorial Hijau Zamrud',
    swatches: ['#FFFFFF', '#0F766E', '#CCFBF1', '#334155'],
    fontLabel: 'Cambria / Georgia + Calibri 11 pt',
    badge: '🌿 Editorial',
    typo: 'Gunakan paduan editorial rapi — judul & subbab memakai Cambria (atau Georgia) 13–15 pt tebal hijau zamrud tua (#0F766E), teks isi memakai Calibri 11 pt hitam arang (#1F2937) dengan spasi 1,15–1,35.',
    design: 'Segar, terstruktur & hemat tinta — latar putih bersih dengan garis pemisah tipis hijau zamrud (#0F766E), shading header tabel mint sangat tipis (#F0FDFA) berteks gelap tegas, garis tabel halus, serta ruang napas (whitespace) lega sehingga sangat nyaman dibaca.'
  },
  'warm-terracotta': {
    label: 'Hangat & Kreatif',
    swatches: ['#FFFFFF', '#C2410C', '#FFEDD5', '#292524'],
    fontLabel: 'Calibri / Segoe UI 11 pt · Oranye Hangat',
    badge: '🧡 Kreatif',
    typo: 'Gunakan font modern ramah baca yaitu Calibri (atau Segoe UI / Plus Jakarta Sans), teks isi 11 pt abu gelap hangat (#292524), judul utama 15 pt tebal terracotta/oranye tua (#C2410C), dan subbab bernomor jelas dengan spasi 1,15–1,35.',
    design: 'Hangat, kekinian & tetap hemat tinta — dominan latar putih bersih, garis aksen dan nomor bagian warna oranye/terracotta (#C2410C), shading header tabel krem/persik sangat muda (#FFF7ED) berteks gelap kontras, cocok untuk modul ajar inovatif dan LKPD.'
  },
  'ceria-paud-sd': {
    label: 'Ramah Anak (PAUD / SD)',
    swatches: ['#FFFFFF', '#2563EB', '#FEF3C7', '#16A34A'],
    fontLabel: 'Century Gothic / Arial 12 pt · Ceria',
    badge: '🎨 PAUD/SD',
    typo: 'Gunakan font membulat jelas & mudah dibaca anak yaitu Century Gothic (atau Arial), ukuran isi 12 pt, judul 16 pt tebal, dengan spasi lega (1,3–1,5) dan kalimat yang singkat serta ramah usia anak.',
    design: 'Ceria, bersahabat namun tetap hemat tinta cetak — dominan latar putih bersih, bingkai/garis aksen tipis warna biru cerah (#2563EB) dan hijau (#16A34A), shading kotak/header tabel kuning pastel sangat muda (#FEFCE8) berteks gelap, penanda bagian yang jelas, serta ruang tulis jawaban yang luas dan lega pada bagian LKPD.'
  },
  'minimalis-hitam-putih': {
    label: 'Minimalis Hitam-Putih Murni',
    swatches: ['#FFFFFF', '#000000', '#F3F4F6', '#6B7280'],
    fontLabel: 'Times New Roman / Arial · 100% B&W',
    badge: '🖨 Ultra-Hemat',
    typo: 'Gunakan font standar universal Times New Roman 12 pt (atau Arial 11 pt) berwarna hitam pekat murni (#000000) tanpa aksen warna.',
    design: 'Ultra-hemat tinta & super tajam saat difotokopi — 100% hitam-putih polos di atas latar putih bersih tanpa blok shading gelap, memanfaatkan hierarki ukuran huruf, cetak tebal/miring, penomoran sistematis, dan garis batas tabel tipis 0,5 pt agar biaya cetak minimal namun tetap sangat rapi.'
  }
};

function renderDocStylePreview(elId, styleKey) {
  const el = document.getElementById(elId);
  if (!el) return;
  const ds = DOC_STYLE_PRESETS[styleKey] || DOC_STYLE_PRESETS['formal-klasik'];
  const dots = ds.swatches.map(hex => `<span class="sw-dot" style="background:${hex}" title="${hex}"></span>`).join('');
  el.innerHTML = `<span class="sw-dots">${dots}</span><span class="sw-font">${ds.fontLabel}</span><span class="sw-font">${ds.badge}</span>`;
}

/* ---------- Standar Format Dokumen Word / PDF Utuh Siap Cetak ---------- */
function buildDocFormatSpec(fileFormat, docName, meta) {
  const sekolah = meta.sekolah || '[Nama Satuan Pendidikan]';
  const penulis = meta.penulis || '[Nama Guru Penyusun & NIP/NUPTK]';
  const ks = meta.ks || '[Nama Kepala Sekolah & NIP]';
  const ttd = meta.ttd || '[Kota/Kabupaten, Tanggal]';
  const semester = meta.semester || valOf('cp-semester') || 'Ganjil (Semester 1)';
  const tahun = meta.tahun || valOf('cp-tahun') || '2026/2027';
  const ds = DOC_STYLE_PRESETS[meta.style] || DOC_STYLE_PRESETS['formal-klasik'];

  return (
    `PENTING — FORMAT KELUARAN DOKUMEN UTUH SIAP CETAK:\n` +
    `Jangan hanya menuliskan ringkasan atau isi di kolom chat! Langsung buatkan dan hasilkan tautan unduhan berupa ${fileFormat} sebagai "${docName}" yang UTUH, LENGKAP, dan LANGSUNG SIAP DICETAK guru (atau ekspor lewat fitur Canvas/Code Execution) dengan ketentuan wajib berikut:\n` +
    `- Kertas & Orientasi: Ukuran A4 Portrait dengan margin standar rapi (2,5 cm di semua sisi).\n` +
    `- Gaya Visual Pilihan (${ds.label}):\n` +
    `  • Tipografi: ${ds.typo}\n` +
    `  • Tata Letak & Warna: ${ds.design}\n` +
    `- Kebersihan & Kerapian File (WAJIB): File harus 100% rapi siap cetak tanpa ada satu pun tag HTML (<br>, <b>, <p>, <ul>, dll.) atau tanda Markdown mentah (**, ###, ---) yang nyangkut di dalam paragraf maupun sel tabel! Gunakan format asli dokumen (tebal/miring, daftar bernomor/poin, baris baru/paragraf, dan tabel native), jaga agar tabel dan blok tanda tangan tidak terpotong canggung antarhalaman.\n` +
    `- Info Penyusun (Bagian Awal): Sertakan tabel identitas dokumen & penyusun yang rapi berisi Satuan Pendidikan: ${sekolah}, Guru Penyusun: ${penulis}, Mata Pelajaran, Jenjang/Fase, Semester: ${semester}, dan Tahun Ajaran: ${tahun}.\n` +
    `- Blok Pengesahan / TTD (Bagian Akhir): Wajib sertakan blok tanda tangan 2 kolom yang sejajar — sisi kiri "Mengetahui, Kepala Sekolah" (ruang TTD, ${ks}) dan sisi kanan "${ttd}" + "Guru Mata Pelajaran / Penyusun" (ruang TTD, ${penulis}).`
  );
}

/* Sinkronkan otomatis data Sekolah, Kota/Tgl TTD, Penyusun, KS, Semester & Tahun Ajaran antar Slide CP dan RPM */
document.querySelectorAll('[data-sync]').forEach(el => {
  const syncFn = () => {
    const key = el.dataset.sync;
    document.querySelectorAll(`[data-sync="${key}"]`).forEach(other => {
      if (other !== el) other.value = el.value;
    });
    buildCpPrompt();
    buildRpmPrompt();
    saveFormState();
  };
  el.addEventListener('input', syncFn);
  el.addEventListener('change', syncFn);
});

const valOf = id => {
  const el = document.getElementById(id);
  return el ? el.value.trim() : '';
};

function syncFilledStates() {
  document.querySelectorAll('.racik-form-card .fld').forEach(fld => {
    const inp = fld.querySelector('input:not([type="radio"]):not([type="checkbox"]), textarea');
    if (!inp) return;
    fld.classList.toggle('is-filled', inp.value.trim().length > 0);
  });
}

/* ---------- Racik Prompt CP BSKAP -> Dokumen Analisis Materi Esensial, TP & ATP ---------- */
function buildCpPrompt() {
  const g = valOf;
  const docStyle = g('cp-style') || 'formal-klasik';
  renderDocStylePreview('cp-style-preview', docStyle);
  const formatInstruksi = buildDocFormatSpec(getRadioVal('cp-file-opt'), 'Dokumen Analisis Materi Esensial, TP, dan ATP', {
    sekolah: g('cp-sekolah'),
    ttd: g('cp-ttd'),
    penulis: g('cp-penulis'),
    ks: g('cp-ks'),
    semester: g('cp-semester'),
    tahun: g('cp-tahun'),
    style: docStyle
  });
  const catatanLine = g('cp-catatan') ? `\n- Catatan Khusus Tambahan: ${g('cp-catatan')}` : '';

  document.getElementById('cp-out').textContent =
    `Berperanlah sebagai pengembang kurikulum dan guru profesional jenjang ${g('cp-jenjang')}.\n` +
    `Gunakan acuan resmi Capaian Pembelajaran (CP) Keputusan Kepala BSKAP No. 046 Tahun 2025 pada tautan berikut: https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf\n` +
    `Susunkan DOKUMEN UTUH SIAP CETAK "Analisis Materi Esensial, Tujuan Pembelajaran (TP), dan Alur Tujuan Pembelajaran (ATP)" yang selaras dengan karakter jenjang, mata pelajaran, dan kondisi nyata sekolah kami:\n` +
    `- Mata Pelajaran / Tema / Bidang: ${g('cp-mapel') || '[Mata Pelajaran / Tema]'}\n` +
    `- Semester & Tahun Ajaran: ${g('cp-semester')} · Tahun Ajaran ${g('cp-tahun') || '2026/2027'}\n` +
    `- Alokasi Waktu Total: ${g('cp-jp') || '[Alokasi JP per semester/tahun]'}\n` +
    `- Elemen CP / Lingkup Materi: ${g('cp-elemen') || '[Elemen CP / Lingkup Materi]'}\n` +
    `- Kutipan Capaian Pembelajaran (CP BSKAP): "${g('cp-teks') || '[Tempel kutipan CP sesuai jenjang & mata pelajaran]'}"\n` +
    `- Latar Belakang Siswa & Kondisi Sekolah: ${g('cp-konteks') || '[Tuliskan kondisi siswa/lingkungan sekolah]'}\n` +
    `- Fokus Kontekstualisasi: ${g('cp-fokus')}${catatanLine}\n\n` +
    `Komponen wajib di dalam dokumen utuh ini:\n` +
    `1. Identitas dokumen & pemetaan Elemen CP, kompetensi inti, serta Materi Esensial (konsep utama yang wajib dikuasai peserta didik sesuai tahap perkembangan jenjang ${g('cp-jenjang')}) berdasarkan KepKa BSKAP No. 046 Tahun 2025.\n` +
    `2. Analisis materi kontekstual, kearifan lokal, dan contoh konkret yang dekat dengan dunia keseharian peserta didik.\n` +
    `3. Rumusan ${g('cp-jumlah')} yang spesifik, operasional, terukur (memuat kompetensi + lingkup materi), serta diberi Kode TP yang jelas agar guru bebas memilih 1 TP atau mengelompokkan beberapa TP sekaligus saat menyusun RPM / Modul Ajar sesuai kebutuhan kelas.\n` +
    `4. Tabel Alur Tujuan Pembelajaran (ATP) lengkap & berurutan dari mudah ke kompleks (memuat Kode TP, Elemen CP, Rumusan TP, Materi Esensial Kontekstual, Distribusi Alokasi JP yang totalnya sesuai ${g('cp-jp') || 'alokasi waktu'}, dan Ide Aktivitas PID yang sesuai jenjang & mata pelajaran).\n\n` +
    formatInstruksi;
  syncFilledStates();
}

document.getElementById('cp-form').addEventListener('input', () => { buildCpPrompt(); saveFormState(); });
document.getElementById('cp-form').addEventListener('change', () => { buildCpPrompt(); saveFormState(); });
document.getElementById('cp-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('cp-reset').addEventListener('click', () => {
  for (const k in CP_DEF) {
    if (!['cp-sekolah', 'cp-ttd', 'cp-penulis', 'cp-ks'].includes(k)) {
      const el = document.getElementById(k);
      if (el) el.value = CP_DEF[k];
    }
  }
  setRadioVal('cp-file-opt', RADIO_DEF['cp-file-opt']);
  buildCpPrompt();
  buildRpmPrompt();
  saveFormState();
  toast('Isian Analisis CP → TP/ATP dikembalikan ke contoh awal (data pengesahan tetap disimpan)');
});

/* ---------- Racik Prompt RPM (Fleksibel Semua Jenjang & Mapel) ---------- */
function buildRpmPrompt() {
  const g = valOf;
  const dims = [...document.querySelectorAll('input[name="rpmdim"]:checked')].map(c => c.value);
  const dimTxt = dims.length ? dims.join(', ') : 'Penalaran Kritis, Kreativitas, Kolaborasi, Komunikasi';
  const ases = [...document.querySelectorAll('input[name="rpmases"]:checked')].map(c => c.value);
  const asesTxt = ases.length ? ases.join('; ') : 'Asesmen Formatif, Rubrik Penilaian, dan LKPD utuh siap cetak';

  const docStyle = g('rpm-style') || 'formal-klasik';
  renderDocStylePreview('rpm-style-preview', docStyle);
  const formatInstruksi = buildDocFormatSpec(getRadioVal('rpm-file-opt'), 'Rencana Pembelajaran Mendalam (RPM) / Modul Ajar', {
    sekolah: g('rpm-sekolah'),
    ttd: g('rpm-ttd'),
    penulis: g('rpm-penulis'),
    ks: g('rpm-ks'),
    semester: g('cp-semester'),
    tahun: g('cp-tahun'),
    style: docStyle
  });

  document.getElementById('rpm-out').textContent =
    `Berperanlah sebagai ahli perancang kurikulum dan guru profesional jenjang ${g('rpm-jenjang')} mengacu pada KepKa BSKAP No. 046 Tahun 2025 (https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf).\n` +
    `Susunkan DOKUMEN UTUH SIAP CETAK "Rencana Pembelajaran Mendalam (RPM) / Modul Ajar" lengkap berdasarkan ${g('rpm-cakupan')}:\n` +
    `- Mata Pelajaran / Tema / Bidang: ${g('rpm-mapel') || '[Mata Pelajaran / Tema]'}\n` +
    `- Topik / Materi Pokok / Tema: ${g('rpm-materi') || '[Topik / Materi Pokok / Tema]'}\n` +
    `- Semester & Tahun Ajaran: ${g('cp-semester')} · Tahun Ajaran ${g('cp-tahun') || '2026/2027'}\n` +
    `- Jumlah / Urutan Pertemuan & Alokasi Waktu: ${g('rpm-pertemuan') || '1 Pertemuan'} · ${g('rpm-waktu') || '2 JP'}\n` +
    `- Tujuan Pembelajaran (TP) / Target Kompetensi: ${g('rpm-tp') || '[Tuliskan 1 TP, beberapa TP dalam 1 bab/tema, atau target belajar yang ingin dicapai]'}\n` +
    `- Pendekatan / Model Pembelajaran: ${g('rpm-model')}\n` +
    `- Dimensi Profil Lulusan (dari 8 Dimensi): ${dimTxt}\n` +
    `- Karakteristik & Kesiapan Siswa: ${g('rpm-siswa') || '[Karakteristik, minat & kesiapan belajar siswa]'}\n` +
    `- Media, Alat & Bahan: ${g('rpm-media') || 'PID, MPI interaktif, papan tulis, LKPD cetak, alat peraga sesuai mata pelajaran'}\n` +
    `- Jenis Asesmen & Perangkat Evaluasi: ${asesTxt}\n\n` +
    `Komponen wajib di dalam dokumen utuh ini (tulis lengkap dan siap pakai, bukan kerangka/ringkasan):\n` +
    `1. Identitas modul & penyusun, karakteristik peserta didik, Dimensi Profil Lulusan yang dipilih, pemahaman bermakna, pertanyaan pemantik, sarana/media/alat bahan, dan ringkasan materi ajar esensial yang sesuai usia/jenjang ${g('rpm-jenjang')}.\n` +
    `2. Langkah pembelajaran rinci yang terstruktur rapi per pertemuan (sesuai ${g('rpm-pertemuan') || 'jumlah pertemuan'} dan alokasi ${g('rpm-waktu') || 'waktu'}) memakai sintaks ${g('rpm-model')} untuk Pendahuluan, Kegiatan Inti (integrasikan skenario konkret siswa berinteraksi aktif menggunakan MPI di layar sentuh PID), serta Penutup & Refleksi.\n` +
    `3. Perangkat asesmen lengkap sesuai pilihan (${asesTxt}) — sertakan instrumen/butir soal utuh beserta kunci jawaban/panduan penskoran, rubrik penilaian berbentuk tabel rapi, dan Lembar Kerja Peserta Didik (LKPD) utuh siap cetak yang bahasanya pas untuk jenjang ${g('rpm-jenjang')}.\n` +
    `4. Sesuaikan kedalaman bahasa, contoh konkret, serta akomodasi belajar dengan jenjang ${g('rpm-jenjang')} dan karakter mata pelajaran ${g('rpm-mapel') || 'terkait'}, serta pastikan materi inti, skenario PID, dan asesmen konsisten agar mudah diturunkan menjadi Media Pembelajaran Interaktif (MPI).\n\n` +
    formatInstruksi;
  syncFilledStates();
}

document.getElementById('rpm-form').addEventListener('input', () => { buildRpmPrompt(); saveFormState(); });
document.getElementById('rpm-form').addEventListener('change', () => { buildRpmPrompt(); saveFormState(); });
document.getElementById('rpm-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('rpm-reset').addEventListener('click', () => {
  for (const k in RPM_DEF) {
    if (!['rpm-sekolah', 'rpm-ttd', 'rpm-penulis', 'rpm-ks'].includes(k)) {
      const el = document.getElementById(k);
      if (el) el.value = RPM_DEF[k];
    }
  }
  setRadioVal('rpm-file-opt', RADIO_DEF['rpm-file-opt']);
  document.querySelectorAll('input[name="rpmdim"]').forEach((c, i) => { c.checked = !!RPM_DIM_DEF[i]; });
  document.querySelectorAll('input[name="rpmases"]').forEach((c, i) => { c.checked = !!RPM_ASES_DEF[i]; });
  buildRpmPrompt();
  saveFormState();
  toast('Isian RPM dikembalikan ke contoh awal (data pengesahan tetap disimpan)');
});

/* ---------- Sinkronkan Kontrol Dinamis MPI (Mendukung 1 Jenis Fokus atau Gabungan 2+ Jenis) ---------- */
let lastMpiSig = null;
const MULTI_QTY_OPTIONS = [
  { label: 'Ringkas & Fokus per Tab (Direkomendasikan agar ringan di PID)', value: 'tiap tab/modul dibuat ringkas dan fokus (4–5 item/langkah per tab) agar 1 file HTML tetap ringan, cepat, dan tidak penuh sesak di layar PID' },
  { label: 'Lengkap & Kaya Interaksi per Tab (6–8 item/langkah)', value: 'tiap tab/modul dibuat lengkap dengan variasi interaksi kaya (6–8 item/langkah per tab) dan navigasi antartab yang mulus' }
];

function syncMpiDynamicControls(forceResetQty = false) {
  const keys = getSelectedMpiKeys();
  const isMulti = keys.length > 1;
  const firstBp = MPI_BLUEPRINTS[keys[0]] || MPI_BLUEPRINTS['game-kuis'];
  const usesMode = keys.some(k => MPI_BLUEPRINTS[k] && MPI_BLUEPRINTS[k].usesMode);
  const usesPapan = keys.some(k => MPI_BLUEPRINTS[k] && MPI_BLUEPRINTS[k].usesPapan);

  const wrapMode = document.getElementById('wrap-mpi-mode');
  const wrapPapan = document.getElementById('wrap-mpi-papan');
  const qtyLbl = document.getElementById('mpi-jumlah-lbl');
  const qtySel = document.getElementById('mpi-jumlah');

  if (wrapMode) wrapMode.hidden = !usesMode;
  if (wrapPapan) wrapPapan.hidden = !usesPapan;
  if (qtyLbl) qtyLbl.textContent = isMulti ? 'Kepadatan Konten per Modul / Tab' : firstBp.qtyLabel;

  const sig = isMulti ? '__multi__' : keys[0];
  const opts = isMulti ? MULTI_QTY_OPTIONS : firstBp.qtyOptions;

  if (qtySel && (forceResetQty || lastMpiSig !== sig || qtySel.options.length === 0)) {
    const prevVal = qtySel.value;
    qtySel.innerHTML = '';
    opts.forEach(opt => {
      const o = document.createElement('option');
      o.value = opt.value;
      o.textContent = opt.label;
      qtySel.appendChild(o);
    });
    const stillValid = [...qtySel.options].some(o => o.value === prevVal);
    if (!forceResetQty && stillValid) qtySel.value = prevVal;
    lastMpiSig = sig;
  }
}

/* ---------- Racik Prompt MPI (1 Jenis Fokus ATAU Gabungan 2+ Jenis Multi-Tab) ---------- */
function buildMpiPrompt() {
  const g = valOf;
  syncMpiDynamicControls(false);

  const keys = getSelectedMpiKeys();
  const isMulti = keys.length > 1;
  const bps = keys.map(k => MPI_BLUEPRINTS[k]).filter(Boolean);
  const firstKey = keys[0];
  const firstBp = bps[0] || MPI_BLUEPRINTS['game-kuis'];
  const usesMode = bps.some(b => b.usesMode);
  const usesPapan = bps.some(b => b.usesPapan);
  const aiTarget = getRadioVal('mpi-ai-opt');
  const sumber = getRadioVal('mpi-sumber-opt');

  const previewEl = document.getElementById('mpi-kind-preview');
  if (previewEl) {
    if (!isMulti) {
      previewEl.innerHTML = firstBp.preview;
    } else {
      const tabList = bps.map((b, i) => `<b>Tab ${i + 1}:</b> ${b.name}`).join(' · ');
      const warn = keys.length > 4 ? ' <span style="color:#C95B00">(Tip: idealnya 2–4 jenis agar 1 file tetap ringan & fokus di layar PID)</span>' : '';
      previewEl.innerHTML = `<b>Mode MPI Gabungan (${keys.length} Tab dalam 1 File HTML):</b> ${tabList}.${warn}`;
    }
  }
  const badgeEl = document.getElementById('mpi-badge-lbl');
  if (badgeEl) badgeEl.textContent = isMulti ? `Gabungan · ${keys.length} Jenis MPI` : firstBp.badge;
  const demoEl = document.getElementById('mpi-demo-link');
  if (demoEl && MPI_DEMO_URL[firstKey]) {
    demoEl.href = MPI_DEMO_URL[firstKey];
    demoEl.textContent = 'Contoh MPI ↗';
  }

  const refLbl = document.getElementById('mpi-ref-label');
  if (refLbl) {
    refLbl.textContent = sumber === 'lampir'
      ? 'Catatan Fokus Materi / Jenjang (Opsional jika File Dilampirkan)'
      : 'Tuliskan Jenjang, Mapel, Topik & Tujuan Pembelajaran (Bebas Semua Mapel)';
  }

  const rpmRef = g('mpi-rpm-ref');
  const sumberInstruksi = sumber === 'lampir'
    ? `Saya melampirkan file DOKUMEN RPM / Modul Ajar / RPP (.docx / .pdf) pada pesan ini. Ambil materi, tujuan pembelajaran, istilah, dan contoh soal/skenario secara selaras dari dokumen terlampir.` +
      (rpmRef ? `\nCatatan fokus tambahan: "${rpmRef}"` : '')
    : `Gunakan informasi jenjang, mata pelajaran, topik, dan tujuan pembelajaran berikut sebagai acuan utama isi MPI:\n"""\n${rpmRef || '[Tuliskan jenjang/kelas, mata pelajaran, topik materi, dan tujuan belajar yang ingin dibuatkan MPI]'}\n"""`;

  const modeLine = usesMode ? `\n- Mode Pemain (khusus modul Game/Kuis & Papan Permainan): ${g('mpi-mode')}.` : '';
  const papanLine = usesPapan ? `\n- Mekanik Papan Pilihan: ${g('mpi-papan')}.` : '';
  const catatanExtra = g('mpi-tema') ? `\n- Permintaan Khusus: ${g('mpi-tema')}.` : '';
  const gayaVal = g('mpi-gaya') || 'adaptif';
  const sp = MPI_STYLE_PRESETS[gayaVal] || MPI_STYLE_PRESETS['adaptif'];

  const stylePrevEl = document.getElementById('mpi-style-preview');
  if (stylePrevEl) {
    const dots = sp.swatches.map(hex => `<span class="sw-dot" style="background:${hex}" title="${hex}"></span>`).join('');
    stylePrevEl.innerHTML = `<span class="sw-dots">${dots}</span><span class="sw-font">${sp.fontLabel}</span><span class="sw-emojis" title="Contoh emoji & stiker tematik">${sp.emojis}</span>`;
  }

  const stickerRule =
    `- Aksen Ikon & Emoji Secukupnya (WAJIB RAPI, JANGAN RAMAI): Gunakan emoji atau ikon vektor SVG lucu bergaya clean game-badge **hanya di bagian penting** — misalnya 1 aksen di layar mulai/judul, lencana skor/podium pemenang, serta umpan balik benar/salah (referensi nuansa aksen: ${sp.emojis}). JANGAN menaruh emoji di setiap tombol pilihan jawaban, setiap tab, atau setiap kalimat agar tampilan tetap bersih, modern, dan fokus pada materi!`;

  const desainSpec = gayaVal === 'adaptif'
    ? `- Palet Warna & Atmosfer Orisinal (ANTI-MONOTON): Rancang sendiri palet warna harmonis (latar bersih, teks kontras tinggi, 1 aksen utama tegas, dan 1–2 warna pendukung lembut) yang PALING MENCERMINKAN karakter mata pelajaran, topik materi, dan usia peserta didik. JANGAN gunakan template warna generik yang seragam!\n` +
      `- Tipografi Kreatif & Terkurasi: Pilih sendiri pasangan 2 Google Fonts yang paling serasi dengan karakter mata pelajaran (1 font judul yang ekspresif/berkarakter + 1 font sans-serif modern yang tajam untuk tombol & teks isi), lengkap fallback font sistem saat dibuka offline.\n` +
      `${stickerRule}`
    : `- Gaya Visual "${sp.label}": ${sp.palette}.\n` +
      `- Tipografi Wajib: ${sp.typo} (sertakan tautan Google Fonts + fallback font sistem agar tetap rapi saat dibuka offline).\n` +
      `- Karakter & Suasana UI: ${sp.vibe}.\n` +
      `${stickerRule}`;

  const introLine = isMulti
    ? `Buatkan 1 Media Pembelajaran Interaktif (MPI) GABUNGAN (Multi-Modul dalam 1 Berkas HTML) yang memadukan **${keys.length} jenis MPI** berikut dalam navigasi Tab / Menu Utama yang bersih dan terpisah rapi: ${bps.map((b, i) => `(${i + 1}) ${b.name}`).join(', ')}.`
    : `Buatkan 1 Media Pembelajaran Interaktif (MPI) yang FOKUS, RINGKAS, ORISINAL, dan KHAS berjenis: **${firstBp.name}**.`;

  const archBlock = isMulti
    ? `ARSITEKTUR GABUNGAN (${keys.length} TAB TERPISAH — WAJIB RAPI & TIDAK MENUMPUK):\n` +
      `- Navigasi Utama: Sediakan bilah Tab/Menu di bagian atas (tombol sentuh besar ≥48px) untuk berpindah mulus antar ${keys.length} modul. WAJIB pisahkan setiap jenis MPI ke dalam Tab/layarnya sendiri (JANGAN menumpuk semuanya dalam 1 halaman scroll panjang!), dan pastikan semua tab memakai materi yang saling selaras.\n` +
      bps.map((b, i) => `\n[TAB ${i + 1} · ${b.name.toUpperCase()}]\n${b.focus}`).join('\n')
    : `ARSITEKTUR KHAS "${firstBp.name.toUpperCase()}" (WAJIB DIIKUTI AGAR TIDAK SERAGAM):\n${firstBp.focus}`;

  const qtyTitle = isMulti ? 'Kepadatan Konten per Modul/Tab' : firstBp.qtyLabel;

  document.getElementById('mpi-out').textContent =
    `Berperanlah sebagai desainer UI/UX pendidikan dan pengembang web interaktif untuk semua jenjang.\n` +
    `${introLine}\n\n` +
    `SUMBER MATERI & KONTEKS BELAJAR:\n${sumberInstruksi}\n\n` +
    `${archBlock}\n\n` +
    `PENGATURAN SPESIFIK:\n` +
    `- Target Keluaran: ${aiTarget}.${papanLine}\n` +
    `- ${qtyTitle}: ${g('mpi-jumlah')}.${modeLine}\n` +
    `- Audio: ${g('mpi-audio')}.${catatanExtra}\n\n` +
    `PRINSIP DESAIN MODERN, ORISINAL & RAMAH PID:\n` +
    `${desainSpec}\n` +
    `- Standar Kerapian UI: Header ringkas (judul, badge/navigasi tab, tombol Suara/Reset/Layar Penuh), ruang napas (whitespace) lega, kontras tajam terbaca dari bangku belakang, serta warna umpan balik benar/salah yang jelas tanpa warna neon menyilaukan.\n\n` +
    `ADAPTASI JENJANG, MAPEL & STANDAR LAYAR SENTUH PID:\n` +
    `- Sesuaikan tingkat bahasa, visual, dan kerumitan interaksi dengan jenjang/usia siswa serta karakter mata pelajaran (misalnya bahasa ramah anak & visual ceria untuk PAUD/SD, eksplorasi aktif & studi kasus kontekstual untuk SMP/SMA/SMK, serta kontras jelas & ramah aksesibilitas untuk SLB).\n` +
    `- Tampilkan identitas singkat (Judul, Mapel, Jenjang/Kelas) di header/layar awal secara ringkas, tombol sentuh besar ≥48px, dukung multi-touch serentak (Pointer Events) dan klik-pilih (tap-to-select) selain drag, sediakan tombol Reset & Layar Penuh (Fullscreen).\n` +
    `- Navigasi Keyboard (WAJIB): Setiap kali MPI memiliki tombol navigasi seperti Kembali/Sebelumnya dan Lanjut/Berikutnya (pada slide, langkah tutorial, soal latihan, maupun perpindahan tahap/halaman), WAJIB bisa dioperasikan memakai tombol panah Kiri (ArrowLeft) dan Kanan (ArrowRight) di keyboard — pastikan otomatis nonaktif saat pengguna sedang mengetik di kolom input/textarea serta menghormati tombol yang sedang nonaktif (disabled).\n` +
    `- Rasio 16:9 muat 1 layar di PID/Laptop tanpa scroll berlebih serta tetap responsif di HP; 100% mandiri dalam 1 berkas HTML offline berbahasa Indonesia (tanpa aset eksternal, tanpa login, dan bebas error JavaScript).`;
  syncFilledStates();
}

document.querySelectorAll('input[name="mpijenis"]').forEach(cb => {
  cb.addEventListener('change', () => {
    if (!document.querySelector('input[name="mpijenis"]:checked')) {
      cb.checked = true;
      toast('Minimal pilih 1 jenis MPI');
    }
  });
});

document.getElementById('mpi-form').addEventListener('input', () => { buildMpiPrompt(); saveFormState(); });
document.getElementById('mpi-form').addEventListener('change', () => { buildMpiPrompt(); saveFormState(); });
document.getElementById('mpi-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('mpi-reset').addEventListener('click', () => {
  for (const k in MPI_DEF) {
    const el = document.getElementById(k);
    if (el) el.value = MPI_DEF[k];
  }
  setOnlyMpiKey('game-kuis');
  ['mpi-ai-opt', 'mpi-sumber-opt'].forEach(r => setRadioVal(r, RADIO_DEF[r]));
  syncMpiDynamicControls(true);
  buildMpiPrompt();
  saveFormState();
  toast('Isian MPI dikembalikan ke contoh awal');
});

/* ---------- Modal & Event Listeners ---------- */
const openM = id => {
  closeM();
  document.getElementById(id).classList.add('show');
};
const closeM = () => document.querySelectorAll('.modal.show').forEach(m => m.classList.remove('show'));
const anyOpen = () => !!document.querySelector('.modal.show');

document.addEventListener('click', e => {
  const t = e.target.closest('[data-go],[data-mpi-preset],[data-copy-el],[data-open],[data-close]');
  if (!t) {
    if (e.target.classList.contains('modal')) closeM();
    return;
  }
  if (t.dataset.mpiPreset) {
    const bp = MPI_BLUEPRINTS[t.dataset.mpiPreset];
    if (bp) {
      setOnlyMpiKey(t.dataset.mpiPreset);
      buildMpiPrompt();
      saveFormState();
      closeM();
      go('racik-mpi');
      toast(`Jenis MPI dipilih: ${bp.name} (bisa centang jenis lain jika ingin digabung)`);
    }
  } else if (t.dataset.go) {
    closeM();
    go(t.dataset.go);
  } else if (t.dataset.copyEl) {
    const outEl = document.getElementById(t.dataset.copyEl);
    if (outEl) copyText(outEl.textContent.trim(), t, outEl);
  } else if (t.dataset.open === 'help') {
    openM('m-help');
  } else if (t.hasAttribute('data-close')) {
    closeM();
  }
});

document.getElementById('b-home').onclick = () => go('beranda');
document.getElementById('b-prev').onclick = () => go(cur - 1);
document.getElementById('b-next').onclick = () => go(cur + 1);
document.getElementById('b-help').onclick = () => openM('m-help');
document.getElementById('info').onclick = () => openM('m-slides');

const notesEl = document.getElementById('notes');
const notesBtn = document.getElementById('b-notes');
const setNotes = show => {
  notesEl.classList.toggle('show', show);
  notesBtn.classList.toggle('on', show);
};
const toggleNotes = () => setNotes(!notesEl.classList.contains('show'));
notesBtn.onclick = toggleNotes;
document.getElementById('notes-close').onclick = () => setNotes(false);

const fullBtn = document.getElementById('b-full');
const fullLbl = document.getElementById('b-full-lbl');
const syncFullState = () => {
  const isFull = !!document.fullscreenElement;
  fullBtn.classList.toggle('on', isFull);
  fullLbl.textContent = isFull ? 'Keluar' : 'Layar penuh';
  fullBtn.title = isFull ? 'Keluar layar penuh (F)' : 'Layar penuh (F)';
};
const toggleFull = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch (e) {
    toast('Layar penuh diblokir pratinjau. Buka file HTML langsung di browser.');
  }
};
fullBtn.onclick = toggleFull;
document.addEventListener('fullscreenchange', syncFullState);

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    if (anyOpen()) { closeM(); return; }
    if (notesEl.classList.contains('show')) { setNotes(false); return; }
    return;
  }
  if (anyOpen()) return;
  const tag = (e.target.tagName || '').toLowerCase();
  if (['input', 'select', 'textarea'].includes(tag) || e.target.isContentEditable) return;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  const k = e.key;
  if (k === ' ' && isFluidMode()) return;
  if (k === 'ArrowRight' || k === 'PageDown' || k === ' ') { e.preventDefault(); go(cur + 1); }
  else if (k === 'ArrowLeft' || k === 'PageUp') { e.preventDefault(); go(cur - 1); }
  else if (k === 'Home') { e.preventDefault(); go('beranda'); }
  else if (k === 'End') { e.preventDefault(); go(slides.length - 1); }
  else if (k === 'n' || k === 'N') toggleNotes();
  else if (k === 'f' || k === 'F') toggleFull();
  else if (k === 'g' || k === 'G') openM('m-slides');
  else if (k === '?') openM('m-help');
});

/* Smart touch swipe (does not hijack form/scroll interactions) */
let touchStart = null;
stage.addEventListener('touchstart', e => {
  if (anyOpen() || e.touches.length !== 1) { touchStart = null; return; }
  if (e.target.closest('input, textarea, select, pre, .racik-out, .racik-form-card, button, a')) {
    touchStart = null;
    return;
  }
  touchStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });

stage.addEventListener('touchend', e => {
  if (!touchStart || !e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - touchStart.x;
  const dy = e.changedTouches[0].clientY - touchStart.y;
  touchStart = null;
  if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) {
    go(cur + (dx < 0 ? 1 : -1));
  }
}, { passive: true });

window.addEventListener('resize', fit);
window.addEventListener('orientationchange', () => setTimeout(fit, 120));
if (window.visualViewport) window.visualViewport.addEventListener('resize', fit);
window.addEventListener('hashchange', () => {
  const id = location.hash.replace('#s-', '');
  if (ids.includes(id) && id !== ids[cur]) go(id);
});

const ResizeObs = new ResizeObserver(fit);
ResizeObs.observe(vp);

buildSlidePicker();
fit();
const start = location.hash.replace('#s-', '');
slides[0].classList.add('active');
go(ids.includes(start) ? start : 0);
try {
  loadFormState();
  buildCpPrompt();
  buildRpmPrompt();
  buildMpiPrompt();
  syncFullState();
} catch (err) {
  console.error('Init form error:', err);
}
})();
