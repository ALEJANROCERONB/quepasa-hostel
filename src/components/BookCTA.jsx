import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'
import SocialLinks, { social } from './SocialLinks'

const platforms = [
  { name: 'Hostelworld', emoji: '🌐', detail: '⭐ 9.9 rating',             cta: 'Book now →',  accent: '#E94087', href: 'https://www.hostelworld.com/pwa/hosteldetails.php/Qu-Pasa-Hostel/Panglao-Island/333889' },
  { name: 'WhatsApp',    emoji: '💬', detail: '+63 955 506 5006',          cta: 'Message us →', accent: '#5CBEBD', href: 'https://wa.me/639555065006' },
  { name: 'Email',       emoji: '✉️', detail: 'quepasa.hostel@gmail.com', cta: 'Write us →',   accent: '#EC6B37', href: 'mailto:quepasa.hostel@gmail.com' },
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
          Book online or message us directly. The more the merrier!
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
              <span className="text-gray-400 text-sm font-semibold break-all">{p.detail}</span>
              <span
                className="mt-1 text-white text-sm font-extrabold px-5 py-2 rounded-full"
                style={{ background: p.accent }}
              >
                {p.cta}
              </span>
            </motion.a>
          ))}
        </div>

        {(social.instagram || social.tiktok) && (
          <div className="mt-12 flex flex-col items-center gap-3">
            <span className="font-extrabold text-white/80">Follow the vibe</span>
            <SocialLinks only={['instagram', 'tiktok']} size="w-12 h-12" />
          </div>
        )}

        <p className="mt-10 text-white/40 text-sm">
          Check-in 2pm · Check-out 12pm · Late/early check-in available · Free luggage deposit
        </p>
      </div>
    </section>
  )
}
