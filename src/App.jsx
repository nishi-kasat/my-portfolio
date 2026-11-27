import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import Hero from "./components/Hero"
import About from "./components/About"
import Experience from "./components/Experience"
import Projects from "./components/Projects"
import Skills from "./components/Skills"
import Contact from "./components/Contact"

export default function App() {
  const [dark, setDark] = useState(() => {
    const stored = typeof window !== "undefined" && localStorage.getItem("theme")
    return stored ? stored === "dark" : false
  })

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark)
    localStorage.setItem("theme", dark ? "dark" : "light")
  }, [dark])

  return (
    <div className="dot-grid min-h-screen bg-[#FAFAF9] text-[#15171C] dark:bg-[#0A0D13] dark:text-[#E7E9EE] transition-colors duration-200">
      <Navbar dark={dark} toggleDark={() => setDark((d) => !d)} />
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Skills />
      <Contact />
    </div>
  )
}
