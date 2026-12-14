import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const MAP_EMBED = 'https://www.google.com/maps?q=Qu%C3%A9+Pasa+Hostel,+Danao,+Panglao&z=16&output=embed'
const MAP_LINK  = 'https://www.google.com/maps/search/?api=1&query=Qu%C3%A9+Pasa+Hostel&query_place_id=ChIJhS6WnSWtqzMR9vZkj5Hw1FQ'

const link = 'font-bold text-gray-700 hover:text-pink transition-colors'

const info = [
  {
    icon: '📍', bg: 'rgba(1,68,175,0.1)', title: 'Address',
    text: (
      <>
        Purok 6, Danao, Panglao, 6339 Bohol, Philippines<br />
        <a className={link} href={MAP_LINK} target="_blank" rel="noopener noreferrer">Get directions →</a>
      </>
    ),
  },
  { icon: '🛺', bg: 'rgba(92,190,189,0.1)', title: 'Getting here',   text: '15 min to the airport by bus or tuktuk · 4 min ride to the town center' },
  { icon: '🕐', bg: 'rgba(195,212,44,0.1)', title: 'Check-in / Out', text: 'Check-in: 2pm · Check-out: 12pm · Late/early check-in available · Free luggage deposit' },
  {
    icon: '📞', bg: 'rgba(233,64,135,0.1)', title: 'Contact',
    text: (
      <>
        Tel: <a className={link} href="tel:+639555065006">+63 955 506 5006</a><br />
        WhatsApp: <a className={link} href="https://wa.me/639555065006" target="_blank" rel="noopener noreferrer">+63 955 506 5006</a><br />
        Email: <a className={link} href="mailto:quepasa.hostel@gmail.com">quepasa.hostel@gmail.com</a>
      </>
    ),
  },
]

export default function Location() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="location" className="py-24 px-6 bg-gray-50" ref={ref}>
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        {/* Map */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="relative rounded-3xl aspect-[4/3] overflow-hidden shadow-xl bg-gray-200"
          style={{ boxShadow: '6px 6px 0 #0144AF' }}
        >
          <iframe
            title="Qué Pasa Hostel on Google Maps"
            src={MAP_EMBED}
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </motion.div>

        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <SectionLabel>Location</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl leading-tight mb-5">
            Your home base<br />
            <span className="text-blue">in Bohol</span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-8">
            In Danao, Panglao — close to the airport and minutes from town. The perfect base for exploring the island.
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
                  <div className="text-gray-500 text-sm leading-relaxed">{it.text}</div>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
