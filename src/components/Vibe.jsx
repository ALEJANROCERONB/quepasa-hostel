import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'
import { images } from '../images'

const vibes = [
  { emoji: '🍕', title: 'Communal Dinners', image: images.vibe.communalDinners,    desc: 'Pizza, tacos, BBQ — some of the best nights start in our kitchen with nothing but good food and good company.' },
  { emoji: '🏞️', title: 'Outdoor Adventures', image: images.vibe.outdoorAdventures,  desc: "From sunrise hikes to waterfall jumping, let's explore Bohol's most beautiful hidden gems together." },
  { emoji: '🎲', title: 'Game Nights', image: images.vibe.gameNights,         desc: 'Board games, cards, beer pong — no Wi-Fi needed. The kind of fun that makes you forget your phone exists.' },
  { emoji: '🌅', title: 'Best Sunset Beach', image: images.vibe.sunsetBeach,   desc: 'Everyone together for a little sunset adventure at the beach. Enjoy the golden skies, good company and unforgettable moments as the sun sets.' },
  { emoji: '🍿', title: 'Movie Nights', image: images.vibe.movieNights,        desc: 'Wind down after a day of adventures with our cozy movie nights. Grab some popcorn, get comfortable and enjoy a good film with fellow travellers.' },
  { emoji: '🍺', title: 'Pub Crawl', image: images.vibe.pubCrawl,           desc: 'We know the best spots in town. Join our weekly bar night and make friends from every corner of the world.' },
]

export default function Vibe() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section
      id="vibe"
      className="py-24 px-6 text-white text-center"
      style={{ background: 'linear-gradient(135deg, #E94087 0%, #EC6B37 100%)' }}
      ref={ref}
    >
      <div className="max-w-5xl mx-auto">
        <SectionLabel color="bg-white text-pink">The Social Experience</SectionLabel>
        <h2 className="font-nunito font-black text-4xl md:text-5xl text-white mt-1 mb-3">
          Life at ¿Qué Pasa?
        </h2>
        <p className="text-white/80 text-lg max-w-lg mx-auto mb-14">
          Every day is different. Here's the kind of things that happen when the right people end up in the same place.
        </p>

        <div className="grid md:grid-cols-3 gap-5 text-left">
          {vibes.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl p-7 border border-white/20 backdrop-blur-sm hover:bg-white/20 transition-colors cursor-default"
              style={{ background: 'rgba(255,255,255,0.12)' }}
            >
              {v.image ? (
                <img src={v.image} alt={v.title} loading="lazy" className="w-full h-44 object-cover rounded-xl mb-4" />
              ) : (
                <span className="text-3xl mb-3 block">{v.emoji}</span>
              )}
              <h3 className="font-black text-lg mb-2">{v.title}</h3>
              <p className="text-white/80 text-sm leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
