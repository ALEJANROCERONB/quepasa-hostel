import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const platforms = [
  { name: 'Hostelworld', emoji: '🌐', rating: '9.4', reviews: '1,200+', accent: '#E94087', href: 'https://www.hostelworld.com' },
  { name: 'Booking.com',  emoji: '🏨', rating: '9.1', reviews: '850+',   accent: '#0144AF', href: 'https://www.booking.com' },
  { name: 'Airbnb',       emoji: '🏡', rating: '4.9', reviews: '320+',   accent: '#EC6B37', href: 'https://www.airbnb.com' },
]

export default function BookCTA() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="booking" className="py-24 px-6 text-white text-center" style={{ background: '#0144AF' }} ref={ref}>
      <div className="max-w-3xl mx-auto">
        <SectionLabel color="bg-yellow text-gray-900">Book a bed</SectionLabel>
        <h2 className="font-nunito font-black text-4xl md:text-5xl text-white mt-2 mb-4">Ready for the adventure?</h2>
        <p className="text-white/70 text-lg mb-14 max-w-lg mx-auto">
          Choose your preferred platform. Best price guaranteed on all of them.
        </p>

        <div className="grid md:grid-cols-3 gap-5">
          {platforms.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -8, scale: 1.03 }}
              className="bg-white rounded-2xl p-7 flex flex-col items-center gap-3 no-underline border-4 border-transparent hover:border-white/30 transition-all shadow-lg"
              style={{ borderColor: 'transparent' }}
            >
              <span className="text-4xl">{p.emoji}</span>
              <span className="font-black text-gray-900 text-lg">{p.name}</span>
              <span className="text-gray-400 text-sm font-semibold">⭐ {p.rating} · {p.reviews} reviews</span>
              <span
                className="mt-1 text-white text-sm font-extrabold px-5 py-2 rounded-full"
                style={{ background: p.accent }}
              >
                Book now →
              </span>
            </motion.a>
          ))}
        </div>

        <p className="mt-10 text-white/40 text-sm">
          Free cancellation on most rates · Secure payment · Instant confirmation
        </p>
      </div>
    </section>
  )
}
