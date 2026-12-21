import { useNavigate, useParams } from 'react-router-dom'

const orders: Record<string, { customer: string; store: string; date: string; amount: string; status: string }> = {
  'BG-28491': { customer: 'Aarav S.', store: 'Green Basket', date: 'Today, 10:42 AM', amount: '₹1,240', status: 'Preparing' },
  'BG-28490': { customer: 'Meera R.', store: 'Fresh Corner', date: 'Today, 10:35 AM', amount: '₹860', status: 'On the way' },
  'BG-28489': { customer: 'Rahul N.', store: 'Daily Harvest', date: 'Today, 10:18 AM', amount: '₹2,180', status: 'Delivered' },
  'BG-28488': { customer: 'Kavya R.', store: 'Green Basket', date: 'Today, 10:04 AM', amount: '₹540', status: 'Preparing' },
}

export default function OrderDetails() {
  const { orderId = '' } = useParams()
  const navigate = useNavigate()
  const order = orders[orderId]

  if (!order) return <section className="rounded-2xl border border-[#e8ece6] bg-white p-8"><h1 className="text-xl font-bold text-[#26362a]">Order not found</h1><p className="mt-2 text-sm text-[#718075]">This order may have been removed or is unavailable.</p><button onClick={() => navigate('/orders')} className="mt-5 rounded-lg bg-[#07551e] px-4 py-2 text-sm font-semibold text-white">Back to orders</button></section>

  const items = [{ name: 'Fresh produce selection', detail: 'Seasonal vegetables · 1 item', price: order.amount }]
  return <div className="space-y-6">
    <button onClick={() => navigate('/orders')} className="text-sm font-semibold text-[#39804a] hover:text-[#07551e]">← Back to orders</button>
    <div className="flex flex-wrap items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.12em] text-[#89948b]">Order details</p><h1 className="mt-2 text-2xl font-bold tracking-tight text-[#17241a]">Order #{orderId}</h1><p className="mt-1 text-sm text-[#718075]">Placed {order.date}</p></div><span className="rounded-full bg-[#fff6d8] px-3 py-1.5 text-xs font-semibold text-[#927300]">{order.status}</span></div>
    <div className="grid gap-5 lg:grid-cols-[1.5fr_1fr]">
      <section className="overflow-hidden rounded-2xl border border-[#e8ece6] bg-white"><div className="border-b border-[#edf0eb] px-5 py-4"><h2 className="font-bold text-[#26362a]">Items</h2></div>{items.map(item => <div key={item.name} className="flex items-center justify-between gap-4 border-b border-[#eff2ed] px-5 py-4"><div><p className="text-sm font-semibold text-[#26362a]">{item.name}</p><p className="mt-1 text-xs text-[#89948b]">{item.detail}</p></div><p className="text-sm font-bold text-[#26362a]">{item.price}</p></div>)}<div className="flex justify-between px-5 py-4 text-sm font-bold text-[#26362a]"><span>Total</span><span>{order.amount}</span></div></section>
      <div className="space-y-5"><section className="rounded-2xl border border-[#e8ece6] bg-white p-5"><h2 className="font-bold text-[#26362a]">Customer</h2><p className="mt-4 text-sm font-semibold text-[#26362a]">{order.customer}</p><p className="mt-1 text-xs text-[#89948b]">Customer</p></section><section className="rounded-2xl border border-[#e8ece6] bg-white p-5"><h2 className="font-bold text-[#26362a]">Store</h2><p className="mt-4 text-sm font-semibold text-[#26362a]">{order.store}</p><p className="mt-1 text-xs text-[#89948b]">Fulfillment store</p></section></div>
    </div>
  </div>
}
