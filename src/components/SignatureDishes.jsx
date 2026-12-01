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
    <section className="mx-auto w-full max-w-7xl px-3 py-14 sm:px-5 sm:py-24 md:px-10 md:py-36">

      {/* Section Heading */}
      <Reveal>
        <h2 className="font-display text-3xl leading-tight text-velvet sm:text-5xl md:text-7xl">
          Made to Be Remembered.
        </h2>
      </Reveal>

      {/* Signature Dishes Grid */}
      <div className="mt-8 grid grid-cols-2 gap-x-3 gap-y-8 sm:mt-12 sm:gap-x-8 sm:gap-y-16 md:mt-16 md:grid-cols-12 md:gap-x-10 md:gap-y-16">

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
                    ? 'aspect-square sm:aspect-[16/10]'
                    : 'aspect-square sm:aspect-[4/5]'
                }`}
                size={90}
              />

              {/* Badge */}
              <span className="absolute left-1.5 top-1.5 bg-gold px-1.5 py-1 text-[8px] font-medium text-wine sm:left-4 sm:top-4 sm:px-3 sm:text-[11px]">
                Chef's Special
              </span>

            </div>

            {/* Dish Details */}
            <div className="mt-2 flex items-start justify-between gap-1.5 border-b border-gold/50 pb-2 sm:mt-5 sm:gap-4 sm:pb-4">

              <div className="min-w-0 flex-1">
                <h3 className="font-display text-sm leading-snug text-velvet sm:text-2xl md:text-3xl">
                  {d.name}
                </h3>

                <p className="mt-1 line-clamp-2 text-[10px] leading-relaxed text-espresso/70 sm:text-sm">
                  {d.desc}
                </p>
              </div>

              <span className="shrink-0 font-serif text-base text-velvet sm:text-2xl md:text-3xl">
                ₹{d.price}
              </span>

            </div>

            {/* Explore Link */}
            <span className="u-link mt-2 inline-block pb-1 text-[10px] text-velvet sm:mt-3 sm:text-sm group-hover:[background-size:100%_1px]">
              Explore Dish
            </span>

          </motion.a>
        ))}

      </div>
    </section>
  )
}
