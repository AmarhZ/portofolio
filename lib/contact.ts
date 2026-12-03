// Mengubah nomor WhatsApp yang diketik bebas ("0812-3456-7890", "+62 812 3456 7890", "812…")
// menjadi format internasional tanpa tanda (628123456789). Mengembalikan null bila tidak valid.
export function waNumber(raw?: string | null): string | null {
  let d = (raw ?? '').replace(/\D/g, '');
  if (!d) return null;
  if (d.startsWith('00')) d = d.slice(2);
  else if (d.startsWith('0')) d = `62${d.slice(1)}`;
  else if (d.startsWith('8')) d = `62${d}`;
  return d.length >= 9 && d.length <= 15 ? d : null;
}

export function waLink(raw: string | null | undefined, text: string): string | null {
  const n = waNumber(raw);
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : null;
}
