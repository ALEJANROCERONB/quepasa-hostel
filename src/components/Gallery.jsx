import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay, EffectCreative } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'
import 'swiper/css/effect-creative'
import SectionLabel from './SectionLabel'
import { images } from '../images'

// Photos come from src/images.js — empty ones show a colored placeholder
const slides = [
  { label: 'Common Area',     image: images.gallery.commonArea, emoji: '🛋️', gradient: 'linear-gradient(135deg, #5CBEBD 0%, #0144AF 100%)' },
  { label: 'Rooftop',         image: images.gallery.rooftop, emoji: '🌅', gradient: 'linear-gradient(135deg, #F2BE35 0%, #EC6B37 100%)' },
  { label: 'Dormitory',       image: images.gallery.dormitory, emoji: '🛏️', gradient: 'linear-gradient(135deg, #E94087 0%, #EC6B37 100%)' },
  { label: 'Pool',            image: images.gallery.pool, emoji: '🏊', gradient: 'linear-gradient(135deg, #C3D42C 0%, #5CBEBD 100%)' },
  { label: 'Pub Crawl',       image: images.gallery.pubCrawl, emoji: '🍺', gradient: 'linear-gradient(135deg, #0144AF 0%, #E94087 100%)' },
  { label: 'Sunset Beach',    image: images.gallery.sunsetBeach, emoji: '🏝️', gradient: 'linear-gradient(135deg, #EC6B37 0%, #F2BE35 100%)' },
]

export default function Gallery() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <section id="gallery" className="py-24 px-6 bg-gray-950 overflow-hidden" ref={ref}>
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <SectionLabel color="bg-pink text-white">Gallery</SectionLabel>
          <h2 className="font-nunito font-black text-4xl md:text-5xl text-white mt-1 mb-3">
            See the vibe
          </h2>
          <p className="text-gray-400 text-lg max-w-md mx-auto">
            Real moments from our community.{!slides.some(s => s.image) && ' Photos coming soon — follow us for updates.'}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay, EffectCreative]}
            effect="creative"
            creativeEffect={{
              prev: { shadow: true, translate: ['-120%', 0, -500] },
              next: { translate: ['100%', 0, 0] },
            }}
            loop
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            pagination={{ clickable: true, dynamicBullets: true }}
            navigation={{
              nextEl: '.swiper-btn-next',
              prevEl: '.swiper-btn-prev',
            }}
            onSlideChange={s => setActiveIndex(s.realIndex)}
            className="rounded-3xl overflow-hidden"
            style={{ '--swiper-pagination-color': '#E94087', '--swiper-pagination-bullet-inactive-color': '#fff', '--swiper-pagination-bullet-inactive-opacity': '0.4' }}
          >
            {slides.map((s, i) => (
              <SwiperSlide key={s.label}>
                <div
                  className="relative w-full flex flex-col items-center justify-center select-none"
                  style={{ height: 480, background: s.gradient }}
                >
                  {s.image && (
                    <img src={s.image} alt={s.label} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                  )}
                  {/* Noise texture overlay */}
                  {!s.image && (
                  <div
                    className="absolute inset-0 opacity-20"
                    style={{
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.75\' numOctaves=\'4\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E")',
                      backgroundSize: 'cover',
                    }}
                  />
                  )}
                  {!s.image && (
                    <>
                      <span className="text-8xl mb-6 relative z-10 drop-shadow-2xl">{s.emoji}</span>
                      <div className="relative z-10 text-center px-8">
                        <span className="inline-block bg-white/20 backdrop-blur-md border border-white/30 text-white font-extrabold text-sm px-5 py-2 rounded-full mb-3">
                          📸 Photo coming soon
                        </span>
                        <h3 className="text-white font-black text-2xl drop-shadow-lg">{s.label}</h3>
                      </div>
                    </>
                  )}
                  {s.image && (
                    <h3 className="absolute bottom-5 right-6 z-10 text-white font-black text-xl drop-shadow-lg">{s.label}</h3>
                  )}
                  {/* Bottom gradient */}
                  <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Slide counter */}
                  <span className="absolute bottom-5 left-6 text-white/70 font-bold text-sm z-10">
                    {String(i + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom nav buttons */}
          <div className="flex items-center justify-between mt-6">
            {/* Slide labels */}
            <div className="flex gap-2 flex-wrap">
              {slides.map((s, i) => (
                <span
                  key={s.label}
                  className={`text-xs font-bold px-3 py-1 rounded-full transition-all ${
                    i === activeIndex ? 'bg-pink text-white' : 'bg-gray-800 text-gray-400'
                  }`}
                >
                  {s.label}
                </span>
              ))}
            </div>
            {/* Arrows */}
            <div className="flex gap-3 flex-shrink-0">
              <button className="swiper-btn-prev w-11 h-11 rounded-full bg-gray-800 hover:bg-pink text-white flex items-center justify-center transition-colors text-lg">
                ←
              </button>
              <button className="swiper-btn-next w-11 h-11 rounded-full bg-gray-800 hover:bg-pink text-white flex items-center justify-center transition-colors text-lg">
                →
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
