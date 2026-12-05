// import { motion, useScroll, useTransform } from 'framer-motion'
// import { ChevronDown } from 'lucide-react'
// import Plate from './Plate'
// import { CHEF } from '../data/menuData'

// import dishVideo from '../assets/menu/video/video-1.mp4';
// const L = ['Where Every Bite', 'Tells a Story.']
// export default function Hero() {
//   const { scrollY } = useScroll(), y = useTransform(scrollY, [0, 800], [0, 120]), y2 = useTransform(scrollY, [0, 800], [0, -60])
//   return (
//     <section id="home" className="relative flex min-h-screen items-center overflow-hidden bg-wine text-ivory">
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         transition={{ duration: 1.5 }}
//         className="absolute inset-0"
//       >
//         <video
//           autoPlay
//           muted
//           loop
//           playsInline
//           preload="metadata"
//           className="absolute inset-0 h-full w-full object-cover opacity-60"
//         >
//           <source src={dishVideo} type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>

//         {/* Dark Velvet Overlay */}
//         {/* <div className="absolute inset-0 bg-gradient-to-r from-wine via-wine/70 to-wine/30" /> */}

//         <div className="absolute inset-0 bg-wine/20" />
//       </motion.div>
//       {/* <motion.div style={{ y: y2 }} animate={{ rotate: 360 }} transition={{ duration: 80, repeat: Infinity, ease: 'linear' }} className="absolute right-[8%] top-[18%] hidden h-44 w-44 rounded-full border border-dashed border-gold/50 md:block" /> */}
//       <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 md:px-10">
//         <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }} className="mb-6 flex items-center gap-3 text-xs tracking-[.3em] text-gold"><span className="h-px w-12 bg-gold" />BOWLS · WRAPS · COFFEE</motion.p>
//         <h1 className="font-display text-[clamp(2.8rem,8.5vw,7.5rem)] leading-[1.02]">
//           {L.map((l, i) => <span key={l} className="block overflow-hidden pb-2"><motion.span className={`block ${i ? 'italic text-gold' : ''}`} initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1, delay: .5 + i * .18, ease: [.22, 1, .36, 1] }}>{l}</motion.span></span>)}
//         </h1>
//         <motion.p initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1, duration: .9 }} className="mt-8 max-w-md font-serif text-xl text-cream/90 md:text-2xl">An extraordinary culinary experience, crafted with passion and served with elegance.</motion.p>
//         <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }} className="mt-10 flex flex-wrap gap-4">
//           {/* <motion.a whileHover={{ y: -3 }} whileTap={{ scale: .97 }} href="#menu" className="bg-gold px-8 py-4 text-sm font-medium text-wine">Explore Our Menu</motion.a> */}
//           {/* <motion.a whileHover={{ y: -3 }} whileTap={{ scale: .97 }} href="#contact" className="border border-gold/70 px-8 py-4 text-sm transition hover:bg-gold/10">Reserve a Table</motion.a> */}
//         </motion.div>
//       </div>
//       <motion.a href="#story" aria-label="Scroll down" animate={{ y: [0, 10, 0] }} transition={{ duration: 2.2, repeat: Infinity }} className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold"><ChevronDown /></motion.a>
//     </section>
//   )
// }






















import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useScroll, useTransform } from 'framer-motion'

import dishVideo from '../assets/menu/video/video-1.mp4'

const L = ['Good Food.', 'Stronger You.']

export default function Hero() {
  const { scrollY } = useScroll()

  const y = useTransform(scrollY, [0, 800], [0, 120])

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-wine text-ivory"
    >

      {/* Background Video */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5 }}
        className="absolute inset-0"
      >
        <motion.video
          style={{ y }}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        >
          <source src={dishVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </motion.video>

        {/* Dark Overlay for Readability */}
        {/* <div className="absolute inset-0 bg-gradient-to-r from-wine/85 via-wine/55 to-wine/20" /> */}

        {/* <div className="absolute inset-0 bg-black/10" /> */}
      </motion.div>

      {/* Hero Content */}
      <div className="relative mx-auto w-full max-w-7xl px-5 pb-24 pt-32 md:px-10">

        {/* Eyebrow */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-6 flex items-center gap-3 text-[10px] tracking-[0.3em] text-gold sm:text-xs"
        >
          <span className="h-px w-12 bg-gold" />
          We FRESH FOOD · FITNESS · GOOD ENERGY
        </motion.p>

        {/* Main Heading */}
        <h1 className="font-display text-[clamp(3.2rem,9vw,8rem)] leading-[1.02]">

          {L.map((line, i) => (
            <span
              key={line}
              className="block overflow-hidden pb-2"
            >
              <motion.span
                className={`block ${
                  i === 1 ? 'italic text-gold' : ''
                }`}
                initial={{ y: '110%' }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1,
                  delay: 0.5 + i * 0.18,
                  ease: [0.22, 1, 0.36, 1]
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}

        </h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
          className="mt-7 max-w-lg font-serif text-lg leading-relaxed text-cream/90 sm:text-xl md:text-2xl"
        >
          Fuel your fitness journey with delicious, thoughtfully crafted meals.
          Fresh ingredients, balanced nutrition and great taste in every bite.
        </motion.p>        

      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#story"
        aria-label="Scroll down"
        animate={{ y: [0, 10, 0] }}
        transition={{
          duration: 2.2,
          repeat: Infinity
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gold"
      >
        <ChevronDown size={26} />
      </motion.a>

    </section>
  )
}
