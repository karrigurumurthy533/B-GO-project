import ManagementPage from '../components/ManagementPage'

export default function Drivers() {
  return <ManagementPage title="Drivers & Pickers List" description="Track delivery partners and picker availability." stats={[["On shift",'42','Across zones'],['Deliveries today','816','+11%'],['Available','12','Ready for orders'],['Needs review','2','Partner accounts']]} columns={['Partner','Zone','Current task','Completed today','Status']} rows={[["Vikram Das",'Banjara Hills','Order #BG-28490','18','On delivery'],['Naveen Reddy','Jubilee Hills','Picking order','14','Picking'],['Arjun Kumar','Madhapur','Available','21','Available'],['Sana Ali','Gachibowli','Available','16','Available']]} />
}


