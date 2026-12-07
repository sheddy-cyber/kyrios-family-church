/**
 * A hand-drafted site plan of the new land: the plot boundary is drawn,
 * the sanctuary is still only a dashed outline, waiting to be built.
 * Purely illustrative, not to scale.
 */
export default function SitePlan() {
  return (
    <svg className="siteplan" viewBox="0 0 560 460" fill="none" role="img" aria-labelledby="siteplan-title">
      <title id="siteplan-title">Sketch of the church&apos;s new plot with the outline of a sanctuary yet to be built</title>

      {/* survey grid */}
      <g stroke="currentColor" strokeOpacity="0.08">
        {Array.from({ length: 12 }, (_, i) => (
          <line key={`v${i}`} x1={20 + i * 46} y1="10" x2={20 + i * 46} y2="450" />
        ))}
        {Array.from({ length: 10 }, (_, i) => (
          <line key={`h${i}`} x1="10" y1={20 + i * 46} x2="550" y2={20 + i * 46} />
        ))}
      </g>

      {/* road */}
      <path className="draw" style={{ ["--len" as string]: 620 }} d="M10 418 C 160 404, 330 430, 550 408" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
      <path className="draw" style={{ ["--len" as string]: 620 }} d="M10 440 C 160 426, 330 452, 550 430" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1.2" />
      <text className="late" x="380" y="452" fill="currentColor" fillOpacity="0.55" style={{ fontFamily: "var(--f-sans)" }} fontSize="11" letterSpacing="2">
        ESTATE ROAD
      </text>

      {/* plot boundary — the land we have */}
      <path
        className="draw"
        style={{ ["--len" as string]: 1500 }}
        d="M62 58 L 478 40 L 512 372 L 88 392 Z"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      {/* boundary pegs */}
      {[
        [62, 58],
        [478, 40],
        [512, 372],
        [88, 392],
      ].map(([x, y]) => (
        <g key={`${x}`} className="late">
          <circle cx={x} cy={y} r="5" style={{ fill: "var(--night)" }} stroke="currentColor" strokeWidth="1.4" />
          <circle cx={x} cy={y} r="1.6" fill="currentColor" />
        </g>
      ))}

      {/* sanctuary — still to be built, so dashed and red */}
      <g style={{ stroke: "var(--red-glow)" }} strokeWidth="1.6" strokeDasharray="7 6" className="late">
        <path d="M190 150 H 380 V 318 H 190 Z" />
        {/* apse */}
        <path d="M245 150 C 245 102, 325 102, 325 150" />
        {/* aisle */}
        <path d="M285 318 V 182" strokeDasharray="2 6" />
        {/* entrance steps */}
        <path d="M262 330 H 308 M268 340 H 302" strokeDasharray="0" />
      </g>
      <g className="late" style={{ fill: "var(--red-glow)" }}>
        <text x="285" y="236" textAnchor="middle" style={{ fontFamily: "var(--f-serif)" }} fontStyle="italic" fontSize="17">
          Sanctuary
        </text>
        <text x="285" y="258" textAnchor="middle" style={{ fontFamily: "var(--f-sans)" }} fontSize="10.5" letterSpacing="2" fillOpacity="0.85">
          NOT YET BUILT
        </text>
      </g>

      {/* annotations */}
      <g className="late" fill="currentColor">
        <text x="78" y="88" style={{ fontFamily: "var(--f-serif)" }} fontStyle="italic" fontSize="15" fillOpacity="0.85">
          The land — acquired 2026
        </text>
        <text x="78" y="106" style={{ fontFamily: "var(--f-sans)" }} fontSize="10" letterSpacing="2" fillOpacity="0.5">
          GOLF ESTATE · LAKOWE
        </text>
      </g>

      {/* north arrow */}
      <g className="late" transform="translate(500 92)" stroke="currentColor" strokeWidth="1.2">
        <path d="M0 22 L 0 -18 M -6 -8 L 0 -18 L 6 -8" />
        <text x="0" y="40" textAnchor="middle" fill="currentColor" stroke="none" style={{ fontFamily: "var(--f-sans)" }} fontSize="11" letterSpacing="1">
          N
        </text>
      </g>

      {/* drafting note */}
      <text className="late" x="96" y="380" fill="currentColor" fillOpacity="0.45" style={{ fontFamily: "var(--f-serif)" }} fontStyle="italic" fontSize="12">
        sketch — not to scale
      </text>
    </svg>
  );
}
