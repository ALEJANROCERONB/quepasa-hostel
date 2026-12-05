import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const features = [
  { color: '#E94087', text: 'Prime location in the historic downtown' },
  { color: '#5CBEBD', text: 'Local staff who know every corner of the city' },
  { color: '#C3D42C', text: 'Free social activities every single day' },
  { color: '#EC6B37', text: 'Clean, safe spaces full of good vibes' },
  { color: '#0144AF', text: '24/7 check-in and luggage storage' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative"
        >
          <div
            className="rounded-3xl aspect-[4/3] flex items-center justify-center text-8xl shadow-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #5CBEBD, #0144AF)' }}
          >
            🏠
            {/* Dot pattern overlay */}
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />
          </div>
          {/* Floating card */}
          <div
            className="absolute -bottom-6 -right-6 rounded-2xl px-5 py-4 text-center shadow-xl"
            style={{ background: '#F2BE35', boxShadow: '4px 4px 0 #EC6B37' }}
          >
            <span className="block text-3xl font-black text-orange">5+</span>
            <span className="font-bold text-sm leading-tight">years building<br />connections</span>
          </div>
        </motion.div>

        {/* Text */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <SectionLabel>About us</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl leading-tight mb-5">
            More than a hostel,<br />
            <span className="text-pink">an experience</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            At ¿Qué Pasa? we believe that traveling alone doesn't mean traveling without company. We're the meeting point where backpackers, digital nomads and adventurers from all over the world share stories, laughs and memories.
          </p>
          <ul className="flex flex-col gap-3">
            {features.map(f => (
              <li key={f.text} className="flex items-center gap-3 font-bold">
                <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: f.color }} />
                {f.text}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
