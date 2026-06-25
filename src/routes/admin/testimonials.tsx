import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  useTestimonials,
  useUpsertRow,
  useDeleteRow,
  type Testimonial,
} from "../../lib/cms";
import {
  AdminPageHeader,
  AdminField,
  AdminModal,
  adminInputCls,
  useToggleEditor,
} from "../../components/admin/AdminUI";

export const Route = createFileRoute("/admin/testimonials")({
  component: AdminTestimonials,
});

type Form = {
  id?: string;
  quote: string;
  author: string;
  role: string;
  sort_order: number;
};

const empty: Form = { quote: "", author: "", role: "", sort_order: 0 };

function AdminTestimonials() {
  const { data: items = [], isLoading } = useTestimonials();
  const upsert = useUpsertRow<Form>("testimonials");
  const remove = useDeleteRow("testimonials");
  const editor = useToggleEditor<Testimonial>();
  const [form, setForm] = useState<Form>(empty);

  useEffect(() => {
    if (editor.open) {
      setForm(
        editor.editing
          ? { ...editor.editing }
          : { ...empty, sort_order: (items.at(-1)?.sort_order ?? 0) + 10 },
      );
    }
  }, [editor.open, editor.editing, items]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await upsert.mutateAsync(form);
    editor.close();
  }

  return (
    <div>
      <AdminPageHeader
        title="Testimonials"
        count={items.length}
        onNew={() => editor.openWith(null)}
      />

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="space-y-3">
        {items.map((t) => (
          <div
            key={t.id}
            className="flex items-start justify-between gap-4 rounded-sm border border-cream/10 bg-card p-5"
          >
            <div className="min-w-0">
              <blockquote className="font-display text-lg leading-snug text-cream">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted-foreground">
                <span className="text-cream/80">{t.author}</span> · {t.role}
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-2">
              <button
                onClick={() => editor.openWith(t)}
                className="text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-acid"
              >
                Edit
              </button>
              <button
                onClick={() => confirm(`Delete this quote?`) && remove.mutate(t.id)}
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
        title={editor.editing ? "Edit testimonial" : "New testimonial"}
        onClose={editor.close}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <AdminField label="Quote">
            <textarea
              className={adminInputCls()}
              rows={4}
              value={form.quote}
              onChange={(e) => setForm({ ...form, quote: e.target.value })}
              required
            />
          </AdminField>
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Author">
              <input
                className={adminInputCls()}
                value={form.author}
                onChange={(e) => setForm({ ...form, author: e.target.value })}
                required
              />
            </AdminField>
            <AdminField label="Role / Company">
              <input
                className={adminInputCls()}
                value={form.role}
                onChange={(e) => setForm({ ...form, role: e.target.value })}
                required
              />
            </AdminField>
          </div>
          <AdminField label="Sort order">
            <input
              className={adminInputCls()}
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) })}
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
