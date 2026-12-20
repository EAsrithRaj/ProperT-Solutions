// A section through a courtyard house. The sun and rising rooflines pick up
// the geometry of the original symbol at an architectural scale.
export function BuildingDrawing() {
  return (
    <svg className="drawing" aria-hidden="true" viewBox="0 0 600 360" fill="none" stroke="currentColor">
      <circle cx="362" cy="131" r="102" fill="var(--orange)" stroke="none" />
      <g strokeWidth=".6" opacity=".43">
        <path
          d="M84 69v261m143-253v246m152-283v293m147-235v239M38 266h504M38 217h504M113 138h431M152 109h390"
          strokeDasharray="5 5"
        />
        <path d="M21 295h559M54 305h469M148 315h251M147 295v40m276-40v40M32 289h534" />
        <path d="M101 171v-18l124-53 188 42v147M155 135v154m322-119V89l-54 21v152" />
        <path d="M124 312v18m322-18v18M124 323h322m-326 3 8-6m314 6 8-6" />
      </g>
      <g className="drawing-front" strokeWidth="1.35" strokeLinejoin="round">
        <path d="M41 289h531M73 289v-77l141-27 209 18v86M73 212l214 14 136-23M286 226v63M73 221l214 13 136-24M75 281l212 3 136-5" />
        <path d="M167 201v-68l99-30 122 24v71M167 133l126 20 95-26M167 141l126 20 95-26M293 153v71M175 143v59m12-57v57m82-46v68M306 159v59m69-79v59" />
        <path d="m188 190 81 10m-81-51 81 12v45l-81-10zm119-26 67-20v40l-67 15zm-70-15v45m-29-51v47" />
        <path d="M89 222v62m15-61v61m12-59v57m20-56v57m62-54v54m73-50v51M236 232v51m85-54v50m71-62v62m14-65v64" />
        <path d="m423 226 85 4v59m-84-56 85 4 24-9v61M471 236v52m-34-54v53m60-50v50M279 246l-65-3v33l65 1" />
        <path d="M109 253v24l27 1m257-52-61 10v38l59-5" />
        {Array.from({ length: 12 }, (_, i) => (
          <path key={i} d={`M${145 + i * 4} ${227 + i * 0.2}v54`} strokeWidth=".75" />
        ))}
        <path d="M276 288h147l-13 4H270zm-8 6h148l-12 5H260z" />
      </g>
    </svg>
  );
}
