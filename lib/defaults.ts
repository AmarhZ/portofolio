import type { Content } from './types';

// Konten contoh. Dipakai hanya saat Supabase belum dikonfigurasi,
// supaya website tetap bisa dilihat saat development.
export const defaults: Content = {
  profile: {
    full_name: "Amar Hamzah Al-Ma'sum",
    profession: 'Programmer',
    tagline: 'Tulis tagline singkat tentang nilai yang kamu bawa.',
    summary:
      'Ringkasan dua sampai tiga kalimat tentang apa yang kamu kerjakan dan sedang mencari apa. Edit dari dashboard admin → Manage Profile.',
    avatar_url: '/images/profile.png',
    bio_title: 'Satu paragraf pembuka yang menceritakan siapa kamu dan apa yang kamu sukai kerjakan.',
    bio: 'Biografi singkat: latar belakang, motivasi, dan arah karier yang ingin kamu tuju.',
    skills: ['Keahlian 1', 'Keahlian 2', 'Keahlian 3', 'Keahlian 4'],
    interests: ['Minat 1', 'Minat 2', 'Minat 3', 'Minat 4'],
    resume_url: '',
    email: '',
    linkedin: '',
    github: '',
    instagram: '',
    open_to_work: true,
  },
  education: [
    {
      id: 'e1',
      institution: '[Nama Universitas]',
      major: '[Jurusan / Program Studi]',
      start_year: '20XX',
      end_year: 'Sekarang',
      description: 'Fokus studi, mata kuliah utama, organisasi, atau prestasi akademik.',
      sort_order: 1,
    },
  ],
  experience: [
    {
      id: 'x1',
      company: '[Nama Perusahaan]',
      position: '[Posisi]',
      kind: 'Magang',
      start_date: 'Bulan 20XX',
      end_date: 'Bulan 20XX',
      responsibilities: 'Tanggung jawab utama pertama.\nTanggung jawab utama kedua.\nHasil atau dampak yang kamu berikan.',
      sort_order: 1,
    },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Nama Project 1',
      category: 'Web',
      description: 'Deskripsi singkat: masalah yang diselesaikan, solusi, dan peran kamu.',
      image_url: '',
      tech: ['Teknologi 1', 'Teknologi 2'],
      demo_url: '',
      repo_url: '',
      published: true,
      sort_order: 1,
    },
    {
      id: 'p2',
      title: 'Nama Project 2',
      category: 'UI/UX',
      description: 'Deskripsi singkat: masalah yang diselesaikan, solusi, dan peran kamu.',
      image_url: '',
      tech: ['Teknologi 1', 'Teknologi 2'],
      demo_url: '',
      repo_url: '',
      published: true,
      sort_order: 2,
    },
    {
      id: 'p3',
      title: 'Nama Project 3',
      category: 'Web',
      description: 'Deskripsi singkat: masalah yang diselesaikan, solusi, dan peran kamu.',
      image_url: '',
      tech: ['Teknologi 1', 'Teknologi 2'],
      demo_url: '',
      repo_url: '',
      published: true,
      sort_order: 3,
    },
  ],
  certificates: [
    { id: 'c1', name: 'Nama Sertifikat', issuer: 'Penerbit', issued_at: 'Bulan 20XX', proof_url: '', sort_order: 1 },
    { id: 'c2', name: 'Nama Prestasi', issuer: 'Penyelenggara', issued_at: 'Bulan 20XX', proof_url: '', sort_order: 2 },
  ],
  settings: {
    site_title: "Amar Hamzah Al-Ma'sum — Programmer",
    meta_description: "Portofolio Amar Hamzah Al-Ma'sum, programmer.",
    footer_text: '',
  },
};

// Cadangan untuk PRODUKSI bila database tidak terjangkau (mis. proyek Supabase sedang dijeda).
// Hanya berisi data nyata (nama, profesi, foto): tanpa teks contoh, supaya pengunjung
// tidak pernah melihat "Nama Project 1" dan sejenisnya.
export const blank: Content = {
  profile: {
    full_name: defaults.profile.full_name,
    profession: defaults.profile.profession,
    tagline: '',
    summary: '',
    avatar_url: defaults.profile.avatar_url,
    bio_title: '',
    bio: '',
    skills: [],
    interests: [],
    resume_url: '',
    email: '',
    linkedin: '',
    github: '',
    instagram: '',
    open_to_work: false,
  },
  education: [],
  experience: [],
  projects: [],
  certificates: [],
  settings: defaults.settings,
};

// Contoh lengkap hanya muncul saat development lokal tanpa Supabase.
export const fallback: Content = process.env.NODE_ENV === 'production' ? blank : defaults;
