import type { Content } from './types';

export type Lang = 'id' | 'en';

export const isLang = (v: unknown): v is Lang => v === 'id' || v === 'en';

// Awalan alamat: bahasa Indonesia di akar ("/"), bahasa Inggris di "/en".
export const homePath = (lang: Lang) => (lang === 'en' ? '/en' : '/');
export const projectPath = (lang: Lang, slug: string) => (lang === 'en' ? `/en/projects/${slug}` : `/projects/${slug}`);
export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'id' : 'en');

const id = {
  htmlLang: 'id',
  ogLocale: 'id_ID',
  skip: 'Lewati ke konten',
  navLabel: 'Navigasi utama',
  menuOpen: 'Buka menu',
  menuClose: 'Tutup menu',
  themeToggle: 'Tema gelap',
  langLabel: 'Bahasa',
  langSwitchTo: 'Ganti bahasa ke Bahasa Indonesia',
  openToWork: 'Terbuka untuk magang & pekerjaan',
  hello: 'Halo, dunia. Saya',
  viewProjects: 'Lihat project',
  downloadCv: 'Unduh CV',
  photoOf: (n: string) => `Foto ${n}`,
  skills: 'Keahlian',
  interests: 'Minat',
  emptyEducation: 'Belum ada data pendidikan.',
  emptyExperience: 'Belum ada data pengalaman.',
  emptyProjects: 'Belum ada project.',
  emptyCertificates: 'Belum ada sertifikat.',
  viewProof: 'Lihat bukti →',
  all: 'Semua',
  filterLabel: 'Filter project',
  viewDetail: 'Lihat detail →',
  liveDemo: 'Live demo ↗',
  source: 'Source ↗',
  resumeTitle: 'CV terbaru, siap dibawa melamar.',
  resumeText: 'Format PDF. Ringkasan pendidikan, pengalaman, keahlian, dan project dalam satu dokumen.',
  downloadCvPdf: 'Unduh CV (PDF)',
  resumeEmpty: 'CV akan segera tersedia. Sementara itu, silakan hubungi lewat form kontak di bawah.',
  contactLead: 'Tertarik bekerja sama, atau ada lowongan magang? Kirim pesan, saya akan membalas secepatnya.',
  chatWhatsapp: 'Chat via WhatsApp',
  waText: (n: string) => `Halo ${n}, saya melihat portofolio kamu dan ingin berdiskusi.`,
  copyEmail: 'Salin email',
  copied: 'Email tersalin!',
  copyFailed: 'Gagal menyalin. Salin manual ya.',
  formTitle: 'Kirim pesan',
  formName: 'Nama',
  formNamePh: 'Nama kamu',
  formEmail: 'Email',
  formMessage: 'Pesan',
  formMessagePh: 'Tulis pesan kamu',
  sending: 'Mengirim…',
  thanks: 'Terima kasih!',
  thanksText: 'Pesan kamu sudah terkirim. Saya akan membalas lewat email secepatnya.',
  rights: (y: number, n: string) => `© ${y} ${n}. Semua hak dilindungi.`,
  toTop: 'Kembali ke atas ↑',
  // halaman detail project
  allProjects: 'Semua project',
  toHome: 'Ke beranda',
  role: 'Peran',
  year: 'Tahun',
  category: 'Kategori',
  tech: 'Teknologi',
  sourceCode: 'Source code ↗',
  prev: '← Sebelumnya',
  next: 'Berikutnya →',
  moreProjects: 'Project lainnya',
  projectInfo: 'Informasi project',
  imageOf: (t: string) => `Tampilan ${t}`,
  ctaTitle: 'Tertarik bekerja sama?',
  ctaText: 'Ceritakan kebutuhanmu, aku senang berdiskusi.',
  ctaBtn: 'Hubungi aku',
  projectNotFound: 'Project tidak ditemukan',
  projectFallbackDesc: (cat: string, n: string) => `Project ${cat} oleh ${n}.`,
  // 404 & error
  nfTitle: 'Halaman tidak ditemukan',
  nfText: 'Alamat yang kamu buka tidak ada atau sudah dipindahkan.',
  nfCmd: 'bash: cd: halaman tidak ditemukan (404)',
  nfHome: 'Kembali ke beranda',
  errTitle: 'Terjadi kesalahan',
  errText: 'Maaf, ada yang tidak beres di sisi kami. Coba muat ulang halaman ini.',
  errCmd: 'Error: sesuatu tidak berjalan semestinya',
  retry: 'Coba lagi',
  // pesan error form kontak (dipakai server)
  errTooFast: 'Terlalu cepat. Coba kirim lagi sebentar lagi.',
  errRequired: 'Semua kolom wajib diisi.',
  errName: 'Nama terlalu panjang (maks 120 karakter).',
  errEmail: 'Format email tidak valid.',
  errMessage: 'Pesan terlalu panjang (maks 4000 karakter).',
  errNoDb: 'Database belum dikonfigurasi.',
  errRateEmail: 'Kamu baru saja mengirim beberapa pesan. Coba lagi dalam 10 menit.',
  errRateGlobal: 'Form sedang menerima terlalu banyak pesan. Coba lagi nanti, atau hubungi lewat email.',
  errDuplicate: 'Pesan yang sama sudah terkirim sebelumnya.',
  errGeneric: 'Pesan gagal dikirim. Coba lagi nanti.',
};

type Dict = typeof id;

const en: Dict = {
  htmlLang: 'en',
  ogLocale: 'en_US',
  skip: 'Skip to content',
  navLabel: 'Main navigation',
  menuOpen: 'Open menu',
  menuClose: 'Close menu',
  themeToggle: 'Dark theme',
  langLabel: 'Language',
  langSwitchTo: 'Switch language to English',
  openToWork: 'Open to internships & work',
  hello: 'Hello, world. I am',
  viewProjects: 'View projects',
  downloadCv: 'Download CV',
  photoOf: (n) => `Photo of ${n}`,
  skills: 'Skills',
  interests: 'Interests',
  emptyEducation: 'No education entries yet.',
  emptyExperience: 'No experience entries yet.',
  emptyProjects: 'No projects yet.',
  emptyCertificates: 'No certificates yet.',
  viewProof: 'View proof →',
  all: 'All',
  filterLabel: 'Filter projects',
  viewDetail: 'View details →',
  liveDemo: 'Live demo ↗',
  source: 'Source ↗',
  resumeTitle: 'Up-to-date CV, ready to apply with.',
  resumeText: 'PDF format. A summary of education, experience, skills, and projects in one document.',
  downloadCvPdf: 'Download CV (PDF)',
  resumeEmpty: 'My CV will be available soon. In the meantime, feel free to reach out through the contact form below.',
  contactLead: 'Interested in working together, or have an internship opening? Send a message and I will reply as soon as I can.',
  chatWhatsapp: 'Chat on WhatsApp',
  waText: (n) => `Hi ${n}, I saw your portfolio and would like to talk.`,
  copyEmail: 'Copy email',
  copied: 'Email copied!',
  copyFailed: 'Could not copy. Please copy it manually.',
  formTitle: 'Send a message',
  formName: 'Name',
  formNamePh: 'Your name',
  formEmail: 'Email',
  formMessage: 'Message',
  formMessagePh: 'Write your message',
  sending: 'Sending…',
  thanks: 'Thank you!',
  thanksText: 'Your message has been sent. I will reply by email as soon as possible.',
  rights: (y, n) => `© ${y} ${n}. All rights reserved.`,
  toTop: 'Back to top ↑',
  allProjects: 'All projects',
  toHome: 'Go to home',
  role: 'Role',
  year: 'Year',
  category: 'Category',
  tech: 'Technologies',
  sourceCode: 'Source code ↗',
  prev: '← Previous',
  next: 'Next →',
  moreProjects: 'More projects',
  projectInfo: 'Project information',
  imageOf: (t) => `Screenshot of ${t}`,
  ctaTitle: 'Interested in working together?',
  ctaText: 'Tell me what you need. I would love to talk.',
  ctaBtn: 'Get in touch',
  projectNotFound: 'Project not found',
  projectFallbackDesc: (cat, n) => `${cat} project by ${n}.`,
  nfTitle: 'Page not found',
  nfText: 'The address you opened does not exist or has been moved.',
  nfCmd: 'bash: cd: page not found (404)',
  nfHome: 'Back to home',
  errTitle: 'Something went wrong',
  errText: 'Sorry, something is not right on our side. Please reload this page.',
  errCmd: 'Error: something did not work as expected',
  retry: 'Try again',
  errTooFast: 'Too fast. Please try sending again in a moment.',
  errRequired: 'All fields are required.',
  errName: 'Name is too long (max 120 characters).',
  errEmail: 'Invalid email format.',
  errMessage: 'Message is too long (max 4000 characters).',
  errNoDb: 'The database is not configured.',
  errRateEmail: 'You have just sent several messages. Please try again in 10 minutes.',
  errRateGlobal: 'The form is receiving too many messages. Please try again later, or reach out by email.',
  errDuplicate: 'This exact message was already sent.',
  errGeneric: 'The message could not be sent. Please try again later.',
};

export const dict: Record<Lang, Dict> = { id, en };
export type { Dict };

// ---------------------------------------------------------------------------
// Pelokalan konten dari database.
// ---------------------------------------------------------------------------

// Pakai teks bahasa Inggris bila diisi; bila kosong, jatuh kembali ke teks Indonesia.
const pick = (en: string | null | undefined, id: string) => (en && en.trim() ? en : id);

// Pilihan di dashboard (bahasa Indonesia) → label bahasa Inggris.
const CATEGORY_EN: Record<string, string> = { Lainnya: 'Other' };
const KIND_EN: Record<string, string> = { Magang: 'Internship', Pekerjaan: 'Job' };

const MONTHS_EN: Record<string, string> = {
  januari: 'January', februari: 'February', maret: 'March', mei: 'May', juni: 'June', juli: 'July',
  agustus: 'August', agu: 'Aug', agt: 'Aug', okt: 'Oct', oktober: 'October', des: 'Dec', desember: 'December',
  sekarang: 'Present',
};

// "Agu 2025", "2026 / Sekarang" → "Aug 2025", "2026 / Present". Kata lain dibiarkan.
export function dateEn(text: string): string {
  return text.replace(/[A-Za-z]+/g, (w) => {
    const hit = MONTHS_EN[w.toLowerCase()];
    if (!hit) return w;
    return w[0] === w[0].toLowerCase() && w[0] !== w[0].toUpperCase() ? hit.toLowerCase() : hit;
  });
}

export function localizeContent(c: Content, lang: Lang): Content {
  if (lang === 'id') return c;
  const p = c.profile;
  return {
    profile: {
      ...p,
      profession: pick(p.profession_en, p.profession),
      tagline: pick(p.tagline_en, p.tagline),
      summary: pick(p.summary_en, p.summary),
      bio_title: pick(p.bio_title_en, p.bio_title),
      bio: pick(p.bio_en, p.bio),
      interests: p.interests_en && p.interests_en.length > 0 ? p.interests_en : p.interests,
    },
    education: c.education.map((e) => ({
      ...e,
      major: pick(e.major_en, e.major),
      description: pick(e.description_en, e.description),
      start_year: dateEn(e.start_year),
      end_year: dateEn(e.end_year),
    })),
    experience: c.experience.map((x) => ({
      ...x,
      position: pick(x.position_en, x.position),
      responsibilities: pick(x.responsibilities_en, x.responsibilities),
      kind: KIND_EN[x.kind] ?? x.kind,
      start_date: dateEn(x.start_date),
      end_date: dateEn(x.end_date),
    })),
    projects: c.projects.map((pr) => ({
      ...pr,
      title: pick(pr.title_en, pr.title),
      description: pick(pr.description_en, pr.description),
      details: pick(pr.details_en, pr.details ?? ''),
      role: pick(pr.role_en, pr.role ?? ''),
      category: CATEGORY_EN[pr.category] ?? pr.category,
    })),
    certificates: c.certificates.map((x) => ({ ...x, issued_at: dateEn(x.issued_at) })),
    settings: {
      site_title: pick(c.settings.site_title_en, c.settings.site_title),
      meta_description: pick(c.settings.meta_description_en, c.settings.meta_description),
      footer_text: pick(c.settings.footer_text_en, c.settings.footer_text),
    },
  };
}
