import { useState, type ReactNode } from 'react'
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

type Role = 'admin' | 'vendor'

export default function MainLayout({ role, active, onNavigate, onLogout, children }: { role: Role; active: string; onNavigate: (page: string) => void; onLogout: () => void; children: ReactNode }) {
  const [mobileNav, setMobileNav] = useState(false)
  return <div className="min-h-screen bg-[#f5f7f4] text-[#17221b]">
    {mobileNav && <button aria-label="Close navigation" className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setMobileNav(false)} />}
    <Sidebar role={role} active={active} onNavigate={onNavigate} onLogout={onLogout} open={mobileNav} onClose={() => setMobileNav(false)} />
    <div className="min-h-screen lg:pl-[240px]">
      <Topbar role={role} active={active} onMenu={() => setMobileNav(true)} onNavigate={onNavigate} />
      <main className="mx-auto max-w-[1500px] px-4 py-7 sm:px-7 lg:px-9 lg:py-9">{children}</main>
    </div>
  </div>
}
