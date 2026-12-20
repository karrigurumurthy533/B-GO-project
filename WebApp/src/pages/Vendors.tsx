import ManagementPage from '../components/ManagementPage'

export default function Vendors() {
  return <ManagementPage title="Vendors & stores List" description="Store profiles, onboarding and operational health." stats={[["Registered stores",'24','Hyderabad'],['Live now','21','87.5% availability'],['Needs attention','3','Review today'],['New this month','4','+2 pending review']]} columns={['Store','Owner','Location','Orders today','Status']} rows={[["Green Basket",'Suresh Kumar','Banjara Hills','284','Live'],['Fresh Corner','Anita Reddy','Jubilee Hills','216','Live'],['Daily Harvest','Ravi Kumar','Madhapur','178','Live'],['Urban Pantry','Kiran Rao','Gachibowli','0','Review']]} />
}


