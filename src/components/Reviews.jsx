import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import SectionLabel from './SectionLabel'

const reviews = [
  { text: '"The best hostel I have ever stayed at. The staff is incredible, the activities are amazing and I met my best travel friends here. I would come back a thousand times!"', author: 'Sarah K.', country: '🇦🇺 Australia', accent: '#E94087' },
  { text: '"I came for 2 nights and stayed 10 days. The vibe is unique, beds are comfortable, the rooftop is incredible. If you want to meet people, this is the place."',          author: 'Marco R.', country: '🇮🇹 Italy',     accent: '#5CBEBD' },
  { text: '"As a digital nomad, the fast WiFi and the quiet-by-day, social-by-night atmosphere is perfect. It\'s become my home base in the city whenever I pass through."',       author: 'Priya M.', country: '🇮🇳 India',     accent: '#C3D42C' },
]

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="reviews" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Reviews</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl mb-2">What travelers say</h2>
          <p className="text-gray-400 font-semibold">⭐ 9.9 on Hostelworld · ⭐ 5.0 on Google Maps</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="bg-gray-50 rounded-2xl p-7 border-l-4"
              style={{ borderColor: r.accent }}
            >
              <div className="text-yellow text-lg mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 text-sm leading-relaxed italic mb-5">{r.text}</p>
              <div>
                <p className="font-extrabold text-sm">{r.author}</p>
                <p className="text-gray-400 text-xs">{r.country}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
