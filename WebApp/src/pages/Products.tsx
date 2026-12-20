import ManagementPage from '../components/ManagementPage'

export default function Products() {
  return <ManagementPage title="Products List" description="Manage the products available in your store." stats={[["Listed products",'248','12 added this week'],['In stock','238','96% availability'],['Low stock','7','Restock soon'],['Out of stock','3','Needs attention']]} columns={['Product','Category','Price','Stock','Status']} rows={[["Organic avocados Â· 500g",'Fresh produce','â‚¹180','32','Active'],['Farm fresh tomatoes Â· 1kg','Vegetables','â‚¹64','8','Low stock'],['Baby spinach Â· 250g','Greens','â‚¹90','24','Active'],['Whole wheat bread','Bakery','â‚¹55','0','Out of stock']]} />
}


