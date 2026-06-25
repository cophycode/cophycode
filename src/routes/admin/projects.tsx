import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import {
  useProjects,
  useUpsertRow,
  useDeleteRow,
  resolveImg,
  type Project,
  type ProjectTag,
} from "../../lib/cms";
import {
  AdminPageHeader,
  AdminField,
  AdminModal,
  adminInputCls,
  useToggleEditor,
} from "../../components/admin/AdminUI";

export const Route = createFileRoute("/admin/projects")({
  component: AdminProjects,
});

const TAGS: ProjectTag[] = ["Website", "Branding", "SEO", "Graphic"];

type Form = {
  id?: string;
  n: string;
  title: string;
  client: string;
  year: string;
  tag: ProjectTag;
  img: string;
  description: string;
  featured: boolean;
  sort_order: number;
};

const empty: Form = {
  n: "",
  title: "",
  client: "",
  year: new Date().getFullYear().toString(),
  tag: "Website",
  img: "",
  description: "",
  featured: false,
  sort_order: 0,
};

function AdminProjects() {
  const { data: projects = [], isLoading } = useProjects();
  const upsert = useUpsertRow<Form>("projects");
  const remove = useDeleteRow("projects");
  const editor = useToggleEditor<Project>();
  const [form, setForm] = useState<Form>(empty);

  useEffect(() => {
    if (editor.open) {
      setForm(
        editor.editing
          ? {
              id: editor.editing.id,
              n: editor.editing.n,
              title: editor.editing.title,
              client: editor.editing.client,
              year: editor.editing.year,
              tag: editor.editing.tag,
              img: editor.editing.img,
              description: editor.editing.description ?? "",
              featured: editor.editing.featured,
              sort_order: editor.editing.sort_order,
            }
          : { ...empty, sort_order: (projects.at(-1)?.sort_order ?? 0) + 10 },
      );
    }
  }, [editor.open, editor.editing, projects]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    await upsert.mutateAsync(form);
    editor.close();
  }

  return (
    <div>
      <AdminPageHeader
        title="Projects"
        count={projects.length}
        onNew={() => editor.openWith(null)}
      />

      {isLoading && <p className="text-sm text-muted-foreground">Loading…</p>}

      <div className="overflow-hidden rounded-sm border border-cream/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-cream/[0.03] text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <tr>
              <th className="px-4 py-3">#</th>
              <th className="px-4 py-3">Project</th>
              <th className="hidden px-4 py-3 md:table-cell">Tag</th>
              <th className="hidden px-4 py-3 md:table-cell">Year</th>
              <th className="px-4 py-3">★</th>
              <th className="px-4 py-3" />
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-t border-cream/10">
                <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.n}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={resolveImg(p.img)}
                      alt=""
                      className="h-10 w-10 rounded-sm object-cover"
                    />
                    <div>
                      <p className="text-cream">{p.title}</p>
                      <p className="text-xs text-muted-foreground">{p.client}</p>
                    </div>
                  </div>
                </td>
                <td className="hidden px-4 py-3 text-cream/70 md:table-cell">{p.tag}</td>
                <td className="hidden px-4 py-3 text-cream/70 md:table-cell">{p.year}</td>
                <td className="px-4 py-3 text-acid">{p.featured ? "★" : ""}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => editor.openWith(p)}
                    className="mr-2 text-xs uppercase tracking-[0.2em] text-cream/70 hover:text-acid"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Delete "${p.title}"?`)) remove.mutate(p.id);
                    }}
                    className="text-xs uppercase tracking-[0.2em] text-cream/40 hover:text-red-400"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!isLoading && projects.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-sm text-muted-foreground">
                  No projects yet. Add one →
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <AdminModal
        open={editor.open}
        title={editor.editing ? "Edit project" : "New project"}
        onClose={editor.close}
      >
        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Number">
              <input
                className={adminInputCls()}
                value={form.n}
                onChange={(e) => setForm({ ...form, n: e.target.value })}
                placeholder="01"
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

          <div className="grid gap-4 md:grid-cols-2">
            <AdminField label="Client">
              <input
                className={adminInputCls()}
                value={form.client}
                onChange={(e) => setForm({ ...form, client: e.target.value })}
                required
              />
            </AdminField>
            <AdminField label="Year">
              <input
                className={adminInputCls()}
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                required
              />
            </AdminField>
          </div>

          <AdminField label="Tag">
            <select
              className={adminInputCls()}
              value={form.tag}
              onChange={(e) => setForm({ ...form, tag: e.target.value as ProjectTag })}
            >
              {TAGS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </AdminField>

          <AdminField label="Image URL">
            <input
              className={adminInputCls()}
              value={form.img}
              onChange={(e) => setForm({ ...form, img: e.target.value })}
              placeholder="https://… or /src/assets/work-1.jpg"
              required
            />
          </AdminField>

          <AdminField label="Description (optional)">
            <textarea
              className={adminInputCls()}
              rows={3}
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </AdminField>

          <label className="flex items-center gap-3 text-sm text-cream/80">
            <input
              type="checkbox"
              checked={form.featured}
              onChange={(e) => setForm({ ...form, featured: e.target.checked })}
            />
            Featured on home page
          </label>

          {upsert.isError && (
            <p className="text-xs text-red-400">
              {(upsert.error as Error).message}
            </p>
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
