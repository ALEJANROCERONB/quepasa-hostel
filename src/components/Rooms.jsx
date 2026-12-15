import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'
import { images } from '../images'

const rooms = [
  {
    name: 'Mixed Dorm',
    image: images.rooms.mixedDorm,
    desc: 'Spacious room with XL bunkbeds and sound-reduced insulated walls. The room has air conditioning, WiFi access, desk and chairs, and each bed has its own power outlet and reading light.',
    emoji: '🛏️',
    badge: 'MIXED',
    badgeColor: '#E94087',
    gradient: 'linear-gradient(135deg, #5CBEBD, #0144AF)',
    btnColor: 'bg-teal',
    tags: ['📶 WiFi', '🔒 Locker', '🌡️ A/C', '🔌 Power outlet', '💻 Work desk'],
  },
  {
    name: 'Female Only Dorm',
    image: images.rooms.femaleDorm,
    desc: 'With an ensuite bathroom. A spacious room with XL beds and sound-reduced insulated walls. The room has air conditioning, WiFi access, desk and chairs, and each bed has its own power outlet and reading light.',
    emoji: '🛏️🛏️',
    badge: 'FEMALE ONLY',
    badgeColor: '#EC6B37',
    gradient: 'linear-gradient(135deg, #C3D42C, #5CBEBD)',
    btnColor: 'bg-pink',
    tags: ['📶 WiFi', '🔒 Locker', '🌡️ A/C', '🔌 Power outlet', '💻 Work desk', '🚿 Ensuite bathroom'],
  },
]


export default function Rooms() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="rooms" className="py-24 px-6 bg-gray-50" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Rooms</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl mb-4">Find your space</h2>
          <p className="text-gray-500 text-lg max-w-lg mx-auto">
            Comfortable dorms designed for good sleep and great company.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {rooms.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="relative h-56 flex items-center justify-center text-5xl overflow-hidden" style={{ background: r.gradient }}>
                {r.image ? (
                  <img src={r.image} alt={r.name} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                ) : r.emoji}
                {r.badge && (
                  <span
                    className="absolute top-3 right-3 text-white text-xs font-extrabold px-3 py-1 rounded-full"
                    style={{ background: r.badgeColor }}
                  >
                    {r.badge}
                  </span>
                )}
              </div>

              <div className="p-5">
                <h3 className="font-black text-lg mb-1">{r.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-3">{r.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {r.tags.map(t => (
                    <span key={t} className="bg-gray-100 rounded-lg px-2 py-0.5 text-xs font-bold text-gray-600">{t}</span>
                  ))}
                </div>
                <div className="flex items-center justify-between pt-3 border-t-2 border-dashed border-gray-100">
                  <span className="text-gray-400 text-xs font-semibold">Check rates &amp; availability</span>
                  <a
                    href="#booking"
                    className={`${r.btnColor} text-white text-sm font-extrabold px-4 py-2 rounded-full hover:scale-105 transition-transform`}
                  >
                    Book
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
