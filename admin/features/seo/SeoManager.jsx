"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { headerPages } from "../../config/headerPages";
import { useAdminAuth } from "../../components/auth/AdminAuthProvider";

const blankSeo = (item) => ({ path: item.path, label: item.label, published: true, title: "", description: "", keywords: "", canonicalUrl: "", ogTitle: "", ogDescription: "", blocks: [] });
const input = "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

export default function SeoManager() {
  const { request } = useAdminAuth();
  const [records, setRecords] = useState([]);
  const [selectedPath, setSelectedPath] = useState(headerPages[0].path);
  const [search, setSearch] = useState("");
  const [seo, setSeo] = useState(() => blankSeo(headerPages[0]));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refresh = useCallback(async () => { const data = await request("/pages/admin"); setRecords(data.pages || []); }, [request]);
  useEffect(() => { refresh().catch((issue) => setError(issue.message)); }, [refresh]);
  const cards = useMemo(() => headerPages.filter((item) => `${item.label} ${item.path}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const selected = headerPages.find((item) => item.path === selectedPath) || headerPages[0];

  useEffect(() => {
    const record = records.find((page) => page.path === selected.path);
    setSeo({ ...blankSeo(selected), ...(record || {}) });
  }, [selected, records]);

  async function save(event) {
    event.preventDefault(); setBusy(true); setError(""); setNotice("");
    try {
      const result = await request("/pages/admin", { method: "PUT", body: JSON.stringify(seo) });
      setRecords((current) => [...current.filter((page) => page.path !== result.page.path), result.page]);
      setSeo({ ...blankSeo(selected), ...result.page });
      setNotice(`SEO settings saved for ${selected.label}.`);
    } catch (issue) { setError(issue.message); } finally { setBusy(false); }
  }
  function update(field, value) { setSeo((current) => ({ ...current, [field]: value })); }

  return <div className="space-y-6"><header><p className="text-sm font-semibold text-indigo-600">Search visibility</p><h1 className="mt-1 text-3xl font-bold">SEO Management</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Choose an active page from the client header and manage its search title, description, canonical URL and social preview.</p></header>
    {(error || notice) && <p className={`rounded-xl p-3 text-sm ${error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>{error || notice}</p>}
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1.25fr)_minmax(360px,0.9fr)]"><section className="rounded-2xl border border-slate-200 bg-white p-5"><div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-bold">Active client header pages</h2><p className="mt-1 text-xs text-slate-500">{headerPages.length} pages · select one to edit SEO</p></div><input className={`${input} max-w-64`} placeholder="Search pages" value={search} onChange={(event) => setSearch(event.target.value)} /></div><div className="grid gap-3 sm:grid-cols-2">{cards.map((item) => {
      const record = records.find((page) => page.path === item.path);
      const complete = Boolean(record?.title || record?.description);
      return <button key={item.path} onClick={() => { setSelectedPath(item.path); setError(""); setNotice(""); }} className={`rounded-xl border p-4 text-left transition ${selectedPath === item.path ? "border-indigo-400 bg-indigo-50/70 ring-2 ring-indigo-100" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}><span className="flex items-center justify-between"><span className="flex items-center gap-3"><span className="grid size-10 place-items-center rounded-xl bg-white text-lg text-indigo-700 shadow-sm">{item.icon}</span><span className="font-semibold">{item.label}</span></span><span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${complete ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"}`}>{complete ? "Configured" : "Needs SEO"}</span></span><span className="mt-3 block text-xs text-slate-500">{item.path}</span><span className="mt-2 block truncate text-xs text-slate-400">{record?.title || "No SEO title yet"}</span></button>;
    })}</div></section>
    <form onSubmit={save} className="h-fit space-y-4 rounded-2xl border border-slate-200 bg-white p-5"><div><p className="text-xs font-bold uppercase tracking-wider text-indigo-600">{selected.path}</p><h2 className="mt-1 text-xl font-bold">{selected.label} SEO</h2></div><div><label>SEO title</label><input className={input} maxLength={300} value={seo.title || ""} onChange={(event) => update("title", event.target.value)} placeholder={`${selected.label} | DS Solution`} /></div><div><label>Meta description</label><textarea className={input} rows={4} maxLength={1000} value={seo.description || ""} onChange={(event) => update("description", event.target.value)} placeholder="Describe this page for search results" /></div><div><label>Keywords</label><input className={input} value={seo.keywords || ""} onChange={(event) => update("keywords", event.target.value)} placeholder="keyword one, keyword two" /></div><div><label>Canonical URL</label><input className={input} type="url" value={seo.canonicalUrl || ""} onChange={(event) => update("canonicalUrl", event.target.value)} placeholder="https://example.com/page" /></div><div><label>Social title</label><input className={input} value={seo.ogTitle || ""} onChange={(event) => update("ogTitle", event.target.value)} /></div><div><label>Social description</label><textarea className={input} rows={3} value={seo.ogDescription || ""} onChange={(event) => update("ogDescription", event.target.value)} /></div><button disabled={busy} className="w-full rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">{busy ? "Saving…" : "Save SEO settings"}</button></form></div>
  </div>;
}
