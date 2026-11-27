export default function Eyebrow({ num, label }) {
  return (
    <div className="flex items-center gap-2.5 mb-4">
      <span className="font-mono text-xs text-plum">{num}</span>
      <span className="h-px w-8 bg-[#E5E7EB] dark:bg-[#1D2433]" />
      <span className="text-xs tracking-[1.5px] uppercase text-[#70788A] dark:text-[#6B7585]">
        {label}
      </span>
    </div>
  )
}
