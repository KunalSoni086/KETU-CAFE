// import { Soup, Sandwich, Wheat, Salad, Coffee, CupSoda, Leaf } from 'lucide-react'
// const ICON = { 'Rice Bowls': Soup, Sandwiches: Sandwich, 'Wraps & Rolls': Wheat, 'Healthy Eating': Salad, 'Tea & Coffee': Coffee, 'Espresso Based': Coffee, 'Protein Shakes': CupSoda, Matcha: Leaf }
// const TONE = ['from-velvet to-wine', 'from-wine to-espresso', 'from-[#6b2438] to-velvet']
// // Drop a photo path into an item's `img` field in menuData.js and it replaces this plate.
// export default function Plate({ item, className = '', size = 56 }) {
//   const Icon = ICON[item.cat] || Soup
//   if (item.img) return <img src={item.img} alt={item.name} className={`object-cover ${className}`} />
//   return (
//     <div className={`relative grid place-items-center overflow-hidden bg-gradient-to-br ${TONE[item.name.length % 3]} ${className}`} role="img" aria-label={item.name}>
//       <div className="absolute inset-4 rounded-full border border-gold/40" /><div className="absolute inset-8 rounded-full border border-gold/20" />
//       <Icon size={size} strokeWidth={1} className="relative text-gold" />
//     </div>
//   )
// }






import {
  Soup,
  Sandwich,
  Wheat,
  Salad,
  Coffee,
  CupSoda,
  Leaf
} from 'lucide-react'

const ICON = {
  'Rice Bowls': Soup,
  Sandwiches: Sandwich,
  'Wraps & Rolls': Wheat,
  'Healthy Eating': Salad,
  'Tea & Coffee': Coffee,
  'Espresso Based': Coffee,
  'Protein Shakes': CupSoda,
  Matcha: Leaf
}

const TONE = [
  'from-velvet to-wine',
  'from-wine to-espresso',
  'from-[#6b2438] to-velvet'
]

export default function Plate({
  item,
  className = '',
  size = 56
}) {
  const Icon = ICON[item.cat] || Soup

  // Show food image if available
  if (item.img) {
    return (
      <div className={`relative rounded-2xl overflow-hidden ${className}`}>
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
      </div>
    )
  }

  // Fallback design when image is unavailable
  return (
    <div
      className={`
        relative grid place-items-center
        overflow-hidden bg-gradient-to-br
        ${TONE[item.name.length % 3]}
        ${className}
      `}
      role="img"
      aria-label={item.name}
    >
      {/* Decorative circles */}
      {/* <div className="absolute inset-4 rounded-full border border-gold/40" /> */}

      <div className="absolute inset-8 rounded-full border border-gold/20" />

      {/* Category Icon */}
      <Icon
        size={size}
        strokeWidth={1}
        className="relative text-gold"
      />
    </div>
  )
}
