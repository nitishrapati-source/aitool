import TopNav from "@/components/TopNav";
import SideNav from "@/components/SideNav";
import CourseSpotlight from "@/components/CourseSpotlight";
import AIQuickActions from "@/components/AIQuickActions";
import CourseCard from "@/components/CourseCard";
import BarExamReadiness from "@/components/BarExamReadiness";
import SubjectConfidence from "@/components/SubjectConfidence";
import UpcomingExams from "@/components/UpcomingExams";
import Footer from "@/components/Footer";

export default function StudentLearningHub() {
  const courses = [
    {
      code: "Law-402",
      title: "Civil Procedure II",
      description: "Jurisdictional complexities and appellate court procedures in the Moroccan system.",
      tags: ["JD", "LLM"]
    },
    {
      code: "Law-315",
      title: "Contractual Obligations",
      description: "Foundational theory of contracts, performance breach, and remedies in civil law.",
      tags: ["SL"]
    },
    {
      code: "Law-520",
      title: "Criminal Jurisprudence",
      description: "Ethical philosophy of punishment and modern reforms in criminal law codes.",
      tags: ["JD"]
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <TopNav />
      <div className="flex flex-1">
        <SideNav />
        <main className="flex-1 lg:ml-64 p-8 lg:p-12 bg-surface min-h-screen">
          {/* Header Section */}
          <header className="mb-12 max-w-5xl">
            <h1 className="text-4xl lg:text-5xl font-extrabold text-primary tracking-tight mb-4">
              Student Learning Hub
            </h1>
            <p className="text-on-surface-variant text-lg max-w-2xl leading-relaxed">
              Institutional-grade resources for the modern legal scholar. Access your courses, AI-powered study aids, and rigorous exam preparation modules.
            </p>
          </header>

          {/* Learning Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16">
            <CourseSpotlight />
            <AIQuickActions />
          </div>

          {/* Course Grid Section */}
          <section className="mb-20">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h2 className="text-2xl font-bold text-primary">Enrolled Courses</h2>
                <p className="text-on-surface-variant text-sm">Your primary academic path</p>
              </div>
              <button className="text-secondary text-sm font-bold flex items-center gap-1 hover:underline cursor-pointer">
                View All Courses <span className="material-symbols-outlined text-sm">arrow_forward</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {courses.map((course, index) => (
                <CourseCard key={index} {...course} />
              ))}
            </div>
          </section>

          {/* Exam Preparation Section (Asymmetric Focus) */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <BarExamReadiness />
            <div className="lg:col-span-5 space-y-8">
              <SubjectConfidence />
              <UpcomingExams />
            </div>
          </section>
        </main>
      </div>
      <Footer />
    </div>
  );
}
