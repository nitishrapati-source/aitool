export default function BarExamReadiness() {
  const studySheets = [
    "Hierarchy of Norms (Infographic)",
    "Precedent Database: 1990-2023 Summary"
  ];

  return (
    <div className="lg:col-span-7 bg-surface-container-low rounded-2xl p-8 border border-outline-variant/10">
      <div className="flex items-center gap-3 mb-8">
        <div className="bg-secondary p-2 rounded-lg text-white">
          <span className="material-symbols-outlined">psychology_alt</span>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-primary">Bar Exam Readiness</h2>
          <p className="text-xs text-on-surface-variant font-medium uppercase tracking-widest">Guided AI Preparation</p>
        </div>
      </div>
      <div className="space-y-6">
        <div className="bg-surface-container-lowest p-6 rounded-xl border-l-4 border-secondary shadow-sm">
          <p className="italic text-on-surface mb-4">&quot;Test my knowledge on the 2011 Constitutional Amendments regarding judicial independence.&quot;</p>
          <button className="flex items-center gap-2 text-secondary font-bold text-sm hover:translate-x-1 transition-transform cursor-pointer">
            Launch Practice Mode <span className="material-symbols-outlined text-sm">arrow_forward</span>
          </button>
        </div>
        <div className="pt-4">
          <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">description</span>
            Active Study Sheets
          </h4>
          <div className="space-y-3">
            {studySheets.map((sheet, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-surface-container-highest rounded-lg">
                <span className="text-sm font-medium">{sheet}</span>
                <span className="material-symbols-outlined text-on-surface-variant cursor-pointer">download</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
