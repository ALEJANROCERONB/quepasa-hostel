import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const amenities = [
  { icon: '🍳', title: 'Communal Kitchen',   desc: 'Fully equipped for cooking. Home meal service on demand.',             bg: 'rgba(92,190,189,0.12)' },
  { icon: '🏀', title: 'Social Lounge',      desc: 'Gym, basketball/pickleball court and chill zone.',                     bg: 'rgba(233,64,135,0.12)' },
  { icon: '🌅', title: 'Rooftop Terrace',    desc: 'Panoramic views. Perfect spot for sunset.',                            bg: 'rgba(195,212,44,0.12)' },
  { icon: '📶', title: 'High-Speed WiFi',    desc: 'Gaming, streaming — ideal for digital nomads.',                        bg: 'rgba(242,190,53,0.12)' },
  { icon: '🤿', title: 'Tours & Activities', desc: 'Scuba/freediving, island hopping, boat party, countryside tour.',      bg: 'rgba(236,107,55,0.12)' },
  { icon: '🧺', title: 'Laundry Service',    desc: 'Wash and dry service on demand. Hanging area.',                        bg: 'rgba(1,68,175,0.12)' },
  { icon: '🔒', title: '24/7 Security',      desc: 'Lockers, CCTV and gated property.',                                    bg: 'rgba(92,190,189,0.12)' },
  { icon: '🛵', title: 'Motorbike Rental',   desc: 'Explore the island on two wheels. Routes included.',                   bg: 'rgba(195,212,44,0.12)' },
]

export default function Amenities() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="amenities" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>What's included</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl mb-4">Everything you need</h2>
          <p className="text-gray-500 text-lg max-w-md mx-auto">Comforts designed to make your stay unforgettable.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {amenities.map((a, i) => (
            <motion.div
              key={a.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              className="text-center p-7 rounded-2xl border-2 border-transparent hover:border-teal hover:bg-white bg-gray-50 transition-all duration-300 hover:-translate-y-1 cursor-default"
            >
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mx-auto mb-4"
                style={{ background: a.bg }}
              >
                {a.icon}
              </div>
              <h3 className="font-extrabold text-sm mb-1.5">{a.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{a.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
