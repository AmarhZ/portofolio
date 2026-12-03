'use client';

import { useEffect } from 'react';

// Memunculkan elemen [data-reveal] dan anak dari [data-stagger] saat masuk layar.
// Elemen yang muncul bersamaan diberi jeda bertahap (--i) supaya terasa berurutan.
// Tambahan: animasi hiasan yang berulang (.anim) hanya berjalan saat section-nya terlihat.
export default function RevealOnScroll() {
  useEffect(() => {
    const root = document.documentElement;
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal], [data-stagger] > *'));
    root.classList.add('rv-ready');

    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('is-in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        let k = 0;
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.style.setProperty('--i', String(Math.min(k++, 6)));
          el.classList.add('is-in');
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );
    targets.forEach((t) => io.observe(t));

    const live = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)),
      { rootMargin: '80px 0px' }
    );
    document.querySelectorAll('main > section, .footer').forEach((s) => live.observe(s));

    return () => {
      io.disconnect();
      live.disconnect();
    };
  }, []);

  return null;
}
