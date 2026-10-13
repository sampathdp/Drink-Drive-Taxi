/**
 * Original illustrated city skyline (footer / promo backdrop).
 * Generated deterministically so server and client markup always match.
 */

interface SkylineProps {
  className?: string;
  tone?: "dark" | "light";
}

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function Skyline({ className, tone = "dark" }: SkylineProps) {
  const W = 1440;
  const H = 260;
  const ground = 250;
  const r = rng(7);
  const palette =
    tone === "dark"
      ? { back: "#3a3a3a", grey: "#505050", white: "#d9d9d9", orange: "#efad11", orange2: "#c98f0a", win: "#ffd56b", winDark: "#2a2a2a", tree: "#4a4a4a" }
      : { back: "#eceef2", grey: "#e2e5ea", white: "#f6f7f9", orange: "#f8e2a6", orange2: "#f3d27a", win: "#ffffff", winDark: "#d5d9df", tree: "#dfe2e7" };

  // back layer
  const back: { x: number; w: number; h: number }[] = [];
  for (let x = 0; x < W; ) {
    const w = 40 + r() * 70;
    back.push({ x, w, h: 80 + r() * 120 });
    x += w + 4;
  }
  // front buildings
  type B = { x: number; w: number; h: number; c: string; wc: string };
  const front: B[] = [];
  const colors = [palette.orange, palette.grey, palette.white, palette.orange2, palette.grey];
  for (let x = 10; x < W; ) {
    const w = 50 + r() * 80;
    const c = colors[Math.floor(r() * colors.length)];
    front.push({ x, w, h: 60 + r() * 120, c, wc: c === palette.grey ? palette.win : palette.winDark });
    x += w + 30 + r() * 60;
  }
  const trees = Array.from({ length: 10 }, (_, i) => ({ x: 60 + i * 140 + r() * 40, s: 0.8 + r() * 0.5 }));
  const lamps = Array.from({ length: 8 }, (_, i) => 120 + i * 180);

  return (
    <svg className={className} viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      {back.map((b, i) => (
        <rect key={`b${i}`} x={b.x} y={ground - b.h} width={b.w} height={b.h} fill={palette.back} />
      ))}
      {front.map((b, i) => {
        const cols = Math.max(2, Math.floor((b.w - 12) / 14));
        const rows = Math.floor((b.h - 20) / 18);
        return (
          <g key={`f${i}`}>
            <rect x={b.x} y={ground - b.h} width={b.w} height={b.h} fill={b.c} />
            <rect x={b.x - 3} y={ground - b.h - 6} width={b.w + 6} height={6} fill={b.c} opacity=".85" />
            {Array.from({ length: rows }).map((_, ry) =>
              Array.from({ length: cols }).map((__, cx) => (
                <rect
                  key={`${ry}-${cx}`}
                  x={b.x + 8 + cx * ((b.w - 16) / cols)}
                  y={ground - b.h + 12 + ry * 18}
                  width={Math.max(5, (b.w - 16) / cols - 5)}
                  height="10"
                  fill={b.wc}
                  opacity={0.75}
                />
              )),
            )}
          </g>
        );
      })}
      {trees.map((t, i) => (
        <g key={`t${i}`} transform={`translate(${t.x} ${ground}) scale(${t.s})`} fill={palette.tree}>
          <rect x="-2" y="-30" width="4" height="30" />
          <ellipse cx="0" cy="-48" rx="16" ry="24" />
        </g>
      ))}
      {lamps.map((x) => (
        <g key={`l${x}`} fill={palette.orange}>
          <rect x={x} y={ground - 70} width="3" height="70" fill={palette.tree} />
          <rect x={x - 14} y={ground - 72} width="31" height="3" fill={palette.tree} />
          <circle cx={x - 14} cy={ground - 66} r="4" />
          <circle cx={x + 17} cy={ground - 66} r="4" />
        </g>
      ))}
      <rect x="0" y={ground} width={W} height={H - ground} fill={tone === "dark" ? "#1a1a1a" : "#e6e8ec"} />
      {/* little cars */}
      {[220, 980, 1240].map((x, i) => (
        <g key={`c${i}`} transform={`translate(${x} ${ground - 22})`}>
          <path d="M4 18 L4 10 Q6 6 12 5 L20 0 L40 0 L48 6 Q56 7 58 12 L58 18 Z" fill={i === 1 ? "#f2f2f2" : "#efad11"} />
          <rect x="22" y="2" width="8" height="5" fill="#2a2a2a" />
          <rect x="32" y="2" width="9" height="5" fill="#2a2a2a" />
          <rect x="10" y="11" width="44" height="3" fill="#222" opacity=".6" />
          <circle cx="16" cy="19" r="4.5" fill="#222" />
          <circle cx="47" cy="19" r="4.5" fill="#222" />
        </g>
      ))}
    </svg>
  );
}
