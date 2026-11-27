import Eyebrow from "./Eyebrow"

const GROUPS = [
  { label: "Languages", items: ["Python", "SQL", "Java", "C", "JavaScript", "HTML/CSS"] },
  { label: "GenAI & AI", items: ["LLMs", "RAG", "Prompt Engineering", "AI Agents", "Embeddings", "Vector DBs"] },
  { label: "Machine Learning", items: ["Scikit-learn", "TensorFlow", "Keras", "CNN", "RNN", "LSTM", "GRU"] },
  { label: "Web Development", items: ["React", "Next.js", "Vue.js", "Flask", "FastAPI", "Streamlit"] },
  { label: "Databases", items: ["PostgreSQL", "MySQL", "MongoDB"] },
  { label: "DevOps & MLOps", items: ["Git", "Docker", "CI/CD", "Kubernetes", "ML Pipelines"] },
]

export default function Skills() {
  return (
    <div id="skills" className="w-full flex justify-center">
      <div className="w-full max-w-[1120px] px-6 py-16">
        <Eyebrow num="04" label="Skills" />
        <h2 className="font-display text-[30px] mb-8">What I've learnt.</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[18px]">
          {GROUPS.map((g) => (
            <div
              key={g.label}
              className="rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] p-[22px]"
            >
              <div className="font-semibold text-sm mb-3.5 text-plum">{g.label}</div>
              <div className="flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="px-3 py-1.5 rounded-full text-[13px] bg-[#F1F2F5] dark:bg-[#131822] border border-[#E2E4E9] dark:border-[#232A38] text-[#5B6472] dark:text-[#AEB6C4]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
