import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Star, ChevronLeft, ChevronRight } from 'lucide-react'
const T = [['The chicken egg bowl is the best ₹129 I have spent. Filling, and the protein count keeps me honest.', 'Aarav M.', 5], ['Paneer wrap and a cappuccino for lunch. Quiet, elegant, and quick.', 'Sneha R.', 5], ['Finally a café that prints calories and protein. The matcha protein is excellent.', 'Kabir S.', 4]]
export default function Testimonials() {
  const [[i, dir], set] = useState([0, 1]), go = d => set([(i + d + T.length) % T.length, d])
  const [q, n, r] = T[i]
  return (
    <section className="bg-wine px-5 py-24 text-ivory md:py-32">
      <div className="mx-auto max-w-3xl text-center">
        <div className="relative min-h-[260px]">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div key={i} custom={dir} initial={{ opacity: 0, x: dir * 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -60 }} transition={{ duration: .5 }}>
              <div className="flex justify-center gap-1 text-gold">{Array.from({ length: 5 }, (_, k) => <Star key={k} size={18} fill={k < r ? 'currentColor' : 'none'} />)}</div>
              <blockquote className="mt-8 font-display text-2xl italic leading-snug md:text-4xl">“{q}”</blockquote>
              <p className="mt-6 text-sm text-gold">{n}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="mt-8 flex items-center justify-center gap-6">
          <button onClick={() => go(-1)} aria-label="Previous review" className="border border-gold/60 p-3 hover:bg-gold hover:text-wine"><ChevronLeft size={18} /></button>
          <div className="flex gap-2">{T.map((_, k) => <button key={k} onClick={() => set([k, k > i ? 1 : -1])} aria-label={`Review ${k + 1}`} className="relative h-1.5 w-8 bg-gold/30">{k === i && <motion.span layoutId="dot" className="absolute inset-0 bg-gold" />}</button>)}</div>
          <button onClick={() => go(1)} aria-label="Next review" className="border border-gold/60 p-3 hover:bg-gold hover:text-wine"><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  )
}
