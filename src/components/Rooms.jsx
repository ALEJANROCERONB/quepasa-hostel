import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const rooms = [
  {
    name: 'Mixed Dorm · 8 beds',
    desc: 'The classic hostel experience. Meet travelers from every corner of the world in our most social dorm.',
    emoji: '🛏️',
    badge: 'MOST POPULAR',
    badgeColor: '#E94087',
    gradient: 'linear-gradient(135deg, #5CBEBD, #0144AF)',
    price: '$18',
    unit: '/ night per person',
    priceColor: 'text-teal',
    btnColor: 'bg-teal',
    tags: ['📶 WiFi', '🔒 Locker', '🌡️ A/C', '🚿 Shared bath'],
  },
  {
    name: 'Female Dorm · 6 beds',
    desc: "A women-only space with extra privacy, while keeping all the social energy of the hostel.",
    emoji: '🛏️🛏️',
    badge: null,
    gradient: 'linear-gradient(135deg, #C3D42C, #5CBEBD)',
    price: '$20',
    unit: '/ night per person',
    priceColor: 'text-lime',
    btnColor: 'bg-lime text-gray-900',
    tags: ['📶 WiFi', '🔒 Locker', '💄 Vanity mirror', '🚿 Shared bath'],
  },
  {
    name: 'Private Double Room',
    desc: 'Your own space with the full hostel experience. Perfect for couples or when you just need rest.',
    emoji: '🏠',
    badge: 'PRIVATE',
    badgeColor: '#0144AF',
    gradient: 'linear-gradient(135deg, #EC6B37, #F2BE35)',
    price: '$55',
    unit: '/ night',
    priceColor: 'text-orange',
    btnColor: 'bg-orange',
    tags: ['📶 WiFi', '🚿 En-suite bath', '🌡️ A/C', '🪟 City view'],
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
            From shared dorms to meet people, to private rooms for when you need your own world.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {rooms.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-white rounded-2xl overflow-hidden shadow-md hover:-translate-y-2 hover:shadow-xl transition-all duration-300"
            >
              {/* Image placeholder */}
              <div className="relative h-44 flex items-center justify-center text-5xl" style={{ background: r.gradient }}>
                {r.emoji}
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
                  <div>
                    <span className={`font-black text-xl ${r.priceColor}`}>{r.price} </span>
                    <span className="text-gray-400 text-xs font-semibold">{r.unit}</span>
                  </div>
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
