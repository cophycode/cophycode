import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const start = performance.now();
    const duration = 1100;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      setPct(Math.round(p * 100));
      if (p < 1 && !cancelled) requestAnimationFrame(tick);
      else setTimeout(() => !cancelled && setDone(true), 220);
    };
    requestAnimationFrame(tick);
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[120] flex items-end justify-between bg-ink px-6 pb-10 pt-10 text-cream transition-transform duration-[900ms] ease-[cubic-bezier(.76,0,.24,1)] md:px-10 ${
        done ? "-translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={done}
    >
      <div className="font-display text-[clamp(4rem,16vw,12rem)] leading-none">
        {pct}<span className="text-acid">.</span>
      </div>
      <div className="flex flex-col items-end gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <span>Loading studio</span>
        <span className="text-cream">Shahan K · 2026</span>
      </div>
    </div>
  );
}
