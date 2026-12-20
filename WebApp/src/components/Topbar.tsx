type Role = 'admin' | 'vendor'

export default function Topbar({ role, active, onMenu, onNavigate }: { role: Role; active: string; onMenu: () => void; onNavigate: (page: string) => void }) {
  const admin = role === 'admin'

  return <header className="sticky top-0 z-20 flex h-[76px] items-center justify-between border-b border-[#e7ebe5] bg-white/90 px-4 backdrop-blur-md sm:px-7 lg:px-9">
    <div className="flex min-w-0 items-center gap-3">
      <button aria-label="Open navigation" onClick={onMenu} className="rounded-xl border border-[#e7ebe5] p-2.5 text-[#506052] transition hover:bg-[#f5f7f4] lg:hidden"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M4 6h16M4 12h16M4 18h16" /></svg></button>
      <span className="mr-[90px] whitespace-nowrap text-base font-bold text-[#26362a] sm:text-lg xl:mr-[112px]">{active}</span>
      <div className="relative hidden w-[340px] lg:block xl:w-[420px]"><svg aria-hidden="true" viewBox="0 0 24 24" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#929c93]" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="10.8" cy="10.8" r="6.3" /><path d="m15.5 15.5 4 4" /></svg><input placeholder="Search orders, stores, customers..." className="w-full rounded-xl border border-[#e8ece7] bg-[#f8faf7] py-3 pl-10 pr-4 text-sm outline-none placeholder:text-[#a3aaa4] transition focus:border-[#78a45b] focus:bg-white focus:ring-4 focus:ring-[#07551e]/5" /></div>
    </div>
    <div className="flex items-center gap-3 sm:gap-5">
      <button aria-label="Open notifications" onClick={() => onNavigate('Notifications')} className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#e7ebe5] text-[#59675c] transition hover:bg-[#f6f8f5]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-[19px] w-[19px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M18 9a6 6 0 0 0-12 0c0 7-2.5 7-2.5 9h17C20.5 16 18 16 18 9ZM10 21h4" /></svg><span className="absolute right-2 top-2 h-2 w-2 rounded-full border border-white bg-[#e44d49]" /></button>
      <button onClick={() => onNavigate('Profile')} className="flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-left transition hover:bg-[#f7f9f6]"><span className="grid h-10 w-10 place-items-center rounded-full bg-[#0a6727] text-xs font-bold text-white">{admin ? 'RK' : 'SK'}</span><span className="hidden sm:block"><span className="block text-xs font-bold">{admin ? 'Rajesh Kumar' : 'Suresh Kumar'}</span><span className="mt-0.5 block text-[10px] text-[#8b958c]">{admin ? 'Super admin' : 'Store owner'} · Hyderabad</span></span><svg aria-hidden="true" viewBox="0 0 20 20" className="hidden h-4 w-4 text-[#89938b] sm:block" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="m5 7.5 5 5 5-5" /></svg></button>
    </div>
  </header>
}
