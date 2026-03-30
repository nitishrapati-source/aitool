"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function SideNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "AI Assistant", href: "/assistant", icon: "smart_toy" },
    { name: "Moroccan Codes", href: "/codes", icon: "gavel" },
    { name: "Case Law", href: "/caselaw", icon: "menu_book" },
    { name: "Drafting Suite", href: "/lawyer", icon: "edit_note" },
    { name: "Study Hub", href: "/students", icon: "school" },
  ];

  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 pt-20 p-4 space-y-2 bg-slate-100 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40">
      <div className="px-4 py-6 mb-4">
        <div className="text-lg font-bold text-slate-900 dark:text-slate-50">Lexicon AI</div>
        <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Verified Legal Intelligence</div>
      </div>
      <nav className="space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center space-x-3 px-4 py-3 ${
                isActive
                  ? "bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm rounded-lg border-l-4 border-emerald-600"
                  : "text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1"
              } transition-transform duration-200 font-medium text-sm`}
            >
              <span className="material-symbols-outlined">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full bg-primary text-on-primary py-3 rounded-md font-bold text-sm mb-4">New Consultation</button>
        <Link className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:underline text-xs tracking-wide uppercase" href="/settings">
          <span className="material-symbols-outlined text-sm">settings</span>
          <span>Settings</span>
        </Link>
        <Link className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:underline text-xs tracking-wide uppercase" href="/disclaimers">
          <span className="material-symbols-outlined text-sm">gavel</span>
          <span>Disclaimers</span>
        </Link>
      </div>
    </aside>
  );
}
