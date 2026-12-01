// import { motion } from 'framer-motion'
// import { CATEGORIES } from '../data/menuData'
// export default function MenuCategories({ active, onChange }) {
//   return (
//     <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0" role="tablist">
//       {CATEGORIES.map(c => (
//         <button key={c} role="tab" aria-selected={active === c} onClick={() => onChange(c)} className={`relative shrink-0 px-5 py-3 text-sm transition-colors ${active === c ? 'text-ivory' : 'text-velvet hover:text-gold'}`}>
//           {active === c && <motion.span layoutId="cat-pill" className="absolute inset-0 bg-velvet" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
//           <span className="relative">{c}</span>
//         </button>))}
//     </div>
//   )
// }






import { motion } from 'framer-motion'
import { CATEGORIES } from '../data/menuData'

export default function MenuCategories({ active, onChange }) {
  return (
    <div
      className="w-full min-w-0 max-w-full overflow-x-auto overflow-y-hidden overscroll-x-contain touch-pan-x no-scrollbar"
      role="tablist"
      aria-label="Menu categories"
    >
      <div className="flex w-max min-w-full items-center gap-2 md:w-full md:min-w-0 md:flex-wrap">

        {CATEGORIES.map(c => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={active === c}
            onClick={() => onChange(c)}
            className={`relative shrink-0 whitespace-nowrap px-4 py-2.5 text-xs transition-colors sm:px-5 sm:py-3 sm:text-sm ${
              active === c
                ? 'text-ivory'
                : 'text-velvet hover:text-gold'
            }`}
          >
            {active === c && (
              <motion.span
                layoutId="cat-pill"
                className="absolute inset-0 bg-velvet"
                transition={{
                  type: 'spring',
                  stiffness: 380,
                  damping: 34
                }}
              />
            )}

            <span className="relative z-10">
              {c}
            </span>
          </button>
        ))}

      </div>
    </div>
  )
}
