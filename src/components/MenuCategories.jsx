import { motion } from 'framer-motion'
import { CATEGORIES } from '../data/menuData'
export default function MenuCategories({ active, onChange }) {
  return (
    <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="tablist">
      {CATEGORIES.map(c => (
        <button key={c} role="tab" aria-selected={active === c} onClick={() => onChange(c)} className={`relative shrink-0 px-5 py-3 text-sm transition-colors ${active === c ? 'text-ivory' : 'text-velvet hover:text-gold'}`}>
          {active === c && <motion.span layoutId="cat-pill" className="absolute inset-0 bg-velvet" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
          <span className="relative">{c}</span>
        </button>))}
    </div>
  )
}
