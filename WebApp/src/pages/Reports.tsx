import ManagementPage from '../components/ManagementPage'

export default function Reports() {
  return <ManagementPage title="Reports List" description="Performance summaries for sales, stores and operations." stats={[["Revenue",'â‚¹8.42L','+12.8%'],['Orders','1,492','+8.2%'],['Avg. order','â‚¹564','+3.4%'],['Reports ready','8','Updated today']]} columns={['Report','Period','Updated','Owner','Action']} rows={[["Sales summary",'This week','Today, 9:30 AM','Operations','View'],['Store performance','This month','Today, 8:15 AM','Operations','View'],['Delivery efficiency','This week','Yesterday','Logistics','View'],['Customer growth','This month','Yesterday','Growth','View']]} />
}


