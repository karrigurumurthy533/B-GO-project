import { Link } from 'react-router-dom'

const stats = [
  ['3,200+', 'Dark Stores'],
  ['10.4 Min', 'Avg Delivery'],
  ['250K+', 'Active Drivers & Pickers'],
  ['99.8%', 'SLA Fulfillment'],
]

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-[linear-gradient(115deg,#fffefa_0%,#fffdf4_47%,#fff0a3_100%)] px-5 pb-12 pt-14 sm:px-8 sm:pt-16 lg:pb-16">
      <div aria-hidden="true" className="pointer-events-none absolute -right-28 top-16 h-[600px] w-[600px] rounded-full bg-[#ffe66b]/35 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -left-28 top-[390px] h-[470px] w-[1050px] rotate-[-18deg] rounded-[50%] border border-dashed border-[#e7c92b]/35" />
      <div className="relative mx-auto grid max-w-[1320px] items-center gap-7 lg:grid-cols-[.88fr_1.12fr] lg:gap-0">
        <div className="relative z-10 max-w-[560px] py-3 lg:py-8">
          <h1 className="text-[38px] font-black leading-[1.04] tracking-[-.045em] text-[#17191a] sm:text-5xl lg:text-[54px]">The 10-Minute<br />Commerce Operating<br className="hidden sm:block" /> System</h1>
          <p className="mt-5 max-w-[490px] text-[15px] leading-[1.65] text-[#505950] sm:text-base">Unified control center for Dark Stores, Customers, Vendors, Pickers &amp; Delivery Partners. Manage 10-minute grocery delivery at city-wide scale.</p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link to="/login" className="inline-flex items-center rounded-xl bg-[#07802a] px-5 py-3.5 text-sm font-bold text-white shadow-md shadow-[#08702a]/20 transition hover:bg-[#075b20]">Launch Live Dashboard</Link>
            <a href="#features" className="inline-flex items-center gap-2 rounded-xl border-2 border-[#e4c400] bg-white/90 px-5 py-[11px] text-sm font-bold text-[#20231f] transition hover:bg-[#fff9d9]"><span aria-hidden="true">▶</span> Watch Demo Tour</a>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-y-4 border-t border-[#e9e4ce] pt-5 sm:grid-cols-4 sm:gap-0">
            {stats.map(([value, label], i) => <div key={label} className={`px-2 first:pl-0 sm:px-4 ${i > 0 ? 'sm:border-l sm:border-[#e9e4ce]' : ''}`}><p className="text-[22px] font-black leading-none tracking-tight text-[#17191a] sm:text-[25px]">{value}</p><p className="mt-1.5 text-[10px] leading-tight text-[#646c65] sm:text-[11px]">{label}</p></div>)}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[760px] lg:-mr-6 lg:max-w-none">
          <img src="/hero.png" alt="B-GO live operations dashboard with Hyderabad store map, fleet metrics, and customer and vendor modules" className="relative z-10 block h-auto w-full object-contain" />
        </div>
      </div>
    </section>
  )
}
