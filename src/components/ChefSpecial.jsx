import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import Plate from './Plate'
import Reveal from './Reveal'
import { CHEF } from '../data/menuData'
export default function ChefSpecial({ onAdd }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [-40, 40])
  return (
    <section id="specials" ref={ref} className="overflow-hidden bg-velvet py-24 text-ivory md:py-36">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 md:grid-cols-2 md:px-10">
        <div className="relative overflow-hidden"><motion.div style={{ y }} className="-my-10"><Plate item={CHEF} className="aspect-square w-full" size={130} /></motion.div>
          <div className="pointer-events-none absolute inset-3 border border-gold/60" /></div>
        <Reveal>
          <h2 className="font-display text-4xl leading-tight md:text-6xl">Created With Passion. Served With Love.</h2>
          <div className="my-8 flex items-center gap-3"><span className="h-px w-16 bg-gold" /><span className="text-gold">✦</span></div>
          <h3 className="font-display text-2xl text-gold">{CHEF.name}</h3>
          <p className="mt-3 max-w-md font-serif text-xl text-cream/90">{CHEF.desc} {CHEF.kcal} kcal and {CHEF.protein} protein.</p>
          <p className="mt-6 font-serif text-5xl">₹{CHEF.price}</p>
          {/* <motion.button whileHover={{ y: -3 }} whileTap={{ scale: .97 }} onClick={() => onAdd(CHEF.id)} className="mt-8 bg-gold px-8 py-4 text-sm font-medium text-wine">Explore This Dish — Add to Cart</motion.button> */}
        </Reveal>
      </div>
    </section>
  )
}
