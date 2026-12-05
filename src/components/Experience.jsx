import Eyebrow from "./Eyebrow"

const JOBS = [
  {
    title: "Edge-AI Intern",
    org: "Quiet Gesture · Mumbai",
    period: "May 2026 - Jul 2026",
    desc: "Built edge AI solutions for gesture recognition and wearable healthcare devices; optimized deep learning models for embedded systems and real-time inference, improving deployment efficiency on constrained hardware.",
  },
  {
    title: "Co-Founder",
    org: "Cerebro Corps India · Mumbai",
    period: "Jan 2026 - Present",
    desc: "Co-founded a software development startup delivering custom websites and digital solutions for clients, owning everything from scoping to shipped product.",
  },
  {
    title: "Content Creator",
    org: "Kasat Group of Companies · Mumbai",
    period: "Jul 2024 - Present",
    desc: "Designed digital and visual marketing content and managed social media to maintain a consistent brand presence across campaigns.",
  },
]

export default function Experience() {
  return (
    <div id="experience" className="w-full flex justify-center">
      <div className="w-full max-w-[1120px] px-6 py-16">
        <Eyebrow num="02" label="Experience" />
        <h2 className="font-display text-[30px] mb-8">Where I've worked.</h2>

        <div className="relative flex flex-col">
          <div className="absolute left-[5px] top-2.5 bottom-2.5 w-px bg-[#E5E7EB] dark:bg-[#1D2433]" />

          {JOBS.map((job, i) => (
            <div key={job.title} className={`flex gap-3 sm:gap-5 ${i < JOBS.length - 1 ? "pb-7" : ""}`}>
              <div className="w-3 h-3 rounded-full bg-plum border-[3px] border-[#FAFAF9] dark:border-[#0A0D13] shadow-[0_0_0_2px_#E5E7EB] dark:shadow-[0_0_0_2px_#1D2433] flex-shrink-0 mt-1" />
              <div className="flex-1 rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-5 sm:p-6 flex flex-wrap justify-between gap-3">
                <div className="w-full sm:flex-1 sm:min-w-[240px]">
                  <div className="font-semibold text-[16px]">{job.title}</div>
                  <div className="text-plum text-sm mt-0.5">{job.org}</div>
                </div>
                <div className="w-full sm:flex-[2] sm:min-w-[320px]">
                  <div className="text-sm leading-relaxed text-[#5B6472] dark:text-[#AEB6C4]">
                    {job.desc}
                  </div>
                  <div className="font-mono text-xs mt-2.5 text-[#70788A] dark:text-[#6B7585]">
                    {job.period}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
