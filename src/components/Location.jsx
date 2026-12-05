import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const info = [
  { icon: '📍', bg: 'rgba(1,68,175,0.1)',    title: 'Address',           text: "Traveler's Street #42, Historic Downtown" },
  { icon: '🚇', bg: 'rgba(92,190,189,0.1)',  title: 'Getting here',      text: '2 min walk to the metro. 15 min from the airport by bus.' },
  { icon: '🕐', bg: 'rgba(195,212,44,0.1)', title: 'Check-in / Out',    text: 'Check-in: 2pm · Check-out: 11am · Reception 24/7' },
  { icon: '📞', bg: 'rgba(233,64,135,0.1)', title: 'Contact',           text: '+1 (555) 000-0000 · hello@quepasahostel.com' },
]

export default function Location() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="location" className="py-24 px-6 bg-gray-50" ref={ref}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl aspect-[4/3] flex items-center justify-center text-8xl overflow-hidden shadow-xl"
          style={{ background: 'linear-gradient(135deg, #C3D42C, #5CBEBD)', boxShadow: '6px 6px 0 #0144AF' }}
        >
          🗺️
          <span className="absolute bottom-4 inset-x-0 text-center text-white/70 text-xs font-bold">
            Interactive map coming soon
          </span>
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <SectionLabel>Location</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl leading-tight mb-5">
            Right in the heart<br />
            <span className="text-blue">of the city</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            Steps from the best restaurants, bars, museums and public transport. The perfect base for exploring everything.
          </p>
          <ul className="flex flex-col gap-5">
            {info.map(it => (
              <li key={it.title} className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: it.bg }}
                >
                  {it.icon}
                </div>
                <div>
                  <h4 className="font-extrabold mb-0.5">{it.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{it.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
