export interface StudySession {
  id: string;
  order: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  summary: string;
  activities: string[];
  deliverable: string;
  tips: string;
}

export const DAILY_STUDY_SESSIONS: StudySession[] = [
  {
    id: 'sesi-1',
    order: 'Sesi 1',
    title: 'Teori dan Konsep',
    subtitle: 'Membaca dokumentasi, memahami konsep dan arsitektur',
    durationMinutes: 60,
    summary:
      'Bangun pemahaman mental model sebelum menyentuh kode. Fokus pada mengapa sebuah teknologi dirancang demikian, cara kerja memori/disk, serta arsitektur aliran datanya.',
    activities: [
      'Baca dokumentasi resmi (Python Docs, R CRAN Manuals, Apache Hadoop/Spark Docs) selama 35 menit.',
      'Gambar diagram alur arsitektur sederhana di buku catatan atau Excalidraw (input -> transformasi -> storage).',
      'Catat 3–5 istilah kunci beserta batasan sistem (mis. memory overhead, block size HDFS, atau lazy evaluation Spark).',
    ],
    deliverable: 'Ringkasan konsep 1 halaman dalam format Markdown di folder /notes.',
    tips: 'Hindari menonton video tutorial berjam-jam tanpa mencatat. Dokumentasi resmi selalu menjadi sumber kebenaran utama seorang Data Engineer profesional.',
  },
  {
    id: 'sesi-2',
    order: 'Sesi 2',
    title: 'Coding dan Praktik',
    subtitle: 'Menulis kode sendiri, menjalankan program dan memperbaiki error',
    durationMinutes: 75,
    summary:
      'Terapkan konsep dari Sesi 1 langsung di VS Code atau terminal WSL2 Windows 11. Jangan copy-paste; ketik ulang struktur kode, jalankan dengan data uji, dan baca pesan error secara teliti.',
    activities: [
      'Tulis skrip Python, R, SQL, atau konfigurasi cluster dari nol tanpa melihat solusi terlebih dahulu.',
      'Jalankan skrip pada terminal menggunakan data sampel nyata dan ukur waktu eksekusinya.',
      'Lakukan debugging sistematis: baca traceback dari baris paling bawah, gunakan logging atau print inspeksi tipe data.',
    ],
    deliverable: 'Program berjalan bersih tanpa exception pada dataset uji lokal.',
    tips: 'Saat menemui error, biasakan membaca pesan error lengkap terlebih dahulu sebelum mencari di dokumentasi atau forum.',
  },
  {
    id: 'sesi-3',
    order: 'Sesi 3',
    title: 'Latihan dan Dokumentasi',
    subtitle: 'Mengerjakan tantangan, membuat catatan, Git commit dan evaluasi',
    durationMinutes: 45,
    summary:
      'Kunci retensi jangka panjang adalah menguji diri sendiri pada kasus tepi (edge cases), merapikan repositori Git dengan pesan commit yang jelas, dan mengevaluasi progres harian.',
    activities: [
      'Kerjakan tantangan variasi (mis. uji skrip dengan file CSV kosong, karakter UTF-8 rusak, atau 10.000 baris acak).',
      'Rapikan kode (type hints, docstring, hapus kode mati) dan tulis README singkat cara menjalankan program.',
      'Lakukan git add, git commit dengan standar konvensional (feat/fix/docs), lalu catat evaluasi harian.',
    ],
    deliverable: 'Minimal 1 Git commit terverifikasi dan log evaluasi 3 baris.',
    tips: 'Gunakan format commit konsisten seperti: feat(bulan-1): tambah validasi nilai negatif pada parser CSV.',
  },
];

export const GIT_COMMIT_TEMPLATE = `git status
git add .
git commit -m "feat(bulan-01): selesaikan modul pembersihan data CSV"
git log -n 3 --oneline`;

export const DAILY_EVALUATION_QUESTIONS = [
  'Konsep arsitektur apa yang baru saya pahami hari ini dan mengapa itu penting di skala produksi?',
  'Error apa yang paling sulit saya temui di Sesi 2, dan bagaimana cara saya melacak akar masalahnya?',
  'Apakah kode hari ini sudah memiliki penanganan kasus tepi (file kosong, nilai null, tipe data salah)?',
];
