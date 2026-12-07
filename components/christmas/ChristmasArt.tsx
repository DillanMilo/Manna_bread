// Gold line art shared by the three Christmas concepts. All decorative: callers hide it from screen readers.

const GOLD = '#E2C27A';
const DEEP_GOLD = '#C9A84C';
const CREAM = '#F5F2ED';

// A hand-drawn style six-armed snowflake, centred on 0,0 in a 100 x 100 box.
export function LineSnowflake({ strokeWidth = 2.4 }: { strokeWidth?: number }) {
  return (
    <svg viewBox="-50 -50 100 100" fill="none">
      <g stroke={GOLD} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
        {[0, 60, 120, 180, 240, 300].map((angle) => (
          <g key={angle} transform={`rotate(${angle})`}>
            <path d="M0 -7V-44" />
            <path d="M0 -17L-9 -26M0 -17L9 -26" />
            <path d="M0 -30L-6 -36.5M0 -30L6 -36.5" />
            <path d="M0 -44L-2.6 -40.5M0 -44L2.6 -40.5" strokeWidth={strokeWidth * 0.8} />
          </g>
        ))}
        <path d="M0 -7L6 -3.5V3.5L0 7L-6 3.5V-3.5Z" fill={DEEP_GOLD} fillOpacity=".35" />
      </g>
    </svg>
  );
}

// A Victorian street lamp standing in a small drift of snow. Lantern centre sits at 60,80 in a 120 x 260 box.
export function Lamppost() {
  return (
    <svg viewBox="0 0 120 260" fill="none">
      <defs>
        <radialGradient id="xmas-lantern-glow" cx="50%" cy="55%" r="60%">
          <stop offset="0" stopColor="#FFF1C9" />
          <stop offset=".45" stopColor="#F1D48C" stopOpacity=".85" />
          <stop offset="1" stopColor={DEEP_GOLD} stopOpacity=".25" />
        </radialGradient>
      </defs>
      <path d="M47 100L42 62H78L73 100Z" fill="url(#xmas-lantern-glow)" />
      <g stroke={GOLD} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path d="M47 100L42 62H78L73 100Z" />
        <path d="M54 100L51.5 62M66 100L68.5 62M44 80H76" strokeWidth="1" strokeOpacity=".7" />
        <path d="M38 62H82L60 40Z" fill={DEEP_GOLD} fillOpacity=".25" />
        <path d="M60 40V31" />
        <circle cx="60" cy="27.5" r="3.2" fill={DEEP_GOLD} fillOpacity=".45" />
        <path d="M46 100H74L66 110H54Z" fill={DEEP_GOLD} fillOpacity=".25" />
        <path d="M37 120H83" />
        <path d="M37 120C32 120 31 113 35.5 112.5C38 112.5 38.5 116 36.5 116.5M83 120C88 120 89 113 84.5 112.5C82 112.5 81.5 116 83.5 116.5" strokeWidth="1.2" />
        <path d="M56.5 110V214M63.5 110V214" />
        <path d="M53 142H67M53 184H67M52.5 146H67.5" strokeWidth="1.2" />
        <path d="M56.5 214C55 224 50 230 46 236H74C70 230 65 224 63.5 214" fill={DEEP_GOLD} fillOpacity=".15" />
        <path d="M43 236H77V244H43Z" fill={DEEP_GOLD} fillOpacity=".2" />
      </g>
      <path d="M40.5 61.5C47 56.5 73 56.5 79.5 61.5C72 59.8 48 59.8 40.5 61.5Z" fill={CREAM} fillOpacity=".9" />
      <path d="M36 120.5C40 117.5 52 117.6 56 119.8M64 119.8C68 117.6 80 117.5 84 120.5" stroke={CREAM} strokeOpacity=".85" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 258C14 244 40 240 60 240C80 240 106 244 116 258Z" fill={CREAM} fillOpacity=".92" />
      <path d="M14 250C30 245 48 244 60 244" stroke="#FFFFFF" strokeOpacity=".6" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

// Three strands winding around a ring, which reads as a braided Christmas loaf (vánočka or stollen braid).
function braidStrand(radius: number, amplitude: number, lobes: number, phase: number) {
  const points: string[] = [];
  const steps = 240;
  for (let step = 0; step <= steps; step += 1) {
    const t = (step / steps) * Math.PI * 2;
    const r = radius + amplitude * Math.sin(lobes * t + phase);
    points.push(`${(r * Math.cos(t)).toFixed(2)} ${(r * Math.sin(t)).toFixed(2)}`);
  }
  return `M${points.join('L')}Z`;
}

const STRAND_PHASES = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
const WREATH_STRANDS = STRAND_PHASES.map((phase) => braidStrand(36, 5.2, 9, phase));

// A small evergreen sprig pointing up from 0,0.
function Sprig({ transform }: { transform: string }) {
  return (
    <g transform={transform} stroke={GOLD} strokeLinecap="round" fill="none">
      <path d="M0 0C0 -6 0.5 -12 0 -18" strokeWidth="1.1" />
      {[-3, -7, -11, -15].map((y, index) => (
        <path key={y} d={`M0 ${y}L-${5 - index}  ${y - 4}M0 ${y}L${5 - index} ${y - 4}`} strokeWidth=".9" />
      ))}
    </g>
  );
}

function Berries({ x, y }: { x: number; y: number }) {
  return (
    <g fill="#F1D48C" stroke={DEEP_GOLD} strokeWidth=".6">
      <circle cx={x} cy={y} r="2.1" />
      <circle cx={x + 3.6} cy={y + 1.4} r="1.8" />
      <circle cx={x + 1} cy={y + 3.6} r="1.7" />
    </g>
  );
}

// The braided bread wreath with sprigs, berries and a ribbon. Centred on 0,0 in a 100 x 100 box.
export function BraidedWreath() {
  return (
    <svg viewBox="-50 -50 100 100" fill="none">
      <circle r="36" stroke={DEEP_GOLD} strokeOpacity=".22" strokeWidth="13" />
      {WREATH_STRANDS.map((d) => (
        <g key={d}>
          <path d={d} stroke="#1F2B24" strokeWidth="5.4" strokeLinejoin="round" />
          <path d={d} stroke={GOLD} strokeWidth="3.4" strokeLinejoin="round" />
          <path d={d} stroke="#FFF1C9" strokeOpacity=".35" strokeWidth=".8" />
        </g>
      ))}
      <Sprig transform="translate(-30 26) rotate(-128)" />
      <Sprig transform="translate(-24 31) rotate(-150)" />
      <Sprig transform="translate(30 26) rotate(128)" />
      <Sprig transform="translate(24 31) rotate(150)" />
      <Sprig transform="translate(-6 -36) rotate(-68)" />
      <Sprig transform="translate(6 -36) rotate(68)" />
      <Berries x={-2.5} y={-40} />
      <Berries x={-29} y={21} />
      <Berries x={25} y={21} />
      <g stroke={GOLD} strokeWidth="1.3" strokeLinejoin="round" strokeLinecap="round" fill={DEEP_GOLD} fillOpacity=".35">
        <path d="M0 37C-4 31 -13 30 -13 35.5C-13 41 -4 40 0 37Z" />
        <path d="M0 37C4 31 13 30 13 35.5C13 41 4 40 0 37Z" />
        <path d="M-1 38L-6 48M1 38L6 48" fill="none" />
        <circle cx="0" cy="37" r="2.2" />
      </g>
    </svg>
  );
}

// A short braided strand with a sprig at each end, used as a section divider flourish.
export function BraidFlourish() {
  const strand = (phase: number) => {
    const points: string[] = [];
    for (let x = -46; x <= 46; x += 2) {
      points.push(`${x} ${(3.4 * Math.sin(x * 0.34 + phase)).toFixed(2)}`);
    }
    return `M${points.join('L')}`;
  };
  return (
    <svg viewBox="-110 -14 220 28" fill="none">
      <path d="M-108 0H-62M62 0H108" stroke={DEEP_GOLD} strokeOpacity=".55" strokeWidth=".8" />
      {STRAND_PHASES.map((phase) => (
        <g key={phase}>
          <path d={strand(phase)} stroke="#1F2B24" strokeOpacity=".6" strokeWidth="3.6" strokeLinecap="round" />
          <path d={strand(phase)} stroke={GOLD} strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
      <Sprig transform="translate(-50 0) rotate(-90)" />
      <Sprig transform="translate(50 0) rotate(90)" />
      <circle cx="-60" r="1.6" fill="#F1D48C" />
      <circle cx="60" r="1.6" fill="#F1D48C" />
    </svg>
  );
}

// A four-point glint for shimmer and sparkle.
export function Glint() {
  return (
    <svg viewBox="-10 -10 20 20" fill="none">
      <path d="M0 -10L1.6 -1.6L10 0L1.6 1.6L0 10L-1.6 1.6L-10 0L-1.6 -1.6Z" fill="#FFF1C9" />
    </svg>
  );
}

// A low line-art evergreen, used at the edges of the lamplight scene.
export function LinePine() {
  return (
    <svg viewBox="0 0 40 70" fill="none" preserveAspectRatio="xMidYMax meet">
      <g stroke={GOLD} strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 4L8 24H14L5 40H12L2 58H38L28 40H35L26 24H32Z" fill={DEEP_GOLD} fillOpacity=".12" />
        <path d="M20 58V68" />
      </g>
      <path d="M8 24C12 22 15 22 18 23M5 40C10 37.5 14 37.5 18 39M2 58C10 55 18 55 24 56.5" stroke={CREAM} strokeOpacity=".8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
