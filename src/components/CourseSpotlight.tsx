export default function CourseSpotlight() {
  return (
    <div className="md:col-span-8 bg-surface-container-low rounded-xl overflow-hidden group">
      <div className="relative h-64 w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Law Library"
          className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC0u3k0SXoXg_1RXXH9GrXYxTHulhTT9aEgmn1B4KgO2Yu4LVctz8D7ekE5Ldd_kzrsXQbShtbY42T7WIQOagyb9tfvPh2Ek5OMvNyeS-A1TxgbZqvokKKkpq132iWGWR4eP1oINlS004E2FB59KwVgyxgdLd0kdmuvBX7-KgpECNdkYcZZj2rglgJPQpBFyeFckCrnUXJ8EGyolymoajbF8M_5IEIvDYt8tDJ1eiP2pEB3lSaB6AMIa3uDdKgOnWOdEVwjDFTfUxqw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60"></div>
        <div className="absolute bottom-6 left-8">
          <span className="bg-secondary px-3 py-1 rounded-full text-white text-xs font-bold uppercase tracking-widest mb-2 inline-block">Active Course</span>
          <h2 className="text-3xl font-bold text-white tracking-tight">Advanced Constitutional Law</h2>
        </div>
      </div>
      <div className="p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex-1">
          <p className="text-on-surface font-medium mb-2">Next Milestone: Fundamental Rights Doctrine</p>
          <div className="w-full bg-surface-container-highest h-2 rounded-full">
            <div className="bg-secondary h-full w-[65%] rounded-full"></div>
          </div>
          <p className="text-xs text-on-surface-variant mt-2">65% of curriculum completed</p>
        </div>
        <div className="flex gap-4">
          <button className="bg-primary text-on-primary px-6 py-3 rounded-md font-bold text-sm flex items-center gap-2">
            <span className="material-symbols-outlined text-sm">play_arrow</span>
            Continue Learning
          </button>
          <button className="border border-outline-variant text-on-surface px-4 py-3 rounded-md font-bold text-sm hover:bg-surface-container-high transition-colors">
            <span className="material-symbols-outlined text-sm">list_alt</span>
          </button>
        </div>
      </div>
    </div>
  );
}
