// Classical column capital — Ionic style
const CAP = `\
         . ' . ' . ' . ' . ' . ' . ' . ' .
        ' . ' . ' . ' . ' . ' . ' . ' . ' '
       . ' . ' . ' . ' . ' . ' . ' . ' . ' .
      ' . ' . ' . _________________ . ' . ' '
     . ' . ' . /. ' . ' . ' . ' . '. ' . ' .
    ' . ' . ' / ' . ' . ' . ' . ' . \' . ' '
   . ' . ' ./ . ' . ' . ' . ' . ' . '\. ' . .
  ' . ' . '/ ' . ' . ' . ' . ' . ' . '\' . ' '
 . ' . ' .|. ' . ' . ' . ' . ' . ' . '|. ' . .
' . ' . ' | ' . ' . ' . ' . ' . ' . ' | ' . ' '
 . ' . ' .|. ' . _________________. ' .|. ' . .
  ' . ' . | ' . |~~~~~~~~~~~~~~~~~|. ' | ' . ' '
   . ' . '|. ' .|~~~~~~~~~~~~~~~~~|. '.|. ' . .
    ' . ' || ' . |~~~~~~~~~~~~~~~~~| . || ' . ' '
     . ' '||. ' |=================| '.||| . ' .
      ' . '|| ' |=================|. '||| ' . ''
       . ' ||. '|=================|' .||. ' . .
        ' . ||__|=================|__|| ' . ' '
         . '|____|_______________|____|. ' . .
          ' |_______________________|' . ' . ''`;

// Shaft section — one repeating tile (3 lines), will be stacked
const SHAFT_TILE = `\
          | ' : ' : ' : ' : ' : ' |
          |: ' : ' : ' : ' : ' : ':|
          | ' : ' : ' : ' : ' : ' |`;

// Base molding
const BASE = `\
          |___________________________|
         /|___________________________|\\
        / |___________________________| \\
       /__|___________________________|__\\
      |_____|_____________________|_____|
     /_______________________________ ____\\
    |_______________________________________|\
`;

// Small capital
const CAP_SM = `\
      . ' . ' . ' . ' . ' . '
     ' . ' . ' . ' . ' . ' . '
    . ' . _________________ . '
   ' . '/. ' . ' . ' . ' . '\. '
  . '  / ' . ' . ' . ' . ' . \  .
 ' . '|. ' . ' . ' . ' . ' . '|. '
  . ' | ' ._______________ . ' |' .
   ' .|. '.|~~~~~~~~~~~~~|'. '.|. '
    . || . |~~~~~~~~~~~~~| . || . '
   ' '||. '|=============|. '||' . '
    . ||' .|=============|. '|| . '
   ' '||___|=============|___||' . '
    . |____|_____________|____|. '
     '|____|___________|____|' . '`;

const SHAFT_TILE_SM = `\
     | ' : ' : ' : ' |
     |: ' : ' : ' : ':|
     | ' : ' : ' : ' |`;

const BASE_SM = `\
     |___________________|
    /|___________________|\\
   / |___________________| \\
  /__|___________________|__\\
 |___________________________|`;

function buildPillar(cap: string, shaftTile: string, base: string, shaftRepeats: number): string {
  const shaft = Array(shaftRepeats).fill(shaftTile).join("\n");
  return [cap, shaft, base].join("\n");
}

const PILLAR_LG = buildPillar(CAP, SHAFT_TILE, BASE, 22);
const PILLAR_MD = buildPillar(CAP_SM, SHAFT_TILE_SM, BASE_SM, 22);
const PILLAR_SM_ART = buildPillar(CAP_SM, SHAFT_TILE_SM, BASE_SM, 14);

export default function PillarBackground() {
  return (
    <div
      aria-hidden
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      {/* Leftmost pillar — very faint, partially cut off */}
      <pre
        style={{
          position: "absolute",
          bottom: 0,
          left: "-80px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "9px",
          lineHeight: "1.4",
          color: "#ebebeb",
          opacity: 0.05,
          whiteSpace: "pre",
          userSelect: "none",
          margin: 0,
        }}
      >
        {PILLAR_SM_ART}
      </pre>

      {/* Middle-right pillar — medium */}
      <pre
        style={{
          position: "absolute",
          bottom: 0,
          right: "260px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "10.5px",
          lineHeight: "1.4",
          color: "#ebebeb",
          opacity: 0.10,
          whiteSpace: "pre",
          userSelect: "none",
          margin: 0,
        }}
      >
        {PILLAR_MD}
      </pre>

      {/* Rightmost large pillar — most prominent */}
      <pre
        style={{
          position: "absolute",
          bottom: 0,
          right: "-20px",
          fontFamily: "'JetBrains Mono', monospace",
          fontSize: "13px",
          lineHeight: "1.4",
          color: "#ebebeb",
          opacity: 0.16,
          whiteSpace: "pre",
          userSelect: "none",
          margin: 0,
        }}
      >
        {PILLAR_LG}
      </pre>
    </div>
  );
}
