import type { Education } from '@/lib/types';

// Terminal "git log" yang dibuat dari data pendidikan. Hanya hiasan: disembunyikan dari pembaca layar.
const FILLER = ['feat: terus belajar', 'fix: jam tidur', 'init: hello, world'];

function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h.toString(16).padStart(7, '0').slice(0, 7);
}

export default function GitLog({ items }: { items: Education[] }) {
  const real = items.slice(0, 3).map((e) => ({ k: e.id, msg: e.institution }));
  const filler = FILLER.slice(0, Math.max(2, 5 - real.length)).map((m) => ({ k: m, msg: m }));
  const rows = [...real, ...filler];
  return (
    <div className="orn-term orn-git" aria-hidden="true" data-reveal>
      <div className="orn-term-bar">
        <i /> <i /> <i />
        <span>~/amar — git</span>
      </div>
      <p className="orn-cmd">$ git log --oneline --graph</p>
      <ul className="gg">
        {rows.map((r, i) => (
          <li key={r.k} style={{ ['--r' as string]: i }}>
            <span className="gg-g">{i === 0 ? '*' : '*'}</span>
            <span className="gg-h">{hash(r.k)}</span>
            {i === 0 && <span className="gg-tag">HEAD → main</span>}
            <span className="gg-m">{r.msg}</span>
          </li>
        ))}
      </ul>
      <p className="orn-cmd">
        $ <span className="caret" />
      </p>
    </div>
  );
}
