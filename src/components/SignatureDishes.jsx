// import { motion } from 'framer-motion'
// import Plate from './Plate'
// import Reveal from './Reveal'
// import { SIGNATURE } from '../data/menuData'
// const POS = ['md:col-span-7', 'md:col-span-5 md:mt-24', 'md:col-span-5 md:-mt-10', 'md:col-span-7 md:mt-12']
// export default function SignatureDishes() {
//   return (
//     <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
//       <Reveal><h2 className="font-display text-5xl text-velvet md:text-7xl">Made to Be Remembered.</h2></Reveal>
//       <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-12">
//         {SIGNATURE.map((d, i) => (
//           <motion.a key={d.id} href="#menu" initial={{ clipPath: 'inset(0 0 100% 0)', opacity: 0 }} whileInView={{ clipPath: 'inset(0 0 0% 0)', opacity: 1 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 1.1, ease: [.22, 1, .36, 1] }} className={`group block ${POS[i]}`}>
//             <div className="relative overflow-hidden">
//               <Plate item={d} className={`w-full transition-transform duration-1000 group-hover:scale-105 ${i % 3 === 0 ? 'aspect-[16/10]' : 'aspect-[4/5]'}`} size={90} />
//               <span className="absolute left-4 top-4 bg-gold px-3 py-1 text-[11px] font-medium text-wine">Chef's Special</span>
//             </div>
//             <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-gold/50 pb-4">
//               <div><h3 className="font-display text-2xl text-velvet md:text-3xl">{d.name}</h3><p className="mt-1 text-sm text-espresso/70">{d.desc}</p></div>
//               <span className="font-serif text-3xl text-velvet">₹{d.price}</span>
//             </div>
//             <span className="u-link mt-3 inline-block pb-1 text-sm text-velvet group-hover:[background-size:100%_1px]">Explore Dish</span>
//           </motion.a>))}
//       </div>
//     </section>
//   )
// }








import { motion } from 'framer-motion'
import Plate from './Plate'
import Reveal from './Reveal'
import { SIGNATURE } from '../data/menuData'

const POS = [
  'md:col-span-7',
  'md:col-span-5 md:mt-24',
  'md:col-span-5 md:-mt-10',
  'md:col-span-7 md:mt-12'
]

export default function SignatureDishes() {
  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-5 sm:py-24 md:px-10 md:py-36">

      {/* Section Heading */}
      <Reveal>
        <h2 className="font-display text-4xl leading-tight text-velvet sm:text-5xl md:text-7xl">
          Made to Be Remembered.
        </h2>
      </Reveal>

      {/* Signature Dishes Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-16 md:mt-16 md:grid-cols-12 md:gap-x-10 md:gap-y-16">

        {SIGNATURE.map((d, i) => (
          <motion.a
            key={d.id}
            href="#menu"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.8,
              delay: (i % 2) * 0.1,
              ease: [0.22, 1, 0.36, 1]
            }}
            className={`group block min-w-0 w-full ${POS[i] || ''}`}
          >

            {/* Dish Image */}
            <div className="relative w-full overflow-hidden">

              <Plate
                item={d}
                className={`w-full ${
                  i % 3 === 0
                    ? 'aspect-[16/10]'
                    : 'aspect-[4/5]'
                }`}
                size={90}
              />

              <span className="absolute left-2 top-2 sm:left-4 sm:top-4 bg-gold px-2 py-1 sm:px-3 text-[9px] sm:text-[11px] font-medium text-wine">
                Chef's Special
              </span>

            </div>

            {/* Dish Details */}
            <div className="mt-3 flex items-start justify-between gap-2 border-b border-gold/50 pb-3 sm:mt-5 sm:gap-4 sm:pb-4">

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-lg leading-snug text-velvet sm:text-2xl md:text-3xl">
                  {d.name}
                </h3>

                <p className="mt-1 text-xs leading-relaxed text-espresso/70 sm:text-sm">
                  {d.desc}
                </p>
              </div>

              <span className="shrink-0 font-serif text-xl text-velvet sm:text-2xl md:text-3xl">
                ₹{d.price}
              </span>

            </div>

            {/* Explore Link */}
            <span className="u-link mt-3 inline-block pb-1 text-xs text-velvet sm:text-sm group-hover:[background-size:100%_1px]">
              Explore Dish
            </span>

          </motion.a>
        ))}

      </div>
    </section>
  )
}
