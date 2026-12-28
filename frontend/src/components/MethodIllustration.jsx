/**
 * Small original SVG illustrations for the Online / Offline learning cards.
 * type: 'online' | 'offline'
 */
export default function MethodIllustration({ type, dark = false }) {
  const panel = dark ? 'border-cream-200/10 bg-teal-950/60' : 'border-line bg-cream-100';

  if (type === 'online') {
    return (
      <div className={`relative overflow-hidden rounded-2xl border p-3 ${panel}`} aria-hidden="true">
        <svg viewBox="0 0 320 126" className="h-auto w-full">
          {/* screen */}
          <rect x="44" y="10" width="232" height="92" rx="10" fill="#011F1E" stroke="#D9A82E" strokeOpacity=".45" strokeWidth="1.5" />
          <rect x="58" y="23" width="62" height="5" rx="2.5" fill="#F3EBDD" fillOpacity=".35" />
          <rect x="58" y="34" width="36" height="4" rx="2" fill="#FF6A1F" fillOpacity=".8" />
          {/* grid lines */}
          {[48, 68, 88].map((y) => (
            <line key={y} x1="58" y1={y} x2="262" y2={y} stroke="#F3EBDD" strokeOpacity=".08" />
          ))}
          {/* candles */}
          {[
            { x: 72, y: 66, h: 22, up: true },
            { x: 98, y: 58, h: 16, up: false },
            { x: 124, y: 52, h: 26, up: true },
            { x: 150, y: 60, h: 14, up: false },
            { x: 176, y: 42, h: 28, up: true },
            { x: 202, y: 48, h: 16, up: false },
            { x: 228, y: 34, h: 26, up: true },
          ].map((c) => (
            <g key={c.x}>
              <line x1={c.x + 5} y1={c.y - 8} x2={c.x + 5} y2={c.y + c.h + 8} stroke={c.up ? '#21B889' : '#FF6A1F'} strokeWidth="1.5" />
              <rect x={c.x} y={c.y} width="10" height={c.h} rx="1.5" fill={c.up ? '#21B889' : '#FF6A1F'} />
            </g>
          ))}
          <polyline points="66,84 100,72 130,74 158,62 186,56 214,48 240,34 258,24" fill="none" stroke="#F3D27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          {/* laptop base */}
          <rect x="26" y="102" width="268" height="8" rx="4" fill="#0D463F" />
          {/* wifi signal */}
          <g transform="translate(286 16)" stroke="#FF8446" strokeWidth="2.4" fill="none" strokeLinecap="round">
            <path d="M0 8 A12 12 0 0 1 17 8" />
            <path d="M3.5 12 A7.5 7.5 0 0 1 13.5 12" />
            <circle cx="8.5" cy="16" r="1.6" fill="#FF8446" stroke="none" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden rounded-2xl border p-3 ${panel}`} aria-hidden="true">
      <svg viewBox="0 0 320 126" className="h-auto w-full">
        {/* classroom board */}
        <rect x="52" y="8" width="216" height="82" rx="8" fill="#013230" />
        <rect x="52" y="8" width="216" height="82" rx="8" fill="none" stroke="#D9A82E" strokeOpacity=".45" strokeWidth="2" />
        <rect x="66" y="20" width="54" height="4" rx="2" fill="#F3EBDD" fillOpacity=".4" />
        {/* chart on board */}
        {[
          { x: 78, y: 54, h: 20, up: true },
          { x: 108, y: 46, h: 16, up: false },
          { x: 138, y: 42, h: 24, up: true },
          { x: 168, y: 50, h: 14, up: false },
          { x: 198, y: 34, h: 28, up: true },
          { x: 228, y: 38, h: 18, up: true },
        ].map((c) => (
          <g key={c.x}>
            <line x1={c.x + 5} y1={c.y - 7} x2={c.x + 5} y2={c.y + c.h + 7} stroke={c.up ? '#21B889' : '#FF6A1F'} strokeWidth="1.5" />
            <rect x={c.x} y={c.y} width="10" height={c.h} rx="1.5" fill={c.up ? '#21B889' : '#FF6A1F'} />
          </g>
        ))}
        <polyline points="72,76 104,64 132,66 162,54 192,50 222,36 252,28" fill="none" stroke="#F3D27A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        {/* floor line */}
        <line x1="24" y1="116" x2="296" y2="116" stroke="#0D463F" strokeOpacity=".3" strokeWidth="2" strokeDasharray="5 6" />
        {/* learners */}
        {[92, 160, 228].map((x, i) => (
          <g key={x}>
            <circle cx={x} cy={98} r={i === 1 ? 9 : 8} fill={i === 1 ? '#FF6A1F' : '#195850'} />
            <path d={`M${x - 15} 116 Q${x} ${i === 1 ? 102 : 105} ${x + 15} 116 Z`} fill={i === 1 ? '#FF6A1F' : '#195850'} />
          </g>
        ))}
      </svg>
    </div>
  );
}
