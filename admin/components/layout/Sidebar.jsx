"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const navigation = [
  ["/", "Dashboard", "▦"],
  ["/seo", "SEO", "⌕"],
  ["/website-update", "Website Update", "▧"],
];

export default function Sidebar({ onLogout }) {
  const pathname = usePathname();
  return <aside className="flex min-h-[calc(100vh-2.5rem)] flex-col rounded-2xl bg-[#11182f] p-4 text-white shadow-xl shadow-slate-900/10 md:sticky md:top-5">
    <div className="mb-6 rounded-xl bg-white p-2.5"><img src="/ds-solution-logo.png" alt="DS Solution" className="h-auto w-full" /></div>
    <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400">Workspace</p>
    <nav className="grid grid-cols-2 gap-1.5 md:grid-cols-1">
      {navigation.map(([href, label, icon]) => {
        const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
        return <Link key={href} href={href} aria-current={active ? "page" : undefined} className={`flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition ${active ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/30" : "text-slate-300 hover:bg-white/10 hover:text-white"}`}><span className="grid size-6 shrink-0 place-items-center text-lg">{icon}</span><span>{label}</span>{active && <span className="ml-auto size-1.5 rounded-full bg-white" />}</Link>;
      })}
    </nav>
    <div className="mt-auto border-t border-white/10 pt-4">
      <button onClick={onLogout} className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-semibold text-rose-200 transition hover:bg-rose-400/10 hover:text-white"><span className="grid size-6 place-items-center text-lg">↪</span>Logout</button>
      <p className="px-3 pt-3 text-xs text-slate-500">DS Solution · Admin</p>
    </div>
  </aside>;
}
