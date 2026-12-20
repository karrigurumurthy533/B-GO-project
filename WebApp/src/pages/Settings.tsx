import StatIcon from '../components/StatIcon'
const settings = [['Email notifications','Receive important account and operations updates by email.'],['Order alerts','Show alerts for new orders and order status changes.'],['Weekly summary','Get a weekly performance summary for your account.'],['Two-step verification','Add an extra verification step when signing in.']]
const stats = [['Preferences','4','Available settings'],['Email alerts','On','Account updates'],['Order alerts','On','Status changes'],['Security','On','Two-step verification']]

export default function Settings() {
  return <div className="space-y-6"><section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{stats.map(([label,value,note],index) => <article key={label} className="rounded-2xl border border-[#e8ece6] bg-white p-5"><div className="flex items-center justify-between gap-2"><p className="text-[11px] font-bold uppercase tracking-wide text-[#89948b]">{label}</p><StatIcon index={index} /></div><p className="mt-3 text-2xl font-bold text-[#17241a]">{value}</p><p className="mt-2 text-xs text-[#39804a]">{note}</p></article>)}</section><section className="divide-y divide-[#edf0eb] rounded-2xl border border-[#e8ece6] bg-white px-5">{settings.map(([title,description]) => <div key={title} className="flex items-center justify-between gap-6 py-5"><div><h2 className="text-sm font-semibold text-[#344338]">{title}</h2><p className="mt-1 text-xs leading-5 text-[#879188]">{description}</p></div><button type="button" role="switch" aria-checked="true" className="relative h-6 w-11 shrink-0 rounded-full bg-[#16813a]"><span className="absolute right-1 top-1 h-4 w-4 rounded-full bg-white shadow" /></button></div>)}</section><div className="flex justify-end"><button className="rounded-xl bg-[#07551e] px-5 py-3 text-xs font-bold text-white">Save settings</button></div></div>
}



