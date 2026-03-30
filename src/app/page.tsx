import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <TopNav />
      <div className="flex flex-1">
        <SideNav />
        <main className="flex-1 lg:ml-64 p-8 lg:p-20">
          {/* Hero AI Search Section */}
          <section className="max-w-4xl mx-auto mb-20 text-center">
            <h1 className="font-headline text-5xl font-extrabold tracking-tight text-primary mb-6">
              What legal intelligence do you <span className="text-secondary italic">seek today?</span>
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl mx-auto mb-12">
              Access institutional-grade Moroccan jurisprudence, automated drafting, and legislative analysis powered by curated legal neural networks.
            </p>
            {/* Gemini-style Input */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary opacity-10 blur-xl group-focus-within:opacity-25 transition duration-500"></div>
              <div className="relative bg-surface-container-lowest border-b-2 border-primary/20 focus-within:border-primary shadow-2xl rounded-xl p-6 transition-all">
                <textarea
                  className="w-full bg-transparent border-none focus:ring-0 text-xl font-body placeholder:text-on-surface-variant/50 resize-none min-h-[60px]"
                  placeholder="Describe your legal query or paste a contract clause..."
                  rows={1}
                ></textarea>
                <div className="flex items-center justify-between mt-4">
                  <div className="flex space-x-2">
                    <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors">
                      <span className="material-symbols-outlined">attach_file</span>
                    </button>
                    <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors">
                      <span className="material-symbols-outlined">mic</span>
                    </button>
                    <button className="p-2 rounded-lg hover:bg-surface-container-low text-on-surface-variant transition-colors">
                      <span className="material-symbols-outlined">image</span>
                    </button>
                  </div>
                  <button className="bg-primary text-on-primary px-8 py-3 rounded-md font-bold flex items-center space-x-2 hover:bg-primary/90 transition-all">
                    <span>Analyze Intelligence</span>
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </button>
                </div>
              </div>
            </div>
            {/* Trust Badges */}
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <div className="flex items-center space-x-2 bg-secondary/10 px-4 py-2 rounded-full border border-secondary/20">
                <span className="material-symbols-outlined text-secondary text-lg fill-1">verified</span>
                <span className="text-secondary font-label text-sm font-semibold">99.8% Legal Accuracy</span>
              </div>
              <div className="flex items-center space-x-2 bg-tertiary-fixed/20 px-4 py-2 rounded-full border border-tertiary-fixed-dim/30">
                <span className="material-symbols-outlined text-on-tertiary-fixed-variant text-lg fill-1">shield</span>
                <span className="text-on-tertiary-fixed-variant font-label text-sm font-semibold">Institutional Grade Data</span>
              </div>
            </div>
          </section>

          {/* Knowledge Modules: Asymmetric Layout */}
          <section className="asymmetric-grid mb-20">
            {/* Moroccan Codes & Laws */}
            <div className="bg-surface-container-low rounded-xl p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center rounded-lg shadow-lg">
                    <span className="material-symbols-outlined text-on-primary">gavel</span>
                  </div>
                  <h2 className="font-headline text-2xl font-bold">Moroccan Codes & Laws</h2>
                </div>
                <p className="text-on-surface-variant mb-8 text-lg">
                  Real-time access to the Bulletin Officiel, Code Civil, Code de Commerce, and latest legislative amendments.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <button className="text-left p-4 bg-surface-container-lowest rounded-lg border-l-4 border-secondary hover:shadow-md transition-all">
                    <p className="text-xs font-bold text-on-surface-variant uppercase mb-1">Latest Update</p>
                    <p className="font-bold">Labor Law Reform 2024</p>
                  </button>
                  <button className="text-left p-4 bg-surface-container-lowest rounded-lg border-l-4 border-primary hover:shadow-md transition-all">
                    <p className="text-xs font-bold text-on-surface-variant uppercase mb-1">Most Viewed</p>
                    <p className="font-bold">Family Code (Moudawana)</p>
                  </button>
                </div>
              </div>
              <div className="mt-8">
                <Link className="text-secondary font-bold flex items-center space-x-2 group" href="#">
                  <span>Browse full library</span>
                  <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">east</span>
                </Link>
              </div>
            </div>

            {/* Case Law Highlights */}
            <div className="bg-primary text-on-primary rounded-xl p-10 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-secondary opacity-20 -mr-10 -mt-10 rounded-full blur-3xl"></div>
              <div>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="w-12 h-12 bg-on-primary/10 flex items-center justify-center rounded-lg border border-on-primary/20">
                    <span className="material-symbols-outlined text-on-primary">balance</span>
                  </div>
                  <h2 className="font-headline text-2xl font-bold">Case Law</h2>
                </div>
                <p className="text-primary-fixed-dim mb-8">
                  Semantic search across Court of Cassation rulings and influential foreign precedents.
                </p>
                <ul className="space-y-4">
                  <li className="flex items-start space-x-3">
                    <span className="material-symbols-outlined text-secondary-fixed text-lg mt-1">check_circle</span>
                    <span className="text-sm">Cassation No. 445/2023 - Corporate Liability</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="material-symbols-outlined text-secondary-fixed text-lg mt-1">check_circle</span>
                    <span className="text-sm">European Court HR - Privacy Precedents</span>
                  </li>
                </ul>
              </div>
              <button className="mt-8 border border-on-primary/30 py-3 rounded-md font-bold text-sm hover:bg-on-primary/10 transition-colors">
                Launch Research Engine
              </button>
            </div>
          </section>

          {/* Quick Action Cards: Bento Style */}
          <section className="mb-20">
            <div className="flex items-center justify-between mb-8">
              <h3 className="font-headline text-3xl font-bold">Tailored Experience</h3>
              <div className="h-px flex-1 mx-8 bg-surface-container-highest"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Citizens */}
              <div className="bg-surface-container rounded-xl p-8 border-t-4 border-tertiary-fixed">
                <div className="mb-6 flex items-center space-x-2">
                  <span className="material-symbols-outlined text-on-tertiary-fixed-variant">person</span>
                  <span className="font-bold text-sm tracking-widest uppercase">For Citizens</span>
                </div>
                <h4 className="text-xl font-bold mb-4">Navigating Civil Life</h4>
                <div className="space-y-3">
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Notary documents</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Court drafts</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                </div>
              </div>
              {/* Students */}
              <div className="bg-surface-container rounded-xl p-8 border-t-4 border-secondary">
                <div className="mb-6 flex items-center space-x-2">
                  <span className="material-symbols-outlined text-secondary">school</span>
                  <span className="font-bold text-sm tracking-widest uppercase text-secondary">For Students</span>
                </div>
                <h4 className="text-xl font-bold mb-4">Academic Excellence</h4>
                <div className="space-y-3">
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Exam prep modules</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Legal Quizzes</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                </div>
              </div>
              {/* Lawyers */}
              <div className="bg-surface-container rounded-xl p-8 border-t-4 border-primary">
                <div className="mb-6 flex items-center space-x-2">
                  <span className="material-symbols-outlined text-primary">work</span>
                  <span className="font-bold text-sm tracking-widest uppercase text-primary">For Lawyers</span>
                </div>
                <h4 className="text-xl font-bold mb-4">Professional Productivity</h4>
                <div className="space-y-3">
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Corporate Templates</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                  <button className="w-full text-left p-4 bg-surface-container-lowest rounded-lg flex justify-between items-center group">
                    <span>Brief Draftsman AI</span>
                    <span className="material-symbols-outlined text-sm opacity-0 group-hover:opacity-100">open_in_new</span>
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Institutional Confidence Section */}
          <section className="bg-surface-container-high rounded-3xl p-12 overflow-hidden relative">
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <h3 className="font-headline text-4xl font-extrabold mb-6">Security & <span className="text-secondary">Sovereignty</span></h3>
                <p className="text-on-surface-variant text-lg leading-relaxed mb-8">
                  Your legal data is encrypted using 256-bit AES protocols and hosted on domestic sovereignty-compliant infrastructure. Lexicon AI ensures confidentiality for all consultations.
                </p>
                <div className="flex flex-col sm:flex-row gap-6">
                  <div className="flex items-center space-x-3">
                    <span className="material-symbols-outlined text-secondary fill-1">lock</span>
                    <span className="font-bold">E2E Encryption</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="material-symbols-outlined text-secondary fill-1">account_balance</span>
                    <span className="font-bold">Compliant with CNDP</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/3 aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <img className="w-full h-full object-cover" alt="Interior of a modern high-end courtroom" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZZM9IniuYO1ziZAzgDJizvfSNWRNwWqQ01Wl6BTtAZPMVJi-eEhaFND1-LUx1EbBjROwGjeykzdl629iCBZyukUfkku9txXGNXnrvbyqPG5jcI_nHjQy6MSD7A8FidEs5wbrmTz-dLBqlnjthT__8slJCbMw80lsY1-J-fA9cb8YDA7ohNKTWc0bbVK5RwOOX2jYaYHaza_Mf7Ex_SQy4YxRtwBpEll3fyk9uqu_KJa8CLXUqAh-f3yb7LpO8m6Q0AOV7HTIDrQ1F" />
              </div>
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
