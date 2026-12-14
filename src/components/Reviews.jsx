import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import SectionLabel from './SectionLabel'

// Live Google reviews via Trustindex (free). Paste the widget ID from
// Trustindex's install code here: <script src="https://cdn.trustindex.io/loader.js?THIS_PART">
// While it is empty, nothing is shown below the rating cards.
const TRUSTINDEX_WIDGET_ID = ''

function LiveReviews() {
  const ref = useRef(null)

  useEffect(() => {
    const box = ref.current
    if (!TRUSTINDEX_WIDGET_ID || !box) return
    const script = document.createElement('script')
    script.src = `https://cdn.trustindex.io/loader.js?${TRUSTINDEX_WIDGET_ID}`
    script.defer = true
    script.async = true
    box.appendChild(script)
    return () => { box.innerHTML = '' }
  }, [])

  if (!TRUSTINDEX_WIDGET_ID) return null
  return <div ref={ref} className="mt-14" />
}

const ratings = [
  {
    platform: 'Hostelworld',
    emoji: '🌐',
    score: '9.9',
    scale: '/ 10',
    label: 'Superb',
    cta: 'Read reviews on Hostelworld →',
    href: 'https://www.hostelworld.com/pwa/hosteldetails.php/Qu-Pasa-Hostel/Panglao-Island/333889',
    accent: '#E94087',
  },
  {
    platform: 'Google Maps',
    emoji: '📍',
    score: '5.0',
    scale: '/ 5',
    label: '⭐⭐⭐⭐⭐',
    cta: 'Read reviews on Google →',
    href: 'https://www.google.com/maps/search/?api=1&query=Qu%C3%A9+Pasa+Hostel&query_place_id=ChIJhS6WnSWtqzMR9vZkj5Hw1FQ',
    accent: '#5CBEBD',
  },
]

export default function Reviews() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section id="reviews" className="py-24 px-6 bg-white" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-14">
          <SectionLabel>Reviews</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl mb-2">Loved by travelers</h2>
          <p className="text-gray-400 font-semibold">Don't take our word for it — see what our guests say.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {ratings.map((r, i) => (
            <motion.a
              key={r.platform}
              href={r.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              whileHover={{ y: -6 }}
              className="bg-gray-50 rounded-2xl p-8 border-l-4 flex flex-col items-center text-center gap-2 hover:shadow-xl transition-shadow"
              style={{ borderColor: r.accent }}
            >
              <span className="text-4xl">{r.emoji}</span>
              <span className="font-black text-lg">{r.platform}</span>
              <span className="font-nunito font-black text-6xl leading-none" style={{ color: r.accent }}>
                {r.score}
                <span className="text-gray-300 text-2xl ml-1">{r.scale}</span>
              </span>
              <span className="font-extrabold text-gray-500">{r.label}</span>
              <span className="mt-2 text-sm font-bold text-gray-700">{r.cta}</span>
            </motion.a>
          ))}
        </div>

        <LiveReviews />
      </div>
    </section>
  )
}
