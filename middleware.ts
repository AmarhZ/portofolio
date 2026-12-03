import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

type CookieToSet = { name: string; value: string; options: CookieOptions };

// Menyegarkan sesi login dan melindungi semua halaman /admin (kecuali /admin/login).
export async function middleware(request: NextRequest) {
  // Halaman berbahasa Inggris (/en...): hanya menandai bahasa untuk <html lang>; tanpa pengecekan login.
  if (!request.nextUrl.pathname.startsWith('/admin')) {
    const headers = new Headers(request.headers);
    headers.set('x-lang', 'en');
    return NextResponse.next({ request: { headers } });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.next({ request });

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(list: CookieToSet[]) {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  // getSession() membaca cookie lokal (tanpa panggilan ke server Supabase), jauh lebih cepat
  // daripada getUser() yang menunggu respons jaringan di setiap pindah halaman.
  // Ini hanya untuk mengarahkan halaman. Keamanan data tetap dijaga RLS di database,
  // dan setiap aksi simpan/hapus memverifikasi pengguna lewat getUser() di server.
  const {
    data: { session },
  } = await supabase.auth.getSession();
  const user = session ? true : null;

  const { pathname } = request.nextUrl;
  const isLogin = pathname.startsWith('/admin/login');

  if (!user && !isLogin) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/admin/login';
    return NextResponse.redirect(redirectUrl);
  }
  if (user && isLogin) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = '/admin';
    return NextResponse.redirect(redirectUrl);
  }
  return response;
}

export const config = {
  matcher: ['/admin/:path*', '/en', '/en/:path*'],
};
