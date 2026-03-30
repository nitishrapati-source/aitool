interface CourseCardProps {
  code: string;
  title: string;
  description: string;
  tags: string[];
}

export default function CourseCard({ code, title, description, tags }: CourseCardProps) {
  return (
    <div className="bg-surface-container-lowest rounded-xl border border-outline-variant/15 overflow-hidden flex flex-col">
      <div className="h-3 bg-secondary/10"></div>
      <div className="p-6 flex-1">
        <div className="flex justify-between items-start mb-4">
          <span className="bg-surface-container-highest text-on-surface-variant px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded">{code}</span>
          <span className="material-symbols-outlined text-secondary text-sm">verified</span>
        </div>
        <h3 className="font-bold text-lg text-primary mb-2">{title}</h3>
        <p className="text-sm text-on-surface-variant leading-relaxed mb-6">{description}</p>
      </div>
      <div className="px-6 pb-6 pt-2 border-t border-outline-variant/5 flex justify-between items-center">
        <div className="flex -space-x-2">
          {tags.map((tag, index) => (
            <div key={index} className={`w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-[10px] font-bold ${tag === 'LLM' ? 'bg-emerald-100' : 'bg-slate-200'}`}>
              {tag}
            </div>
          ))}
        </div>
        <button className="text-primary hover:text-secondary transition-colors">
          <span className="material-symbols-outlined">chevron_right</span>
        </button>
      </div>
    </div>
  );
}
