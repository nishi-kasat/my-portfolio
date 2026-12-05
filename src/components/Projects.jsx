import Eyebrow from "./Eyebrow"

function IconBadge({ children }) {
  return (
    <div className="w-10 h-10 rounded-[11px] bg-plum/10 border border-plum/25 flex items-center justify-center flex-shrink-0 text-plum">
      {children}
    </div>
  )
}

const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
}

const FEATURED = [
  {
    tag: "Featured · GenAI",
    title: "Document Q&A Research Assistant",
    desc: "A retrieval-augmented generation system for querying PDF and text documents using semantic embeddings and FAISS vector search. Built document ingestion, page-aware chunking, metadata tracking, retrieval, and LLM-based response generation with LangChain, plus evaluation and document-level analytics to assess retrieval and response quality.",
    href: "https://github.com/nishi-kasat/Document-Q-A-Research-Assistant",
    chips: ["LangChain", "RAG pipeline", "FAISS vector search", "Document analytics"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <circle cx="11" cy="11" r="6" />
        <line x1="20" y1="20" x2="15.5" y2="15.5" />
      </svg>
    ),
  },
  {
    tag: "Featured · Full-Stack",
    title: "Placement Portal",
    desc: "A role-based campus placement platform with separate dashboards for admins, students and companies - managing drives, applications and student records from one place. Celery and Redis handle async reminder emails, report generation and cached dashboard statistics; students can export their application history as CSV.",
    href: "https://github.com/nishi-kasat/placement-portal",
    chips: ["Flask + Vue.js", "Redis caching", "Celery background tasks", "Role-based dashboards"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18" />
        <path d="M8 4v5" />
      </svg>
    ),
  },
  {
    tag: "Featured · Classical CV",
    title: "HandGuard: Real-Time Virtual Boundary Protection",
    desc: "A real-time hand-tracking safety prototype built entirely with classical computer vision - HSV/YCrCb skin segmentation, morphological filtering and contour analysis - with no MediaPipe, OpenPose or cloud APIs. Classifies fingertip proximity to a virtual boundary as Safe / Warning / Danger and runs at 8-25 FPS on CPU alone.",
    href: "https://github.com/nishi-kasat/HandGuardCV",
    chips: ["OpenCV + NumPy only", "8-25 FPS, CPU-only", "Contour & centroid analysis", "No ML model required"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M18 11V7a2 2 0 0 0-4 0" />
        <path d="M14 10V5a2 2 0 0 0-4 0v2" />
        <path d="M10 10V6a2 2 0 0 0-4 0v8" />
        <path d="M6 14v-2a2 2 0 0 0-4 0v3a8 8 0 0 0 8 8h2a8 8 0 0 0 8-8v-3a2 2 0 0 0-4 0v1" />
      </svg>
    ),
  },
]

const GRID = [
  {
    title: "Pneumonia Detection (CNN)",
    desc: "CNN-based medical image classification pipeline that classifies chest X-rays for automated pneumonia detection, with data augmentation and evaluation.",
    href: "https://github.com/nishi-kasat/pneumonia-detection-cnn",
    chips: ["TensorFlow", "Keras", "CNN"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M3 12h4l2 7 4-14 2 7h6" />
      </svg>
    ),
  },
  {
    title: "Traffic Sign Recognition Benchmark",
    desc: "Compares raw-pixel and HOG-based SVM classifiers against a CNN for traffic sign classification on the GTSRB dataset, benchmarking accuracy across approaches.",
    href: "https://github.com/nishi-kasat/traffic-sign-recognition-benchmark",
    chips: ["OpenCV", "CNN", "SVM"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" />
        <path d="M12 8v8" />
      </svg>
    ),
  },
  {
    title: "Student Distress Detection System",
    desc: "Rule-based system that flags behavioral anomalies in daily student data to generate early distress alerts for timely intervention.",
    href: "https://github.com/nishi-kasat/student-distress-detection-system",
    chips: ["Python", "Rule Engine"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
        <path d="M10.3 3.9L2.5 17a1.5 1.5 0 0 0 1.3 2.3h16.4a1.5 1.5 0 0 0 1.3-2.3L13.7 3.9a1.5 1.5 0 0 0-3.4 0z" />
      </svg>
    ),
  },
  {
    title: "Driver Distraction Detection",
    desc: "Computer-vision system aimed at identifying driver distraction in real time to support road-safety interventions.",
    href: "https://github.com/nishi-kasat/Driver-Distraction-Detection-System",
    chips: ["OpenCV", "CNN"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    title: "Idea Evaluator",
    desc: "An LLM-powered Flask app that scores and critiques project or startup ideas against structured criteria to give quick, consistent feedback.",
    href: "https://github.com/nishi-kasat/idea-evaluator",
    chips: ["Python", "LLM", "Flask"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M8 9h8M8 12h5" />
      </svg>
    ),
  },
  {
    title: "Finlit Website",
    desc: "Landing page built for a financial-literacy workshop, designed to present the program and drive sign-ups.",
    href: "https://github.com/nishi-kasat/finlit-website",
    chips: ["HTML/CSS", "Vercel"],
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5" {...stroke}>
        <path d="M12 1v22" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
]

function Chip({ children }) {
  return (
    <span className="inline-block px-3 py-1.5 rounded-full text-[11px] bg-[#F1F2F5] dark:bg-[#131822] border border-[#E2E4E9] dark:border-[#232A38] text-[#5B6472] dark:text-[#AEB6C4]">
      {children}
    </span>
  )
}

const cardClasses =
  "rounded-[18px] border border-[#E5E7EB] dark:border-[#1D2433] bg-gradient-to-b from-white to-[#F4F5F7] dark:from-[#121722] dark:to-[#0E1219] transition-all hover:-translate-y-1 hover:shadow-xl hover:border-[#C7CBD3] dark:hover:border-[#2D3A4A]"

export default function Projects() {
  return (
    <div id="projects" className="w-full flex justify-center">
      <div className="w-full max-w-[1120px] px-6 py-16">
        <Eyebrow num="03" label="Projects" />
        <h2 className="font-display text-[30px] mb-8">What I've built.</h2>

        <div className="flex flex-col gap-5 mb-7">
          {FEATURED.map((p) => (
            <div key={p.title} className={`${cardClasses} p-5 sm:p-8 flex flex-wrap gap-5 sm:gap-7`}>
              <div className="w-full sm:flex-1 sm:min-w-[360px]">
                <div className="flex items-center gap-3.5 mb-4">
                  <IconBadge>{p.icon}</IconBadge>
                  <span className="font-mono text-[11px] px-3 py-1.5 rounded-full bg-[#F1F2F5] dark:bg-[#131822] border border-[#E2E4E9] dark:border-[#232A38] text-[#5B6472] dark:text-[#AEB6C4]">
                    {p.tag}
                  </span>
                </div>
                <div className="font-bold text-[22px] mb-2.5">{p.title}</div>
                <p className="text-[14.5px] leading-[1.7] mb-4 text-[#5B6472] dark:text-[#AEB6C4]">
                  {p.desc}
                </p>
                <a href={p.href} target="_blank" rel="noreferrer" className="text-plum text-sm font-semibold inline-flex items-center gap-1.5 hover:underline">
                  View on GitHub →
                </a>
              </div>
              <div className="w-full sm:flex-1 sm:min-w-[200px] flex flex-col gap-2.5 justify-center">
                {p.chips.map((c) => (
                  <div
                    key={c}
                    className="flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 text-[13.5px] bg-[#F1F2F5] dark:bg-[#131822] border border-[#E2E4E9] dark:border-[#232A38]"
                  >
                    <span className="w-[7px] h-[7px] rounded-full bg-plum flex-shrink-0" />
                    {c}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {GRID.map((p) => (
            <div key={p.title} className={`${cardClasses} p-[22px] flex flex-col gap-3`}>
              <IconBadge>{p.icon}</IconBadge>
              <div className="font-semibold text-[16px]">{p.title}</div>
              <div className="text-[13.5px] leading-relaxed flex-grow text-[#5B6472] dark:text-[#AEB6C4]">
                {p.desc}
              </div>
              <div className="flex gap-1.5 flex-wrap">
                {p.chips.map((c) => (
                  <Chip key={c}>{c}</Chip>
                ))}
              </div>
              <a href={p.href} target="_blank" rel="noreferrer" className="text-plum text-sm font-semibold inline-flex items-center gap-1.5 hover:underline">
                View on GitHub →
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
