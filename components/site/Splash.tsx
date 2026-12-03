'use client';

import { useEffect, useRef, useState } from 'react';

// Hanya tampil sekali per kunjungan (muat ulang = tampil lagi; pindah halaman di dalam situs = tidak).
let played = false;

export default function Splash() {
  const [show, setShow] = useState(() => !played);
  const logo = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!show) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      played = true;
      setShow(false);
      return;
    }
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = 'hidden';

    const finish = () => {
      played = true;
      html.style.overflow = prev;
      setShow(false);
    };

    // 1,4 dtk logo "loading", lalu 0,6 dtk terbang ke badge hero (total 2 dtk).
    const t = window.setTimeout(() => {
      const l = logo.current;
      const target = document.querySelector<HTMLElement>('.orn-badge');
      if (!l) return finish();
      const a = l.getBoundingClientRect();
      const b = target?.getBoundingClientRect();
      const visible = !!b && b.width > 0 && b.top >= 0 && b.bottom <= window.innerHeight && b.left >= 0 && b.right <= window.innerWidth;
      const opts: KeyframeAnimationOptions = { duration: 600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' };
      bg.current?.animate([{ opacity: 1 }, { opacity: 0 }], opts);
      bar.current?.animate([{ opacity: 1 }, { opacity: 0 }], { ...opts, duration: 250 });
      let end;
      if (visible && b) {
        const dx = b.left + b.width / 2 - (a.left + a.width / 2);
        const dy = b.top + b.height / 2 - (a.top + a.height / 2);
        end = l.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${b.width / a.width})` }], opts);
      } else {
        // Badge hero belum terlihat (mis. di HP): logo mengecil dan memudar.
        end = l.animate([{ transform: 'none', opacity: 1 }, { transform: 'scale(0.6)', opacity: 0 }], opts);
      }
      end.onfinish = finish;
    }, 1400);

    return () => {
      window.clearTimeout(t);
      html.style.overflow = prev;
    };
  }, [show]);

  if (!show) return null;
  return (
    <div className="splash" aria-hidden="true">
      <div className="splash-bg" ref={bg} />
      <div className="splash-logo" ref={logo}>
        &lt;/&gt;
      </div>
      <div className="splash-bar" ref={bar} />
    </div>
  );
}
