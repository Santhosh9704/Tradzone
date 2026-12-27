import { TrendingUp, CandlestickChart, Activity } from 'lucide-react';

/**
 * Original SVG "market terminal" illustration built for TradZone.
 * Candlesticks, trend line and a learn-by-chart panel — no stock imagery.
 */
export default function ChartIllustration() {
  const candles = [
    { x: 38, bodyY: 150, bodyH: 64, wickY: 126, wickH: 112, up: true },
    { x: 88, bodyY: 132, bodyH: 52, wickY: 110, wickH: 96, up: false },
    { x: 138, bodyY: 118, bodyH: 72, wickY: 94, wickH: 120, up: true },
    { x: 188, bodyY: 128, bodyH: 46, wickY: 106, wickH: 92, up: false },
    { x: 238, bodyY: 96, bodyH: 80, wickY: 70, wickH: 132, up: true },
    { x: 288, bodyY: 84, bodyH: 58, wickY: 60, wickH: 106, up: true },
    { x: 338, bodyY: 100, bodyH: 50, wickY: 76, wickH: 98, up: false },
    { x: 388, bodyY: 62, bodyH: 76, wickY: 38, wickH: 128, up: true },
  ];
  return (
    <div className="relative" role="img" aria-label="Illustration of a rising candlestick chart with learning annotations">
      <div className="overflow-hidden rounded-[28px] border border-emerald-700 bg-emerald-900 shadow-lift">
        {/* window bar */}
        <div className="flex items-center justify-between border-b border-emerald-700 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FFC94D]" />
            <span className="h-2.5 w-2.5 rounded-full bg-gold" />
          </div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-200">TradZone · Chart Lab</p>
          <span className="hidden items-center gap-1 rounded-full bg-gold/15 px-2.5 py-1 text-[10px] font-bold text-gold sm:flex">
            <Activity className="h-3 w-3" /> LIVE CONCEPT
          </span>
        </div>

        <svg viewBox="0 0 460 260" className="w-full" aria-hidden="true">
          {[40, 90, 140, 190, 240].map((y) => (
            <line key={y} x1="16" y1={y} x2="444" y2={y} stroke="rgba(255,255,255,.07)" strokeWidth="1" strokeDasharray="4 6" />
          ))}
          <polyline points="52,196 102,172 152,150 202,162 252,128 302,112 352,126 402,86 432,70"
            fill="none" stroke="#F3D27A" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" opacity=".9" />
          {candles.map((c, i) => (
            <g key={i} className="candle" style={{ animationDelay: `${i * 90}ms` }}>
              <rect x={c.x + 9} y={c.wickY} width="3" height={c.wickH} fill={c.up ? '#D9A82E' : '#FF7A7A'} />
              <rect x={c.x} y={c.bodyY} width="21" height={c.bodyH} rx="3" fill={c.up ? '#D9A82E' : '#FF7A7A'} />
            </g>
          ))}
          <circle cx="432" cy="70" r="5" fill="#F3D27A" stroke="#052D20" strokeWidth="2" />
        </svg>

        <div className="grid grid-cols-3 divide-x divide-emerald-700 border-t border-emerald-700 text-center">
          {[
            ['NSE', 'Exchange basics'],
            ['Candles', 'Price behaviour'],
            ['Risk', 'Position thinking'],
          ].map(([t, s]) => (
            <div key={t} className="px-2 py-3.5">
              <p className="font-display text-sm font-semibold text-white">{t}</p>
              <p className="mt-0.5 text-[11px] text-emerald-200">{s}</p>
            </div>
          ))}
        </div>
      </div>

      {/* floating chips */}
      <div className="animate-floaty absolute -left-3 top-10 hidden items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-lift sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-50"><CandlestickChart className="h-4 w-4 text-emerald-900" /></span>
        <span className="text-left leading-tight">
          <span className="block text-[12px] font-bold text-emerald-900">Candlestick patterns</span>
          <span className="block text-[11px] text-emerald-400">Intermediate module</span>
        </span>
      </div>
      <div className="animate-floaty absolute -right-2 bottom-16 hidden items-center gap-2 rounded-2xl bg-white px-3.5 py-2.5 shadow-lift [animation-delay:1.4s] sm:flex">
        <span className="grid h-8 w-8 place-items-center rounded-lg bg-emerald-100"><TrendingUp className="h-4 w-4 text-emerald-900" /></span>
        <span className="text-left leading-tight">
          <span className="block text-[12px] font-bold text-emerald-900">Beginner → Advanced</span>
          <span className="block text-[11px] text-emerald-400">Structured journey</span>
        </span>
      </div>
    </div>
  );
}
