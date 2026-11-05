"use client";

import LoginScreen from "../auth/LoginScreen";
import { useAdminAuth } from "../auth/AdminAuthProvider";
import Sidebar from "./Sidebar";

const CLIENT_SITE = (process.env.NEXT_PUBLIC_CLIENT_SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default function AdminShell({ children }) {
  const { token, email, ready, logout } = useAdminAuth();
  if (!ready) return <main className="grid min-h-screen place-items-center text-sm text-slate-500">Loading admin workspace…</main>;
  if (!token) return <LoginScreen />;
  return <div className="min-h-screen"><header className="border-b border-slate-200 bg-white"><div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 py-4"><div><h1 className="font-bold">DS Solution Admin</h1><p className="text-xs text-slate-500">Website content workspace</p></div><div className="flex items-center gap-3"><span className="hidden text-sm text-slate-500 sm:block">Signed in as {email || "administrator"}</span><a href={CLIENT_SITE} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-200 px-3 py-2 text-sm">View client site ↗</a></div></div></header><div className="mx-auto grid max-w-[1600px] gap-5 px-4 py-5 md:grid-cols-[250px_minmax(0,1fr)] xl:px-6"><Sidebar onLogout={logout} /><main className="min-w-0">{children}</main></div></div>;
}
