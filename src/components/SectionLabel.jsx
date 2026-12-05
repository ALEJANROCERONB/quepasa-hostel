export default function SectionLabel({ children, color = 'bg-lime' }) {
  return (
    <span className={`inline-block ${color} text-gray-900 font-extrabold text-xs tracking-widest uppercase px-4 py-1.5 rounded-full mb-3`}>
      {children}
    </span>
  )
}
