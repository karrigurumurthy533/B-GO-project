import ManagementPage from '../components/ManagementPage'

export default function Payments() {
  return <ManagementPage title="Payments List" description="Monitor settlements, payouts and payment activity." stats={[["Processed",'â‚¹6.84L','This week'],['Pending payouts','â‚¹1.58L','24 stores'],['Success rate','98.6%','+0.8%'],['Refunds','â‚¹12,480','6 transactions']]} columns={['Reference','Store / recipient','Date','Amount','Status']} rows={[["PAY-50291",'Green Basket','Today','â‚¹24,680','Settled'],['PAY-50290','Fresh Corner','Today','â‚¹18,420','Processing'],['PAY-50289','Daily Harvest','Yesterday','â‚¹21,160','Settled'],['PAY-50288','Urban Pantry','Yesterday','â‚¹12,840','Review']]} />
}


