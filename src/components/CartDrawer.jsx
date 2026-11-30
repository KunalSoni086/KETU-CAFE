import { AnimatePresence, motion } from 'framer-motion'
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
export default function CartDrawer({ open, onClose, lines, subtotal, count, setQty, remove }) {
  return (
    <AnimatePresence>{open && <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 z-50 bg-wine/60 backdrop-blur-sm" />
      <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ duration: .5, ease: [.22, 1, .36, 1] }} className="fixed inset-y-0 right-0 z-[60] flex w-full max-w-md flex-col bg-ivory" role="dialog" aria-label="Cart">
        <div className="flex items-center justify-between border-b border-gold/40 p-6"><h2 className="font-display text-2xl text-velvet">Your Order ({count})</h2><button onClick={onClose} aria-label="Close cart"><X /></button></div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center"><ShoppingBag size={48} strokeWidth={1} className="text-gold" /><p className="font-serif text-2xl text-velvet">Your cart is empty.</p><button onClick={onClose} className="bg-velvet px-6 py-3 text-sm text-ivory">Continue Browsing</button></div>
        ) : (<>
          <ul className="flex-1 divide-y divide-gold/30 overflow-y-auto px-6">
            <AnimatePresence initial={false}>{lines.map(({ item, qty }) => (
              <motion.li key={item.id} layout exit={{ opacity: 0, height: 0 }} className="flex items-center gap-4 py-5">
                <div className="flex-1"><p className="font-display text-velvet">{item.name}</p><p className="text-sm text-espresso/60">₹{item.price} each</p>
                  <div className="mt-2 inline-flex items-center border border-gold/50">
                    <button onClick={() => setQty(item.id, qty - 1)} aria-label="Decrease" className="p-2"><Minus size={14} /></button><span className="w-8 text-center text-sm">{qty}</span><button onClick={() => setQty(item.id, qty + 1)} aria-label="Increase" className="p-2"><Plus size={14} /></button></div></div>
                <div className="text-right"><p className="font-serif text-xl text-velvet">₹{item.price * qty}</p><button onClick={() => remove(item.id)} aria-label={`Remove ${item.name}`} className="mt-2 text-espresso/50 hover:text-velvet"><Trash2 size={16} /></button></div>
              </motion.li>))}</AnimatePresence>
          </ul>
          <div className="border-t border-gold/40 p-6">
            <div className="flex justify-between font-serif text-2xl text-velvet"><span>Total</span><span>₹{subtotal}</span></div>
            <button className="mt-4 w-full bg-velvet py-4 text-ivory transition hover:bg-wine">Place Order</button>
            <button onClick={onClose} className="u-link mx-auto mt-4 block pb-1 text-sm text-velvet">Continue Browsing</button>
          </div></>)}
      </motion.aside></>}
    </AnimatePresence>
  )
}
