import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  useServices,
  useUpsertRow,
  useDeleteRow,
  type Service,
} from "../../lib/cms";
import {
  AdminPageHeader,
  AdminField,
  AdminModal,
  adminInputCls,
  useToggleEditor,
} from "../../components/admin/AdminUI";

export const Route = createFileRoute("/admin/services")({
  component: AdminServices,
});

type Form = {
  id?: string;
  n: string;
  title: string;
  text: string;
  tags: string[];
  sort_order: number;
};

const empty: Form = { n: "", title: "", text: "", tags: [], sort_order: 0 };

function AdminServices() {
  const { data: items = [], isLoading } = useServices();
  const upsert = useUpsertRow<Form>("services");
  const remove = useDeleteRow("services");
  const editor = useToggleEditor<Service>();
  const [form, setForm] = useState<Form>(empty);
  const [tagsRaw, setTagsRaw] = useState("");

  useEffect(() => {
    if (editor.open) {
      const base: Form = editor.editing
        ? { ...editor.editing }
        : { ...empty, sort_order: (items.at(-1)?.sort_order ?? 0) + 10 };
      setForm(base);
      setTagsRaw(base.tags.join(", "));
    }
  }, [editor.open, editor.editing, items]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tags = tagsRaw.split(",").map((t) => t.trim()).filter(Boolean);
    await upsert.mutateAsync({ ...form, tags });
    editor.close();
  }

  return (
    <div>
      <AdminPageHeader
        title="Services"
        count={items.length}
        onNew={() => editor.openWith(null)}
      />

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-3">
        {items.map((s) => (
          <div
            key={s.id}
            className="flex items-start justify-between gap-4 rounded-sm border border-cream/10 bg-card p-5"
          >
            <div className="min-w-0">
              <p className="font-mono text-xs text-muted-foreground">{s.n}</p>
              <h3 className="mt-1 font-display text-xl text-cream">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-cream/15 px-2 py-0.5 text-[10px] uppercase tracking-[0.2em] text-cream/70"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <button
                onClick={() => editor.openWith(s)}
                className="text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-acid"
              >
                Edit
              </button>
              <button
                onClick={() => confirm(`Delete "${s.title}"?`) && remove.mutate(s.id)}
                className="text-xs uppercase tracking-[0.2em] text-cream/40 hover:text-red-400"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      <AdminModal
        open={editor.open}
        title={editor.editing ? "Edit service" : "New service"}
        onClose={editor.close}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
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
          </div>
          <AdminField label="Title">
            <input
              className={adminInputCls()}
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
          </AdminField>
          <AdminField label="Description">
            <textarea
              className={adminInputCls()}
              rows={4}
              value={form.text}
              onChange={(e) => setForm({ ...form, text: e.target.value })}
              required
            />
          </AdminField>
          <AdminField label="Tags (comma separated)">
            <input
              className={adminInputCls()}
              value={tagsRaw}
              onChange={(e) => setTagsRaw(e.target.value)}
              placeholder="React, Next.js, CMS"
            />
          </AdminField>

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
