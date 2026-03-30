import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import Footer from "@/components/Footer";

export default function MediaHub() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <TopNav />
      <div className="flex flex-1">
        <SideNav />
        <main className="flex-1 lg:ml-64 w-full min-h-screen pb-20 bg-surface">
          {/* Hero Section */}
          <section className="relative h-[500px] w-full flex items-end overflow-hidden">
            <img
              alt="Scandal Academy Branding"
              className="absolute inset-0 w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA1Oj1CUYPj0DkUvQgK2wyWnkZV2W18rTMmROAqbFJT8Sj8_ORaGmujFXOE6R70OL-gZ5cspjdVL3T8WBhyRfg-h4BANWfA4GO7qd8HEijBhjHVCzEwEHZuPmwg-v-B8xGopso8-UlQfCAv5habN7ZhStG6nTKmXcLi_LxEtGvqBJlIRUwaTq6PjaNSMEsXkDej41h8uWlgytS4hRb6-Fenr1Pv1A2DR1MOaEKUaxca1qcbYar7Agl9jueNHIqxEYiTFZkyv9-Nipz4"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
            <div className="relative z-10 px-12 pb-16 max-w-4xl">
              <div className="inline-block px-3 py-1 bg-secondary text-on-secondary text-xs font-bold rounded-full mb-4">PREMIUM MEDIA</div>
              <h1 className="text-5xl md:text-7xl font-black text-white font-headline tracking-tighter leading-none mb-6">SCANDAL ACADEMY</h1>
              <p className="text-lg text-slate-200 font-body max-w-2xl leading-relaxed">Institutional analysis of history&apos;s most complex legal controversies. Deciphering the fine print of power, sports, and media through the Digital Jurist&apos;s lens.</p>
            </div>
          </section>

          {/* Media Stream */}
          <div className="px-12 py-16">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-3xl font-extrabold font-headline text-primary mb-2">Featured Investigations</h2>
                <p className="text-on-surface-variant font-body">In-depth video analysis and legal breakdowns.</p>
              </div>
              <div className="flex space-x-4">
                <button className="p-2 border border-outline-variant hover:bg-surface-container transition-colors rounded-lg">
                  <span className="material-symbols-outlined">tune</span>
                </button>
              </div>
            </div>

            {/* Bento Grid Layout */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
              {/* Main Video Card */}
              <div className="md:col-span-2 group relative overflow-hidden rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/10">
                <div className="aspect-video relative overflow-hidden">
                  <img
                    alt="Video Thumbnail"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBui3yodZ-IXWsqLasl_H0yBHP9QxLPAVc70BFi1o2eKUOwwjfzu-VQn5-k2b2qleHC01TSWX0cZqsf2srIJpI1lbkhyu2gO6pSH6qc4bSXE-yLJcIuxdPzzhK_wZhj0gGXw0ATPXMRYRrFSqjLMh2QsyzJVtqrgCm88epeam1G47__2GV5p93zZReJDja-vpMW2TSBphT0USYlcp3h8hmAxdFKv1cikyFqEHUFWCQTHN2mda1RrMPPtfwubG6-ZcVZI11SJPvOgMaU"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                    <span className="material-symbols-outlined text-white text-6xl opacity-80 group-hover:scale-110 transition-transform">play_circle</span>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-primary px-2 py-1 text-[10px] text-white font-bold rounded">24:15</div>
                </div>
                <div className="p-8">
                  <div className="flex items-center space-x-3 mb-4">
                    <span className="text-xs font-bold text-secondary uppercase tracking-widest">Case Study 082</span>
                    <span className="w-1 h-1 bg-outline-variant rounded-full"></span>
                    <span className="text-xs text-on-surface-variant">March 2024</span>
                  </div>
                  <h3 className="text-2xl font-bold font-headline mb-4 group-hover:text-secondary transition-colors">The Digital Defamation Precedent: Tech Giants vs. Sovereign Jurisdictions</h3>
                  {/* AI Context Module */}
                  <div className="bg-surface-container-low rounded-xl p-6 mt-6 border-l-4 border-secondary">
                    <div className="flex items-center space-x-2 mb-3">
                      <span className="material-symbols-outlined text-secondary text-sm">smart_toy</span>
                      <span className="text-xs font-bold text-primary tracking-wide">LEGAL CONTEXT (AI)</span>
                    </div>
                    <p className="text-sm text-on-surface leading-relaxed mb-4">This analysis explores the liability of platform algorithms under the revised Digital Services Act, specifically focusing on cross-border jurisdictional friction.</p>
                    <div className="flex flex-wrap gap-2">
                      <span className="px-2 py-1 bg-white border border-outline-variant/30 rounded text-[10px] font-semibold flex items-center">
                        <span className="material-symbols-outlined text-[12px] mr-1">description</span> Art. 45-C DSA
                      </span>
                      <span className="px-2 py-1 bg-white border border-outline-variant/30 rounded text-[10px] font-semibold flex items-center">
                        <span className="material-symbols-outlined text-[12px] mr-1">gavel</span> Müller v. State (2023)
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Secondary Cards Column */}
              <div className="flex flex-col gap-8">
                <div className="bg-primary text-white p-8 rounded-xl relative overflow-hidden flex-1 flex flex-col justify-end">
                  <div className="absolute top-0 right-0 p-8 opacity-10">
                    <span className="material-symbols-outlined text-9xl">sports_soccer</span>
                  </div>
                  <h4 className="text-xs font-bold text-secondary-fixed mb-2 uppercase tracking-tighter">Sports Law Section</h4>
                  <h3 className="text-xl font-bold font-headline mb-4">The European Super League: A Competition Law Post-Mortem</h3>
                  <button className="text-sm font-bold flex items-center space-x-2 text-on-primary-container hover:text-white transition-colors">
                    <span>Read Investigation</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
                <div className="bg-tertiary-fixed text-on-tertiary-fixed p-8 rounded-xl flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start">
                      <span className="material-symbols-outlined text-3xl">podcasts</span>
                      <span className="text-[10px] font-black border border-on-tertiary-fixed/20 px-2 py-1 rounded">LIVE</span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold font-headline leading-tight">Digital Jurist Podcast: Ep 42 - The AI Rights Debate</h3>
                  </div>
                  <div className="flex items-center justify-between mt-6">
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full border-2 border-tertiary-fixed bg-slate-300"></div>
                      <div className="w-8 h-8 rounded-full border-2 border-tertiary-fixed bg-slate-400"></div>
                    </div>
                    <span className="material-symbols-outlined text-2xl cursor-pointer">play_circle</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Asymmetric Content Section */}
            <div className="asymmetric-grid items-start">
              {/* Podcast Listings */}
              <div>
                <div className="flex items-center space-x-4 mb-8">
                  <h2 className="text-2xl font-black font-headline">The Podcast Archive</h2>
                  <div className="h-[2px] flex-1 bg-surface-container"></div>
                </div>
                <div className="space-y-4">
                  {/* Podcast Row */}
                  {[
                    { ep: "EP 41", time: "52 MINS", title: "Transfer Markets & FFP: The Invisible Rules" },
                    { ep: "EP 40", time: "48 MINS", title: "Sovereignty in the Metaverse: Legal Void or New Frontier?" },
                    { ep: "EP 39", time: "65 MINS", title: "Corporate Espionage: The Hidden Scandals of 2023" },
                  ].map((podcast, i) => (
                    <div key={i} className="flex items-center group p-4 rounded-xl hover:bg-surface-container-low transition-colors border border-transparent hover:border-outline-variant/20">
                      <div className="w-16 h-16 bg-surface-container-highest rounded flex items-center justify-center text-primary">
                        <span className="material-symbols-outlined text-3xl">mic_external_on</span>
                      </div>
                      <div className="ml-6 flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="text-[10px] font-bold text-secondary">{podcast.ep}</span>
                          <span className="text-[10px] text-on-surface-variant">• {podcast.time}</span>
                        </div>
                        <h4 className="font-bold text-on-surface group-hover:text-secondary transition-colors">{podcast.title}</h4>
                      </div>
                      <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 bg-primary text-white rounded-full">
                        <span className="material-symbols-outlined text-sm">download</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Sidebar Stats/Featured Section */}
              <div className="space-y-8">
                <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/10">
                  <h3 className="font-black text-xl font-headline mb-6">Trending Investigations</h3>
                  <ul className="space-y-6">
                    {[
                      { id: "01", title: "The Olympic Doping Ban: A Procedural Breakdown", tag: "Sports Law" },
                      { id: "02", title: "Privacy vs. Security: The End-to-End Encryption Debate", tag: "Tech Jurisprudence" },
                      { id: "03", title: "Real Estate Scandals: Institutional Fraud Patterns", tag: "Commercial Law" },
                    ].map((trend) => (
                      <li key={trend.id} className="flex gap-4">
                        <span className="text-4xl font-black text-secondary/20 font-headline italic">{trend.id}</span>
                        <div>
                          <h5 className="font-bold text-sm leading-snug">{trend.title}</h5>
                          <span className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1 block">{trend.tag}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="ai-gradient-border rounded-xl">
                  <div className="bg-white dark:bg-slate-950 p-6 rounded-[calc(0.75rem-1px)]">
                    <div className="flex items-center space-x-2 mb-4">
                      <span className="material-symbols-outlined text-secondary">auto_awesome</span>
                      <span className="text-xs font-black uppercase tracking-widest text-primary">AI Case Reference</span>
                    </div>
                    <p className="text-sm font-body text-on-surface-variant italic mb-4">&quot;The 1995 Bosman Ruling remains the primary anchor for all current professional sports labor disputes in the EU.&quot;</p>
                    <a className="text-xs font-bold text-secondary underline" href="#">View Ruling Archive</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
}
