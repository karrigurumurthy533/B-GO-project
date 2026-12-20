import DashboardLiveSections from '../components/DashboardLiveSections'

export default function Dashboard({ admin }: { admin: boolean }) {
  const metrics = admin ? [
    { label: 'Gross merchandise value', value: '₹8.42L', change: '+12.8%', note: 'vs last month', icon: 'revenue', tone: 'green' },
    { label: 'Active orders', value: '184', change: '+8.2%', note: '1,492 total orders today', icon: 'orders', tone: 'yellow' },
    { label: 'Live stores', value: '24', change: '+3 this month', note: 'across Hyderabad', icon: 'stores', tone: 'green' },
    { label: 'Cancellation rate', value: '1.8%', change: '−0.4%', note: 'improvement vs last week', icon: 'cancel', tone: 'red' },
  ] : [
    { label: 'Today’s sales', value: '₹24,680', change: '+18.4%', note: 'vs yesterday', icon: 'revenue', tone: 'green' },
    { label: 'Open orders', value: '18', change: '6 need attention', note: 'average prep 14 min', icon: 'orders', tone: 'yellow' },
    { label: 'Products listed', value: '248', change: '+12 this week', note: '96% in stock', icon: 'products', tone: 'green' },
    { label: 'Store rating', value: '4.8', change: '+0.2', note: 'from 386 reviews', icon: 'rating', tone: 'red' },
  ]
  return <>
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{metrics.map((m) => <article key={m.label} className="rounded-2xl border border-[#e8ece6] bg-white p-5 shadow-[0_2px_12px_rgba(27,50,31,.025)] transition hover:-translate-y-0.5 hover:shadow-md"><div className="flex items-start justify-between"><div><p className="text-[11px] font-bold uppercase tracking-[.1em] text-[#8b958d]">{m.label}</p><p className="mt-3 text-[31px] font-bold leading-none tracking-tight text-[#17241a]">{m.value}</p></div><span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#147536] text-[#ffeb00]"><MetricIcon name={m.icon} /></span></div><div className="mt-4 flex items-center gap-1.5 text-[11px]"><span className={`font-bold ${m.tone === 'red' ? 'text-[#c15145]' : 'text-[#18803a]'}`}>{m.tone === 'yellow' ? '↗' : '↗'} {m.change}</span><span className="text-[#99a29a]">{m.note}</span></div></article>)}</section>
    <section className="mt-5 grid gap-5 xl:grid-cols-[1.65fr_1fr]"><article className="rounded-2xl border border-[#e8ece6] bg-white p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-sm font-bold">Sales overview</h2><p className="mt-1 text-xs text-[#929b93]">Revenue and order volume over the last 7 days</p></div><button className="rounded-lg border border-[#e7ebe5] px-3 py-2 text-[10px] font-semibold text-[#56645a]">Last 7 days⌄</button></div><div className="mt-6 grid grid-cols-[28px_1fr] gap-3"><div className="flex h-[190px] flex-col justify-between pb-1 text-[9px] text-[#a0a9a1]"><span>₹30k</span><span>₹20k</span><span>₹10k</span><span>₹0</span></div><div className="relative h-[190px]"><div className="absolute inset-0 flex flex-col justify-between pb-1"><span className="border-t border-dashed border-[#edf0ec]"/><span className="border-t border-dashed border-[#edf0ec]"/><span className="border-t border-dashed border-[#edf0ec]"/><span className="border-t border-[#edf0ec]"/></div><svg className="absolute inset-0 h-full w-full overflow-visible" viewBox="0 0 600 190" preserveAspectRatio="none" aria-label="Revenue trending upwards"><defs><linearGradient id="salesFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#16813a" stopOpacity=".16"/><stop offset="100%" stopColor="#16813a" stopOpacity="0"/></linearGradient></defs><path d="M0 147 C35 143 42 116 85 123 S135 137 170 106 S220 115 255 91 S307 107 340 83 S390 94 425 57 S470 73 510 48 S556 54 600 23 L600 190 L0 190Z" fill="url(#salesFill)"/><path d="M0 147 C35 143 42 116 85 123 S135 137 170 106 S220 115 255 91 S307 107 340 83 S390 94 425 57 S470 73 510 48 S556 54 600 23" fill="none" stroke="#16813a" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"/><path d="M0 168 C35 163 42 155 85 157 S135 161 170 146 S220 151 255 139 S307 144 340 134 S390 139 425 122 S470 128 510 116 S556 120 600 108" fill="none" stroke="#e8bd00" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round"/></svg></div></div><div className="ml-[40px] mt-2 flex justify-between text-[9px] text-[#9aa39b]"><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></div><div className="mt-5 flex items-center justify-end gap-4 text-[10px] text-[#6b776d]"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#16813a]"/>Revenue</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-sm bg-[#e8bd00]"/>Orders</span></div></article>
      <article className="rounded-2xl border border-[#e8ece6] bg-white p-5 sm:p-6"><div className="flex items-start justify-between"><div><h2 className="text-sm font-bold">{admin ? 'Recent orders' : 'Latest orders'}</h2><p className="mt-1 text-xs text-[#929b93]">{admin ? 'Activity across all stores' : 'Your store order activity'}</p></div><button className="text-[11px] font-bold text-[#17662c]">View all →</button></div><div className="mt-4 divide-y divide-[#f0f2ef]">{(admin ? [['#BG-28491','Green Basket','₹1,240','Preparing'],['#BG-28490','Fresh Corner','₹860','On the way'],['#BG-28489','Daily Harvest','₹2,180','Delivered'],['#BG-28488','Green Basket','₹540','Preparing']] : [['#BG-28491','Aarav Sharma','₹1,240','Preparing'],['#BG-28487','Meera Reddy','₹860','On the way'],['#BG-28482','Rahul Nair','₹2,180','Delivered'],['#BG-28480','Kavya Rao','₹540','Preparing']]).map((o,i)=><div key={o[0]} className="flex items-center gap-3 py-3"><span className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl text-xs font-bold ${i % 2 ? 'bg-[#f1f5eb] text-[#477348]' : 'bg-[#fff7d1] text-[#8b7000]'}`}><OrderIcon alternate={i % 2 === 1} /></span><div className="min-w-0 flex-1"><p className="text-[11px] font-bold text-[#39463b]">{o[0]}</p><p className="mt-0.5 truncate text-[10px] text-[#9aa39b]">{o[1]}</p></div><div className="text-right"><p className="text-[11px] font-bold">{o[2]}</p><span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold ${o[3] === 'Delivered' ? 'bg-[#eaf5e9] text-[#21713a]' : o[3] === 'On the way' ? 'bg-[#eef3ff] text-[#536fa3]' : 'bg-[#fff6d8] text-[#927300]'}`}>{o[3]}</span></div></div>)}</div></article></section>
    <DashboardLiveSections />
    <footer className="mt-7 flex flex-wrap justify-between gap-2 border-t border-[#e7ebe5] pt-5 text-[10px] text-[#9aa39b]"><span>© 2025 B-GO market · Made for local commerce</span><span>Need help? <a className="font-semibold text-[#39804a]">Visit support centre</a></span></footer>
  </>
}









function MetricIcon({ name }: { name: string }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
    {name === 'revenue' && <><path d="M4 18.5 9 13l3.5 3.5L20 8"/><path d="M14.5 8H20v5.5"/><path d="M4 21h16"/></>}
    {name === 'orders' && <><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 16h5"/></>}
    {name === 'stores' && <><path d="M4 10h16l-1.5-6h-13zM5 10v10h14V10M9 20v-6h6v6"/><path d="M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/></>}
    {name === 'cancel' && <><circle cx="12" cy="12" r="8.5"/><path d="m8.5 8.5 7 7"/></>}
    {name === 'products' && <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></>}
    {name === 'rating' && <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.4l6.1-.9z"/>}
  </svg>
}

function OrderIcon({ alternate }: { alternate: boolean }) {
  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{alternate ? <><path d="M12 19V5M6 11l6-6 6 6"/></> : <><path d="M5 7h14l-1 13H6zM9 7a3 3 0 0 1 6 0"/></>}</svg>
}




