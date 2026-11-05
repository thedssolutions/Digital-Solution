"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { headerPages } from "../../config/headerPages";
import { useAdminAuth } from "../../components/auth/AdminAuthProvider";
import ContentManager from "../catalog/ContentManager";
import ServiceIndustryManager from "../catalog/ServiceIndustryManager";
import PageManager from "../pages/PageManager";

export default function WebsiteUpdateManager() {
  const { request } = useAdminAuth();
  const [pages, setPages] = useState([]);
  const [counts, setCounts] = useState({});
  const [selectedPath, setSelectedPath] = useState(headerPages[0].path);
  const [mode, setMode] = useState("page");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const recordsByPath = useMemo(() => new Map(pages.map((page) => [page.path, page])), [pages]);

  const refresh = useCallback(async () => {
    const [pageData, services, industries, blog, portfolio] = await Promise.all([
      request("/pages/admin"), request("/services/admin"), request("/industries/admin"), request("/blog/admin"), request("/portfolio/admin"),
    ]);
    setPages(pageData.pages || []);
    const summarize = (items = []) => ({ total: items.length, published: items.filter((item) => item.published).length, drafts: items.filter((item) => !item.published).length });
    setCounts({ services: summarize(services.items), industries: summarize(industries.items), blog: summarize(blog.items), portfolio: summarize(portfolio.items) });
  }, [request]);
  useEffect(() => { refresh().catch((issue) => setError(issue.message)); }, [refresh]);

  const cards = useMemo(() => headerPages.filter((item) => `${item.label} ${item.path}`.toLowerCase().includes(search.toLowerCase())), [search]);
  const selected = headerPages.find((item) => item.path === selectedPath) || headerPages[0];
  const record = recordsByPath.get(selected.path);

  return <div className="space-y-6"><header><p className="text-sm font-semibold text-indigo-600">Content operations</p><h1 className="mt-1 text-3xl font-bold">Website Update</h1><p className="mt-2 max-w-3xl text-sm leading-6 text-slate-500">Every card below matches an active link in the client website header. Open a page to add or edit its content, manage catalog items, publish changes or delete an override.</p></header>
    {error && <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{error}</p>}
    <section className="rounded-2xl border border-slate-200 bg-white p-5"><div className="mb-4 flex flex-wrap items-end justify-between gap-3"><div><h2 className="font-bold">Active client pages</h2><p className="mt-1 text-xs text-slate-500">{headerPages.length} header links · choose a card to manage</p></div><input className="w-full max-w-72 rounded-xl border border-slate-200 px-3.5 py-3 text-sm outline-none focus:border-indigo-500" placeholder="Search active pages" value={search} onChange={(event) => setSearch(event.target.value)} /></div><div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">{cards.map((item) => {
      const current = recordsByPath.get(item.path);
      const catalogKey = { servicesContent: "services", industriesContent: "industries", blogContent: "blog", portfolioContent: "portfolio" }[item.catalog] || "";
      const catalogCounts = catalogKey ? counts[catalogKey] : null;
      return <button key={item.path} onClick={() => { setSelectedPath(item.path); setMode("page"); }} className={`rounded-2xl border p-4 text-left transition ${selectedPath === item.path ? "border-indigo-400 bg-indigo-50/60 ring-2 ring-indigo-100" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"}`}><span className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-white text-lg text-indigo-700 shadow-sm">{item.icon}</span><span className="min-w-0"><span className="block font-semibold">{item.label}</span><span className="block truncate text-xs text-slate-500">{item.path}</span></span></span><span className="mt-4 flex items-center justify-between text-xs"><span className={`rounded-full px-2.5 py-1 font-semibold ${current?._id ? current.published ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600"}`}>{current?._id ? current.published ? "Published" : "Draft" : "Original content"}</span>{catalogKey && <span className="text-slate-500">{catalogCounts?.total || 0} items · {catalogCounts?.published || 0} live · {catalogCounts?.drafts || 0} draft</span>}</span></button>;
    })}</div></section>
    <section className="space-y-4">{selected.catalog && <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-sm font-semibold text-slate-700">{selected.label} controls</p><p className="text-xs text-slate-500">Edit the page layout or manage items shown on the client.</p></div><div className="inline-flex rounded-xl border border-slate-200 bg-white p-1"><button onClick={() => setMode("page")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "page" ? "bg-indigo-600 text-white" : "text-slate-600"}`}>Page content</button><button onClick={() => setMode("items")} className={`rounded-lg px-4 py-2 text-sm font-medium ${mode === "items" ? "bg-indigo-600 text-white" : "text-slate-600"}`}>Items CRUD</button></div></div>}
      {mode === "items" && ["servicesContent", "industriesContent"].includes(selected.catalog) ? <ServiceIndustryManager key={selected.catalog} section={selected.catalog === "servicesContent" ? "services" : "industries"} request={request} /> : mode === "items" && selected.catalog ? <ContentManager key={selected.catalog} section={selected.catalog} request={request} /> : <PageManager key={`${selected.section}-${selected.routePath || "routes"}`} section={selected.section} routePath={selected.routePath || ""} routeLabel={selected.label} hideSEO hideList={Boolean(selected.routePath)} />}
    </section>
  </div>;
}
