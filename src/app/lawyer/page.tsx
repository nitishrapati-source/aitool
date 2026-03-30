import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import Footer from "@/components/Footer";

export default function LawyerDraftingSuite() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-surface">
      <TopNav />
      <div className="flex flex-1 overflow-hidden">
        <SideNav />
        <main className="flex-1 lg:ml-64 flex flex-col h-full bg-surface">
          {/* Workbench Layout */}
          <div className="flex-1 overflow-hidden flex flex-row p-8 gap-8">
            {/* Left: Library & Selection */}
            <section className="w-1/3 flex flex-col gap-6 overflow-y-auto no-scrollbar">
              <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-headline font-extrabold text-primary tracking-tight">Drafting Suite</h2>
                <p className="text-on-surface-variant text-sm font-body">Institutional Grade Professional Templates</p>
              </div>
              {/* Bento Categories */}
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 p-6 bg-surface-container-low rounded-xl border border-outline-variant/10 hover:border-secondary/30 transition-all cursor-pointer group">
                  <div className="flex justify-between items-start mb-4">
                    <span className="material-symbols-outlined text-secondary text-3xl">contract</span>
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-1 bg-secondary-fixed text-on-secondary-fixed rounded">48 Assets</span>
                  </div>
                  <h3 className="font-headline font-bold text-lg text-primary">Corporate & Commercial</h3>
                  <p className="text-xs text-on-surface-variant mt-2 leading-relaxed">NDAs, Shareholder Agreements, and M&A documentation.</p>
                </div>
                <div className="p-5 bg-surface-container-low rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-primary mb-3">gavel</span>
                  <h3 className="font-headline font-bold text-sm text-primary">Litigation</h3>
                  <p className="text-[10px] text-on-surface-variant mt-1">Court filings & pleadings.</p>
                </div>
                <div className="p-5 bg-surface-container-low rounded-xl border border-outline-variant/10 hover:border-primary/30 transition-all cursor-pointer">
                  <span className="material-symbols-outlined text-primary mb-3">real_estate_agent</span>
                  <h3 className="font-headline font-bold text-sm text-primary">Real Estate</h3>
                  <p className="text-[10px] text-on-surface-variant mt-1">Lease & Sale deeds.</p>
                </div>
              </div>
              {/* Recent Documents List */}
              <div className="flex flex-col gap-3">
                <div className="flex justify-between items-center px-1">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Active Workspace</h4>
                  <span className="text-[10px] text-secondary font-medium">Auto-saved 2m ago</span>
                </div>
                <div className="bg-surface-container-lowest p-4 rounded-xl border-l-4 border-secondary shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-secondary">description</span>
                    <div>
                      <p className="text-sm font-bold text-primary">Commercial_Lease_v4.docx</p>
                      <p className="text-[10px] text-on-surface-variant">Modified by Senior Partner</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm">more_vert</span>
                </div>
                <div className="bg-surface-container-low p-4 rounded-xl flex items-center justify-between opacity-70">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-outline">description</span>
                    <div>
                      <p className="text-sm font-bold text-primary">NDA_Template_Global.pdf</p>
                      <p className="text-[10px] text-on-surface-variant">Last used Jan 12, 2024</p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-outline text-sm">more_vert</span>
                </div>
              </div>
              {/* Featured Image Card */}
              <div className="relative h-48 rounded-xl overflow-hidden group">
                <img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Premium fountain pen on legal documents" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQBzWuaAEIuhxW40tAZ6QNnjhw_wRpKebMKJNbfEc-R_4GdDVWw6n9Uk0URf69o7VNYQupU_eZPwQNkn4zDb69n1VASM_7BUE7x9-YCWHJDM3up-5AlnlhNLwa6DVLlchSEp0vzZ1F7GCQ2X3FjRTgl6u3R5W-VG7eBTGeAOcMigf6fetgAOhoJ9lUyVelKkp-ZO4V73RX_eKUEEIO7iA_gL-fvian8IlnzOwU5EOMcgFHoNChVbiqQGE3yyy7u6KrNIrCEK_ix0_Z" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-6">
                  <span className="text-tertiary-fixed text-[10px] font-bold tracking-[0.2em] uppercase mb-1">Lexicon Insight</span>
                  <h4 className="text-white font-headline font-bold leading-tight">Mastering Civil Code Drafting</h4>
                </div>
              </div>
            </section>
            {/* Center: The Drafting Canvas */}
            <section className="flex-1 flex flex-col bg-surface-container-lowest rounded-xl border border-outline-variant/15 shadow-2xl shadow-primary/5 overflow-hidden">
              {/* Toolbar */}
              <div className="px-6 py-4 border-b border-outline-variant/10 flex items-center justify-between bg-surface-bright">
                <div className="flex items-center gap-2">
                  <button className="p-2 hover:bg-surface-container rounded transition-colors"><span className="material-symbols-outlined text-sm">undo</span></button>
                  <button className="p-2 hover:bg-surface-container rounded transition-colors"><span className="material-symbols-outlined text-sm">redo</span></button>
                  <div className="h-6 w-[1px] bg-outline-variant mx-2"></div>
                  <select className="bg-transparent border-none text-xs font-bold font-headline focus:ring-0 outline-none">
                    <option>Times New Roman</option>
                    <option>Inter</option>
                    <option>Manrope</option>
                  </select>
                  <div className="h-6 w-[1px] bg-outline-variant mx-2"></div>
                  <button className="p-2 hover:bg-surface-container rounded transition-colors"><span className="material-symbols-outlined text-sm">format_bold</span></button>
                  <button className="p-2 hover:bg-surface-container rounded transition-colors"><span className="material-symbols-outlined text-sm">format_italic</span></button>
                  <button className="p-2 hover:bg-surface-container rounded transition-colors"><span className="material-symbols-outlined text-sm">format_list_bulleted</span></button>
                </div>
                <div className="flex items-center gap-3">
                  <button className="text-xs font-bold text-on-surface-variant hover:text-primary px-3 py-1.5 transition-colors">Compare</button>
                  <button className="bg-primary text-on-primary px-4 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                    <span className="material-symbols-outlined text-sm">file_download</span>
                    Export
                  </button>
                </div>
              </div>
              {/* Editor Surface */}
              <div className="flex-1 overflow-y-auto p-12 bg-white">
                <div className="max-w-2xl mx-auto space-y-8">
                  <div className="text-center mb-16">
                    <h2 className="text-lg font-headline font-bold uppercase tracking-[0.3em] text-primary">Commercial Lease Agreement</h2>
                    <p className="text-[10px] text-on-surface-variant mt-2 tracking-widest uppercase">Institutional Document #4928-LEX</p>
                  </div>
                  <p className="text-sm font-body leading-relaxed text-on-surface">
                    This COMMERCIAL LEASE AGREEMENT (the <span className="bg-secondary-container/30 px-1 rounded">&quot;Lease&quot;</span>) is made and entered into as of this [Day] of [Month], [Year], by and between <span className="bg-secondary-container/30 px-1 rounded">Sovereign Holdings LLC</span> (the &quot;Landlord&quot;), and <span className="bg-secondary-container/30 px-1 rounded">Lexis Global Partners</span> (the &quot;Tenant&quot;).
                  </p>
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Article 1: Premises and Term</h3>
                    <p className="text-sm font-body leading-relaxed text-on-surface">
                      1.1 <span className="font-bold">The Premises.</span> Landlord hereby leases to Tenant and Tenant hereby leases from Landlord the premises situated in the City of Casablanca, more particularly described as Suite 400 of the Sovereign Tower, located at 88 Royal Boulevard (the &quot;Premises&quot;).
                    </p>
                    <p className="text-sm font-body leading-relaxed text-on-surface">
                      1.2 <span className="font-bold">Term.</span> The term of this Lease shall be for a period of five (5) years, commencing on [Start Date] and expiring on [End Date].
                    </p>
                  </div>
                  <div className="p-6 bg-surface-container-low border border-dashed border-secondary/50 rounded-xl relative group">
                    <div className="absolute -top-3 left-4 bg-secondary text-on-secondary text-[10px] px-2 py-0.5 rounded font-bold uppercase tracking-widest">AI Suggestion</div>
                    <p className="text-sm italic text-on-surface-variant">
                      &quot;According to Moroccan Commercial Code Art. 112, we recommend adding a specific clause regarding the &apos;Droit au Bail&apos; renewal conditions to protect the tenant&apos;s equity.&quot;
                    </p>
                    <div className="mt-4 flex gap-2">
                      <button className="text-[10px] font-bold text-secondary uppercase tracking-widest">Insert Clause</button>
                      <button className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Dismiss</button>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-widest text-primary">Article 2: Rent and Security Deposit</h3>
                    <p className="text-sm font-body leading-relaxed text-on-surface">
                      2.1 <span className="font-bold">Monthly Rent.</span> Tenant shall pay to Landlord monthly rent in the amount of [Amount], payable in advance on the first day of each calendar month.
                    </p>
                  </div>
                </div>
              </div>
            </section>
            {/* Right: AI Assistant & Reference Panel */}
            <section className="w-80 flex flex-col gap-6">
              {/* AI Assistant Panel */}
              <div className="flex-1 bg-primary text-white rounded-2xl flex flex-col overflow-hidden shadow-2xl">
                <div className="p-6 border-b border-white/10 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-secondary-fixed animate-pulse"></div>
                  <h3 className="text-sm font-headline font-bold">Lexicon AI Assistant</h3>
                </div>
                <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
                  <div className="space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-primary-fixed-dim">Analysis Result</div>
                    <div className="p-4 bg-white/5 rounded-xl border border-white/10 text-xs leading-relaxed">
                      <span className="text-secondary-fixed font-bold">High Confidence (94%):</span> The current liability clause is standard but lacks protection for Force Majeure under Recent Civil Code amendments.
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-primary-fixed-dim">Legal References</div>
                    <div className="space-y-2">
                      <div className="p-3 bg-white/5 rounded-lg border-l-2 border-secondary hover:bg-white/10 transition-colors cursor-pointer">
                        <p className="text-[10px] font-bold mb-1">Dahir n° 1-16-99</p>
                        <p className="text-[9px] text-primary-fixed-dim leading-tight">Law on Commercial Leases (Official Bulletin n° 6490).</p>
                      </div>
                      <div className="p-3 bg-white/5 rounded-lg border-l-2 border-tertiary-fixed-dim hover:bg-white/10 transition-colors cursor-pointer">
                        <p className="text-[10px] font-bold mb-1">Cass. Civ. 2023-452</p>
                        <p className="text-[9px] text-primary-fixed-dim leading-tight">Precedent on rent revision during unforeseen economic shifts.</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4 bg-white/5 border-t border-white/10">
                  <div className="relative">
                    <input
                      className="w-full bg-white/10 border-none rounded-lg py-2 px-3 text-xs text-white placeholder:text-primary-fixed-dim focus:ring-1 focus:ring-secondary-fixed outline-none"
                      placeholder="Ask AI for research..."
                      type="text"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 text-secondary-fixed material-symbols-outlined text-lg">auto_awesome</button>
                  </div>
                </div>
              </div>
              {/* Confidence Score */}
              <div className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Document Health</h4>
                  <span className="px-2 py-0.5 rounded-full bg-secondary text-on-secondary text-[8px] font-bold uppercase tracking-tighter">Compliant</span>
                </div>
                <div className="flex items-end gap-2">
                  <span className="text-3xl font-headline font-black text-primary">82</span>
                  <span className="text-sm font-bold text-on-surface-variant pb-1">/100</span>
                </div>
                <div className="mt-4 h-1.5 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-[82%]"></div>
                </div>
                <p className="text-[10px] text-on-surface-variant mt-3 italic leading-snug">Score based on verified Moroccan High Court precedents and official drafting standards.</p>
              </div>
            </section>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
