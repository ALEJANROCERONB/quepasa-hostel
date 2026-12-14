const cols = [
  {
    title: 'Explore',
    links: [
      { label: 'About',     href: '#about' },
      { label: 'Rooms',     href: '#rooms' },
      { label: 'Amenities', href: '#amenities' },
      { label: 'Gallery',   href: '#gallery' },
      { label: 'Location',  href: '#location' },
    ],
  },
  {
    title: 'Experience',
    links: [
      { label: 'Communal dinners',   href: '#vibe' },
      { label: 'Outdoor adventures', href: '#vibe' },
      { label: 'Sunset beach',       href: '#vibe' },
      { label: 'Pub crawl',          href: '#vibe' },
      { label: 'Reviews',            href: '#reviews' },
    ],
  },
  {
    title: 'Contact',
    links: [
      { label: 'Tel: +63 955 506 5006',      href: 'tel:+639555065006' },
      { label: 'WhatsApp: +63 955 506 5006', href: 'https://wa.me/639555065006', external: true },
      { label: 'quepasa.hostel@gmail.com',   href: 'mailto:quepasa.hostel@gmail.com' },
      { label: 'Bohol, Philippines',         href: '#location' },
    ],
  },
]

const socials = [
  { icon: '💬', bg: '#5CBEBD', label: 'WhatsApp', href: 'https://wa.me/639555065006', external: true },
  { icon: '✉️', bg: '#E94087', label: 'Email',    href: 'mailto:quepasa.hostel@gmail.com' },
  { icon: '📞', bg: '#EC6B37', label: 'Call',     href: 'tel:+639555065006' },
]

const ext = { target: '_blank', rel: 'noopener noreferrer' }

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
            The more the merrier. A home away from home for backpackers, digital nomads and adventurers in Bohol.
          </p>
          <div className="flex gap-2 mt-5">
            {socials.map(s => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                {...(s.external ? ext : {})}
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
                  <a href={l.href} {...(l.external ? ext : {})} className="text-gray-400 hover:text-teal text-sm transition-colors break-all">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto border-t border-gray-800 pt-6 flex flex-col md:flex-row justify-between items-center gap-3 text-gray-500 text-sm">
        <span>© {new Date().getFullYear()} ¿Qué Pasa? Social Hostel. All rights reserved.</span>
        <span>
          Designed &amp; developed by{' '}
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
