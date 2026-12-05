import Eyebrow from "./Eyebrow"

const ghost =
  "inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[15px] border border-[#D7DAE0] dark:border-[#2A3244] hover:border-[#C7CBD3] dark:hover:border-[#2D3A4A] hover:bg-[#F1F2F5] dark:hover:bg-[#131822] transition-colors"

export default function Contact() {
  return (
    <div id="contact" className="w-full flex justify-center">
      <div className="w-full max-w-[1120px] px-6 pt-14 pb-16">
        <Eyebrow num="05" label="Contact" />

        <div className="rounded-[18px] border border-plum/35 bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-6 sm:p-11 flex flex-wrap justify-between items-center gap-6">
          <div>
            <h2 className="font-display text-[27px] mb-2.5">Where to reach me.</h2>
            <div className="text-sm text-[#5B6472] dark:text-[#AEB6C4]">
              er.nishi.kasat@gmail.com · 9975534810 · Mumbai
            </div>
          </div>

          <div className="flex gap-3.5 flex-wrap">
            <a
              href="mailto:er.nishi.kasat@gmail.com"
              className="inline-flex items-center gap-2 rounded-[10px] px-6 py-3 text-[15px] font-semibold bg-plum text-white hover:brightness-110 hover:-translate-y-px transition"
            >
              Email me →
            </a>
            <a href="https://wa.me/919975534810" className={ghost}>
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M17.5 14.4c-.3-.1-1.6-.8-1.9-.9-.2-.1-.4-.1-.6.1-.2.3-.7.9-.8 1-.2.2-.3.2-.5.1-.3-.1-1.2-.4-2.2-1.4-.8-.7-1.4-1.6-1.5-1.9-.2-.3 0-.4.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.2-.4.1-.2 0-.3 0-.4-.1-.1-.6-1.4-.8-1.9-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.3-.8.8-.8 1.9 0 1.1.8 2.2.9 2.3.1.2 1.6 2.5 4 3.5.6.2 1 .4 1.3.5.6.2 1.1.1 1.5.1.5-.1 1.6-.6 1.8-1.3.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
                <path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.5A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3.2 1 1-3.1-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
              </svg>
              WhatsApp
            </a>
            <a href="https://linkedin.com/in/ernishikasat" className={ghost}>
              LinkedIn
            </a>
            <a href="https://github.com/nishi-kasat" className={ghost}>
              GitHub
            </a>
          </div>
        </div>

        <div className="text-center text-xs mt-8 text-[#70788A] dark:text-[#6B7585]">
          © 2026 Nishi Kasat
        </div>
      </div>
    </div>
  )
}
