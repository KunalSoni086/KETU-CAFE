// import { useState } from 'react'
// import { AnimatePresence, motion } from 'framer-motion'
// import MenuCategories from './MenuCategories'
// import MenuCard from './MenuCard'
// import Reveal from './Reveal'
// import { MENU, NOTES } from '../data/menuData'
// export default function MenuGrid({ onAdd }) {
//   const [cat, setCat] = useState('All')
//   const items = cat === 'All' ? MENU : MENU.filter(i => i.cat === cat)
//   return (
//     <section id="menu" className="bg-cream px-5 py-24 md:px-10 md:py-32">
//       <div className="mx-auto max-w-7xl">
//         <Reveal><h2 className="font-display text-5xl text-velvet md:text-7xl">The Menu</h2>
//           <p className="mt-4 max-w-xl font-serif text-xl text-espresso/80">Calories and protein are approximate and shown where listed on the menu. Prices in ₹.</p></Reveal>
//         <div className="my-10 border-y border-gold/50 py-3"><MenuCategories active={cat} onChange={setCat} /></div>
//         {NOTES[cat] && <p className="mb-6 text-sm italic text-velvet/70">{NOTES[cat]}</p>}
//         {cat === 'All' && <p className="mb-6 text-sm italic text-velvet/70">Flavoured cappuccino & latte: +₹20 add-on. Hot beverages 200 ml · cold beverages 350 ml.</p>}
//         <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           <AnimatePresence mode="popLayout">{items.map((it, i) => <MenuCard key={it.id} item={it} onAdd={onAdd} wide={cat === 'All' && i % 7 === 0} />)}</AnimatePresence>
//         </motion.div>
//       </div>
//     </section>
//   )
// }







import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import MenuCategories from './MenuCategories'
import MenuCard from './MenuCard'
import Reveal from './Reveal'
import { MENU, NOTES } from '../data/menuData'
import AnnouncementTicker from './AnnouncementTicker'

export default function MenuGrid({ onAdd }) {
  const [cat, setCat] = useState('All')

  const items = cat === 'All'
    ? MENU
    : MENU.filter(i => i.cat === cat)

  return (
    <section
      id="menu"
      className="bg-cream px-3 py-16 sm:px-5 sm:py-24 md:px-10 md:py-32"
    >
      <AnnouncementTicker />
      <div className="mx-auto max-w-7xl">

        <Reveal>
          <h2 className="font-display text-4xl sm:text-5xl text-velvet md:text-7xl">
            The Menu
          </h2>

          <p className="mt-3 sm:mt-4 max-w-xl font-serif text-base sm:text-xl text-espresso/80">
            Calories and protein are approximate and shown where listed on the menu. Prices in ₹.
          </p>
        </Reveal>

        <div className="my-7 sm:my-10 border-y border-gold/50 py-3">
          <MenuCategories active={cat} onChange={setCat} />
        </div>

        {NOTES[cat] && (
          <p className="mb-6 text-xs sm:text-sm italic text-velvet/70">
            {NOTES[cat]}
          </p>
        )}

        {cat === 'All' && (
          <p className="mb-6 text-xs sm:text-sm italic text-velvet/70">
            Flavoured cappuccino & latte: +₹20 add-on. Hot beverages 200 ml · cold beverages 350 ml.
          </p>
        )}

        <motion.div
          layout
          className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3 lg:gap-6"
        >
          <AnimatePresence mode="popLayout">
            {items.map((it, i) => (
              <MenuCard
                key={it.id}
                item={it}
                onAdd={onAdd}
                wide={cat === 'All' && i % 7 === 0}
              />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  )
}
