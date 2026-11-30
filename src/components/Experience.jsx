import { Leaf, ChefHat, Wine, Flower2 } from 'lucide-react'
import Reveal from './Reveal'
const X = [[Leaf, 'Fresh Ingredients', 'Sprouts, spinach, paneer and seasonal fruit, prepared the day they are served.'], [ChefHat, 'Expert Chefs', 'Balanced plates with calories and protein printed for every dish.'], [Wine, 'Memorable Dining', 'From a ₹19 black coffee to a full protein bowl, every order is made with care.'], [Flower2, 'Beautiful Ambience', 'Velvet, warm light and quiet corners to linger in.']]
export default function Experience() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-32">
      <div className="grid gap-px bg-gold/40 sm:grid-cols-2 lg:grid-cols-4">
        {X.map(([I, t, d], i) => (
          <Reveal key={t} delay={i * .08} className="bg-ivory p-8 md:p-10">
            <I strokeWidth={1} size={44} className="text-gold" />
            <h3 className="mt-6 font-display text-2xl text-velvet">{t}</h3><p className="mt-3 text-sm leading-relaxed text-espresso/70">{d}</p>
          </Reveal>))}
      </div>
    </section>
  )
}
