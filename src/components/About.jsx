import Eyebrow from "./Eyebrow"

export default function About() {
  return (
    <div id="about" className="w-full flex justify-center">
      <div className="w-full max-w-[1120px] px-6 py-16 flex flex-wrap gap-12">
        <div className="w-full sm:flex-1 sm:min-w-[320px]">
          <Eyebrow num="01" label="About" />
          <h2 className="font-display text-[30px] mb-4 max-w-[420px]">Who I am.</h2>
          <p className="text-[15px] leading-[1.75] max-w-[460px] text-[#5B6472] dark:text-[#AEB6C4]">
            I'm Nishi, a Machine Learning and Full-Stack Developer based in Mumbai. I'm currently
            studying Data Science &amp; Applications at IIT Madras alongside a B.Tech in Computer Science,
            and I spend most of my time building things - from CNNs for medical imaging to
            retrieval-augmented LLM systems and production web apps - rather than leaving work in
            notebooks. Outside of code, I've picked up leadership experience running large student-run
            events and co-founding a startup.
          </p>
        </div>

        <div className="w-full sm:flex-1 sm:min-w-[320px] flex flex-col gap-3.5">
          <div className="rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-5 flex justify-between items-center gap-4">
            <div>
              <div className="font-semibold text-[15px]">IIT Madras</div>
              <div className="text-[13px] mt-1 text-[#5B6472] dark:text-[#AEB6C4]">
                BS, Data Science &amp; Applications (Diploma level)
              </div>
            </div>
            <div className="font-mono text-xs whitespace-nowrap text-[#70788A] dark:text-[#6B7585]">
              2023-2027
            </div>
          </div>

          <div className="rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-5 flex justify-between items-center gap-4">
            <div>
              <div className="font-semibold text-[15px]">Vijaybhoomi University</div>
              <div className="text-[13px] mt-1 text-[#5B6472] dark:text-[#AEB6C4]">
                B.Tech, Computer Science
              </div>
            </div>
            <div className="font-mono text-xs whitespace-nowrap text-[#70788A] dark:text-[#6B7585]">
              2023-2027
            </div>
          </div>

          <div className="rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-5">
            <div className="font-semibold text-[15px] mb-2.5">Leadership</div>
            <div className="text-[13.5px] leading-[1.7] text-[#5B6472] dark:text-[#AEB6C4]">
              Head, Culturals Dept. - Paradox (IIT Madras) · Secretary, Karwan-E-Adab Literary Club ·
              Region Coordinator, Kanha House · Rotaractor
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
