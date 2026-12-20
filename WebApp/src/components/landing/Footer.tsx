import { Link } from 'react-router-dom'
import SectionIcon from './SectionIcon'

const groups = [
  { heading: 'Platform', icon: 'chart' as const, links: ['Overview hub', 'Customer module', 'Vendor portal', 'Admin & RBAC'] },
  { heading: 'Operations', icon: 'store' as const, links: ['Dark stores', 'Delivery fleet', 'Picker hiring', 'Live SLA map'] },
  { heading: 'Resources', icon: 'spark' as const, links: ['Pricing plans', 'Demo tour', 'API docs', 'System status'] },
  { heading: 'Legal', icon: 'shield' as const, links: ['Privacy policy', 'Terms of service', 'Security & SOC2', 'Partner compliance'] },
]

const socials = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/', icon: <><path d="M5 9v10M5 5v.01M9 19v-6a4 4 0 0 1 8 0v6M9 10v9"/><circle cx="5" cy="5" r="1"/></> },
  { name: 'Instagram', href: 'https://www.instagram.com/', icon: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></> },
  { name: 'YouTube', href: 'https://www.youtube.com/', icon: <><path d="M21 8.2a2.8 2.8 0 0 0-2-2C17.3 5.7 12 5.7 12 5.7s-5.3 0-7 .5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2.5 12 29 29 0 0 0 3 15.8a2.8 2.8 0 0 0 2 2c1.7.5 7 .5 7 .5s5.3 0 7-.5a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .5-3.8 29 29 0 0 0-.5-3.8Z"/><path d="m10 9 5 3-5 3V9Z"/></> },
  { name: 'X', href: 'https://x.com/', icon: <path d="m4 4 16 16M20 4 4 20M7 4h3l7 16h-3L7 4Z"/> },
]

export default function Footer() {
  return (
    <footer className="bg-[#07551e] px-5 py-12 text-white sm:px-8">
      <div className="mx-auto max-w-[1180px]">
        <div className="grid gap-10 md:grid-cols-[1.3fr_2fr]">
          <div>
            <Link to="/" className="inline-flex items-center gap-3 text-xl font-black"><img src="/logo.png" alt="B-GO" className="h-11 w-11 rounded-lg object-contain"/>B-GO <span className="-ml-2 text-[#ffd000]">admin</span></Link>
            <p className="mt-4 max-w-sm text-sm leading-6 text-white/70">The 10-minute commerce operating system powering dark stores, pickers, vendors, and delivery fleets at city-wide scale.</p>
            <form className="mt-5 flex max-w-md gap-2" onSubmit={event => event.preventDefault()}><input type="email" placeholder="Work email for ops updates" className="min-w-0 flex-1 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs outline-none placeholder:text-white/50 focus:border-[#ffd000]"/><button className="rounded-xl bg-[#ffd000] px-4 py-3 text-xs font-bold text-[#17221b]">Subscribe</button></form>
            <span className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2 text-[10px] font-semibold text-[#ffe56a]"><SectionIcon name="pin" className="h-4 w-4"/>Hyderabad, Telangana, India · HYD-04 HQ</span>
            <div className="mt-5 flex items-center gap-2.5" aria-label="Social media links">{socials.map(social => <a key={social.name} href={social.href} target="_blank" rel="noreferrer" aria-label={social.name} className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 text-white/80 transition hover:border-[#ffd000] hover:bg-[#ffd000] hover:text-[#07551e]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{social.icon}</svg></a>)}</div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">{groups.map(group => <div key={group.heading}><h3 className="inline-flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#ffd000]"><SectionIcon name={group.icon} className="h-4 w-4"/>{group.heading}</h3><ul className="mt-4 space-y-3">{group.links.map(link => <li key={link}><a href="#features" className="text-xs text-white/70 transition hover:text-white">{link}</a></li>)}</ul></div>)}</div>
        </div>
        <div className="mt-10 flex flex-wrap justify-between gap-3 border-t border-white/10 pt-5 text-[10px] text-white/50"><span>© 2026 B-GO Admin Hub. All rights reserved.</span><span>Built for 10-minute quick commerce operations</span></div>
      </div>
    </footer>
  )
}
