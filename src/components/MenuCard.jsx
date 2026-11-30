import { motion } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import { useState } from 'react'
import Plate from './Plate'
export default function MenuCard({ item, onAdd, wide }) {
  const [done, setDone] = useState(false)
  const add = () => { onAdd(item.id); setDone(true); setTimeout(() => setDone(false), 1200) }
  return (
    <motion.article layout initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: .96 }} transition={{ duration: .5 }}
      className={`group flex flex-col bg-cream/60 ${wide ? 'lg:col-span-2 lg:flex-row' : ''}`}>
      <div className={`relative overflow-hidden ${wide ? 'lg:w-1/2' : ''}`}>
        <Plate item={item} className={`w-full transition-transform duration-700 group-hover:scale-105 ${wide ? 'aspect-[4/3] lg:h-full' : 'aspect-[4/3]'}`} />
        {item.badge && <span className="absolute left-3 top-3 bg-gold px-3 py-1 text-[11px] font-medium text-wine">{item.badge}</span>}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-xl leading-snug text-velvet">{item.name}</h3>
          <span title={item.veg ? 'Vegetarian' : 'Non-vegetarian'} className={`mt-1.5 grid h-4 w-4 shrink-0 place-items-center border ${item.veg ? 'border-green-700' : 'border-red-700'}`}><i className={`h-2 w-2 rounded-full ${item.veg ? 'bg-green-700' : 'bg-red-700'}`} /></span>
        </div>
        <p className="mt-2 text-sm text-espresso/70">{item.desc}</p>
        {(item.kcal || item.protein) && <p className="mt-3 text-xs text-velvet/70">{[item.kcal && `${item.kcal} kcal`, item.protein && `${item.protein} protein`].filter(Boolean).join('  |  ')}</p>}
        <div className="mt-auto flex items-end justify-between pt-6">
          <div><span className="font-serif text-3xl text-velvet">₹{item.price}</span><span className="ml-2 text-xs text-espresso/50">{item.cat}</span></div>
          {/* <motion.button whileTap={{ scale: .94 }} onClick={add} className={`flex items-center gap-2 px-4 py-2.5 text-sm transition ${done ? 'bg-gold text-wine' : 'bg-velvet text-ivory hover:bg-wine'}`}>
            {done ? <><Check size={16} />Added</> : <><Plus size={16} />Add to Cart</>}</motion.button> */}
        </div>
      </div>
    </motion.article>
  )
}
