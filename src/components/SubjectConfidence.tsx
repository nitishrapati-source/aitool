export default function SubjectConfidence() {
  const subjects = [
    { name: "Civil Law", confidence: 88, status: "High Confidence", color: "bg-secondary" },
    { name: "Family Code (Moudawana)", confidence: 42, status: "Needs Review", color: "bg-tertiary-fixed-dim" }
  ];

  return (
    <div className="bg-primary text-on-primary p-8 rounded-2xl">
      <h3 className="text-xl font-bold mb-6 text-white">Subject Confidence</h3>
      <div className="space-y-6">
        {subjects.map((subject, index) => (
          <div key={index}>
            <div className="flex justify-between text-xs mb-2 text-white/80">
              <span>{subject.name}</span>
              <span>{subject.confidence}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full">
              <div
                className={`h-full ${subject.color} rounded-full`}
                style={{ width: `${subject.confidence}%` }}
              ></div>
            </div>
            <div className="mt-2 flex justify-end">
              <span className={`${subject.color} ${subject.status === 'Needs Review' ? 'text-on-tertiary-fixed' : 'text-white'} px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tighter`}>
                {subject.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
