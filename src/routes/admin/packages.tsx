import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  usePackages,
  useUpsertRow,
  useDeleteRow,
  type Package,
} from "../../lib/cms";
import {
  AdminPageHeader,
  AdminField,
  AdminModal,
  adminInputCls,
  useToggleEditor,
} from "../../components/admin/AdminUI";

export const Route = createFileRoute("/admin/packages")({
  component: AdminPackages,
});

type Form = {
  id?: string;
  n: string;
  name: string;
  price: string;
  tagline: string;
  features: string[];
  cta: string;
  featured: boolean;
  sort_order: number;
};

const empty: Form = {
  n: "",
  name: "",
  price: "",
  tagline: "",
  features: [],
  cta: "Inquire",
  featured: false,
  sort_order: 0,
};

function AdminPackages() {
  const { data: items = [], isLoading } = usePackages();
  const upsert = useUpsertRow<Form>("packages");
  const remove = useDeleteRow("packages");
  const editor = useToggleEditor<Package>();
  const [form, setForm] = useState<Form>(empty);
  const [featuresRaw, setFeaturesRaw] = useState("");

  useEffect(() => {
    if (editor.open) {
      const base: Form = editor.editing
        ? { ...editor.editing }
        : { ...empty, sort_order: (items.at(-1)?.sort_order ?? 0) + 10 };
      setForm(base);
      setFeaturesRaw(base.features.join("\n"));
    }
  }, [editor.open, editor.editing, items]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const features = featuresRaw.split("\n").map((f) => f.trim()).filter(Boolean);
    await upsert.mutateAsync({ ...form, features });
    editor.close();
  }

  return (
    <div>
      <AdminPageHeader
        title="Packages"
        count={items.length}
        onNew={() => editor.openWith(null)}
      />

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {items.map((p) => (
          <div
            key={p.id}
            className={`rounded-sm border bg-card p-6 ${
              p.featured ? "border-acid" : "border-cream/10"
            }`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="font-mono text-xs text-muted-foreground">{p.n}</p>
                <h3 className="mt-1 font-display text-2xl text-cream">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.tagline}</p>
              </div>
              <p className="font-display text-2xl text-cream">{p.price}</p>
            </div>

            <ul className="mt-4 space-y-1 text-sm text-cream/80">
              {p.features.map((f) => (
                <li key={f}>· {f}</li>
              ))}
            </ul>

            <div className="mt-5 flex items-center justify-between border-t border-cream/10 pt-4">
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                CTA: {p.cta} {p.featured && "· ★ Popular"}
              </span>
              <div className="flex gap-3">
                <button
                  onClick={() => editor.openWith(p)}
                  className="text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-acid"
                >
                  Edit
                </button>
                <button
                  onClick={() => confirm(`Delete "${p.name}"?`) && remove.mutate(p.id)}
                  className="text-xs uppercase tracking-[0.2em] text-cream/40 hover:text-red-400"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        open={editor.open}
        title={editor.editing ? "Edit package" : "New package"}
        onClose={editor.close}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-3">
            <AdminField label="Number">
              <input
                className={adminInputCls()}
                value={form.n}
                onChange={(e) => setForm({ ...form, n: e.target.value })}
                required
              />
            </AdminField>
            <AdminField label="Sort order">
              <input
                className={adminInputCls()}
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
              />
            </AdminField>
            <AdminField label="Price">
              <input
                className={adminInputCls()}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                placeholder="₹4,999"
                required
              />
            </AdminField>
          </div>
          <AdminField label="Name">
            <input
              className={adminInputCls()}
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </AdminField>
          <AdminField label="Tagline">
            <input
              className={adminInputCls()}
              value={form.tagline}
              onChange={(e) => setForm({ ...form, tagline: e.target.value })}
              required
            />
          </AdminField>
          <AdminField label="Features (one per line)">
            <textarea
              className={adminInputCls()}
              rows={6}
              value={featuresRaw}
              onChange={(e) => setFeaturesRaw(e.target.value)}
            />
          </AdminField>
          <AdminField label="CTA label">
            <input
              className={adminInputCls()}
              value={form.cta}
              onChange={(e) => setForm({ ...form, cta: e.target.value })}
              required
            />
          </AdminField>
          <label className="flex items-center gap-3 text-sm text-cream/80">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Mark as featured (popular)
          </label>

          {upsert.isError && (
            <p className="text-xs text-red-400">{(upsert.error as Error).message}</p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={editor.close}
              className="rounded-full border border-cream/20 px-5 py-2 text-xs uppercase tracking-[0.2em] text-cream/70"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={upsert.isPending}
              className="rounded-full bg-acid px-5 py-2 text-xs uppercase tracking-[0.2em] text-ink disabled:opacity-50"
            >
              {upsert.isPending ? "Saving…" : "Save"}
            </button>
          </div>
        </form>
      </AdminModal>
    </div>
  );
}
