import Header from '../components/landing/Header'
import HeroSection from '../components/landing/HeroSection'
import RoleSection from '../components/landing/RoleSection'
import OperationsSection from '../components/landing/OperationsSection'
import FleetSection from '../components/landing/FleetSection'
import PricingSection from '../components/landing/PricingSection'
import Footer from '../components/landing/Footer'

export default function Landing() {
  return <div className="min-h-screen bg-white text-[#17221b]"><Header/><main><HeroSection/><CityTrust/><RoleSection/><OperationsSection/><FleetSection/><PricingSection/></main><Footer/></div>
}

function CityTrust() {
  const districts = ['Kadapa', 'Chittoor', 'Guntur', 'Visakhapatnam', 'Godavari', 'Srikakulam']
  return <section className="relative z-10 mx-auto -mt-1 max-w-[1180px] px-5 sm:px-8"><div className="rounded-3xl border border-[#eff1ec] bg-white px-5 py-6 text-center shadow-[0_12px_40px_rgba(30,45,32,.06)]"><p className="text-xs font-bold text-[#303931]">Serving districts across <span className="text-[#16813a]">Andhra Pradesh</span></p><div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs font-bold text-[#788178] sm:gap-x-9">{districts.map((district,index)=><span key={district} className="inline-flex items-center gap-5">{district}{index<districts.length-1&&<span className="text-[#e2bd00]">•</span>}</span>)}</div></div></section>
}
