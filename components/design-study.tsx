type Study = "Observe" | "Explore" | "Resolve" | "Realise";

function Figure({x, y}: {x: number; y: number}) {
  return <g transform={`translate(${x} ${y})`} stroke="#666" fill="#666">
    <circle cy="-24" r="3"/>
    <path d="M0 -20V-9M-5 -15H5M-5 0L0 -9L5 0" fill="none"/>
  </g>;
}

export default function DesignStudy({study}: {study: Study}) {
  return <svg className="design-study" viewBox="0 0 260 180" aria-hidden="true">
    {study === "Observe" && <>
      {Array.from({length: 7}, (_, i) => <path key={i} className="contour" pathLength="1"
        style={{animationDelay: `${i * 90}ms`}}
        d={`M19 ${30 + i * 18}c47 -25 71 28 119 12s66 21 103 10`}/>)}
      <g className="survey" stroke="#666">
        <path d="M93 98V135M119 58V19M66 72L119 58L147 85L93 98Z"/>
        <circle cx="119" cy="58" r="3" fill="#555"/>
      </g>
    </>}
    {study === "Explore" && <>
      <path d="M16 147H244"/>
      {[49, 80, 32].map((h, i) => <g key={h} transform={`translate(${25 + 72*i} ${108 + 8*i})`}>
        <g className="mass" style={{animationDelay: `${i * 180}ms`}}>
          <path fill="#d1d1d1" d={`M0 0l43 18v-${h}l-43 -18Z`}/>
          <path fill="#aaa" d={`M43 18l17 -17v-${h}l-17 17Z`}/>
          <path fill="#f7f7f7" d={`M0 -${h}l17 -17l43 18l-17 17Z`}/>
        </g>
      </g>)}
    </>}
    {study === "Resolve" && <>
      <path d="M42 16V162M218 16V162M130 16V162"/>
      {[0,1,2].map(i => <g key={i} transform={`translate(130 ${44 + i*42})`}>
        <g className={i === 0 ? "upper-plane" : i === 2 ? "lower-plane" : undefined}>
          <path d="M-88 0L0 -30L88 0L0 30Z" fill="#f3f3f3"/>
          <path d="M-88 0L0 30V37L-88 7Z" fill="#d5d5d5"/>
          <path d="M0 30L88 0V7L0 37Z" fill="#aaa"/>
        </g>
      </g>)}
    </>}
    {study === "Realise" && <>
      <path d="M31 127L130 85L229 127L130 169Z" fill="#eee"/>
      <path d="M74 119L129 96L184 119L129 143Z" fill="#ccc"/>
      <g className="walls">
        <path d="M31 127V47L130 7L229 47V127L130 87Z" fill="#bbb"/>
        <path d="M46 127V54L130 21V87L39 127Z" fill="#d6d6d6"/>
        <path d="M31 47L130 7L229 47L214 54L130 21L46 54Z" fill="#fafafa"/>
        <path d="M31 47L46 54V127H31Z" fill="#eee"/>
      </g>
      <g className="people"><Figure x={117} y={132}/><Figure x={148} y={114}/></g>
    </>}
  </svg>;
}
