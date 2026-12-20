import ManagementPage from '../components/ManagementPage'

export default function Orders() {
  return <ManagementPage title="Orders List" description="Review and manage recent orders across your operation." stats={[["Total orders",'1,492','+8.2% this week'],['In progress','184','Across all stores'],['Delivered','1,261','84.5% completion'],['Cancelled','27','1.8% of orders']]} columns={['Order ID','Customer / store','Date','Amount','Status']} rows={[["#BG-28491",'Green Basket Â· Aarav S.','Today, 10:42 AM','â‚¹1,240','Preparing'],["#BG-28490",'Fresh Corner Â· Meera R.','Today, 10:35 AM','â‚¹860','On the way'],["#BG-28489",'Daily Harvest Â· Rahul N.','Today, 10:18 AM','â‚¹2,180','Delivered'],["#BG-28488",'Green Basket Â· Kavya R.','Today, 10:04 AM','â‚¹540','Preparing']]} />
}


