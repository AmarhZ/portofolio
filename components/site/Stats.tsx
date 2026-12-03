'use client';

import { useEffect, useRef } from 'react';

export type Stat = { n: number; label: string };

// Deretan angka dari data nyata. Hitung naik sekali saat terlihat; tanpa JS angka akhir tetap tampil.
export default function Stats({ items }: { items: Stat[] }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) return;
    const els = Array.from(root.querySelectorAll<HTMLElement>('[data-n]'));
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          io.unobserve(e.target);
          const el = e.target as HTMLElement;
          const to = Number(el.dataset.n);
          const t0 = performance.now();
          const step = (t: number) => {
            const p = Math.min(1, (t - t0) / 900);
            el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          el.textContent = '0';
          requestAnimationFrame(step);
        });
      },
      { threshold: 0.6 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const shown = items.filter((s) => s.n > 0);
  if (shown.length === 0) return null;
  return (
    <ul className="hstats" ref={ref} data-stagger>
      {shown.map((s) => (
        <li key={s.label}>
          <b data-n={s.n}>{s.n}</b>
          <span>{s.label}</span>
        </li>
      ))}
    </ul>
  );
}
