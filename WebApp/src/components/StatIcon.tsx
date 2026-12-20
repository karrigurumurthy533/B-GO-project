const iconPaths = [
  <><path d="M4 18.5 9 13l3.5 3.5L20 8"/><path d="M14.5 8H20v5.5M4 21h16"/></>,
  <><path d="M7 3.5h7l4 4v13H7z"/><path d="M14 3.5v4h4M10 12h5M10 16h5"/></>,
  <><circle cx="9" cy="8" r="3"/><path d="M3.5 19c.5-3 2.3-4.5 5.5-4.5s5 1.5 5.5 4.5M16 5.5a3 3 0 0 1 0 5.8M17 14.7c2 .6 3.1 2 3.5 4.3"/></>,
  <><path d="M4 10h16l-1.5-6h-13zM5 10v10h14V10M9 20v-6h6v6"/><path d="M4 10a2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0 2 2 0 0 0 4 0"/></>,
]

export default function StatIcon({ index }: { index: number }) {
  return <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#147536] text-[#ffeb00]"><svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">{iconPaths[index % iconPaths.length]}</svg></span>
}


