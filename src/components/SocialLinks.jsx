// ─────────────────────────────────────────────────────────────
//  Social / contact links shown as icons (footer + booking section).
//  Paste the full profile URL. Instagram / TikTok stay hidden while ''.
// ─────────────────────────────────────────────────────────────
export const social = {
  instagram: '', // e.g. 'https://www.instagram.com/quepasahostel/'
  tiktok: '',    // e.g. 'https://www.tiktok.com/@quepasahostel'
  whatsapp: 'https://wa.me/639555065006',
  email: 'mailto:quepasa.hostel@gmail.com',
  phone: 'tel:+639555065006',
}

const stroke = { fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' }

const icons = {
  instagram: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  ),
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  ),
  whatsapp: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2L9 9.5Z" fill="currentColor" strokeWidth="1" />
    </svg>
  ),
  email: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  ),
  phone: (
    <svg viewBox="0 0 24 24" {...stroke}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
}

const items = [
  { key: 'instagram', label: 'Instagram', bg: 'linear-gradient(45deg, #F2BE35, #EC6B37 40%, #E94087 70%, #8b3ab8)' },
  { key: 'tiktok',    label: 'TikTok',    bg: '#111' },
  { key: 'whatsapp',  label: 'WhatsApp',  bg: '#5CBEBD' },
  { key: 'email',     label: 'Email',     bg: '#E94087' },
  { key: 'phone',     label: 'Call',      bg: '#EC6B37' },
]

export default function SocialLinks({ only, size = 'w-10 h-10', className = '' }) {
  const list = items.filter(i => social[i.key] && (!only || only.includes(i.key)))
  return (
    <div className={`flex gap-2.5 ${className}`}>
      {list.map(i => {
        const external = social[i.key].startsWith('http')
        return (
          <a
            key={i.key}
            href={social[i.key]}
            aria-label={i.label}
            title={i.label}
            {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
            className={`${size} rounded-xl flex items-center justify-center text-white hover:scale-110 hover:-translate-y-0.5 transition-transform shadow-md`}
            style={{ background: i.bg }}
          >
            <span className="w-5 h-5 block">{icons[i.key]}</span>
          </a>
        )
      })}
    </div>
  )
}
