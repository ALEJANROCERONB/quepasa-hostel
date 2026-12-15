import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useEffect, useRef } from 'react'
import SectionLabel from './SectionLabel'

// Live Google reviews via Trustindex (free). Paste the widget ID from
// Trustindex's install code here: <script src="https://cdn.trustindex.io/loader.js?THIS_PART">
// While it is empty, nothing is shown below the rating cards.
const TRUSTINDEX_WIDGET_ID = '7620a72875d878761f16bb3d4d2'

function LiveReviews() {
  const ref = useRef(null)

  useEffect(() => {
    const box = ref.current
    // Insert the loader only once: the widget replaces the script with its own
    // markup, and removing it (e.g. React StrictMode's double mount) breaks it.
    if (!TRUSTINDEX_WIDGET_ID || !box || box.dataset.loaded) return
    box.dataset.loaded = 'true'
    const script = document.createElement('script')
    script.src = `https://cdn.trustindex.io/loader.js?${TRUSTINDEX_WIDGET_ID}`
    script.defer = true
    script.async = true
    box.appendChild(script)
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

// Written guest reviews. To add one from Hostelworld, copy a line and set
// source: 'Hostelworld' (shows a small tag). Keep the guest's words as written.
//   { text: '"..."', author: 'Name', country: '🇩🇪 Germany', accent: '#EC6B37', source: 'Hostelworld' },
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

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {reviews.map((r, i) => (
            <motion.div
              key={r.author}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.25 + i * 0.12 }}
              className="bg-gray-50 rounded-2xl p-7 border-l-4"
              style={{ borderColor: r.accent }}
            >
              <div className="text-yellow text-lg mb-3">⭐⭐⭐⭐⭐</div>
              <p className="text-gray-600 text-sm leading-relaxed italic mb-5">{r.text}</p>
              <div className="flex items-end justify-between gap-2">
                <div>
                  <p className="font-extrabold text-sm">{r.author}</p>
                  <p className="text-gray-400 text-xs">{r.country}</p>
                </div>
                {r.source && (
                  <span className="text-[10px] font-extrabold uppercase tracking-wide px-2 py-1 rounded-full bg-orange/15 text-orange">
                    via {r.source}
                  </span>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        <LiveReviews />
      </div>
    </section>
  )
}
