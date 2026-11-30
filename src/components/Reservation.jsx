import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import Reveal from './Reveal'
const empty = { name: '', email: '', phone: '', date: '', time: '', guests: '2', notes: '' }
const validate = f => {
  const e = {}, today = new Date().toISOString().slice(0, 10)
  if (f.name.trim().length < 2) e.name = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = 'Enter a valid email address.'
  if (!/^[6-9]\d{9}$/.test(f.phone.replace(/[\s-]/g, '').replace(/^(\+91|0)/, ''))) e.phone = 'Enter a valid 10-digit mobile number.'
  if (!f.date || f.date < today) e.date = 'Choose today or a future date.'
  if (!f.time) e.time = 'Choose a time.'
  return e
}
export default function Reservation() {
  const [f, setF] = useState(empty), [err, setErr] = useState({}), [ok, setOk] = useState(false)
  const ch = k => e => setF({ ...f, [k]: e.target.value })
  const submit = e => { e.preventDefault(); const v = validate(f); setErr(v); if (!Object.keys(v).length) setOk(true) }
  const inp = k => `w-full border-b bg-transparent py-3 outline-none transition focus:border-gold ${err[k] ? 'border-red-400' : 'border-cream/30'}`
  const Field = ({ k, label, type = 'text', ...p }) => <label className="block text-sm text-cream/80">{label}<input type={type} value={f[k]} onChange={ch(k)} className={inp(k)} {...p} />{err[k] && <span role="alert" className="text-xs text-red-300">{err[k]}</span>}</label>
  return (
    <section id="contact" className="bg-espresso px-5 py-24 text-ivory md:px-10 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-2"><h2 className="font-display text-5xl md:text-6xl">Reserve a Table.</h2><div className="my-6 h-px w-20 bg-gold" /><p className="font-serif text-xl text-cream/80">Tell us when you are coming. We will have your table ready.</p></Reveal>
        <div className="md:col-span-3">
          <AnimatePresence mode="wait">{ok ? (
            <motion.div key="ok" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="border border-gold/50 p-10 text-center">
              <CheckCircle2 className="mx-auto text-gold" size={48} strokeWidth={1.2} />
              <h3 className="mt-4 font-display text-3xl">Table reserved, {f.name.split(' ')[0]}.</h3>
              <p className="mt-2 text-cream/80">{f.guests} guest{f.guests > 1 ? 's' : ''} on {f.date} at {f.time}. A confirmation will go to {f.email}.</p>
              <button onClick={() => { setF(empty); setOk(false) }} className="u-link mt-6 pb-1 text-gold">Make another reservation</button>
            </motion.div>) : (
            <motion.form key="f" onSubmit={submit} noValidate className="grid gap-6 sm:grid-cols-2">
              <div className="sm:col-span-2"><Field k="name" label="Full name" /></div>
              <Field k="email" label="Email" type="email" /><Field k="phone" label="Phone" type="tel" />
              <Field k="date" label="Date" type="date" /><Field k="time" label="Time" type="time" />
              <label className="block text-sm text-cream/80">Guests<select value={f.guests} onChange={ch('guests')} className={inp('guests') + ' [&>option]:text-espresso'}>{[1, 2, 3, 4, 5, 6, 7, 8].map(n => <option key={n}>{n}</option>)}</select></label>
              <label className="block text-sm text-cream/80 sm:col-span-2">Special requests<textarea rows={3} value={f.notes} onChange={ch('notes')} className={inp('notes')} /></label>
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: .97 }} className="bg-gold py-4 font-medium text-wine sm:col-span-2">Reserve Table</motion.button>
            </motion.form>)}</AnimatePresence>
        </div>
      </div>
    </section>
  )
}
