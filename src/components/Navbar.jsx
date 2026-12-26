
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
      <nav className="relative w-full h-20 flex items-center justify-between bg-lime shadow-lg px-5 md:px-10">

        {/* LEFT: HAMBURGER MENU */}
        <div className="relative">
          <button
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="flex flex-col gap-1.5 p-2"
          >
            <span className={`block w-7 h-0.5 bg-blue transition-all ${open ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`block w-7 h-0.5 bg-blue transition-all ${open ? 'opacity-0' : ''}`} />
            <span className={`block w-7 h-0.5 bg-blue transition-all ${open ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>

          <AnimatePresence>
            {open && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute left-0 top-full mt-4 w-56 rounded-2xl bg-lime shadow-xl p-6 flex flex-col gap-5"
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* CENTER: LOGO */}
        <a
          href="#"
          className="absolute left-1/2 -translate-x-1/2 flex items-center justify-center"
        >
          <img
            src="/images/OGLOGO.png"
            alt="¿Qué Pasa? Social Hostel"
            className="h-14 md:h-16 w-auto max-w-[55vw] object-contain"
          />
        </a>

        {/* RIGHT: BOOK NOW */}
        <a
          href="#booking"
          className="bg-pink text-white font-extrabold text-sm px-5 py-3 rounded-full hover:bg-orange transition-colors whitespace-nowrap"
        >
          Book Now
        </a>

      </nav>
    </header>
  )
}
