const COLORS = ['#C3D42C', '#EC6B37', '#5CBEBD', '#E94087', '#F2BE35', '#0144AF']

export default function ColorStripe({ reverse }) {
  const colors = reverse ? [...COLORS].reverse() : COLORS
  return (
    <div className="flex h-2">
      {colors.map(c => <div key={c} className="flex-1" style={{ background: c }} />)}
    </div>
  )
}
