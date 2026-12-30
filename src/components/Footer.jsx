import SocialLinks from './SocialLinks'

const MAP_EMBED = 'https://www.google.com/maps?q=Qu%C3%A9+Pasa+Hostel,+Danao,+Panglao&z=16&output=embed'
const MAP_LINK  = 'https://www.google.com/maps/search/?api=1&query=Qu%C3%A9+Pasa+Hostel&query_place_id=ChIJhS6WnSWtqzMR9vZkj5Hw1FQ'

const info = [
  { icon: '📍', title: 'Address',        text: 'Purok 6, Danao, Panglao, 6339 Bohol, Philippines', link: { label: 'Get directions →', href: MAP_LINK } },
  { icon: '🛺', title: 'Getting here',   text: '15 min to the airport by bus or tuktuk · 4 min ride to the town center' },
  { icon: '🕐', title: 'Check-in / Out', text: 'Check-in: 2pm · Check-out: 12pm · Late/early check-in available · Free luggage deposit' },
]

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
    ],
  },
]


const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8 px-6">
      {/* Location */}
      <div
        id="location"
        className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 md:gap-14 items-center pb-12 mb-12 border-b border-gray-800 scroll-mt-32"
      >
        <div className="relative rounded-3xl aspect-[4/3] overflow-hidden bg-gray-800">
          <iframe
            title="Qué Pasa Hostel on Google Maps"
            src={MAP_EMBED}
            className="absolute inset-0 w-full h-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>

        <div>
          <h2 className="font-nunito font-black text-3xl md:text-4xl leading-tight mb-6">
            Your home base <span className="text-teal">in Bohol</span>
          </h2>
          <ul className="flex flex-col gap-5">
            {info.map(it => (
              <li key={it.title} className="flex items-start gap-4">
                <span className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center text-xl flex-shrink-0">
                  {it.icon}
                </span>
                <div>
                  <h4 className="font-extrabold mb-0.5">{it.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{it.text}</p>
                  {it.link && (
                    <a href={it.link.href} {...ext} className="text-sm font-bold text-teal hover:text-pink transition-colors">
                      {it.link.label}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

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
          <SocialLinks className="mt-5" />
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
