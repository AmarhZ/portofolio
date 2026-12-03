// Hiasan melayang (murni dekoratif). Posisi diatur lewat kelas .fl-a ... .fl-e di CSS.
const SETS: Record<string, string[]> = {
  about: ['{ }', 'git', '</>', '++'],
  education: ['λ', '0x1F', '{ }', '//'],
  experience: ['npm', '</>', '&&', '=>'],
  projects: ['{ }', 'ui', '=>', '</>'],
  certificates: ['★', '✓', '{ }', '#'],
  contact: ['@', '</>', 'ok', '{ }'],
};

export default function Floaters({ kind }: { kind: keyof typeof SETS }) {
  const items = SETS[kind];
  return (
    <div className="floaters" aria-hidden="true">
      {items.map((t, i) => (
        <span key={i} className={`fl fl-${'abcd'[i]} anim`}>
          {t}
        </span>
      ))}
      <i className="fl-ring anim" />
      <i className="fl-plus anim" />
    </div>
  );
}
