import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#about',     label: 'About' },
  { href: '#rooms',     label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#gallery',   label: 'Gallery' },
  { href: '#vibe',      label: 'Experience' },
  { href: '#location',  label: 'Location' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-2 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'px-4' : 'px-0'
      }`}
    >
      <nav
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          scrolled
            ? 'max-w-5xl rounded-2xl bg-white/90 backdrop-blur-md shadow-lg px-6 py-3'
            : 'max-w-full bg-transparent px-8 py-4'
        }`}
      >
        <a href="#" className="flex flex-col leading-none">
          <span
            className="font-nunito font-black text-2xl"
            style={{ color: '#F2BE35', WebkitTextStroke: '2px #E94087' }}
          >
            ¿Qué Pasa?
          </span>
          <span className="font-pacifico text-sm text-orange">Social Hostel</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`font-bold text-sm hover:text-pink transition-colors ${scrolled ? 'text-gray-800' : 'text-white drop-shadow'}`}
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#booking"
              className="bg-pink text-white font-extrabold text-sm px-5 py-2 rounded-full hover:bg-orange transition-colors"
            >
              Book Now
            </a>
          </li>
        </ul>

        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(o => !o)}
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 ${scrolled || open ? 'bg-gray-800' : 'bg-white'} transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 ${scrolled || open ? 'bg-gray-800' : 'bg-white'} transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 ${scrolled || open ? 'bg-gray-800' : 'bg-white'} transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-4 mt-2 rounded-2xl bg-white shadow-xl p-6 flex flex-col gap-4"
          >
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-bold text-gray-800 hover:text-pink transition-colors"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#booking"
              onClick={() => setOpen(false)}
              className="bg-pink text-white font-extrabold text-center py-3 rounded-full hover:bg-orange transition-colors"
            >
              Book Now
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
