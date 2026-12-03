import Image from 'next/image';

// Gambar dari folder public atau Supabase Storage dioptimalkan otomatis (ukuran sesuai layar,
// format AVIF/WebP, lazy load). Link dari situs lain tetap tampil lewat <img> biasa.
const OPTIMIZABLE = /^(\/(?!\/)|https:\/\/[a-z0-9-]+\.supabase\.co\/storage\/v1\/object\/public\/)/i;

type Props = { src: string; alt: string; sizes: string; priority?: boolean };

export default function SmartImage({ src, alt, sizes, priority = false }: Props) {
  if (OPTIMIZABLE.test(src)) {
    return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} />;
  }
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" />;
}
