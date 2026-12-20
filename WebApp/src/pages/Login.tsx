import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

type Role = 'admin' | 'vendor'

export default function Login({ onLogin }: { onLogin: (role: Role) => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showSignIn, setShowSignIn] = useState(false)
  const canSubmit = email.includes('@') && password.length >= 4

  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (canSubmit) onLogin(email.toLowerCase().includes('vendor') ? 'vendor' : 'admin')
  }

  return <main className="relative flex h-dvh min-h-0 items-center justify-center overflow-hidden bg-[#f0eff5] px-4 py-4 sm:px-8">
    <div className="pointer-events-none absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#dce9d8] blur-3xl" />
    <div className="pointer-events-none absolute -bottom-40 -right-28 h-[520px] w-[520px] rounded-full bg-[#e2dcf0] blur-3xl" />

    <motion.section layout transition={{ type: 'spring', stiffness: 75, damping: 19, mass: 0.9 }} className={`relative grid max-h-full w-full max-w-[1120px] overflow-hidden rounded-[32px] bg-white shadow-[0_30px_90px_rgba(30,25,55,.14)] md:min-h-[610px] ${showSignIn ? 'md:grid-cols-[0.9fr_1.1fr]' : 'md:grid-cols-[1.1fr_0.9fr]'}`}>
      <Link to="/" aria-label="Back to landing page" className="absolute left-5 top-5 z-30 grid h-11 w-11 place-items-center rounded-full border border-[#e8e8eb] bg-white/90 text-[#202521] shadow-sm transition hover:border-[#08702a] hover:bg-[#f5f8f4] hover:text-[#08702a] sm:left-7 sm:top-7">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6M9 12h12"/></svg>
      </Link>
      <motion.div layout transition={{ type: 'spring', stiffness: 75, damping: 19, mass: 0.9 }} className={`flex translate-y-3 flex-col justify-center px-7 py-10 sm:px-12 lg:px-[76px] ${showSignIn ? 'md:order-2' : 'md:order-1'}`}>
        <h1 className="text-center text-4xl font-bold tracking-tight text-[#17171d] sm:text-[42px]">Sign in</h1>
        <p className="mt-3 text-center text-base text-[#888791]">Welcome back. Enter your details to continue.</p>
        <form className="mt-8" onSubmit={submit}>
          <div className="mx-auto w-[94%] space-y-5">
            <label className="block"><span className="sr-only">Email</span><input type="email" value={email} onChange={event => setEmail(event.target.value)} placeholder="Email" required className="w-full rounded-full border border-transparent bg-[#f0eff4] px-6 py-4 text-base text-[#24232a] outline-none placeholder:text-[#8e8d96] focus:border-[#7da47e] focus:bg-white focus:ring-4 focus:ring-[#07551e]/5" /></label>
            <div><div className="mb-2 flex justify-end"><button type="button" className="text-sm font-medium text-[#777680] underline decoration-[#b7b5bf] underline-offset-4 transition hover:text-[#07551e]">Forgot password?</button></div><label className="block"><span className="sr-only">Password</span><input type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Password" required className="w-full rounded-full border border-transparent bg-[#f0eff4] px-6 py-4 text-base text-[#24232a] outline-none placeholder:text-[#8e8d96] focus:border-[#7da47e] focus:bg-white focus:ring-4 focus:ring-[#07551e]/5" /></label></div>
          </div>
          <div className="mt-5 flex justify-center">
            <button disabled={!canSubmit} className={`min-w-[280px] translate-y-3 rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-[.12em] transition disabled:cursor-not-allowed disabled:opacity-50 ${showSignIn ? 'bg-[#ffd500] text-[#17351e] hover:bg-[#ffe04a]' : 'bg-[#07551e] text-white hover:bg-[#0a6a29]'}`}>Sign in <span className="ml-1">→</span></button>
          </div>
        </form>
        <p className="mt-7 text-center text-xs leading-relaxed text-[#aaa9b0]">Secure access to your B-GO account</p>
      </motion.div>

      <motion.div layout transition={{ type: 'spring', stiffness: 75, damping: 19, mass: 0.9 }} className={`relative hidden min-h-[300px] flex-col items-center justify-center overflow-hidden px-8 py-12 text-center transition-colors duration-500 md:m-2 md:flex md:min-h-[594px] md:rounded-[26px] ${showSignIn ? 'bg-[#ffd500] text-[#17351e] md:order-1' : 'bg-[#07551e] text-white md:order-2'}`}>
        <div className={`absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/10 transition-transform duration-700 ${showSignIn ? '-rotate-[18deg] scale-110' : ''}`} /><div className="absolute -left-28 bottom-[-150px] h-96 w-96 rounded-full border border-white/10" /><div className="absolute right-[12%] top-[18%] h-32 w-32 rounded-full bg-[#5c9b58]/20 blur-3xl" />
        <div className="relative z-10 -translate-y-3 max-w-sm transition-all duration-300"><img src="/logo.png" alt="B-GO logo" className="mx-auto mb-6 h-[154px] w-[154px] rounded-2xl object-contain sm:h-[180px] sm:w-[180px]" /><h2 className="mt-3 text-4xl font-bold tracking-tight">Hello!</h2><p className={`mx-auto mt-4 max-w-xs text-sm leading-6 ${showSignIn ? 'text-[#526344]' : 'text-white/70'}`}>{showSignIn ? 'Already part of B-GO? Head back and sign in to your account.' : 'Start your journey with us. Sign in and keep your local business moving forward.'}</p><button type="button" onClick={() => setShowSignIn(value => !value)} className={`mt-8 min-w-[176px] translate-y-[-4px] rounded-full px-8 py-3.5 text-xs font-bold uppercase tracking-[.14em] transition-colors duration-300 ${showSignIn ? 'bg-[#07551e] text-white shadow-lg shadow-black/10 hover:bg-[#0a6a29]' : 'bg-[#ffd500] text-[#17351e] shadow-lg shadow-black/10 hover:bg-[#ffe04a]'}`}>{showSignIn ? 'Back to welcome' : 'Get started'} <span className="ml-1">→</span></button></div>
      </motion.div>
    </motion.section>
  </main>
}







