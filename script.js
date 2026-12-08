(() => {
const STORAGE_KEY = 'pid_ai_pengimbasan_v6_forms';

const NOTES = {
  "cover": "Sapa hangat bapak/ibu guru peserta dari jenjang SMA dan SMK. Perkenalkan diri sebagai Zakiatun Nufus, S.Kom. dari SMKN 1 Air Naningan. Sampaikan bahwa hari ini kita akan belajar memanfaatkan Perangkat Interaktif Digital (PID) bantuan negara bersama AI secara praktis.",
  "profil": "Perkenalkan diri dengan hangat dan rendah hati: Zakiatun Nufus, S.Kom., alumni S1 Ilmu Komputer UNILA (2016–2021), pernah mengabdi sebagai guru honor TKJ di SMKN 1 Kotaagung Barat sejak 2021, dan kini bertugas sebagai Guru PPPK Produktif RPL di SMKN 1 Air Naningan sejak 2024. Tekankan bahwa sesi ini adalah ruang berbagi sesama rekan guru.",
  "beranda": "Ini adalah peta navigasi materi. Bapak/ibu bisa mengklik kartu mana saja untuk melompat langsung ke sesi yang diinginkan, terutama saat sesi tanya jawab.",
  "alur": "Jelaskan alur lengkap hari ini dalam 5 langkah: (1) menyamakan pola pikir berteman dengan AI untuk PID, (2) membedah CP dari BSKAP menjadi materi kontekstual & TP sesuai kondisi sekolah, (3) menyusun RPM 1 TP, (4) membuat MPI berbasis web untuk layar PID, dan (5) mengunggah karya ke Drive serta mengisi RTL cetak.",
  "berteman": "Validasi kondisi peserta yang beragam: bagi yang baru kenal AI, tidak perlu takut karena cukup pakai bahasa sehari-hari. Bagi yang sudah mahir, AI menjadi akselerator untuk menyiapkan simulasi kejuruan SMK atau eksplorasi konsep SMA dengan jauh lebih cepat.",
  "pid": "Ajak guru merefleksikan penggunaan PID di sekolah masing-masing. Sayang sekali jika layar sentuh besar PID hanya dipakai menayangkan PPT statis. Dengan MPI buatan sendiri lewat AI, siswa bisa maju menyentuh layar, menggeser komponen, dan mendapat umpan balik instan.",
  "ekosistem": "Jelaskan bahwa ketiga AI (Gemini, ChatGPT, dan Claude) semuanya memiliki versi gratis yang sangat mumpuni. Gemini dan ChatGPT sangat luwes untuk membedah CP BSKAP, merumuskan materi kontekstual sesuai karakter siswa, dan menyusun RPM. Sementara untuk merender MPI berbasis web (HTML), peserta bisa memakai Claude (Artifacts), Gemini (Canvas), atau ChatGPT (Canvas).",
  "racik-cp": "Tahap 1: ajak peserta menyalin kutipan CP BSKAP, mengisi konteks sekolah serta data penyusun & Kepala Sekolah, lalu memilih format Word/PDF. Hasil akhirnya adalah Dokumen Utuh Analisis Materi Esensial, TP & ATP siap cetak — dari dokumen inilah guru memilih 1 TP untuk diolah pada tahap RPM berikutnya.",
  "racik-rpm": "Tahap 2: ambil 1 TP dari Dokumen Analisis CP/TP/ATP tadi dan tempel di sini! Data sekolah, penyusun, dan Kepala Sekolah otomatis sudah tersinkron. Hasil akhirnya adalah Dokumen Utuh RPM/Modul Ajar lengkap dengan LKPD & rubrik penilaian siap cetak (.docx/.pdf) yang akan menjadi dasar pembuatan MPI.",
  "racik-mpi": "Tahap 3: unggah/lampirkan file Dokumen RPM (.docx/.pdf) hasil Tahap 2 langsung ke chat Claude, Gemini, atau ChatGPT, lalu tempel prompt ini! AI akan membaca isi dokumen RPM tersebut dan membangun MPI berbasis HTML yang 100% selaras dengan TP, materi, aktivitas PID, dan asesmen di dalam RPM.",
  "demo-uji": "Ajak peserta menguji langsung MPI mereka seolah-olah menjadi murid yang menyentuh layar PID. Jika huruf kurang besar atau tombol terlalu rapat, gunakan tombol Salin Prompt Revisi PID untuk memperbaikinya dalam sekali pesan.",
  "unggah-rtl": "Arahkan peserta memindai QR Code atau membuka tautan Google Drive untuk mengunggah file RPM dan MPI hasil karya hari ini. Bagikan lembar Form RTL cetak untuk diisi tulis tangan dan ditandatangani sebagai komitmen implementasi di sekolah masing-masing.",
  "penutup": "Ucapkan terima kasih dan buka sesi diskusi/foto bersama. Ingatkan kontak IG @za.kiatun dan WA 0812-7379-0050 jika bapak/ibu guru ingin berdiskusi lanjutan setelah pengimbasan."
};

const vp = document.getElementById('viewport');
const stage = document.getElementById('stage');
const slides = [...stage.children];
const ids = slides.map(s => s.id);
let cur = 0;

const titleOf = s => {
  if (s.id === 'cover') return 'Sampul';
  if (s.id === 'penutup') return 'Terima Kasih';
  const h = s.querySelector('h2');
  if (h) return h.textContent.trim();
  const eb = s.querySelector('.eyebrow');
  return eb ? eb.textContent.trim() : s.id;
};

const eyebrowOf = s => {
  if (s.id === 'cover') return 'Pembuka';
  if (s.id === 'penutup') return 'Penutup';
  const eb = s.querySelector('.eyebrow');
  return eb ? eb.textContent.trim() : '';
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
      `<span class="sp-meta"><span class="sp-eb">${eb}</span><span class="sp-t">${title}</span></span>`;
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

  document.getElementById('i-title').textContent = titleOf(s);
  document.getElementById('i-num').textContent = `Slide ${cur + 1} dari ${slides.length}`;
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
  'cp-jenjang': 'SMK Kelas X (Fase E)',
  'cp-mapel': 'Rekayasa Perangkat Lunak / Informatika',
  'cp-teks': 'Pada akhir fase E, peserta didik mampu memahami konsep pemrograman terstruktur dan menerapkan algoritma dasar untuk menyelesaikan permasalahan kontekstual.',
  'cp-konteks': 'Sekolah di daerah perkebunan/pertanian Tanggamus, sebagian besar siswa mengakses internet lewat HP, tingkat literasi/numerasi beragam, dan menyukai studi kasus nyata di sekitar mereka.',
  'cp-jumlah': '1 Tujuan Pembelajaran (TP) utama beserta posisinya dalam Alur Tujuan Pembelajaran (ATP) siap pakai untuk 1 pertemuan/RPM',
  'cp-fokus': 'mengaitkan materi dengan potensi daerah, kearifan lokal, dan dunia kerja/industri sekitar',
  'cp-file': 'dokumen Microsoft Word (.docx) utuh siap unduh, siap edit, dan siap cetak',
  'cp-sekolah': '',
  'cp-penulis': '',
  'cp-ks': ''
};

const RPM_DEF = {
  'rpm-jenjang': 'SMK Kelas X (Fase E)',
  'rpm-mapel': 'Rekayasa Perangkat Lunak / Informatika',
  'rpm-tp': 'Peserta didik mampu menganalisis struktur jaringan lokal dan menerapkan konfigurasi dasar dengan tepat.',
  'rpm-waktu': '2 JP (2 x 45 menit)',
  'rpm-model': 'Pembelajaran Mendalam (Deep Learning: Berkesadaran, Bermakna, Menggembirakan)',
  'rpm-file': 'dokumen Microsoft Word (.docx) utuh siap unduh, siap edit, dan siap cetak',
  'rpm-sekolah': '',
  'rpm-penulis': '',
  'rpm-ks': ''
};

const MPI_DEF = {
  'mpi-ai': 'Claude (buat dalam bentuk Artifact HTML tunggal)',
  'mpi-bentuk': 'simulasi interaktif & seret-lepas (drag-and-drop / tap-to-place)',
  'mpi-sumber': 'lampir',
  'mpi-rpm-ref': 'RPM SMK Kelas X (Fase E) · Rekayasa Perangkat Lunak / Informatika — TP: Peserta didik mampu menganalisis struktur jaringan lokal dan menerapkan konfigurasi dasar dengan tepat. Model PBL (2 JP): eksplorasi konsep di PID, praktik kelompok menyentuh layar menyusun skema LAN & IP, lalu kuis formatif dan LKPD.',
  'mpi-tema': 'Nuansa modern kontras tinggi, mengacu tepat pada langkah RPM & LKPD, tombol besar ramah layar sentuh PID'
};

const ALL_FIELD_IDS = [...Object.keys(CP_DEF), ...Object.keys(RPM_DEF), ...Object.keys(MPI_DEF)];

function saveFormState() {
  try {
    const fields = {};
    ALL_FIELD_IDS.forEach(id => {
      const el = document.getElementById(id);
      if (el) fields[id] = el.value;
    });
    const checks = {
      rpmpid: [...document.querySelectorAll('input[name="rpmpid"]')].map(c => c.checked),
      mpifit: [...document.querySelectorAll('input[name="mpifit"]')].map(c => c.checked)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ fields, checks }));
  } catch (e) {}
}

function loadFormState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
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
    if (data.checks) {
      if (Array.isArray(data.checks.rpmpid)) {
        document.querySelectorAll('input[name="rpmpid"]').forEach((c, idx) => {
          if (typeof data.checks.rpmpid[idx] === 'boolean') c.checked = data.checks.rpmpid[idx];
        });
      }
      if (Array.isArray(data.checks.mpifit)) {
        document.querySelectorAll('input[name="mpifit"]').forEach((c, idx) => {
          if (typeof data.checks.mpifit[idx] === 'boolean') c.checked = data.checks.mpifit[idx];
        });
      }
    }
  } catch (e) {}
}

/* ---------- Standar Format Dokumen Word / PDF Utuh Siap Cetak (Clean, Stylish & Ink-Friendly) ---------- */
function buildDocFormatSpec(fileFormat, docName, meta) {
  const sekolah = meta.sekolah || '[Nama Satuan Pendidikan]';
  const penulis = meta.penulis || '[Nama Guru Penyusun & NIP/NUPTK]';
  const ks = meta.ks || '[Nama Kepala Sekolah & NIP]';

  return (
    `PENTING — FORMAT KELUARAN DOKUMEN UTUH SIAP CETAK:\n` +
    `Jangan hanya menuliskan ringkasan atau isi di kolom chat! Langsung buatkan dan hasilkan tautan unduhan berupa ${fileFormat} sebagai "${docName}" yang UTUH, LENGKAP, dan LANGSUNG SIAP DICETAK guru (atau ekspor lewat fitur Canvas/Code Execution) dengan ketentuan wajib berikut:\n` +
    `- Kertas & Orientasi: Ukuran A4 Portrait dengan margin standar rapi (2,5 cm di semua sisi).\n` +
    `- Tipografi: Gunakan font formal standar dokumen sekolah yaitu Times New Roman, ukuran teks isi 12 pt (12px standar dokumen), dan judul/subjudul 14 pt tebal dengan spasi rapi (1,15–1,5).\n` +
    `- Desain Stylish, Clean & Ink-Friendly: Tetap hemat tinta cetak namun tampil elegan dan modern — dominan latar putih bersih dengan teks hitam pekat, garis aksen tipis/ganda di bawah judul & subbab, shading header tabel sangat lembut/tipis (abu-abu atau biru muda 5–10%), garis batas tabel halus, serta ruang kosong (whitespace) yang lega. Hindari blok latar warna gelap penuh agar tetap hemat tinta dan estetik saat dicetak hitam-putih maupun warna.\n` +
    `- Kebersihan & Kerapian File (WAJIB): File harus 100% rapi siap cetak tanpa ada satu pun tag HTML (<br>, <b>, <p>, <ul>, dll.) atau tanda Markdown mentah (**, ###, ---) yang nyangkut di dalam paragraf maupun sel tabel! Gunakan format asli dokumen (tebal/miring, daftar bernomor/poin, baris baru/paragraf, dan tabel native), jaga agar tabel dan blok tanda tangan tidak terpotong canggung antarhalaman.\n` +
    `- Info Penyusun (Bagian Awal): Sertakan tabel identitas dokumen & penyusun yang rapi berisi Satuan Pendidikan: ${sekolah}, Guru Penyusun: ${penulis}, Mata Pelajaran, Jenjang/Fase, dan Tahun Pelajaran.\n` +
    `- Blok Pengesahan / TTD (Bagian Akhir): Wajib sertakan blok tanda tangan 2 kolom yang sejajar — sisi kiri "Mengetahui, Kepala Sekolah" (ruang TTD, ${ks}) dan sisi kanan "[Tempat, Tanggal]" + "Guru Mata Pelajaran / Penyusun" (ruang TTD, ${penulis}).`
  );
}

/* Sinkronkan otomatis data Sekolah, Penyusun & Kepala Sekolah antar Slide CP dan RPM */
document.querySelectorAll('[data-sync]').forEach(el => {
  el.addEventListener('input', () => {
    const key = el.dataset.sync;
    document.querySelectorAll(`[data-sync="${key}"]`).forEach(other => {
      if (other !== el) other.value = el.value;
    });
    buildCpPrompt();
    buildRpmPrompt();
    saveFormState();
  });
});

/* ---------- Racik Prompt CP BSKAP -> Dokumen Analisis Materi Esensial, TP & ATP ---------- */
function buildCpPrompt() {
  const g = id => document.getElementById(id).value.trim();
  const formatInstruksi = buildDocFormatSpec(g('cp-file'), 'Dokumen Analisis Materi Esensial, TP, dan ATP', {
    sekolah: g('cp-sekolah'),
    penulis: g('cp-penulis'),
    ks: g('cp-ks')
  });

  document.getElementById('cp-out').textContent =
    `Berperanlah sebagai pengembang kurikulum dan guru profesional jenjang ${g('cp-jenjang')}.\n` +
    `Gunakan acuan resmi Capaian Pembelajaran (CP) Keputusan Kepala BSKAP No. 046 Tahun 2025 pada tautan berikut: https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf\n` +
    `Susunkan DOKUMEN UTUH SIAP CETAK "Analisis Materi Esensial, Tujuan Pembelajaran (TP), dan Alur Tujuan Pembelajaran (ATP)" yang selaras dengan kondisi nyata sekolah kami:\n` +
    `- Mata Pelajaran / Konsentrasi: ${g('cp-mapel') || '[Mata Pelajaran]'}\n` +
    `- Kutipan / Elemen CP BSKAP: "${g('cp-teks') || '[Tempel kutipan CP dari dokumen KepKa BSKAP 046/2025]'}"\n` +
    `- Latar Belakang Siswa & Kondisi Sekolah: ${g('cp-konteks') || '[Tuliskan kondisi siswa/daerah sekolah]'}\n` +
    `- Fokus Kontekstualisasi: ${g('cp-fokus')}\n\n` +
    `Komponen wajib di dalam dokumen utuh ini:\n` +
    `1. Identitas dokumen & pemetaan kompetensi inti serta Materi Esensial (konsep utama yang wajib dikuasai siswa) berdasarkan KepKa BSKAP No. 046 Tahun 2025.\n` +
    `2. Analisis materi kontekstual, kearifan lokal, dan contoh studi kasus nyata yang dekat dengan latar belakang siswa kami.\n` +
    `3. Rumusan ${g('cp-jumlah')} yang spesifik, operasional, terukur (memuat kompetensi + lingkup materi), serta diberi Kode TP yang jelas agar guru dapat langsung memilih dan menyalin 1 TP dari dokumen ini untuk menyusun Rencana Pembelajaran Mendalam (RPM) pada tahap berikutnya.\n` +
    `4. Tabel Alur Tujuan Pembelajaran (ATP) lengkap & berurutan dari mudah ke kompleks (memuat Kode TP, Rumusan TP, Materi Esensial Kontekstual, Perkiraan Alokasi Waktu/JP, dan Ide Aktivitas PID).\n\n` +
    formatInstruksi;
}

document.getElementById('cp-form').addEventListener('input', () => { buildCpPrompt(); saveFormState(); });
document.getElementById('cp-form').addEventListener('change', () => { buildCpPrompt(); saveFormState(); });
document.getElementById('cp-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('cp-reset').addEventListener('click', () => {
  for (const k in CP_DEF) {
    if (!['cp-sekolah', 'cp-penulis', 'cp-ks'].includes(k)) {
      document.getElementById(k).value = CP_DEF[k];
    }
  }
  buildCpPrompt();
  saveFormState();
  toast('Isian Analisis CP → TP/ATP dikembalikan ke contoh awal (data penyusun & KS tetap disimpan)');
});
document.getElementById('cp-to-rpm').addEventListener('click', () => {
  document.getElementById('rpm-jenjang').value = document.getElementById('cp-jenjang').value;
  document.getElementById('rpm-mapel').value = document.getElementById('cp-mapel').value;
  buildRpmPrompt();
  saveFormState();
  go('racik-rpm');
  toast('Jenjang & Mapel diteruskan ke form RPM — silakan tempel 1 TP hasil AI');
});

/* ---------- Racik Prompt RPM ---------- */
function buildRpmPrompt() {
  const g = id => document.getElementById(id).value.trim();
  const pids = [...document.querySelectorAll('input[name="rpmpid"]:checked')].map(c => c.value);
  const pidTxt = pids.length ? pids.join(', ') : 'pemanfaatan layar interaktif digital di kelas';
  const formatInstruksi = buildDocFormatSpec(g('rpm-file'), 'Rencana Pembelajaran Mendalam (RPM) / Modul Ajar', {
    sekolah: g('rpm-sekolah'),
    penulis: g('rpm-penulis'),
    ks: g('rpm-ks')
  });

  document.getElementById('rpm-out').textContent =
    `Berperanlah sebagai ahli perancang kurikulum dan perangkat pembelajaran untuk ${g('rpm-jenjang')} mengacu pada KepKa BSKAP No. 046 Tahun 2025 (https://bpmpbabel.kemendikdasmen.go.id/PPID/wp-content/uploads/2025/07/KepKaBSKAP-046_2025-ttg-CP.pdf).\n` +
    `Susunkan DOKUMEN UTUH SIAP CETAK "Rencana Pembelajaran Mendalam (RPM) / Modul Ajar" lengkap berdasarkan 1 Tujuan Pembelajaran (TP) hasil analisis CP/TP/ATP berikut:\n` +
    `- Mata Pelajaran: ${g('rpm-mapel') || '[Mata Pelajaran]'}\n` +
    `- Tujuan Pembelajaran (1 TP Pilihan): ${g('rpm-tp') || '[Tempel 1 TP dari Dokumen Analisis CP/TP/ATP]'}\n` +
    `- Alokasi Waktu: ${g('rpm-waktu') || '2 JP'}\n` +
    `- Pendekatan/Model: ${g('rpm-model')}\n` +
    `- Pemanfaatan Perangkat Interaktif Digital (PID): ${pidTxt}\n\n` +
    `Komponen wajib di dalam dokumen utuh ini (tulis lengkap, bukan kerangka/ringkasan):\n` +
    `1. Identitas modul & penyusun, Dimensi Profil Lulusan, pemahaman bermakna, pertanyaan pemantik, dan ringkasan materi ajar esensial yang kontekstual.\n` +
    `2. Langkah pembelajaran rinci (Pendahuluan, Kegiatan Inti, Penutup & Refleksi) beserta skenario konkret aktivitas siswa menyentuh dan berinteraksi langsung dengan Media Pembelajaran Interaktif (MPI) di layar PID.\n` +
    `3. Asesmen formatif lengkap (butir soal + kunci jawaban/pembahasan), rubrik penilaian berbentuk tabel rapi, dan Lembar Kerja Peserta Didik (LKPD) utuh siap cetak untuk jenjang ${g('rpm-jenjang')}.\n` +
    `4. Pastikan materi inti, skenario aktivitas PID, dan soal formatif tertulis jelas dan konsisten karena dokumen RPM utuh ini akan langsung diolah menjadi Media Pembelajaran Interaktif (MPI) berbasis web pada tahap berikutnya.\n\n` +
    formatInstruksi;
}

document.getElementById('rpm-form').addEventListener('input', () => { buildRpmPrompt(); saveFormState(); });
document.getElementById('rpm-form').addEventListener('change', () => { buildRpmPrompt(); saveFormState(); });
document.getElementById('rpm-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('rpm-reset').addEventListener('click', () => {
  for (const k in RPM_DEF) {
    if (!['rpm-sekolah', 'rpm-penulis', 'rpm-ks'].includes(k)) {
      document.getElementById(k).value = RPM_DEF[k];
    }
  }
  document.querySelectorAll('input[name="rpmpid"]').forEach(c => { c.checked = true; });
  buildRpmPrompt();
  saveFormState();
  toast('Isian RPM dikembalikan ke contoh awal (data penyusun & KS tetap disimpan)');
});
document.getElementById('rpm-to-mpi').addEventListener('click', () => {
  const g = id => document.getElementById(id).value.trim();
  const pids = [...document.querySelectorAll('input[name="rpmpid"]:checked')].map(c => c.value);
  const pidTxt = pids.length ? pids.join(', ') : 'aktivitas interaktif di layar PID';
  const idParts = [g('rpm-sekolah'), g('rpm-penulis')].filter(Boolean).join(' · ');
  const idPrefix = idParts ? `${idParts} | ` : '';
  document.getElementById('mpi-rpm-ref').value =
    `${idPrefix}RPM ${g('rpm-jenjang')} · ${g('rpm-mapel') || '[Mata Pelajaran]'} — TP: ${g('rpm-tp') || '[1 TP]'}. ` +
    `Pendekatan ${g('rpm-model')} (${g('rpm-waktu') || '2 JP'}): ${pidTxt}, dilengkapi asesmen formatif dan LKPD.`;
  buildMpiPrompt();
  saveFormState();
  go('racik-mpi');
  toast('Ringkasan RPM diteruskan ke MPI — unggah file RPM Anda di chat AI agar 100% selaras');
});

/* ---------- Racik Prompt MPI ---------- */
function buildMpiPrompt() {
  const g = id => document.getElementById(id).value.trim();
  const fits = [...document.querySelectorAll('input[name="mpifit"]:checked')].map(c => c.value);
  const fitTxt = fits.length ? fits.join('; ') : 'umpan balik langsung dan tombol navigasi jelas';
  const sumber = g('mpi-sumber');
  const rpmRef = g('mpi-rpm-ref');
  const sumberInstruksi = sumber === 'lampir'
    ? `Saya melampirkan file DOKUMEN RPM (.docx / .pdf) hasil penyusunan pada tahap sebelumnya pada pesan ini.\n` +
      `Baca seluruh isi dokumen RPM terlampir secara teliti, lalu olah menjadi Media Pembelajaran Interaktif (MPI) untuk digunakan guru dan siswa di kelas yang 100% SESUAI dengan isi RPM tersebut.` +
      (rpmRef ? `\n\nCatatan ringkasan / penekanan dari RPM:\n"""\n${rpmRef}\n"""` : '')
    : `Olah isi Rencana Pembelajaran Mendalam (RPM) berikut menjadi Media Pembelajaran Interaktif (MPI) untuk kelas yang 100% SESUAI dengan isi RPM tersebut:\n"""\n${rpmRef || '[Tempel isi lengkap/ringkasan RPM: identitas, 1 TP, materi inti, skenario aktivitas PID, asesmen formatif & LKPD]'}\n"""`;

  document.getElementById('mpi-out').textContent =
    `Kamu adalah pengembang Media Pembelajaran Interaktif (MPI) berbasis web dan desainer UI/UX pendidikan.\n` +
    `${sumberInstruksi}\n\n` +
    `- Target keluaran: ${g('mpi-ai')}.\n` +
    `- Bentuk Aktivitas Utama di PID: ${g('mpi-bentuk')}.\n` +
    `- Arahan Visual & Keselarasan RPM: ${g('mpi-tema') || 'selaras dengan langkah RPM dan nyaman dibaca di layar PID'}.\n` +
    `- Fitur Wajib PID: ${fitTxt}.\n\n` +
    `Struktur & Keselarasan Wajib dengan Isi Dokumen RPM:\n` +
    `1. Layar Sampul / Mulai: Tampilkan judul materi, Mapel, Jenjang/Fase, Satuan Pendidikan, dan Nama Guru Penyusun persis seperti identitas di dokumen RPM.\n` +
    `2. Layar Tujuan, Pemantik & Materi Inti: Tampilkan 1 TP, pertanyaan pemantik, dan poin materi esensial kontekstual yang bersumber langsung dari RPM (jangan melebar keluar dari TP/RPM).\n` +
    `3. Layar Aktivitas Interaktif PID: Wujudkan langkah kegiatan inti PID dan aktivitas LKPD pada RPM menjadi simulasi/tantangan layar sentuh nyata yang melibatkan siswa maju ke depan kelas.\n` +
    `4. Layar Asesmen / Kuis Formatif: Ambil soal, kunci jawaban, dan pembahasan/umpan balik instan langsung dari asesmen formatif pada dokumen RPM.\n` +
    `5. Layar Skor & Refleksi Akhir: Tampilkan rekap skor dan pertanyaan refleksi penutup sesuai bagian Penutup di RPM.\n\n` +
    `Ketentuan Teknis:\n` +
    `- Rasio layar 16:9 proporsional tanpa scroll berlebih di PID / Laptop, serta tetap responsif di layar HP.\n` +
    `- Gunakan bahasa Indonesia yang jelas, ramah layar sentuh, dan berjalan 100% mandiri dalam 1 berkas HTML offline (tanpa login, tanpa error JavaScript, dan tanpa menyimpan data pribadi siswa).`;
}

document.getElementById('mpi-form').addEventListener('input', () => { buildMpiPrompt(); saveFormState(); });
document.getElementById('mpi-form').addEventListener('change', () => { buildMpiPrompt(); saveFormState(); });
document.getElementById('mpi-form').addEventListener('submit', e => e.preventDefault());
document.getElementById('mpi-reset').addEventListener('click', () => {
  for (const k in MPI_DEF) document.getElementById(k).value = MPI_DEF[k];
  document.querySelectorAll('input[name="mpifit"]').forEach(c => { c.checked = true; });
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
  const t = e.target.closest('[data-go],[data-copy-el],[data-open],[data-close]');
  if (!t) {
    if (e.target.classList.contains('modal')) closeM();
    return;
  }
  if (t.dataset.go) {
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
  if (e.target.closest('input, textarea, select, pre, .racik-out, button, a')) {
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
loadFormState();
buildCpPrompt();
buildRpmPrompt();
buildMpiPrompt();
syncFullState();
fit();
const start = location.hash.replace('#s-', '');
slides[0].classList.add('active');
go(ids.includes(start) ? start : 0);
})();
