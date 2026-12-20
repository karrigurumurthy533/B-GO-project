import ManagementPage from '../components/ManagementPage'

export default function Incentives() {
  return <ManagementPage title="Incentives List" description="Campaigns and rewards encouraging partner performance." stats={[["Active campaigns",'8','Across 3 zones'],['Partners enrolled','186','+22 this week'],['Rewards issued','â‚¹42,600','This month'],['Scheduled','3','Launching soon']]} columns={['Campaign','Audience','Period','Budget','Status']} rows={[["Weekend delivery boost",'Drivers','Jun 20 â€“ Jun 30','â‚¹12,000','Active'],['Fresh store launch','Vendors','Jun 15 â€“ Jul 15','â‚¹20,000','Active'],['Customer comeback','Customers','Jun 01 â€“ Jun 30','â‚¹8,000','Active'],['Picker accuracy bonus','Pickers','May 01 â€“ May 31','â‚¹6,000','Completed']]} />
}


