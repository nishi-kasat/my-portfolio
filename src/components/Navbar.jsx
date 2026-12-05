import { useEffect, useState } from "react"

const SECTIONS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
]

function ThemeToggle({ dark, toggleDark, className = "" }) {
  return (
    <button
      onClick={toggleDark}
      aria-label="Toggle dark mode"
      className={`w-[38px] h-[38px] rounded-[10px] flex items-center justify-center flex-shrink-0 border border-[#D7DAE0] dark:border-[#2A3244] bg-[#F1F2F5] dark:bg-[#131822] hover:border-[#C7CBD3] dark:hover:border-[#2D3A4A] transition-colors ${className}`}
    >
      {dark ? (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      ) : (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="w-[17px] h-[17px]">
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      )}
    </button>
  )
}

export default function Navbar({ dark, toggleDark }) {
  const [active, setActive] = useState("home")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const OFFSET = 140
    const onScroll = () => {
      let current = SECTIONS[0].id
      for (const s of SECTIONS) {
        const el = document.getElementById(s.id)
        if (el && el.getBoundingClientRect().top - OFFSET <= 0) {
          current = s.id
        }
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      if (nearBottom) current = SECTIONS[SECTIONS.length - 1].id
      setActive(current)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    onScroll()
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  // Close the mobile menu whenever the viewport grows back to desktop size.
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 640) setMenuOpen(false)
    }
    window.addEventListener("resize", onResize)
    return () => window.removeEventListener("resize", onResize)
  }, [])

  return (
    <div className="sticky top-0 z-20 w-full flex flex-col items-center backdrop-blur-md border-b border-black/10 dark:border-white/10 bg-[#FAFAF9]/80 dark:bg-[#0A0D13]/75">
      <div className="w-full max-w-[1120px] flex items-center justify-between gap-4 px-6 py-[18px]">
        <div className="flex items-center gap-2.5 text-[16px] font-bold tracking-tight">
          <span className="w-[7px] h-[7px] rounded-full bg-plum flex-shrink-0" />
          Nishi Kasat
        </div>

        {/* Desktop / tablet nav */}
        <div className="hidden sm:flex items-center gap-2 flex-wrap">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`text-sm px-3.5 py-1.5 rounded-full transition-colors ${
                active === s.id
                  ? "font-semibold bg-plum/15 text-plum"
                  : "text-[#5B6472] dark:text-[#AEB6C4] hover:text-[#15171C] dark:hover:text-[#E7E9EE]"
              }`}
            >
              {s.label}
            </a>
          ))}
          <ThemeToggle dark={dark} toggleDark={toggleDark} className="ml-2" />
        </div>

        {/* Mobile controls: theme toggle + hamburger */}
        <div className="flex sm:hidden items-center gap-2">
          <ThemeToggle dark={dark} toggleDark={toggleDark} />
          <button
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            className="w-[38px] h-[38px] rounded-[10px] flex items-center justify-center border border-[#D7DAE0] dark:border-[#2A3244] bg-[#F1F2F5] dark:bg-[#131822]"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="w-[18px] h-[18px]">
              {menuOpen ? <path d="M6 6l12 12M18 6l-12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div className="sm:hidden w-full border-t border-black/10 dark:border-white/10 px-6 py-3 flex flex-col gap-1">
          {SECTIONS.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              onClick={() => setMenuOpen(false)}
              className={`text-sm px-3.5 py-2.5 rounded-[10px] transition-colors ${
                active === s.id
                  ? "font-semibold bg-plum/15 text-plum"
                  : "text-[#5B6472] dark:text-[#AEB6C4]"
              }`}
            >
              {s.label}
            </a>
          ))}
        </div>
      )}
    </div>
  )
}
