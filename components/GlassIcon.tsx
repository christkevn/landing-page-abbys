import { ForkIcon } from "./icons";

const COLORS: Record<string, string> = {
  E: "#3f2515", M: "#f2e7d4", Om: "#e6d6b6", W: "#c9dce2", Ar: "#8a5522", Bs: "#d89a3b",
  Rh: "#7b3f2a", Ha: "#b9824a", Ca: "#c47a2a", Sc: "#cf9440", Pe: "#f4a76b", Ly: "#f2c7cf",
  Ap: "#a9d46b", Mt: "#86ab52", St: "#d9344f", Bl: "#4aa8e0", Dc: "#4a2a1c", Mn: "#7fd1b0",
  Va: "#f5e6b8", Co: "#2a2220", Te: "#b5651d", F: "#fbf4e6", Cs: "#d98a2b", Sk: "#eadbb0",
  Oj: "#f2a33a", Of: "#f8dcae", Mg: "#f6b81c", Cp: "#6b4531",
};

const GLASS = "M8 10h28l-3 46H11z";

interface Layer { key: string; y: number; h: number }

function layers(recipe: string): Layer[] {
  const parts = recipe
    .split(",")
    .map((x) => /^([A-Za-z]+)([\d.]+)$/.exec(x.trim()))
    .filter((m): m is RegExpExecArray => m !== null)
    .map((m) => ({ key: m[1], w: Number(m[2]) }));
  const total = parts.reduce((s, p) => s + p.w, 0) || 1;
  let y = 56;
  return parts.map((p) => {
    const h = (44 * p.w) / total;
    y -= h;
    return { key: p.key, y, h };
  });
}

/** Gelas berlapis: urutan resep = dari dasar ke atas. Tanpa resep => ikon makanan. */
export function GlassIcon({ id, recipe }: { id: string; recipe: string }) {
  if (!recipe) {
    return (
      <span className="grid place-items-center w-11 h-[54px] shrink-0 text-copper">
        <ForkIcon className="w-[30px] h-[30px]" />
      </span>
    );
  }
  const clip = `glass-${id}`;
  return (
    <svg viewBox="0 0 44 60" width="40" height="54" className="shrink-0" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <path d={GLASS} />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        {layers(recipe).map((l, i) => (
          <rect key={i} x="0" y={l.y.toFixed(1)} width="44" height={(l.h + 0.4).toFixed(1)} fill={COLORS[l.key] ?? "#999"} />
        ))}
      </g>
      <path d={GLASS} fill="none" stroke="#c9bfa8" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>
  );
}
