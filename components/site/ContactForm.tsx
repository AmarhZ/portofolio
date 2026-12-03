'use client';

import { useActionState, useEffect, useState } from 'react';
import { sendMessage, type ContactState } from '@/app/actions';
import { dict, type Lang } from '@/lib/i18n';

const initial: ContactState = { ok: false, error: '' };

export default function ContactForm({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const [state, action, pending] = useActionState(sendMessage, initial);
  // Waktu form dibuka, dipakai server untuk menolak kiriman otomatis yang terlalu cepat.
  const [openedAt, setOpenedAt] = useState('');
  useEffect(() => setOpenedAt(String(Date.now())), []);

  if (state.ok) {
    return (
      <div className="form-card form-done" role="status">
        <h3>{t.thanks}</h3>
        <p>{t.thanksText}</p>
      </div>
    );
  }

  return (
    <form className="form-card" action={action} data-reveal="right">
      <h3>{t.formTitle}</h3>
      <label>
        {t.formName}
        <input name="name" type="text" placeholder={t.formNamePh} required maxLength={120} />
      </label>
      <label>
        {t.formEmail}
        <input name="email" type="email" placeholder="email@domain.com" required />
      </label>
      <label>
        {t.formMessage}
        <textarea name="message" rows={4} placeholder={t.formMessagePh} required maxLength={4000} />
      </label>
      {/* Honeypot anti-spam: disembunyikan dari pengguna */}
      <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
      <input name="t" type="hidden" value={openedAt} readOnly />
      <input name="lang" type="hidden" value={lang} readOnly />
      {state.error && (
        <p className="form-error" role="alert">
          {state.error}
        </p>
      )}
      <button type="submit" className="btn btn-deep" disabled={pending}>
        {pending ? t.sending : t.formTitle}
      </button>
    </form>
  );
}
