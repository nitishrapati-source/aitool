"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

export default function TopNav() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Students", href: "/students" },
    { name: "Lawyer", href: "/lawyer" },
    { name: "Media", href: "/media" },
  ];

  return (
    <nav className="flex justify-between items-center w-full px-8 py-4 sticky top-0 z-50 bg-slate-50 dark:bg-slate-950 font-headline font-bold tracking-tight text-lg">
      <div className="text-xl font-black text-slate-900 dark:text-slate-50 tracking-tighter">
        The Sovereign Lexicon
      </div>
      <div className="hidden md:flex space-x-8 items-center">
        {navLinks.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link
              key={link.name}
              href={link.href}
              className={`${
                isActive
                  ? "text-emerald-700 dark:text-emerald-400 border-b-2 border-emerald-700 dark:border-emerald-400 pb-1"
                  : "text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
              } transition-colors`}
            >
              {link.name}
            </Link>
          );
        })}
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-md transition-all">
          <span className="material-symbols-outlined">notifications</span>
        </button>
        <button className="p-2 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 rounded-md transition-all">
          <span className="material-symbols-outlined">account_circle</span>
        </button>
      </div>
    </nav>
  );
}
