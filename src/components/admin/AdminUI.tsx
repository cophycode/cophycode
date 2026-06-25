// Shared admin CRUD primitives
import { useState, useEffect, type ReactNode } from "react";

export function AdminPageHeader({
  title,
  count,
  onNew,
}: {
  title: string;
  count: number;
  onNew: () => void;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-4">
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          ( {count} items )
        </p>
        <h1 className="mt-2 font-display text-4xl text-cream md:text-5xl">{title}</h1>
      </div>
      <button
        onClick={onNew}
        className="rounded-full bg-acid px-5 py-2.5 text-xs uppercase tracking-[0.2em] text-ink"
      >
        + New
      </button>
    </div>
  );
}

export function AdminField({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

export function adminInputCls() {
  return "w-full rounded-sm border border-cream/15 bg-transparent px-3 py-2.5 text-sm text-cream outline-none focus:border-acid";
}

export function AdminModal({
  open,
  title,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm md:p-10">
      <div className="w-full max-w-2xl rounded-sm border border-cream/15 bg-card p-6 md:p-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl text-cream">{title}</h2>
          <button onClick={onClose} className="text-cream/60 hover:text-cream">
            ✕
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function useToggleEditor<T>() {
  const [editing, setEditing] = useState<T | null>(null);
  const [open, setOpen] = useState(false);
  const openWith = (row: T | null) => {
    setEditing(row);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    setEditing(null);
  };
  return { editing, open, openWith, close };
}
