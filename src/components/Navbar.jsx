// import { useEffect, useState } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { Menu, X, ShoppingBag } from 'lucide-react'
// import logo from '../assets/Ketu-Dark-logo.png';

// const LINKS = [['home', 'Home'], ['story', 'Our Story'], ['menu', 'Menu'], ['specials', 'Specials']]
// export default function Navbar({ count, onCart }) {
//   const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [active, setActive] = useState('home')
//   useEffect(() => {
//     const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true })
//     const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
//     LINKS.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
//     return () => { window.removeEventListener('scroll', f); io.disconnect() }
//   }, [])
//   const text = solid ? 'text-velvet' : 'text-ivory'
//   return (
//     <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid ? 'bg-cream/95 backdrop-blur shadow-[0_1px_0_#C5A16B55]' : 'bg-transparent'}`}>
//       <nav className={`mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-10 ${text}`}>
//         <a
//           href="#home"
//           className="flex items-center"
//         >
//           <img
//             src={logo}
//             alt="Ketu Cafe Logo"
//             className="h-16 w-auto object-contain"
//           />
//         </a>
//         <ul className="hidden items-center gap-9 md:flex">
//           {LINKS.map(([id, l]) => <li key={id}><a href={`#${id}`} className={`u-link pb-1 text-sm ${active === id ? 'on' : ''}`}>{l}</a></li>)}
//         </ul>
//         {/* <div className="flex items-center gap-3"> */}
//           {/* <button onClick={onCart} aria-label={`Open cart, ${count} items`} className="relative p-2"><ShoppingBag size={22} strokeWidth={1.5} />
//             <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-wine">{count}</motion.span>}</AnimatePresence>
//           </button> */}
//           {/* <a href="#contact" className="hidden border border-gold px-5 py-2 text-sm transition hover:bg-gold hover:text-wine md:block">Reserve a Table</a> */}
//           <button className="p-2 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
//         {/* </div> */}
//       </nav>
//       <AnimatePresence>{open && (
//         <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }} className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-wine p-8 text-ivory">
//           <button className="self-end p-2" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
//           <ul className="mt-10 space-y-6 font-display text-3xl">
//             {LINKS.map(([id, l], i) => <motion.li key={id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .07 }}><a href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? 'text-gold' : ''}>{l}</a></motion.li>)}
//           </ul>
//           {/* <a href="#contact" onClick={() => setOpen(false)} className="mt-auto bg-gold py-4 text-center font-medium text-wine">Reserve a Table</a> */}
//         </motion.aside>)}</AnimatePresence>
//     </header>
//   )
// }
















import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/Ketu-Dark-logo.png'

const LINKS = [
  ['home', 'Home'],
  ['story', 'Our Story'],
  ['menu', 'Menu'],
  ['specials', 'Specials']
]

export default function Navbar({ count, onCart }) {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      setSolid(window.scrollY > 60)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true
    })

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActive(entry.target.id)
          }
        })
      },
      {
        rootMargin: '-45% 0px -50% 0px'
      }
    )

    LINKS.forEach(([id]) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  // Lock background scrolling when mobile menu opens
  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    const previousTouchAction = document.body.style.touchAction

    document.body.style.overflow = 'hidden'
    document.body.style.touchAction = 'none'

    const handleEscape = event => {
      if (event.key === 'Escape') {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      document.body.style.touchAction = previousTouchAction
      window.removeEventListener('keydown', handleEscape)
    }
  }, [open])

  // Close menu on desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  const closeMenu = () => setOpen(false)

  const text = solid || open ? 'text-velvet' : 'text-ivory'

  return (
    <>
      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          solid
            ? 'bg-cream/95 shadow-[0_1px_0_#C5A16B55] backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <nav
          className={`mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-4 sm:px-5 md:px-10 ${text}`}
        >
          {/* Logo */}
          <a
            href="#home"
            onClick={closeMenu}
            className="relative z-50 flex items-center"
          >
            <img
              src={logo}
              alt="Ketu Cafe Logo"
              className="h-14 w-auto object-contain sm:h-16"
            />
          </a>

          {/* Desktop Navigation */}
          <ul className="hidden items-center gap-9 md:flex">
            {LINKS.map(([id, label]) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={`u-link pb-1 text-sm ${
                    active === id ? 'on' : ''
                  }`}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(prev => !prev)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            className="relative z-50 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-gold/20 md:hidden"
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'close' : 'menu'}
                initial={{ opacity: 0, rotate: -90, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 90, scale: 0.7 }}
                transition={{ duration: 0.2 }}
                className="flex"
              >
                {open ? <X size={25} /> : <Menu size={25} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </nav>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={closeMenu}
              className="fixed inset-0 z-40 bg-black/50 md:hidden"
              aria-hidden="true"
            />

            {/* Mobile Drawer */}
            <motion.aside
              id="mobile-navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-wine px-7 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-[max(5rem,env(safe-area-inset-top))] text-ivory sm:left-auto sm:right-0 sm:w-[85%] sm:max-w-sm md:hidden"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeMenu}
                aria-label="Close navigation"
                className="absolute right-6 top-5 grid h-11 w-11 place-items-center rounded-full border border-gold/30 text-ivory transition hover:bg-gold hover:text-wine"
              >
                <X size={23} />
              </button>

              {/* Menu Label */}
              <p className="mb-5 text-xs uppercase tracking-[0.35em] text-gold">
                Explore Ketu Cafe
              </p>

              {/* Navigation Links */}
              <ul className="space-y-5 font-display text-3xl sm:space-y-7">
                {LINKS.map(([id, label], i) => (
                  <motion.li
                    key={id}
                    initial={{ opacity: 0, x: 25 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: 0.12 + i * 0.08
                    }}
                  >
                    <a
                      href={`#${id}`}
                      onClick={closeMenu}
                      className={`inline-block transition-colors duration-300 ${
                        active === id
                          ? 'text-gold'
                          : 'text-ivory hover:text-gold'
                      }`}
                    >
                      {label}
                    </a>
                  </motion.li>
                ))}
              </ul>

              {/* Footer */}
              <div className="mt-auto shrink-0 border-t border-gold/30 pt-5">
                <p className="font-display text-2xl text-gold">
                  KETU CAFE.
                </p>
                <p className="mt-2 text-xs tracking-widest text-ivory/60">
                  GOOD FOOD. GOOD MOOD.
                </p>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
