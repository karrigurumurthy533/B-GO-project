import { Link } from 'react-router-dom'

const links = [['Features', '#features'], ['Dark Stores', '#dark-stores'], ['Delivery Fleet', '#delivery-fleet'], ['Vendors', '#vendors'], ['Pricing', '#pricing']]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-[#edf0eb] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[104px] max-w-[1440px] items-center justify-between gap-5 px-5 sm:px-8">
        <Link to="/" className="flex shrink-0 items-center gap-2 text-[20px] font-black tracking-[-.06em] text-[#17191a]">
          <img src="/logo.png" alt="B-GO logo" className="h-12 w-12 object-contain sm:h-14 sm:w-14" />
          <span>B-GO <span className="text-[#e2bd00]">admin</span></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex">
          {links.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-[#434b44] transition hover:text-[#08702a]">{label}</a>)}
        </nav>
        <div className="flex items-center gap-2.5">
          <Link to="/login" className="hidden rounded-xl bg-[#ffd000] px-5 py-3 text-xs font-bold text-[#17221b] transition hover:bg-[#ffe04a] sm:inline-flex">Launch Dashboard <span className="ml-2">→</span></Link>
          <Link aria-label="Sign in" to="/login" className="grid h-10 w-10 place-items-center rounded-full border border-[#eadb9c] bg-[#fffdf4] text-[#07551e]">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="12" cy="8" r="3.3"/><path d="M5 20c.7-3.5 3-5.2 7-5.2s6.3 1.7 7 5.2"/></svg>
          </Link>
        </div>
      </div>
    </header>
  )
}
