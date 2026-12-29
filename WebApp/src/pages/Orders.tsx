import { useNavigate } from 'react-router-dom'
import ManagementPage from '../components/ManagementPage'

export default function Orders() {
  const navigate = useNavigate()
  return <ManagementPage title="Orders List" description="Review and manage recent orders across your operation." stats={[["Total orders", '1,492', '+8.2% this week'], ['In progress', '184', 'Across all stores'], ['Delivered', '1,261', '84.5% completion'], ['Cancelled', '27', '1.8% of orders']]} columns={['Order ID', 'Customer / store', 'Date', 'Amount', 'Status']} rows={[["#BG-28491", 'Green Basket · Aarav S.', 'Today, 10:42 AM', '₹1,240', 'Preparing'], ["#BG-28490", 'Fresh Corner · Meera R.', 'Today, 10:35 AM', '₹860', 'On the way'], ["#BG-28489", 'Daily Harvest · Rahul N.', 'Today, 10:18 AM', '₹2,180', 'Delivered'], ["#BG-28488", 'Green Basket · Kavya R.', 'Today, 10:04 AM', '₹540', 'Preparing']]} onRowClick={row => navigate(`/orders/${row[0].replace('#', '')}`)} />
}
