const cols = [
  {
    title: 'Explore',
    links: [
      { label: 'About',     href: '#about' },
      { label: 'Rooms',     href: '#rooms' },
      { label: 'Amenities', href: '#amenities' },
      { label: 'Gallery',   href: '#gallery' },
      { label: 'Events',    href: '#events' },
      { label: 'Reviews',   href: '#reviews' },
    ],
  },
  {
    title: 'Travelers',
    links: [
      { label: 'City guide',       href: '#' },
      { label: 'Available tours',  href: '#' },
      { label: 'Digital nomads',   href: '#' },
      { label: 'Groups & events',  href: '#' },
      { label: 'Volunteering',     href: '#' },
    ],
  },
  {
    title: 'Help',
    links: [
      { label: 'Cancellation policy', href: '#' },
      { label: 'FAQ',                 href: '#' },
      { label: 'Terms & conditions',  href: '#' },
      { label: 'Privacy',             href: '#' },
      { label: 'Contact',             href: '#booking' },
    ],
  },
]

const socials = [
  { icon: '📸', bg: '#E94087' },
  { icon: '👥', bg: '#0144AF' },
  { icon: '🐦', bg: '#5CBEBD' },
  { icon: '▶️', bg: '#EC6B37' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-12 mb-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <div
            className="font-nunito font-black text-3xl"
            style={{ color: '#F2BE35', WebkitTextStroke: '2px #E94087' }}
          >
            ¿Qué Pasa?
          </div>
          <span className="font-pacifico text-orange text-base block mb-4">Social Hostel</span>
          <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
            The place where travelers become friends. Building connections around the world since 2019.
          </p>
          <div className="flex gap-2 mt-5">
            {socials.map(s => (
              <a
                key={s.icon}
                href="#"
                className="w-9 h-9 rounded-xl flex items-center justify-center text-base hover:scale-110 transition-transform"
                style={{ background: s.bg }}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {cols.map(col => (
          <div key={col.title}>
            <h4 className="font-extrabold mb-4">{col.title}</h4>
            <ul className="flex flex-col gap-2.5">
              {col.links.map(l => (
                <li key={l.label}>
                  <a href={l.href} className="text-gray-400 hover:text-teal text-sm transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-500 text-sm">
        <span>© 2025 ¿Qué Pasa? Social Hostel. All rights reserved.</span>
        <span>
          Designed &amp; developed with ❤️ by{' '}
          <a
            href="https://www.alejandrocerondev.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-gray-300 hover:text-teal underline-offset-4 hover:underline transition-colors"
          >
            Alejandro Cerón
          </a>
        </span>
      </div>
    </footer>
  )
}
