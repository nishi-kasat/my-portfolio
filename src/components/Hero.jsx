export default function Hero() {
  return (
    <div id="home" className="relative w-full flex justify-center overflow-hidden">
      <div className="absolute -top-[220px] left-1/2 -translate-x-1/2 w-[900px] max-w-[100vw] h-[620px] bg-[radial-gradient(ellipse_at_center,theme(colors.plum.DEFAULT)33,transparent_70%)] blur-[10px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-[1120px] px-6 pt-[72px] pb-12 flex flex-wrap gap-10">
        <div className="w-full sm:flex-1 sm:min-w-[320px] flex flex-col gap-6">
          <div className="w-fit font-mono text-[13px] px-3 py-1.5 rounded-full bg-[#F1F2F5] dark:bg-[#131822] border border-[#E2E4E9] dark:border-[#232A38] text-[#5B6472] dark:text-[#AEB6C4]">
            ● Open to ML / Full-Stack roles &amp; internships
          </div>

          <h1 className="font-display text-[44px] sm:text-[58px] leading-[1.08]">
            Machine Learning &amp; Full-Stack Developer, building{" "}
            <span className="text-plum">AI that ships.</span>
          </h1>

          <p className="text-lg max-w-[560px] leading-relaxed text-[#5B6472] dark:text-[#AEB6C4]">
            I build end-to-end ML solutions and full-stack web apps - from CNNs for medical imaging to
            retrieval-augmented LLM systems and production Flask/React applications. Currently a Data
            Science &amp; Applications student at IIT Madras, Edge-AI intern, and co-founder of a software
            development startup.
          </p>

          <div className="flex gap-4 flex-wrap mt-2">
            <a
              href="mailto:er.nishi.kasat@gmail.com"
              className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[15px] font-semibold bg-plum text-white hover:brightness-110 hover:-translate-y-px transition"
            >
              Get in touch →
            </a>
          </div>
        </div>

        <div className="flex-shrink-0 flex items-center justify-center w-full sm:w-auto sm:min-w-[220px]">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[28px] bg-plum/20 blur-xl" />
            <img
              src="/profile.jpeg"
              alt="Nishi Kasat"
              className="relative w-[260px] h-[260px] object-cover rounded-[24px] border border-black/10 dark:border-white/10 shadow-xl"
            />
          </div>
        </div>
      </div>
    </div>
  )
}
