import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ShoppingBag } from 'lucide-react'
import logo from '../assets/Ketu-Dark-logo.png';

const LINKS = [['home', 'Home'], ['story', 'Our Story'], ['menu', 'Menu'], ['specials', 'Specials']]
export default function Navbar({ count, onCart }) {
  const [solid, setSolid] = useState(false), [open, setOpen] = useState(false), [active, setActive] = useState('home')
  useEffect(() => {
    const f = () => setSolid(window.scrollY > 60); f(); window.addEventListener('scroll', f, { passive: true })
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -50% 0px' })
    LINKS.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el) })
    return () => { window.removeEventListener('scroll', f); io.disconnect() }
  }, [])
  const text = solid ? 'text-velvet' : 'text-ivory'
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${solid ? 'bg-cream/95 backdrop-blur shadow-[0_1px_0_#C5A16B55]' : 'bg-transparent'}`}>
      <nav className={`mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 md:px-10 ${text}`}>
        <a
          href="#home"
          className="flex items-center"
        >
          <img
            src={logo}
            alt="Ketu Cafe Logo"
            className="h-16 w-auto object-contain"
          />
        </a>
        <ul className="hidden items-center gap-9 md:flex">
          {LINKS.map(([id, l]) => <li key={id}><a href={`#${id}`} className={`u-link pb-1 text-sm ${active === id ? 'on' : ''}`}>{l}</a></li>)}
        </ul>
        {/* <div className="flex items-center gap-3"> */}
          {/* <button onClick={onCart} aria-label={`Open cart, ${count} items`} className="relative p-2"><ShoppingBag size={22} strokeWidth={1.5} />
            <AnimatePresence>{count > 0 && <motion.span key={count} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[11px] font-bold text-wine">{count}</motion.span>}</AnimatePresence>
          </button> */}
          {/* <a href="#contact" className="hidden border border-gold px-5 py-2 text-sm transition hover:bg-gold hover:text-wine md:block">Reserve a Table</a> */}
          <button className="p-2 md:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
        {/* </div> */}
      </nav>
      <AnimatePresence>{open && (
        <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }} className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-wine p-8 text-ivory">
          <button className="self-end p-2" onClick={() => setOpen(false)} aria-label="Close menu"><X /></button>
          <ul className="mt-10 space-y-6 font-display text-3xl">
            {LINKS.map(([id, l], i) => <motion.li key={id} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: .15 + i * .07 }}><a href={`#${id}`} onClick={() => setOpen(false)} className={active === id ? 'text-gold' : ''}>{l}</a></motion.li>)}
          </ul>
          {/* <a href="#contact" onClick={() => setOpen(false)} className="mt-auto bg-gold py-4 text-center font-medium text-wine">Reserve a Table</a> */}
        </motion.aside>)}</AnimatePresence>
    </header>
  )
}
