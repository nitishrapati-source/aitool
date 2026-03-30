export default function AIQuickActions() {
  return (
    <div className="md:col-span-4 space-y-4">
      <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
          <h3 className="font-bold text-primary">Summarize with AI</h3>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">Drop your lecture notes or case files here to generate an executive legal summary.</p>
        <button className="w-full py-2 bg-surface-container-low text-primary font-bold text-xs rounded border border-primary/10 hover:bg-primary hover:text-white transition-all cursor-pointer">Upload Document</button>
      </div>
      <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/15 flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>psychology</span>
          <h3 className="font-bold text-primary">Learn with AI</h3>
        </div>
        <p className="text-xs text-on-surface-variant leading-relaxed">Interactive Socratic dialogue based on your current study module.</p>
        <button className="w-full py-2 bg-primary text-on-primary font-bold text-xs rounded hover:bg-primary-container transition-all cursor-pointer">Start Session</button>
      </div>
    </div>
  );
}
