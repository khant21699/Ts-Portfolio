import { useEffect, useState, type ComponentType } from "react";
import { motion, useTransform } from "framer-motion";
import { focus, heroDistance, type Focus } from "./scrollState";

/** Still drawing for reduced-motion and no-WebGL visitors. */
function StillStack() {
  return (
    <svg
      viewBox="-120 -150 240 300"
      className="absolute left-1/2 top-1/2 h-[60vh] -translate-x-1/2 -translate-y-1/2 lg:left-[79%]"
    >
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${(i - 1.5) * 52})`} stroke="rgb(var(--ink))">
          <path d="M-100 0 L0 50 L0 58 L-100 8 Z" fill="rgb(var(--plate-side))" />
          <path d="M100 0 L0 50 L0 58 L100 8 Z" fill="rgb(var(--plate-side))" />
          <path d="M0 -50 L100 0 L0 50 L-100 0 Z" fill={i === 0 ? "#ff5a1f" : "rgb(var(--surface))"} />
        </g>
      ))}
    </svg>
  );
}

export function Backdrop({ Scene }: { Scene: ComponentType | null }) {
  const [shown, setShown] = useState<Focus | null>(null);
  useEffect(() => focus.on("change", setShown), []);

  // On narrow screens text sits over the stack, so it recedes after the hero.
  const narrowOpacity = useTransform(heroDistance, [0, 0.6], [1, 0.1]);
  const [narrow, setNarrow] = useState(
    () => window.matchMedia("(max-width: 1023px)").matches
  );
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1023px)");
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden bg-paper">
      <div className="backdrop-grid absolute inset-0" />
      <motion.div className="absolute inset-0" style={{ opacity: narrow ? narrowOpacity : 1 }}>
        {Scene ? <Scene /> : <StillStack />}
      </motion.div>

      {Scene && shown && (
        <div className="absolute bottom-6 left-[76%] hidden w-max max-w-[22rem] -translate-x-1/2 border border-ink bg-surface px-4 py-3 text-center lg:block">
          <p className="font-display text-lg font-bold leading-tight">{shown.name}</p>
          <p className="text-sm text-ink/75">{shown.note}</p>
        </div>
      )}
    </div>
  );
}
