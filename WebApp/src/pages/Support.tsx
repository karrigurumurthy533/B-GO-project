import ManagementPage from '../components/ManagementPage'

export default function Support() {
  return <ManagementPage title="Support List" description="Support List and help for your B-GO operation." stats={[["Open requests",'3','1 needs reply'],['Average response','18 min','This week'],['Help articles','42','Browse topics'],['Resolved today','12','Support team']]} columns={['Request','Topic','Created','Assigned to','Status']} rows={[["#SUP-2084",'Payout clarification','Today, 9:20 AM','Support team','Open'],['#SUP-2079','Store hours update','Yesterday','N. Priya','In progress'],['#SUP-2072','Order cancellation','Jun 18','R. Dev','Resolved'],['#SUP-2068','Account update','Jun 17','N. Priya','Resolved']]} />
}


