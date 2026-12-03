import { createClient, hasSupabase } from './supabase/server';
import { fallback } from './defaults';
import type { Content } from './types';
import { withSlugs } from './projects';
import { localizeContent, type Lang } from './i18n';

// Buang nilai null supaya tidak menimpa nilai default.
function clean<T extends object>(base: T, incoming: Partial<T> | null | undefined): T {
  if (!incoming) return base;
  const out = { ...base } as Record<string, unknown>;
  for (const [k, v] of Object.entries(incoming)) {
    if (v !== null && v !== undefined) out[k] = v;
  }
  return out as T;
}

async function loadContent(): Promise<Content> {
  if (!hasSupabase()) return fallback;
  try {
    const sb = await createClient();
    const [p, e, x, pr, c, s] = await Promise.all([
      sb.from('profile').select('*').eq('id', 1).maybeSingle(),
      sb.from('education').select('*').order('sort_order'),
      sb.from('experience').select('*').order('sort_order'),
      sb.from('projects').select('*').eq('published', true).order('sort_order'),
      sb.from('certificates').select('*').order('sort_order'),
      sb.from('site_settings').select('*').eq('id', 1).maybeSingle(),
    ]);
    return {
      profile: clean(fallback.profile, p.data),
      education: e.data ?? [],
      experience: x.data ?? [],
      projects: pr.data ?? [],
      certificates: c.data ?? [],
      settings: clean(fallback.settings, s.data),
    };
  } catch {
    return fallback;
  }
}

// Konten untuk satu bahasa. Slug project dihitung dari judul asli (Indonesia) sebelum
// diterjemahkan, sehingga alamat halaman sama di kedua bahasa.
export async function getContent(lang: Lang = 'id'): Promise<Content> {
  const c = await loadContent();
  return localizeContent({ ...c, projects: withSlugs(c.projects) }, lang);
}

// Satu project beserta project sebelum/sesudahnya (untuk navigasi di halaman detail).
export async function getProjectBySlug(slug: string, lang: Lang = 'id') {
  const content = await getContent(lang);
  const list = withSlugs(content.projects);
  const i = list.findIndex((p) => p.slug === slug);
  return {
    content,
    project: i >= 0 ? list[i] : null,
    prev: i > 0 ? list[i - 1] : null,
    next: i >= 0 && i < list.length - 1 ? list[i + 1] : null,
  };
}
