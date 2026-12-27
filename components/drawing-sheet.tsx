type Drawing = "plan" | "section" | "joint";

export default function DrawingSheet({drawing, label}: {drawing: Drawing; label: string}) {
  return <figure className={`drawing-sheet drawing-${drawing}`} aria-label={label}>
    <svg viewBox="0 0 560 420" role="img">
      <g className="drawing-grid">
        <path d="M52 52H508M52 104H508M52 156H508M52 208H508M52 260H508M52 312H508M52 364H508"/>
        <path d="M72 34V386M136 34V386M200 34V386M264 34V386M328 34V386M392 34V386M456 34V386"/>
      </g>
      <g className="drawing-ghost">
        {drawing === "plan" && <><path d="M92 84H466V336H92ZM214 84V218H92M214 162H344V84M344 84V336M344 242H466"/><path d="M112 106H194V142H112M236 106H322V202H236M366 106H444V224H366M112 240H322V314H112M366 246H444V314H366"/></>}
        {drawing === "section" && <><path d="M68 326H492M108 326V232H210V326M210 232V138H364V326M364 138V216H458V326"/><path d="M92 232H226M194 138H380M348 216H474"/></>}
        {drawing === "joint" && <><path d="M154 72V348M154 348H470M224 126H416V294H224Z"/><path d="M104 126H204M104 294H204M124 102V318"/></>}
      </g>
      <g className="drawing-ink">
        {drawing === "plan" && <><path d="M82 72H476V346H82ZM208 72V214H82M208 154H350V72M350 72V346M350 234H476"/><path d="M208 186a28 28 0 0 1 28 28M350 206a28 28 0 0 0-28 28M82 372H476M82 362v20M476 362v20"/><circle cx="286" cy="280" r="46"/></>}
        {drawing === "section" && <><path d="M58 336H502M100 336V224H204V336M204 224V126H372V336M372 126V208H466V336"/><path d="M84 224H220M188 126H388M356 208H482"/><path d="M126 336V270H178V336M246 336V186H334V336M400 336V260H444V336"/></>}
        {drawing === "joint" && <><path d="M168 62V358M168 358H480M238 114H430V306H238Z"/><path d="M168 114H238M168 306H238M430 114V306"/><path d="M112 114H150M112 306H150M130 114V306M118 132L130 114L142 132M118 288L130 306L142 288"/><path d="M196 86H454M196 76v20M454 76v20"/></>}
      </g>
    </svg>
    <figcaption>{label}</figcaption>
  </figure>;
}
