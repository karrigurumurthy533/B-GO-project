import type { ReactNode } from 'react'

type Role = 'admin' | 'vendor'
type IconName = 'dashboard' | 'orders' | 'customers' | 'stores' | 'drivers' | 'reports' | 'payments' | 'incentives' | 'logout' | 'products' | 'settings' | 'support'
type MenuItem = { label: string; icon: IconName; badge?: string }

const menus: Record<Role, MenuItem[]> = {
  admin: [
    { label: 'Dashboard', icon: 'dashboard' },
    { label: 'Orders', icon: 'orders', badge: '184' },
    { label: 'Customers', icon: 'customers', badge: '1.4k' },
    { label: 'Vendors & stores', icon: 'stores', badge: '24' },
    { label: 'Drivers & Pickers', icon: 'drivers', badge: '12' },
    { label: 'Reports', icon: 'reports' },
    { label: 'Payments', icon: 'payments' },
    { label: 'Incentives', icon: 'incentives' },
    { label: 'Support', icon: 'support' },
    { label: 'Settings', icon: 'settings' },
  ],
  vendor: [
    { label: 'Dashboard', icon: 'dashboard' },
    { label: 'Orders', icon: 'orders', badge: '18' },
    { label: 'Products', icon: 'products' },
    { label: 'Customers', icon: 'customers' },
    { label: 'Reports', icon: 'reports' },
    { label: 'Payments', icon: 'payments' },
    { label: 'Incentives', icon: 'incentives' },
    { label: 'Support', icon: 'support' },
    { label: 'Settings', icon: 'settings' },
  ],
}

function MenuIcon({ name }: { name: IconName }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  const paths: Record<IconName, ReactNode> = {
    dashboard: <><rect x="3.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.5"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.5"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.5"/></>,
    orders: <><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 16h5"/></>,
    customers: <><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5s5 1.5 5.5 4.5M16 5.5a3 3 0 0 1 0 5.8M17 14.7c2 .6 3.1 2 3.5 4.3"/></>,
    stores: <><path d="M4 10h16l-1.5-6h-13zM5 10v10h14V10M9 20v-6h6v6"/><path d="M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/></>,
    drivers: <><circle cx="6" cy="17" r="2.3"/><circle cx="18" cy="17" r="2.3"/><path d="M3.5 17V9h9l4 4h3v4M12.5 9v4h4M7 7h4"/></>,
    reports: <><path d="M4 20V11M10 20V4M16 20v-7M22 20H2"/><path d="m4 8 6-4 6 6 5-5"/></>,
    payments: <><rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 10h18M7 15h4"/></>,
    incentives: <><path d="m12 3 2.2 5 5.5.7-4 3.8 1 5.5-4.7-2.7-4.7 2.7 1-5.5-4-3.8 5.5-.7z"/><path d="M19 16.5 21 18l-2 1.5"/></>,
    logout: <><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M15 16l4-4-4-4M19 12H9"/></>,
    products: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9zM4 7.5l8 4.5 8-4.5M12 12v9"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.1.9-1.3 2.2-1.3-.5a7.8 7.8 0 0 1-1.6.9l-.2 1.4h-2.6l-.3-1.4a7.8 7.8 0 0 1-1.6-.9l-1.3.5-1.3-2.2 1.1-.9a7 7 0 0 1 0-1.8l-1.1-.9 1.3-2.2 1.3.5a7.8 7.8 0 0 1 1.6-.9l.3-1.4h2.6l.2 1.4a7.8 7.8 0 0 1 1.6.9l1.3-.5 1.3 2.2-1.1.9a7 7 0 0 1-.1 1.7z"/></>,
    support: <><circle cx="12" cy="12" r="8.5"/><path d="M8.5 9a3.5 3.5 0 0 1 7 0c0 2.3-3.5 2.4-3.5 4.8M12 17.5v.1"/></>,
  }

  return <svg aria-hidden="true" viewBox="0 0 24 24" className="h-[19px] w-[19px] shrink-0" {...common}>{paths[name]}</svg>
}

export default function Sidebar({ role, active, onNavigate, onLogout, open, onClose }: { role: Role; active: string; onNavigate: (page: string) => void; onLogout: () => void; open: boolean; onClose: () => void }) {
  const admin = role === 'admin'
  const logout = () => { onClose(); onLogout() }

  return <aside className={`fixed inset-y-0 left-0 z-40 flex w-[240px] flex-col bg-[#07551e] text-white transition-transform lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}>
    <div className="flex h-[82px] shrink-0 items-center justify-between border-b border-white/10 px-6"><div className="flex items-center gap-3"><img src="/logo.png" alt="B-GO logo" className="h-[53px] w-[53px] rounded-xl object-contain" /><div><div className="text-lg font-extrabold tracking-tight">B-GO <span className="text-[#b4d981]">market</span></div><div className="mt-0.5 text-[10px] font-semibold uppercase tracking-[.18em] text-white/50">{admin ? 'Admin console' : 'Vendor portal'}</div></div></div><button aria-label="Close navigation" onClick={onClose} className="rounded-lg p-2 text-white/70 hover:bg-white/10 lg:hidden">✕</button></div>
    <nav className="min-h-0 flex-1 space-y-0.5 overflow-hidden px-3 py-4">{menus[role].map(({ label, icon, badge }) => <button key={label} onClick={() => { onNavigate(label); onClose() }} className={`flex min-h-10 w-full items-center gap-2 rounded-xl px-2.5 py-2 text-left text-[13px] font-semibold tracking-normal transition ${active === label ? 'bg-[#ffd500] text-[#15291b] shadow-lg shadow-black/10' : 'text-white/80 hover:bg-white/10 hover:text-white'}`}><MenuIcon name={icon} /><span className="whitespace-nowrap">{label}</span>{badge && <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-[10px] font-bold ${active === label ? 'bg-[#07551e] text-white' : 'bg-white/15 text-white'}`}>{badge}</span>}</button>)}</nav>
    <div className="shrink-0 border-t border-white/10 p-4"><button onClick={logout} className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-2.5 text-xs font-bold uppercase tracking-[.12em] text-white transition hover:bg-white/10"><MenuIcon name="logout" />Sign out</button></div>
  </aside>
}
