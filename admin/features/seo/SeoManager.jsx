"use client";

import { useCallback, useEffect, useState } from "react";
import { useAdminAuth } from "../../components/auth/AdminAuthProvider";

const fallbackPage = { path: "/", label: "Home page" };
const blankSeo = (item) => ({
  path: item.path,
  label: item.label,
  published: true,
  title: "",
  description: "",
  keywords: "",
  canonicalUrl: "",
  ogTitle: "",
  ogDescription: "",
  blocks: [],
});
const input =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10";

export default function SeoManager() {
  const { request } = useAdminAuth();
  const [records, setRecords] = useState([]);
  const [selectedPath, setSelectedPath] = useState(fallbackPage.path);
  const [seo, setSeo] = useState(() => blankSeo(fallbackPage));
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await request("/pages/admin");
      if (!Array.isArray(data.pages)) {
        throw new Error("The page catalog returned an invalid response.");
      }
      setRecords(data.pages);
    } finally {
      setLoading(false);
    }
  }, [request]);
  useEffect(() => {
    refresh().catch((issue) => setError(issue.message));
  }, [refresh]);
  const selected =
    records.find((item) => item.path === selectedPath) ||
    records[0] ||
    fallbackPage;

  useEffect(() => {
    if (
      records.length > 0 &&
      !records.some((page) => page.path === selectedPath)
    ) {
      setSelectedPath(records[0].path);
    }
  }, [records, selectedPath]);

  useEffect(() => {
    setSeo({ ...blankSeo(selected), ...selected });
  }, [selected, records]);

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      const result = await request("/pages/admin", {
        method: "PUT",
        body: JSON.stringify(seo),
      });
      setRecords((current) => {
        const exists = current.some((page) => page.path === result.page.path);
        const updated = exists
          ? current.map((page) =>
              page.path === result.page.path ? result.page : page,
            )
          : [...current, result.page];
        return updated.sort((a, b) => a.path.localeCompare(b.path));
      });
      setSeo({ ...blankSeo(selected), ...result.page });
      setNotice(`SEO settings saved for ${selected.label}.`);
    } catch (issue) {
      setError(issue.message);
    } finally {
      setBusy(false);
    }
  }
  function update(field, value) {
    setSeo((current) => ({ ...current, [field]: value }));
  }

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm font-semibold text-indigo-600">
          Search visibility
        </p>
        <h1 className="mt-1 text-3xl font-bold">SEO Management</h1>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">
          Select a client page and manage its search title, description,
          canonical URL and social preview.
        </p>
      </header>
      {(error || notice) && (
        <p
          className={`rounded-xl p-3 text-sm ${error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}
        >
          {error || notice}
        </p>
      )}
      <form
        onSubmit={save}
        className="max-w-4xl space-y-5 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7"
      >
        <div className="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(220px,0.8fr)] sm:items-end">
          <div>
            <p className="text-xs font-bold tracking-wider text-indigo-600 uppercase">
              SEO workspace
            </p>
            <h2 className="mt-1 text-xl font-bold">Page search settings</h2>
            <p className="mt-1 text-sm text-slate-500">
              {loading
                ? "Loading pages…"
                : `${records.length} pages available.`}
            </p>
          </div>
          <div>
            <label htmlFor="seo-page-select">Select client page</label>
            <select
              id="seo-page-select"
              className={input}
              value={selectedPath}
              disabled={loading || records.length === 0}
              onChange={(event) => {
                setSelectedPath(event.target.value);
                setError("");
                setNotice("");
              }}
            >
              <option value="" disabled>
                {loading ? "Loading pages…" : "Select a page"}
              </option>
              {records.map((item) => (
                <option key={item.path} value={item.path}>
                  {item.label || item.path} · {item.path}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label>SEO title</label>
            <input
              className={input}
              maxLength={300}
              value={seo.title || ""}
              onChange={(event) => update("title", event.target.value)}
              placeholder={`${selected.label} | DS Solution`}
            />
          </div>
          <div className="sm:col-span-2">
            <label>Meta description</label>
            <textarea
              className={input}
              rows={4}
              maxLength={1000}
              value={seo.description || ""}
              onChange={(event) => update("description", event.target.value)}
              placeholder="Describe this page for search results"
            />
          </div>
          <div className="sm:col-span-2">
            <label>Keywords</label>
            <input
              className={input}
              value={seo.keywords || ""}
              onChange={(event) => update("keywords", event.target.value)}
              placeholder="keyword one, keyword two"
            />
          </div>
          <div>
            <label>Canonical URL</label>
            <input
              className={input}
              type="url"
              value={seo.canonicalUrl || ""}
              onChange={(event) => update("canonicalUrl", event.target.value)}
              placeholder="https://example.com/page"
            />
          </div>
          <div>
            <label>Social title</label>
            <input
              className={input}
              value={seo.ogTitle || ""}
              onChange={(event) => update("ogTitle", event.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label>Social description</label>
            <textarea
              className={input}
              rows={3}
              value={seo.ogDescription || ""}
              onChange={(event) => update("ogDescription", event.target.value)}
            />
          </div>
        </div>
        <button
          disabled={busy || loading || records.length === 0}
          className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
        >
          {busy ? "Saving…" : "Save SEO settings"}
        </button>
      </form>
    </div>
  );
}
