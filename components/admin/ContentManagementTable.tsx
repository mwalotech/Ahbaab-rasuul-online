"use client";
import { useState } from "react";
import { Pencil, Trash2, Plus, Upload } from "lucide-react";
import { useContent } from "@/contexts/ContentContext";
import { useLanguage } from "@/hooks/useLanguage";
import { getBrowserClient } from "@/lib/supabase/browser";
import { uid } from "@/lib/utils";
import type { ContentKind } from "@/types";
import Button from "@/components/ui/Button";
import Modal from "@/components/ui/Modal";
import EmptyState from "@/components/ui/EmptyState";
import { FIELDS, isSafeUrl, rowLabel, type FieldDef } from "./fields";

type Row = Record<string, unknown> & { id: string };
const MAX_UPLOAD = 50 * 1024 * 1024;
const inputCls = "w-full rounded-lg border border-white/15 bg-obsidian-900/70 px-3 py-2.5 text-sm text-ink focus:border-emerald";

export default function ContentManagementTable({ kind }: { kind: ContentKind }) {
  const { t } = useLanguage();
  const { state, mode, loading, loadFailed, create, update, remove } = useContent();
  const rows = state[kind] as unknown as Row[];
  const fields = FIELDS[kind];

  const [editing, setEditing] = useState<Row | "new" | null>(null);
  const [form, setForm] = useState<Record<string, unknown>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<Row | null>(null);

  const labelOf = (f: FieldDef) => (f.label === "title" ? t.admin.titleField : f.label === "category" ? t.admin.categoryField : t.admin.f[f.label]);

  function open(r: Row | "new") {
    const base: Record<string, unknown> = {};
    fields.forEach((f) => { base[f.key] = r === "new" ? (f.default ?? (f.type === "date" ? new Date().toISOString().slice(0, 10) : f.type === "url" ? "" : "")) : (r[f.key] ?? f.default ?? ""); });
    setForm(base); setErrors({}); setMessage(null); setEditing(r);
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    fields.forEach((f) => {
      const v = form[f.key];
      if (f.required && (v === undefined || String(v).trim() === "")) e[f.key] = t.common.required;
      else if (f.type === "url" && !isSafeUrl(String(v ?? "").trim())) e[f.key] = t.admin.f.badUrl;
    });
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function save(ev: React.FormEvent) {
    ev.preventDefault();
    if (!validate()) return;
    const data: Record<string, unknown> = {};
    fields.forEach((f) => {
      const v = form[f.key];
      data[f.key] = f.type === "number" ? Math.max(0, Number(v) || 0) : f.type === "checkbox" ? Boolean(v) : f.type === "url" ? (String(v ?? "").trim() || null) : typeof v === "string" ? v.trim() : v;
    });
    if (kind === "library" && !data.author) data.author = null;
    if (editing && editing !== "new" && typeof editing.isSample === "boolean") data.isSample = editing.isSample;
    if (editing === "new") data.isSample = false;
    setBusy(true);
    const err = editing === "new" ? await create(kind, data) : editing ? await update(kind, editing.id, data) : null;
    setBusy(false);
    if (err) { setMessage(t.admin.saveError); return; }
    setEditing(null);
  }

  async function onFile(key: string, file: File | undefined) {
    if (!file) return;
    if (file.size > MAX_UPLOAD || !/^(image|audio|video)\//.test(file.type) && file.type !== "application/pdf") { setMessage(t.admin.uploadFail); return; }
    setUploading(key); setMessage(null);
    const supabase = getBrowserClient();
    const path = `${kind}/${uid("f")}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await supabase.storage.from("media").upload(path, file, { contentType: file.type, upsert: false });
    setUploading(null);
    if (error) { setMessage(t.admin.uploadFail); return; }
    setForm((f) => ({ ...f, [key]: supabase.storage.from("media").getPublicUrl(path).data.publicUrl }));
  }

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-display text-xl">{t.admin[kind]}</h2>
        <Button onClick={() => open("new")}><Plus size={16} aria-hidden />{t.common.add}</Button>
      </div>
      <p className={`mb-4 text-xs ${mode === "live" ? "text-emerald-glow" : "text-amber-300/90"}`}>{mode === "live" ? t.admin.liveNote : t.admin.localNote}</p>
      {loadFailed && <p role="alert" className="mb-4 text-sm text-red-300">{t.admin.loadError}</p>}
      {loading ? <p className="text-sm text-ink-dim">{t.common.loading}</p> : rows.length === 0 ? <EmptyState message={t.admin.empty} /> : (
        <ul className="divide-y divide-white/10 rounded-xl border border-white/10">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center justify-between gap-3 px-4 py-3">
              <div className="min-w-0"><p className="truncate text-sm">{rowLabel(r)}</p><p className="text-xs text-ink-faint">{String(r.category ?? r.series ?? r.section ?? "")}{r.isSample ? `, ${t.common.sample}` : ""}</p></div>
              <div className="flex gap-1">
                <button onClick={() => open(r)} aria-label={`${t.common.edit}: ${rowLabel(r)}`} className="rounded p-2 hover:bg-white/10"><Pencil size={16} /></button>
                <button onClick={() => { setMessage(null); setDeleting(r); }} aria-label={`${t.common.delete}: ${rowLabel(r)}`} className="rounded p-2 text-red-300 hover:bg-red-500/10"><Trash2 size={16} /></button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} title={editing === "new" ? t.admin.newItem : t.admin.editItem}>
        <form onSubmit={save} noValidate className="space-y-4">
          {fields.map((f) => {
            const id = `fld-${f.key}`;
            const err = errors[f.key];
            const val = form[f.key];
            return (
              <div key={f.key} className="space-y-1.5">
                {f.type === "checkbox" ? (
                  <label className="flex items-center gap-2 text-sm text-ink-dim"><input type="checkbox" checked={Boolean(val)} onChange={(e) => setForm({ ...form, [f.key]: e.target.checked })} className="accent-emerald" />{labelOf(f)}</label>
                ) : (
                  <>
                    <label htmlFor={id} className="text-sm text-ink-dim">{labelOf(f)}</label>
                    {f.type === "textarea" ? <textarea id={id} rows={3} value={String(val ?? "")} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className={inputCls} />
                      : f.type === "select" ? <select id={id} value={String(val ?? "")} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} className={inputCls}>{f.options?.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                      : <input id={id} type={f.type === "url" ? "text" : f.type} min={f.type === "number" ? 0 : undefined} value={String(val ?? "")} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })} aria-invalid={!!err} className={inputCls} />}
                    {f.type === "url" && mode === "live" && (
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-gold hover:text-gold-light">
                        <Upload size={14} aria-hidden />{uploading === f.key ? t.admin.uploading : t.admin.upload}
                        <input type="file" className="sr-only" accept="image/*,audio/*,video/*,application/pdf" disabled={uploading !== null} onChange={(e) => onFile(f.key, e.target.files?.[0])} />
                      </label>
                    )}
                  </>
                )}
                {err && <p role="alert" className="text-xs text-red-300">{err}</p>}
              </div>
            );
          })}
          <div aria-live="polite" className="min-h-5 text-sm text-red-300">{message}</div>
          <div className="flex gap-2"><Button type="submit" disabled={busy || uploading !== null}>{busy ? t.admin.saving : t.common.save}</Button><Button variant="ghost" onClick={() => setEditing(null)}>{t.common.cancel}</Button></div>
        </form>
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title={t.admin.deleteTitle}>
        <p className="mb-4 text-sm text-ink-dim">{t.common.confirmDelete}</p>
        <div aria-live="polite" className="mb-2 min-h-5 text-sm text-red-300">{message}</div>
        <div className="flex gap-2">
          <Button variant="danger" disabled={busy} onClick={async () => { if (!deleting) return; setBusy(true); const err = await remove(kind, deleting.id); setBusy(false); if (err) setMessage(t.admin.saveError); else setDeleting(null); }}>{t.common.delete}</Button>
          <Button variant="ghost" onClick={() => setDeleting(null)}>{t.common.cancel}</Button>
        </div>
      </Modal>
    </div>
  );
}
