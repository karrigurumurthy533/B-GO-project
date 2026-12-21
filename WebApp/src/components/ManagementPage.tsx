import StatIcon from './StatIcon'

type Stats = [string, string, string]

export type ManagementPageProps = {
  title: string
  description: string
  stats: Stats[]
  columns: string[]
  rows: string[][]
  onRowClick?: (row: string[]) => void
}

export default function ManagementPage({ title, stats, columns, rows, onRowClick }: ManagementPageProps) {
  const fourStats: Stats[] = [...stats.slice(0, 3), stats[3] ?? ['Last updated', 'Today', 'Synced recently']]
  return <div className="space-y-6">
    <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">{fourStats.map(([label, value, note], index) => <article key={label} className="rounded-2xl border border-[#e8ece6] bg-white p-5"><div className="flex items-start justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[.1em] text-[#89948b]">{label}</p><p className="mt-3 text-2xl font-bold tracking-tight text-[#17241a]">{value}</p></div><StatIcon index={index} /></div><p className="mt-2 text-xs font-medium text-[#39804a]">{note}</p></article>)}</section>
    <section className="overflow-hidden rounded-2xl border border-[#e8ece6] bg-white"><div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#edf0eb] px-5 py-4"><h2 className="text-base font-bold text-[#26362a]">{title}</h2><div className="flex gap-2"><input placeholder="Search..." className="w-36 rounded-lg border border-[#e5eae3] bg-[#fafbf9] px-3 py-2 text-xs outline-none focus:border-[#78a45b] sm:w-48" /><button className="rounded-lg bg-[#07551e] px-4 py-2 text-xs font-semibold text-white">Export</button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left"><thead className="bg-[#f8faf7]"><tr>{columns.map(column => <th key={column} className="px-5 py-3 text-[10px] font-bold uppercase tracking-wider text-[#8b958d]">{column}</th>)}</tr></thead><tbody className="divide-y divide-[#eff2ed]">{rows.map(row => <tr key={row[0]} onClick={() => onRowClick?.(row)} onKeyDown={event => { if (onRowClick && (event.key === 'Enter' || event.key === ' ')) { event.preventDefault(); onRowClick(row) } }} tabIndex={onRowClick ? 0 : undefined} className={`transition hover:bg-[#fbfcfa] ${onRowClick ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#39804a]' : ''}`}>{row.map((cell, i) => <td key={`${cell}-${i}`} className="px-5 py-3.5 text-[11px] font-semibold text-[#546157]">{i === row.length - 1 ? <span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${['Active','Live','Settled','Available','Resolved','Completed'].includes(cell) ? 'bg-[#eaf5e9] text-[#21713a]' : ['Review','Open','Processing','Picking','In progress'].includes(cell) ? 'bg-[#fff6d8] text-[#927300]' : 'bg-[#eef3ff] text-[#536fa3]'}`}>{cell}</span> : <span className={i === 0 ? 'font-bold text-[#26362a]' : ''}>{cell}</span>}</td>)}</tr>)}</tbody></table></div><div className="flex items-center justify-between border-t border-[#edf0eb] px-5 py-3 text-[10px] text-[#929b93]"><span>Showing {rows.length} records</span><div className="flex gap-1"><button className="rounded-md border border-[#e5eae3] px-2.5 py-1.5">Previous</button><button className="rounded-md bg-[#07551e] px-2.5 py-1.5 text-white">1</button><button className="rounded-md border border-[#e5eae3] px-2.5 py-1.5">Next</button></div></div></section>
  </div>
}




