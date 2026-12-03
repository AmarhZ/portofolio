'use client';

import { useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Field } from '@/lib/admin-config';

const MAX_SIDE = 1600; // sisi terpanjang gambar setelah dikompres (piksel)

// Mengecilkan dan mengubah gambar ke WebP di browser sebelum diunggah. Bila gagal atau hasilnya
// tidak lebih kecil, file asli dipakai. GIF dibiarkan agar animasinya tidak hilang.
async function compressImage(file: File): Promise<File> {
  if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, MAX_SIDE / Math.max(bmp.width, bmp.height));
    const w = Math.max(1, Math.round(bmp.width * scale));
    const h = Math.max(1, Math.round(bmp.height * scale));
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return file;
    ctx.drawImage(bmp, 0, 0, w, h);
    bmp.close?.();
    const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/webp', 0.82));
    if (!blob || blob.type !== 'image/webp' || blob.size >= file.size) return file;
    return new File([blob], file.name.replace(/\.[^.]+$/, '') + '.webp', { type: 'image/webp' });
  } catch {
    return file;
  }
}

const fmt = (b: number) => (b >= 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);

type Props = {
  field: Field;
  value: unknown;
  onChange: (v: unknown) => void;
};

export default function FieldInput({ field, value, onChange }: Props) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [uploadNote, setUploadNote] = useState('');
  const id = `f-${field.name}`;
  const str = value == null ? '' : String(value);

  async function upload(file: File) {
    setUploading(true);
    setUploadError('');
    setUploadNote('');
    try {
      // Validasi di browser supaya pesan error jelas (database juga menolak tipe/ukuran yang tidak sesuai).
      const allowed =
        field.type === 'image'
          ? ['image/png', 'image/jpeg', 'image/webp', 'image/gif']
          : ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];
      if (!allowed.includes(file.type)) {
        throw new Error(field.type === 'image' ? 'Gunakan gambar PNG, JPG, WebP, atau GIF.' : 'Gunakan file PDF atau gambar PNG/JPG/WebP.');
      }
      if (file.size > 25 * 1024 * 1024) throw new Error('Ukuran file terlalu besar (maksimal 25 MB sebelum dikompres).');

      const original = file;
      const toSend = field.type === 'image' ? await compressImage(file) : file;
      if (toSend.size > 10 * 1024 * 1024) throw new Error('Ukuran file maksimal 10 MB.');
      if (toSend !== original) setUploadNote(`Gambar dikecilkan otomatis: ${fmt(original.size)} → ${fmt(toSend.size)}.`);

      const sb = createClient();
      const safe = toSend.name.replace(/[^a-zA-Z0-9._-]/g, '_');
      const path = `${field.folder ?? 'misc'}/${Date.now()}-${safe}`;
      const { error } = await sb.storage.from('media').upload(path, toSend, { contentType: toSend.type, cacheControl: '31536000' });
      if (error) throw error;
      const { data } = sb.storage.from('media').getPublicUrl(path);
      onChange(data.publicUrl);
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : 'Gagal mengunggah file.');
    } finally {
      setUploading(false);
    }
  }

  if (field.type === 'boolean') {
    return (
      <label className="check">
        <input type="checkbox" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} />
        <span>{field.label}</span>
      </label>
    );
  }

  return (
    <div className="field">
      <label htmlFor={id}>{field.label}</label>

      {field.type === 'textarea' && (
        <textarea id={id} rows={field.rows ?? 4} value={str} onChange={(e) => onChange(e.target.value)} placeholder={field.placeholder} />
      )}

      {field.type === 'select' && (
        <select id={id} value={str} onChange={(e) => onChange(e.target.value)}>
          {field.options?.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
      )}

      {(field.type === 'text' || field.type === 'url' || field.type === 'email' || field.type === 'tags') && (
        <input
          id={id}
          type={field.type === 'url' ? 'url' : field.type === 'email' ? 'email' : 'text'}
          value={str}
          required={field.required}
          onChange={(e) => onChange(e.target.value)}
          placeholder={field.placeholder}
        />
      )}

      {field.type === 'number' && (
        <input id={id} type="number" value={str} onChange={(e) => onChange(e.target.value)} />
      )}

      {(field.type === 'image' || field.type === 'file') && (
        <div className="upload">
          {field.type === 'image' && str && (
            // eslint-disable-next-line @next/next/no-img-element
            <img className="upload-preview" src={str} alt="Pratinjau" />
          )}
          <input id={id} type="text" value={str} onChange={(e) => onChange(e.target.value)} placeholder="Tempel link, atau unggah file →" />
          <label className="btn btn-line btn-sm upload-btn">
            {uploading ? 'Mengunggah…' : 'Unggah'}
            <input
              type="file"
              hidden
              accept={field.type === 'image' ? 'image/png,image/jpeg,image/webp,image/gif' : 'application/pdf,image/png,image/jpeg,image/webp'}
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void upload(f);
                e.target.value = '';
              }}
            />
          </label>
        </div>
      )}

      {field.help && <small>{field.help}</small>}
      {uploadNote && !uploadError && <small>{uploadNote}</small>}
      {uploadError && <small className="err">{uploadError}</small>}
    </div>
  );
}
