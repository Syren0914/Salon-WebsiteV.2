import React from 'react';

// Line-art mandala drawn in SVG, echoing the green mandala wall in the studio.
// Colour comes from `currentColor`, so set it with a text-* class.
const ring = (count: number, radius: number, render: (angle: number, i: number) => React.ReactNode) =>
  Array.from({ length: count }, (_, i) => render((360 / count) * i, i));

const Mandala: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="-200 -200 400 400" className={className} fill="none" stroke="currentColor" aria-hidden="true">
    {/* Concentric guide circles */}
    {[22, 48, 92, 128, 162, 192].map((r) => (
      <circle key={r} r={r} strokeWidth={r === 128 || r === 192 ? 1.1 : 0.7} />
    ))}
    <circle r={186} strokeWidth={0.6} strokeDasharray="1.5 5" />
    <circle r={56} strokeWidth={0.6} strokeDasharray="1 4" />

    {/* Inner lotus: 8 petals */}
    {ring(8, 48, (a) => (
      <path key={`ip${a}`} transform={`rotate(${a})`} d="M0 -22 C 14 -34, 14 -56, 0 -72 C -14 -56, -14 -34, 0 -22 Z" strokeWidth={0.9} />
    ))}

    {/* Middle petals: 16 pointed petals */}
    {ring(16, 92, (a) => (
      <g key={`mp${a}`} transform={`rotate(${a})`}>
        <path d="M0 -92 C 16 -100, 18 -116, 0 -128 C -18 -116, -16 -100, 0 -92 Z" strokeWidth={0.9} />
        <path d="M0 -98 L 0 -120" strokeWidth={0.6} />
      </g>
    ))}

    {/* Outer scallops: 24 arcs with dots */}
    {ring(24, 162, (a) => (
      <g key={`os${a}`} transform={`rotate(${a})`}>
        <path d="M-21 -160 Q 0 -196, 21 -160" strokeWidth={0.9} />
        <circle cx={0} cy={-170} r={2.2} strokeWidth={0.8} />
      </g>
    ))}

    {/* Fine rays between rings */}
    {ring(48, 130, (a) => (
      <line key={`r${a}`} transform={`rotate(${a + 3.75})`} x1={0} y1={-132} x2={0} y2={-158} strokeWidth={0.5} />
    ))}

    {/* Centre seed */}
    {ring(6, 10, (a) => (
      <circle key={`c${a}`} transform={`rotate(${a})`} cx={0} cy={-11} r={11} strokeWidth={0.7} />
    ))}
  </svg>
);

export default Mandala;
