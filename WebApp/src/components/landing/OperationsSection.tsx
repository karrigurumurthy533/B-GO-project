import { useState } from 'react'
import SectionIcon from './SectionIcon'

const hubs = [
  { tab: 'Hyderabad HYD-04', title: 'Hyderabad Hub (HYD-04) — Banjara Hills & Madhapur', stores: '42 active dark stores', load: 'Peak evening load', fill: '98.4%', sla: '9.4m', orders: '1,492', stock: '1.6%' },
  { tab: 'Bengaluru BLR-02', title: 'Bengaluru Hub (BLR-02) — Indiranagar & Koramangala', stores: '38 active dark stores', load: 'Steady daytime load', fill: '97.8%', sla: '10.1m', orders: '1,208', stock: '2.1%' },
  { tab: 'Mumbai MUM-01', title: 'Mumbai Hub (MUM-01) — Andheri & Powai', stores: '51 active dark stores', load: 'High evening load', fill: '98.1%', sla: '9.8m', orders: '1,674', stock: '1.9%' },
]

export default function OperationsSection() {
  const [selected, setSelected] = useState(0)
  const hub = hubs[selected]
  const metrics = [
    { label: 'Inventory fill rate', value: hub.fill, tone: 'text-[#16813a]', icon: 'box' as const },
    { label: 'Avg delivery SLA', value: hub.sla, tone: 'text-[#202521]', icon: 'clock' as const },
    { label: 'Active orders', value: hub.orders, tone: 'text-[#202521]', icon: 'chart' as const },
    { label: 'Out-of-stock %', value: hub.stock, tone: 'text-[#c54141]', icon: 'alert' as const },
  ]
  return <section id="dark-stores" className="scroll-mt-24 bg-[#f3f5f7] px-5 py-20 sm:px-8 lg:py-24"><div className="mx-auto max-w-[1180px]"><span className="inline-flex items-center gap-2 rounded-full bg-[#e3f0e5] px-4 py-2 text-[10px] font-extrabold uppercase tracking-[.14em] text-[#147235]"><SectionIcon name="store" className="h-4 w-4"/>Dark store operations</span><h2 className="mt-5 text-3xl font-black tracking-[-.04em] text-[#17191a] sm:text-4xl">Pinpoint inventory health across every micro-hub</h2><p className="mt-3 max-w-3xl text-sm leading-6 text-[#707a72]">Monitor stock fill rates, pick-to-pack speed, and 10-minute SLA adherence live. Switch hubs below to inspect real-time metrics.</p><div className="mt-7 flex flex-wrap gap-2">{hubs.map((item,index)=><button key={item.tab} onClick={()=>setSelected(index)} className={`rounded-xl px-4 py-3 text-xs font-bold transition ${selected===index?'bg-[#07802a] text-white shadow-md':'border border-[#e2e6e1] bg-white text-[#343d35] hover:border-[#89b888]'}`}>{item.tab}</button>)}</div><article className="mt-6 rounded-[26px] border border-[#ebefeb] bg-white p-5 shadow-sm sm:p-8"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-lg font-extrabold text-[#202721] sm:text-xl">{hub.title}</h3><p className="mt-1 text-xs text-[#7c867d]">{hub.stores} · {hub.load}</p></div><span className="inline-flex items-center gap-2 rounded-full bg-[#e8f4e9] px-3 py-2 text-[10px] font-bold text-[#16813a]"><span className="h-2 w-2 rounded-full bg-[#16813a]"/>Operational</span></div><div className="mt-7 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{metrics.map(metric=><div key={metric.label} className="rounded-2xl bg-[#f3f5f7] p-4"><div className="flex items-center justify-between"><p className="text-[10px] font-semibold text-[#788279]">{metric.label}</p><span className="grid h-9 w-9 place-items-center rounded-xl bg-[#08702a] text-[#ffd000]"><SectionIcon name={metric.icon} className="h-5 w-5"/></span></div><p className={`mt-2 text-2xl font-black ${metric.tone}`}>{metric.value}</p></div>)}</div></article></div></section>
}
