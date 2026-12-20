import ManagementPage from '../components/ManagementPage'

export default function Customers() {
  return <ManagementPage title="Customers List" description="Customer activity, loyalty and account information." stats={[["Total customers",'1,408','+124 this month'],['Returning','68%','+4.2%'],['New this week','124','Across Hyderabad'],['Avg. spend','â‚¹1,284','Per customer']]} columns={['Customer','Email','Orders','Lifetime spend','Status']} rows={[["Aarav Sharma",'aarav.s@email.com','32','â‚¹18,420','Active'],['Meera Reddy','meera.r@email.com','27','â‚¹14,680','Active'],['Rahul Nair','rahul.n@email.com','19','â‚¹9,240','Active'],['Kavya Rao','kavya.r@email.com','14','â‚¹6,820','New']]} />
}


