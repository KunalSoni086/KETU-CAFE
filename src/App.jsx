import { useEffect, useMemo, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Introduction from './components/Introduction'
import MenuGrid from './components/MenuGrid'
import SignatureDishes from './components/SignatureDishes'
import ChefSpecial from './components/ChefSpecial'
import Experience from './components/Experience'
import Testimonials from './components/Testimonials'
import Reservation from './components/Reservation'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import { byId } from './data/menuData'
const KEY = 'velvet-cart'
export default function App() {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} } })
  const [open, setOpen] = useState(false)
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(cart)) } catch {} }, [cart])
  const add = id => setCart(c => ({ ...c, [id]: (c[id] || 0) + 1 }))
  const setQty = (id, q) => setCart(c => { const n = { ...c }; q < 1 ? delete n[id] : n[id] = q; return n })
  const remove = id => setQty(id, 0)
  const lines = useMemo(() => Object.entries(cart).map(([id, qty]) => ({ item: byId(id), qty })).filter(l => l.item), [cart])
  const count = lines.reduce((s, l) => s + l.qty, 0), subtotal = lines.reduce((s, l) => s + l.qty * l.item.price, 0)
  return (
    <>
      <Navbar count={count} onCart={() => setOpen(true)} />
      <main>
        <Hero /><Introduction /><MenuGrid onAdd={add} /><SignatureDishes /><ChefSpecial onAdd={a => { add(a); setOpen(true) }} /><Experience /><Testimonials />
        {/* <Reservation /> */}
      </main>
      <Footer />
      <CartDrawer open={open} onClose={() => setOpen(false)} lines={lines} count={count} subtotal={subtotal} setQty={setQty} remove={remove} />
    </>
  )
}
