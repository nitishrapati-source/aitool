export default function UpcomingExams() {
  const exams = [
    { month: "OCT", day: "24", title: "Civil Liability Mock Finals", details: "120 Minutes • Proctored" },
    { month: "NOV", day: "02", title: "Legislative Drafting Workshop", details: "45 Minutes • AI-Graded" }
  ];

  return (
    <div className="bg-surface-bright border border-outline-variant/20 p-8 rounded-2xl">
      <h3 className="text-lg font-bold text-primary mb-4">Upcoming Simulated Exams</h3>
      <div className="space-y-4">
        {exams.map((exam, index) => (
          <div key={index} className="flex gap-4 p-4 hover:bg-surface-container-low transition-colors rounded-lg cursor-pointer">
            <div className="flex flex-col items-center justify-center bg-surface-container-high w-12 h-12 rounded font-bold text-primary">
              <span className="text-xs uppercase">{exam.month}</span>
              <span className="text-lg">{exam.day}</span>
            </div>
            <div>
              <h4 className="text-sm font-bold">{exam.title}</h4>
              <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-1">{exam.details}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
