import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#rooms', label: 'Rooms' },
  { href: '#amenities', label: 'Amenities' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#vibe', label: 'Experience' },
  { href: '#location', label: 'Location' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="w-full flex items-center justify-between bg-lime shadow-lg px-8 py-4">

        <a href="#" className="flex flex-col leading-none">
          <span
            className="font-nunito font-black text-2xl"
            style={{ color: '#F2BE35', WebkitTextStroke: '2px #E94087' }}
          >
            ¿Qué Pasa?
          </span>
          <span className="font-pacifico text-sm text-orange">
            Social Hostel
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map(l => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-bold text-sm text-blue hover:text-pink transition-colors"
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
          <span className={`block w-6 h-0.5 bg-blue transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-blue transition-all ${open ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-blue transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mx-4 mt-2 rounded-2xl bg-lime shadow-xl p-6 flex flex-col gap-4"
          >
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-bold text-blue hover:text-pink transition-colors"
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
