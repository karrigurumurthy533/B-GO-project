import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import MainLayout from './layouts/MainLayout'
import Orders from './pages/Orders'
import Customers from './pages/Customers'
import Vendors from './pages/Vendors'
import Drivers from './pages/Drivers'
import Reports from './pages/Reports'
import Payments from './pages/Payments'
import Incentives from './pages/Incentives'
import Support from './pages/Support'
import Profile from './pages/Profile'
import Notifications from './pages/Notifications'
import Settings from './pages/Settings'
import Products from './pages/Products'
import Landing from './pages/Landing'
import OrderDetails from './pages/OrderDetails'
import { Navigate } from 'react-router-dom'

type Role = 'admin' | 'vendor'

const routes: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/orders': 'Orders',
  '/customers': 'Customers',
  '/vendors': 'Vendors & stores',
  '/drivers': 'Drivers & Pickers',
  '/reports': 'Reports',
  '/payments': 'Payments',
  '/incentives': 'Incentives',
  '/support': 'Support',
  '/profile': 'Profile',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
  '/products': 'Products',
}
const paths: Record<string, string> = Object.fromEntries(Object.entries(routes).map(([path, label]) => [label, path]))

export default function App() {
  const [role, setRole] = useState<Role | null>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const active = location.pathname.startsWith('/orders/') ? 'Orders' : routes[location.pathname] ?? 'Dashboard'
  const onNavigate = (pageName: string) => navigate(paths[pageName] ?? '/dashboard')

  if (!role && location.pathname === '/login') return <Login onLogin={nextRole => { setRole(nextRole); navigate('/dashboard') }} />
  if (!role && location.pathname === '/') return <Landing />
  if (!role) return <Navigate to="/login" replace />

  const page = location.pathname.startsWith('/orders/') ? <OrderDetails />
    : active === 'Orders' ? <Orders />
    : active === 'Customers' ? <Customers />
    : active === 'Vendors & stores' ? <Vendors />
    : active === 'Drivers & Pickers' ? <Drivers />
    : active === 'Reports' ? <Reports />
    : active === 'Payments' ? <Payments />
    : active === 'Incentives' ? <Incentives />
    : active === 'Support' ? <Support />
    : active === 'Profile' ? <Profile role={role} />
    : active === 'Notifications' ? <Notifications />
    : active === 'Settings' ? <Settings />
    : active === 'Products' ? <Products />
    : <Dashboard admin={role === 'admin'} />

  return <MainLayout role={role} active={active} onNavigate={onNavigate} onLogout={() => window.location.replace('/')}>
    {page}
  </MainLayout>
}
