import { useId } from "react";
import type { VehicleLivery, VehicleShape } from "@/types";

/**
 * Original side-profile vehicle artwork (front facing left, like the
 * reference hero car that drives in from the right).
 * Pure SVG — scales without quality loss and needs no image licence.
 */

interface ShapeDef {
  w: number;
  body: string;
  windows: string[];
  doors: number[];
  belt: number;
  wheels: [number, number];
  wheelY: number;
  r: number;
  headlight: string;
  taillight: string;
  checker: [number, number, number];
  sign: [number, number];
  rails?: string;
}

const SEDAN: ShapeDef = {
  w: 600,
  body: "M40,192 C30,190 28,170 34,158 L48,140 C60,128 100,120 150,116 L190,112 C215,100 240,80 262,66 C272,60 285,57 300,57 L400,57 C420,57 432,60 444,68 C470,84 490,100 505,108 L545,112 C560,114 568,120 570,132 L572,160 C572,178 566,190 556,192 Z",
  windows: [
    "M205,110 C228,96 250,80 268,70 C276,66 286,64 298,64 L345,64 L345,110 Z",
    "M355,64 L398,64 C414,64 424,67 434,73 C452,85 466,98 478,108 L478,110 L355,110 Z",
  ],
  doors: [200, 350, 490],
  belt: 113,
  wheels: [130, 455],
  wheelY: 180,
  r: 36,
  headlight: "M36,150 C44,140 64,136 86,137 L82,150 C66,152 50,154 36,155 Z",
  taillight: "M558,122 L571,126 L572,146 L560,144 Z",
  checker: [210, 480, 150],
  sign: [318, 40],
};

const SUV: ShapeDef = {
  w: 600,
  body: "M38,190 C28,186 26,166 32,152 L44,132 C56,120 96,112 150,108 L178,106 C196,88 214,66 230,52 C238,45 250,42 264,42 L500,42 C516,42 524,46 530,56 L556,100 C566,106 572,116 572,130 L574,170 C574,182 568,190 556,191 Z",
  windows: [
    "M192,104 C208,86 224,68 238,58 C244,54 252,52 262,52 L330,52 L330,104 Z",
    "M340,52 L440,52 L440,104 L340,104 Z",
    "M450,52 L498,52 C508,52 514,55 518,62 L540,104 L450,104 Z",
  ],
  doors: [186, 335, 445, 548],
  belt: 107,
  wheels: [128, 462],
  wheelY: 176,
  r: 38,
  headlight: "M34,140 C42,132 62,128 86,128 L82,141 C64,143 48,145 34,147 Z",
  taillight: "M560,108 L572,112 L573,140 L563,138 Z",
  checker: [196, 540, 146],
  sign: [356, 25],
  rails: "M252,39 L505,39",
};

const VAN: ShapeDef = {
  w: 620,
  body: "M36,190 C26,186 24,166 28,150 L40,124 C50,112 80,104 120,100 L150,98 C170,72 190,44 206,32 C214,26 226,24 240,24 L560,24 C578,24 588,30 590,44 L594,170 C594,182 588,190 576,191 Z",
  windows: [
    "M164,96 C180,72 196,52 210,42 C216,38 224,36 234,36 L282,36 L282,96 Z",
    "M292,36 L392,36 L392,96 L292,96 Z",
    "M402,36 L500,36 L500,96 L402,96 Z",
    "M510,36 L570,36 C577,36 580,40 580,46 L580,96 L510,96 Z",
  ],
  doors: [158, 287, 397, 505],
  belt: 99,
  wheels: [124, 498],
  wheelY: 178,
  r: 36,
  headlight: "M30,136 C38,126 56,120 80,118 L77,133 C58,135 44,138 30,141 Z",
  taillight: "M584,60 L593,62 L593,112 L584,110 Z",
  checker: [168, 572, 140],
  sign: [366, 8],
};

const LIMO: ShapeDef = {
  w: 780,
  body: "M40,192 C30,190 28,170 34,158 L48,140 C60,128 100,120 150,116 L190,112 C215,100 240,80 262,66 C272,60 285,57 300,57 L580,57 C600,57 612,60 624,68 C650,84 670,100 685,108 L725,112 C740,114 748,120 750,132 L752,160 C752,178 746,190 736,192 Z",
  windows: [
    "M205,110 C228,96 250,80 268,70 C276,66 286,64 298,64 L345,64 L345,110 Z",
    "M355,64 L470,64 L470,110 L355,110 Z",
    "M480,64 L525,64 L525,110 L480,110 Z",
    "M535,64 L578,64 C594,64 604,67 614,73 C632,85 646,98 658,108 L658,110 L535,110 Z",
  ],
  doors: [200, 350, 475, 530, 670],
  belt: 113,
  wheels: [130, 635],
  wheelY: 180,
  r: 36,
  headlight: "M36,150 C44,140 64,136 86,137 L82,150 C66,152 50,154 36,155 Z",
  taillight: "M738,122 L751,126 L752,146 L740,144 Z",
  checker: [210, 660, 150],
  sign: [400, 40],
};

const SHAPES: Record<VehicleShape, ShapeDef> = {
  sedan: SEDAN,
  hybrid: SEDAN,
  executive: SEDAN,
  suv: SUV,
  van: VAN,
  limo: LIMO,
};

const PAINT: Record<VehicleLivery, [string, string, string, string]> = {
  // top, mid, bottom, lower-skirt
  taxi: ["#ffd04d", "#ff9f0a", "#e08600", "#b86e00"],
  black: ["#5a5d63", "#26282c", "#111214", "#08090a"],
  white: ["#ffffff", "#eef0f3", "#cdd2d8", "#9aa1a9"],
  silver: ["#eef0f2", "#b9bec5", "#8d939b", "#5f656d"],
};

export interface VehicleIllustrationProps {
  shape?: VehicleShape;
  livery?: VehicleLivery;
  className?: string;
  /** Accessible label. Omit for decorative usage. */
  title?: string;
  /** Show the roof "TAXI" sign (defaults to true for taxi livery). */
  sign?: boolean;
}

export function VehicleIllustration({ shape = "sedan", livery = "black", className, title, sign }: VehicleIllustrationProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const s = SHAPES[shape];
  const [c1, c2, c3, c4] = PAINT[livery];
  const showSign = sign ?? livery === "taxi";
  const chrome = livery === "black" || shape === "executive" || shape === "limo";
  const groundY = s.wheelY + s.r + 2;
  const id = (n: string) => `${n}-${uid}`;

  return (
    <svg
      viewBox={`0 0 ${s.w} ${groundY + 12}`}
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient id={id("paint")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c1} />
          <stop offset="0.55" stopColor={c2} />
          <stop offset="1" stopColor={c3} />
        </linearGradient>
        <linearGradient id={id("glass")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#3b4754" />
          <stop offset="0.6" stopColor="#151b22" />
          <stop offset="1" stopColor="#0b0f13" />
        </linearGradient>
        <radialGradient id={id("rim")} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#f4f6f8" />
          <stop offset="0.55" stopColor="#b7bdc4" />
          <stop offset="1" stopColor="#6c737b" />
        </radialGradient>
        <radialGradient id={id("shadow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id("head")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#cfe6ff" />
        </linearGradient>
        <pattern id={id("check")} width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#fff" />
          <rect width="6" height="6" fill="#1b1b1b" />
          <rect x="6" y="6" width="6" height="6" fill="#1b1b1b" />
        </pattern>
        <clipPath id={id("body")}>
          <path d={s.body} />
        </clipPath>
      </defs>

      {/* ground shadow */}
      <ellipse cx={s.w / 2} cy={groundY} rx={s.w / 2 - 10} ry="12" fill={`url(#${id("shadow")})`} />

      {/* roof sign */}
      {showSign && (
        <g>
          <rect x={s.sign[0] + 10} y={s.sign[1] + 14} width="44" height="5" rx="1" fill="#1b1b1b" />
          <rect x={s.sign[0]} y={s.sign[1]} width="64" height="17" rx="4" fill="#ffc21a" stroke="#1b1b1b" strokeWidth="1.5" />
          <text
            x={s.sign[0] + 32}
            y={s.sign[1] + 13}
            textAnchor="middle"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="12"
            letterSpacing="1.5"
            fill="#1b1b1b"
          >
            TAXI
          </text>
        </g>
      )}
      {s.rails && <path d={s.rails} stroke="#1b1b1b" strokeWidth="4" strokeLinecap="round" />}

      {/* body */}
      <path d={s.body} fill={`url(#${id("paint")})`} />
      <g clipPath={`url(#${id("body")})`}>
        {/* lower skirt */}
        <rect x="0" y={s.wheelY - 2} width={s.w} height="40" fill={c4} opacity="0.55" />
        {/* shine */}
        <path
          d={`M40,${s.belt + 22} C${s.w * 0.33},${s.belt + 12} ${s.w * 0.66},${s.belt + 12} ${s.w},${s.belt + 18} L${s.w},${s.belt + 26} C${s.w * 0.66},${s.belt + 20} ${s.w * 0.33},${s.belt + 22} 40,${s.belt + 32} Z`}
          fill="#fff"
          opacity="0.22"
        />
        {/* character line */}
        <path d={`M30,${s.belt + 40} C${s.w * 0.3},${s.belt + 35} ${s.w * 0.7},${s.belt + 35} ${s.w},${s.belt + 40}`} stroke="#000" strokeOpacity="0.18" strokeWidth="2" fill="none" />
        {/* taxi checker band */}
        {livery === "taxi" && <rect x={s.checker[0]} y={s.checker[2]} width={s.checker[1] - s.checker[0]} height="12" fill={`url(#${id("check")})`} opacity="0.95" />}
        {/* door seams */}
        {s.doors.map((x) => (
          <path key={x} d={`M${x},${s.belt - 2} C${x - 3},${s.belt + 30} ${x - 3},${s.wheelY - 10} ${x + 2},${s.wheelY + 12}`} stroke="#000" strokeOpacity="0.28" strokeWidth="1.6" fill="none" />
        ))}
        {/* wheel arches */}
        {s.wheels.map((x) => (
          <circle key={x} cx={x} cy={s.wheelY} r={s.r + 6} fill="#141414" />
        ))}
      </g>

      {/* belt line highlight */}
      <path d={`M${s.doors[0] - 10},${s.belt} L${s.doors[s.doors.length - 1] + 30},${s.belt}`} stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" />

      {/* windows */}
      {s.windows.map((d, i) => (
        <path key={i} d={d} fill={`url(#${id("glass")})`} stroke={chrome ? "#d9dde2" : "#141414"} strokeWidth={chrome ? 2.5 : 2} strokeLinejoin="round" />
      ))}
      {/* glass reflection */}
      <path
        d={`M${s.doors[1] - 40},${s.belt - 6} L${s.doors[1] - 8},${s.belt - 44} L${s.doors[1] + 14},${s.belt - 44} L${s.doors[1] - 18},${s.belt - 6} Z`}
        fill="#fff"
        opacity="0.1"
      />

      {/* mirror */}
      <path d={`M${s.doors[0] + 2},${s.belt - 2} l14,-12 l12,0 l2,10 Z`} fill={c3} stroke="#141414" strokeWidth="1" />

      {/* handles */}
      {s.doors.slice(0, -1).map((x, i) => (
        <rect key={x} x={(x + s.doors[i + 1]) / 2 + 18} y={s.belt + 10} width="22" height="5" rx="2.5" fill="#000" opacity="0.35" />
      ))}

      {/* lights */}
      <path d={s.headlight} fill={`url(#${id("head")})`} stroke="#555" strokeWidth="1" />
      <path d={s.taillight} fill="#d7261e" stroke="#7a120d" strokeWidth="1" />
      {/* bumper grille hint */}
      <rect x="30" y={s.wheelY - 6} width="40" height="5" rx="2" fill="#141414" opacity="0.6" />

      {/* wheels */}
      {s.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy={s.wheelY} r={s.r} fill="#1b1b1b" />
          <circle cx={x} cy={s.wheelY} r={s.r - 4} fill="none" stroke="#333" strokeWidth="2" />
          <circle cx={x} cy={s.wheelY} r={s.r * 0.66} fill={`url(#${id("rim")})`} />
          {[0, 72, 144, 216, 288].map((a) => (
            <rect
              key={a}
              x={x - 3}
              y={s.wheelY - s.r * 0.64}
              width="6"
              height={s.r * 0.5}
              rx="2"
              fill="#7d848c"
              transform={`rotate(${a} ${x} ${s.wheelY})`}
            />
          ))}
          <circle cx={x} cy={s.wheelY} r="7" fill="#2a2a2a" />
          <circle cx={x} cy={s.wheelY} r="3" fill="#bfc5cc" />
        </g>
      ))}
    </svg>
  );
}
