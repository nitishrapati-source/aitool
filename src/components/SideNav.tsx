export default function SideNav() {
  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 pt-20 p-4 space-y-2 bg-slate-100 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 z-40">
      <div className="px-4 py-6 mb-4">
        <div className="text-lg font-bold text-slate-900 dark:text-slate-50">Lexicon AI</div>
        <div className="text-xs font-medium text-emerald-800 dark:text-emerald-300">Verified Legal Intelligence</div>
      </div>
      <nav className="space-y-1">
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 font-medium text-sm" href="#">
          <span className="material-symbols-outlined">smart_toy</span>
          <span>AI Assistant</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 font-medium text-sm" href="#">
          <span className="material-symbols-outlined">gavel</span>
          <span>Moroccan Codes</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 font-medium text-sm" href="#">
          <span className="material-symbols-outlined">menu_book</span>
          <span>Case Law</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 hover:translate-x-1 transition-transform duration-200 font-medium text-sm" href="#">
          <span className="material-symbols-outlined">edit_note</span>
          <span>Drafting Suite</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-3 bg-white dark:bg-slate-800 text-emerald-700 dark:text-emerald-400 shadow-sm rounded-lg border-l-4 border-emerald-600 font-medium text-sm" href="#">
          <span className="material-symbols-outlined">school</span>
          <span>Study Hub</span>
        </a>
      </nav>
      <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
        <button className="w-full bg-primary text-on-primary py-3 rounded-md font-bold text-sm mb-4">New Consultation</button>
        <a className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:underline text-xs tracking-wide uppercase" href="#">
          <span className="material-symbols-outlined text-sm">settings</span>
          <span>Settings</span>
        </a>
        <a className="flex items-center space-x-3 px-4 py-2 text-slate-400 hover:underline text-xs tracking-wide uppercase" href="#">
          <span className="material-symbols-outlined text-sm">gavel</span>
          <span>Disclaimers</span>
        </a>
      </div>
    </aside>
  );
}
