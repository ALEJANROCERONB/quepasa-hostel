import { motion } from 'framer-motion'
import { images } from '../images'

const ratings = [
  { icon: '⭐', text: '9.9 Hostelworld' },
  { icon: '⭐', text: '5.0 Google Maps reviews' },
]

const facilities = [
  { icon: '🏋️', text: 'Gym' },
  { icon: '🏊', text: 'Pool' },
  { icon: '🏀', text: 'Basketball court' },
  { icon: '🗺️', text: 'Tours' },
]

const HOSTELWORLD_URL = 'https://www.hostelworld.com/pwa/hosteldetails.php/Qu-Pasa-Hostel/Panglao-Island/333889'
const badgeAlt = 'Hostelworld Customer Ratings 2026 — Superb 9.9'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } } }

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6 pt-24 pb-16 overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0144AF 0%, #0260d0 50%, #5CBEBD 100%)' }}
    >
      {/* Background photo — heavily filtered + blue tint so it never competes with the logo */}
      {images.hero && (
        <>
          <img
            src={images.hero}
            alt=""
            aria-hidden="true"
            fetchpriority="high"
            className="absolute inset-0 w-full h-full object-cover scale-105"
            style={{ filter: 'grayscale(65%) brightness(0.5) blur(2px)' }}
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(135deg, rgba(1,68,175,0.85) 0%, rgba(2,60,150,0.72) 50%, rgba(92,190,189,0.6) 100%)' }}
          />
        </>
      )}

      {/* Blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: '#C3D42C' }} />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: '#E94087' }} />
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 flex flex-col items-center"
      >
        {/* Logo bubble */}
        <motion.div variants={item} className="mb-8">
          <div
            className={`relative inline-block px-8 py-5 rounded-3xl rounded-bl-sm shadow-2xl ${images.logoBubble ? 'border-4 border-pink' : ''}`}
            style={{
              backgroundColor: '#E94087',
              ...(images.logoBubble && {
                backgroundImage: `url(${images.logoBubble})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }),
            }}
          >
            <span
              className="font-nunito font-black leading-none block logo-stroke text-shadow-logo"
              style={{
                fontSize: 'clamp(3.5rem, 10vw, 6.5rem)',
                color: '#F2BE35',
                WebkitTextStroke: '3px #EC6B37',
                textShadow: '4px 4px 0 rgba(0,0,0,0.15)',
              }}
            >
              ¿Qué Pasa?
            </span>
            {/* Speech bubble tail */}
            <div
              className="absolute -bottom-4 right-6 w-0 h-0"
              style={{ borderLeft: '18px solid transparent', borderTop: '18px solid #E94087' }}
            />
          </div>
          <span className="font-pacifico block mt-6 text-orange" style={{ fontSize: 'clamp(1.4rem, 4vw, 2.4rem)' }}>
            Social Hostel
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p variants={item} className="text-white/90 font-semibold max-w-lg mb-10 leading-relaxed" style={{ fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)' }}>
          The more the merrier
        </motion.p>

        {/* CTAs */}
        <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-14">
          <a
            href="#booking"
            className="bg-pink text-white font-extrabold px-8 py-4 rounded-full text-lg hover:scale-105 hover:shadow-2xl transition-all"
          >
            Book Now!
          </a>
          <a
            href="#gallery"
            className="bg-white text-blue font-extrabold px-8 py-4 rounded-full text-lg hover:scale-105 hover:shadow-2xl transition-all"
          >
            Galleries
          </a>
        </motion.div>

        {/* Hostelworld award — inline below 1280px */}
        {images.hostelworldBadge && (
          <motion.a
            variants={item}
            href={HOSTELWORLD_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="xl:hidden mb-8 w-28 drop-shadow-2xl"
          >
            <img src={images.hostelworldBadge} alt={badgeAlt} className="w-full" />
          </motion.a>
        )}

        {/* Ratings */}
        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center mb-4">
          {ratings.map(b => (
            <div
              key={b.text}
              className="flex items-center gap-2 rounded-xl px-5 py-2.5 font-extrabold text-sm text-gray-900 shadow-lg"
              style={{ background: '#F2BE35' }}
            >
              <span>{b.icon}</span>
              {b.text}
            </div>
          ))}
        </motion.div>

        {/* Facilities */}
        <motion.div variants={item} className="flex flex-wrap gap-3 justify-center">
          {facilities.map(b => (
            <div
              key={b.text}
              className="flex items-center gap-2 backdrop-blur-md border border-white/30 rounded-xl px-4 py-2.5 text-white font-bold text-sm"
              style={{ background: 'rgba(255,255,255,0.12)' }}
            >
              <span>{b.icon}</span>
              {b.text}
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Hostelworld award — floating sticker on desktop */}
      {images.hostelworldBadge && (
        <motion.a
          href={HOSTELWORLD_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={badgeAlt}
          className="hidden xl:block absolute z-20 right-[6%] top-[22%] w-48 2xl:w-56"
          initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: 8 }}
          whileHover={{ rotate: 0, scale: 1.06 }}
          transition={{ type: 'spring', stiffness: 160, damping: 14, delay: 0.9 }}
          style={{ filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.35))' }}
        >
          <img src={images.hostelworldBadge} alt={badgeAlt} className="w-full" />
        </motion.a>
      )}

      {/* Scroll hint */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.6 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/40 flex items-start justify-center pt-1.5">
          <div className="w-1 h-2.5 rounded-full bg-white/60" />
        </div>
      </motion.div>
    </section>
  )
}
