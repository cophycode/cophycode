import { useEffect, useRef } from "react";

export function Cursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    document.documentElement.classList.add("has-cursor");

    const dot = dotRef.current!;
    const ring = ringRef.current!;
    const label = labelRef.current!;

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { x: target.x, y: target.y };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      dot.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
    };

    const loop = () => {
      ringPos.x += (target.x - ringPos.x) * 0.18;
      ringPos.y += (target.y - ringPos.y) * 0.18;
      ring.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      label.style.transform = `translate3d(${ringPos.x}px, ${ringPos.y}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    const setState = (state: "default" | "hover" | "link" | "view", text?: string) => {
      ring.dataset.state = state;
      label.dataset.state = state;
      label.textContent = text ?? "";
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-cursor]");
      if (!el) {
        setState("default");
        return;
      }
      const kind = el.dataset.cursor || "hover";
      const text = el.dataset.cursorText;
      setState(kind as "hover" | "link" | "view", text);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[100] h-1.5 w-1.5 rounded-full bg-acid mix-blend-difference"
        aria-hidden
      />
      <div
        ref={ringRef}
        data-state="default"
        className="pointer-events-none fixed left-0 top-0 z-[99] h-10 w-10 rounded-full border border-cream/40 transition-[width,height,background,border-color] duration-300 ease-out data-[state=hover]:h-14 data-[state=hover]:w-14 data-[state=hover]:border-acid data-[state=link]:h-16 data-[state=link]:w-16 data-[state=link]:bg-acid data-[state=link]:border-acid data-[state=view]:h-24 data-[state=view]:w-24 data-[state=view]:bg-acid data-[state=view]:border-acid"
        aria-hidden
      />
      <div
        ref={labelRef}
        data-state="default"
        className="pointer-events-none fixed left-0 top-0 z-[101] text-[10px] font-medium uppercase tracking-[0.2em] text-ink opacity-0 data-[state=link]:opacity-100 data-[state=view]:opacity-100"
        aria-hidden
      />
    </>
  );
}
