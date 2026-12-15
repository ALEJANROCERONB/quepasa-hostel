import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'
import { images } from '../images'

const features = [
  { color: '#E94087', title: 'Community',          text: 'Friendly hospitality and meeting travellers from around the world.' },
  { color: '#5CBEBD', title: 'Active lifestyle',   text: 'Gym, basketball court and Ninja-style fitness course.' },
  { color: '#C3D42C', title: 'Relaxation',         text: 'Swimming pool, garden and comfortable accommodation.' },
  { color: '#EC6B37', title: 'Work and travel',    text: 'Coworking spaces and fast Wi-Fi.' },
  { color: '#F2BE35', title: 'Companionship',      text: 'Cutest, friendliest puppies and cats to warm your heart.' },
  { color: '#0144AF', title: 'Travel tips',        text: 'Most comprehensive info around the island.' },
  { color: '#E94087', title: 'Tours & Activities', text: 'Island hopping, boat party, countryside tour, all available.' },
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
            className="relative rounded-3xl aspect-[4/3] flex items-center justify-center text-8xl shadow-2xl overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #5CBEBD, #0144AF)' }}
          >
            {images.about ? (
              <img src={images.about} alt="Qué Pasa Hostel" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
            ) : '🏠'}
            {/* Dot pattern overlay */}
            {!images.about && <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '24px 24px',
              }}
            />}
          </div>
          {/* Floating card */}
          <div
            className="absolute -bottom-6 -right-6 rounded-2xl px-5 py-4 text-center shadow-xl"
            style={{ background: '#F2BE35', boxShadow: '4px 4px 0 #EC6B37' }}
          >
            <span className="block text-3xl font-black text-orange">9.9</span>
            <span className="font-bold text-sm leading-tight">on<br />Hostelworld</span>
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
            More than just a place to stay,<br />
            <span className="text-pink">a home away from home</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            At ¿Qué Pasa? we believe that traveling alone doesn't mean traveling without company. We're the Utopia where backpackers, digital nomads and adventurers from all over the world share stories, laughs and memories.
          </p>
          <ul className="flex flex-col gap-3">
            {features.map(f => (
              <li key={f.title} className="flex items-start gap-3">
                <span className="w-3 h-3 rounded-full flex-shrink-0 mt-1.5" style={{ background: f.color }} />
                <span className="text-gray-600 leading-snug">
                  <strong className="font-extrabold text-gray-900">{f.title}:</strong> {f.text}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
