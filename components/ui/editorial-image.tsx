import Image from "next/image";
import { media, type Drawing } from "@/content/media";
import { cn } from "@/lib/cn";

const showBriefs = process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_SHOW_MEDIA_BRIEFS === "true";

/**
 * Renders a licensed photograph from the media registry, or, until one is
 * supplied, an architectural line drawing in the same frame (never unlicensed
 * stock). Frames keep their proportions, so approved photography drops in
 * without layout changes.
 */
export function EditorialImage({
  slot,
  className,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority,
  drawing,
}: {
  slot: keyof typeof media | string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  /** Overrides the slot's drawing when no photograph is available. */
  drawing?: Drawing;
  /** @deprecated kept for older call sites */
  variant?: number;
}) {
  const m = media[slot];
  const pos = /(^|\s)absolute(\s|$)/.test(className ?? "") ? "" : "relative";
  if (m?.src) {
    return (
      <div className={cn(pos, "overflow-hidden bg-n-100", className)}>
        <Image src={m.src} alt={m.alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={m?.alt ?? "Construction site"}
      className={cn(pos, "overflow-hidden bg-[#EEF3F0] bg-[linear-gradient(to_right,rgb(2_16_43/0.045)_1px,transparent_1px),linear-gradient(to_bottom,rgb(2_16_43/0.045)_1px,transparent_1px)] bg-[size:20px_20px]", className)}
    >
      <DrawingSvg kind={drawing ?? m?.drawing ?? "tower"} />
      {showBriefs && m && (
        <p className="absolute inset-x-3 bottom-3 max-w-[560px] rounded-[4px] bg-white/90 px-2.5 py-1.5 text-[11.5px] leading-4 text-n-600 shadow-[0_0_0_1px_var(--n-150)]">
          <span className="font-semibold text-n-800">Photography slot</span> · {m.brief}
        </p>
      )}
    </div>
  );
}

const ink = "#02102B";
const teal = "#009DA5";

function Figure({ x, y, s = 1, hat = true }: { x: number; y: number; s?: number; hat?: boolean }) {
  // A simple standing figure in hard hat, drawn as an architect would on an elevation.
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={ink} strokeWidth={1.1 / s} fill="none" opacity="0.7">
      <circle cx="0" cy="-27" r="3.4" />
      {hat && <path d="M-4.2 -28.6 Q0 -33.5 4.2 -28.6 Z" fill={teal} stroke={teal} opacity="0.9" />}
      <path d="M0 -23.5 L0 -10 M0 -10 L-3.2 0 M0 -10 L3.2 0 M0 -20.5 L-4.6 -13.5 M0 -20.5 L4.4 -14" />
    </g>
  );
}

function DrawingSvg({ kind }: { kind: Drawing }) {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax meet" className="absolute inset-x-0 bottom-[6%] h-[88%] w-full" aria-hidden="true">
      <g fill="none" stroke={ink} strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round">
        {kind === "tower" && <Tower />}
        {kind === "residential" && <Residential />}
        {kind === "civil" && <Civil />}
        {kind === "plan" && <Plan />}
        {kind === "interior" && <Interior />}
      </g>
    </svg>
  );
}

function Ground() {
  return (
    <>
      <line x1="0" x2="800" y1="440" y2="440" strokeOpacity="0.8" />
      {Array.from({ length: 40 }, (_, i) => (
        <line key={i} x1={i * 20} x2={i * 20 - 10} y1="440" y2="452" strokeOpacity="0.25" />
      ))}
    </>
  );
}

function Tower() {
  const floors = 7;
  const cols = [300, 360, 420, 480, 540];
  return (
    <>
      <Ground />
      {/* structural frame, top floors still open */}
      {Array.from({ length: floors }, (_, f) => (
        <line key={f} x1="290" x2="550" y1={440 - (f + 1) * 40} y2={440 - (f + 1) * 40} strokeWidth="2.2" strokeOpacity="0.7" />
      ))}
      {cols.map((x) => <line key={x} x1={x} x2={x} y1="440" y2={x > 480 ? 200 : 160} strokeWidth="1.6" />)}
      {/* glazing on lower floors */}
      {[0, 1, 2].map((f) => cols.slice(0, -1).map((x) => (
        <rect key={`${f}-${x}`} x={x + 8} y={440 - (f + 1) * 40 + 8} width="44" height="26" strokeOpacity="0.3" />
      )))}
      {/* scaffold */}
      {[0, 1, 2, 3, 4, 5].map((f) => <line key={f} x1="555" x2="585" y1={440 - f * 40} y2={440 - f * 40} strokeOpacity="0.35" />)}
      <line x1="555" x2="555" y1="440" y2="200" strokeOpacity="0.35" />
      <line x1="585" x2="585" y1="440" y2="200" strokeOpacity="0.35" />
      {[0, 1, 2, 3, 4].map((f) => <line key={f} x1="555" x2="585" y1={440 - f * 40} y2={400 - f * 40} strokeOpacity="0.25" />)}
      {/* tower crane */}
      <g stroke={teal} strokeOpacity="0.95" strokeWidth="1.3">
        <line x1="640" x2="640" y1="440" y2="70" />
        <line x1="656" x2="656" y1="440" y2="70" />
        {Array.from({ length: 18 }, (_, i) => <line key={i} x1="640" x2="656" y1={440 - i * 20.5} y2={420 - i * 20.5} strokeOpacity="0.6" />)}
        <line x1="380" x2="740" y1="70" y2="70" />
        <line x1="380" x2="740" y1="82" y2="82" />
        {Array.from({ length: 18 }, (_, i) => <line key={i} x1={380 + i * 20} x2={400 + i * 20} y1="82" y2="70" strokeOpacity="0.6" />)}
        <path d="M648 70 L648 40 L400 70 M648 40 L740 70" strokeOpacity="0.7" />
        <rect x="700" y="82" width="34" height="18" />
        <line x1="460" x2="460" y1="82" y2="200" strokeDasharray="3 4" />
        <path d="M452 200 h16 v10 h-16 z" />
      </g>
      {/* site cabin and people */}
      <rect x="80" y="404" width="110" height="36" />
      <rect x="92" y="414" width="22" height="14" strokeOpacity="0.4" />
      <rect x="126" y="414" width="22" height="14" strokeOpacity="0.4" />
      <Figure x={220} y={440} />
      <Figure x={236} y={440} />
      <Figure x={330} y={160} s={0.8} />
      <Figure x={512} y={240} s={0.8} />
      <Dims x1={290} x2={550} y={470} />
    </>
  );
}

function Residential() {
  return (
    <>
      <Ground />
      {[0, 1].map((b) => {
        const x = 120 + b * 300;
        return (
          <g key={b}>
            <rect x={x} y="290" width="240" height="150" strokeWidth="1.6" strokeOpacity="0.75" />
            <line x1={x} x2={x + 240} y1="365" y2="365" strokeOpacity="0.5" />
            {[0, 1, 2, 3].map((i) => (
              <g key={i}>
                <rect x={x + 18 + i * 57} y="305" width="34" height="44" strokeOpacity="0.35" />
                <rect x={x + 18 + i * 57} y="380" width="34" height="44" strokeOpacity="0.35" />
              </g>
            ))}
            {b === 0 ? (
              <path d={`M${x - 10} 290 L${x + 120} 210 L${x + 250} 290`} strokeWidth="1.6" strokeOpacity="0.75" />
            ) : (
              <g stroke={teal} strokeOpacity="0.9">
                {/* roof trusses going up */}
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <path key={i} d={`M${x + i * 40} 290 L${x + Math.min(i * 40, 240) / 2 + 60} ${290 - (i <= 3 ? i : 6 - i) * 26}`} strokeOpacity="0.5" />
                ))}
                <path d={`M${x - 10} 290 L${x + 120} 210`} />
              </g>
            )}
          </g>
        );
      })}
      {/* scaffold on second block */}
      {[0, 1, 2, 3].map((f) => <line key={f} x1="410" x2="425" y1={440 - f * 50} y2={440 - f * 50} strokeOpacity="0.35" />)}
      <line x1="410" x2="410" y1="440" y2="290" strokeOpacity="0.35" />
      <line x1="425" x2="425" y1="440" y2="290" strokeOpacity="0.35" />
      <Figure x={372} y={440} />
      <Figure x={388} y={440} hat />
      <Figure x={690} y={440} />
      <path d="M40 440 Q60 380 80 440" strokeOpacity="0.4" />
      <path d="M760 440 Q775 395 790 440" strokeOpacity="0.4" />
      <Dims x1={120} x2={360} y={470} />
    </>
  );
}

function Civil() {
  return (
    <>
      <line x1="0" x2="800" y1="230" y2="230" strokeOpacity="0.35" />
      <path d="M0 500 L360 230 L440 230 L800 500" strokeWidth="1.6" strokeOpacity="0.7" />
      <path d="M400 230 L400 500" strokeDasharray="10 12" stroke={teal} strokeOpacity="0.9" />
      <path d="M160 500 L380 230 M640 500 L420 230" strokeOpacity="0.3" />
      {/* culvert / drainage */}
      <path d="M90 470 L150 425 L200 425 L140 470 Z" strokeOpacity="0.6" />
      <ellipse cx="175" cy="425" rx="25" ry="8" strokeOpacity="0.5" />
      {/* excavator */}
      <g transform="translate(560 360)" strokeOpacity="0.75">
        <rect x="0" y="30" width="90" height="18" rx="9" />
        <rect x="14" y="0" width="56" height="30" />
        <rect x="46" y="4" width="20" height="18" strokeOpacity="0.4" />
        <path d="M70 10 L130 -30 L160 20" stroke={teal} />
        <path d="M150 20 l18 0 l-6 14 z" stroke={teal} />
      </g>
      {/* survey pegs */}
      {[0, 1, 2, 3].map((i) => <line key={i} x1={330 - i * 50} x2={330 - i * 50} y1={300 + i * 40} y2={286 + i * 40} stroke={teal} />)}
      <Figure x={470} y={330} s={0.9} />
      <Figure x={490} y={336} s={0.9} />
      <Figure x={250} y={420} />
      {/* skyline */}
      <path d="M20 230 v-30 h40 v-14 h30 v44 M600 230 v-40 h26 v20 h40 v20 M700 230 v-26 h50 v26" strokeOpacity="0.3" />
    </>
  );
}

function Plan() {
  const xs = [180, 300, 420, 540, 660];
  const ys = [120, 220, 320, 400];
  return (
    <>
      {xs.map((x, i) => (
        <g key={x}>
          <line x1={x} x2={x} y1="70" y2="450" strokeDasharray="14 6 2 6" strokeOpacity="0.35" />
          <circle cx={x} cy="52" r="12" />
          <text x={x} y="56.5" textAnchor="middle" fontSize="12" fill={ink} fillOpacity="0.65" stroke="none" fontFamily="ui-sans-serif, system-ui">{i + 1}</text>
        </g>
      ))}
      {ys.map((y, i) => (
        <g key={y}>
          <line x1="140" x2="700" y1={y} y2={y} strokeDasharray="14 6 2 6" strokeOpacity="0.35" />
          <circle cx="118" cy={y} r="12" />
          <text x="118" y={y + 4.5} textAnchor="middle" fontSize="12" fill={ink} fillOpacity="0.65" stroke="none" fontFamily="ui-sans-serif, system-ui">{"ABCD"[i]}</text>
        </g>
      ))}
      <path d="M180 120 H660 V400 H420 V320 H180 Z" strokeWidth="2.2" strokeOpacity="0.75" />
      {xs.flatMap((x) => ys.filter((y) => !(x < 420 && y === 400)).map((y) => <rect key={`${x}${y}`} x={x - 6} y={y - 6} width="12" height="12" fill={ink} fillOpacity="0.5" stroke="none" />))}
      {/* the area being worked today */}
      <rect x="300" y="120" width="240" height="100" fill={teal} fillOpacity="0.12" stroke={teal} strokeWidth="1.4" />
      <path d="M560 260 a50 50 0 0 1 50 50" strokeOpacity="0.45" />
      <line x1="560" x2="560" y1="260" y2="310" strokeOpacity="0.45" />
      <Dims x1={180} x2={660} y={470} />
      <path d="M740 90 l0 -30 m0 0 l-6 12 m6 -12 l6 12" strokeOpacity="0.6" />
    </>
  );
}

function Interior() {
  return (
    <>
      {/* site office: drawings on the wall, table, two people */}
      <line x1="0" x2="800" y1="420" y2="420" strokeOpacity="0.7" />
      <rect x="90" y="110" width="220" height="150" strokeOpacity="0.6" />
      <g strokeOpacity="0.4">
        <path d="M110 240 V140 H200 V190 H290 V240 Z" />
        <line x1="110" x2="290" y1="190" y2="190" strokeDasharray="6 4" />
      </g>
      <rect x="350" y="130" width="140" height="100" stroke={teal} strokeOpacity="0.9" />
      {[0, 1, 2, 3].map((i) => <line key={i} x1="365" x2={365 + 60 + i * 12} y1={152 + i * 18} y2={152 + i * 18} stroke={teal} strokeOpacity="0.6" />)}
      <rect x="560" y="80" width="170" height="210" strokeOpacity="0.5" />
      <line x1="645" x2="645" y1="80" y2="290" strokeOpacity="0.3" />
      <line x1="560" x2="730" y1="185" y2="185" strokeOpacity="0.3" />
      <path d="M260 330 H600 M280 330 V420 M580 330 V420" strokeWidth="1.6" strokeOpacity="0.75" />
      <rect x="340" y="306" width="90" height="24" strokeOpacity="0.6" />
      <path d="M460 330 l60 -6 l4 6" strokeOpacity="0.5" />
      <Figure x={240} y={420} s={1.5} hat={false} />
      <Figure x={630} y={420} s={1.5} />
    </>
  );
}

function Dims({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g strokeOpacity="0.4">
      <line x1={x1} x2={x2} y1={y} y2={y} />
      <line x1={x1} x2={x1} y1={y - 6} y2={y + 6} />
      <line x1={x2} x2={x2} y1={y - 6} y2={y + 6} />
      <line x1={x1 - 4} x2={x1 + 4} y1={y + 4} y2={y - 4} />
      <line x1={x2 - 4} x2={x2 + 4} y1={y + 4} y2={y - 4} />
    </g>
  );
}
