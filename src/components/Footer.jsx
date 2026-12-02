// import { useState } from 'react'
// import { Instagram, Facebook, Twitter, Mail, MapPin, Phone } from 'lucide-react'
// export default function Footer() {
//   const [em, setEm] = useState(''), [done, setDone] = useState(false)
//   return (
//     <footer className="bg-wine px-5 pb-8 pt-20 text-cream/80 md:px-10">
//       <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-4">
//         <div><p className="font-display text-3xl tracking-[.3em] text-ivory">VELVET<span className="text-gold">.</span></p><p className="mt-4 text-sm">Wholesome flavours for a happy soul. Bowls, wraps, scrambles and coffee.</p>
//           <div className="mt-5 flex gap-3 text-gold">{[Instagram, Facebook, Twitter].map((I, i) => <a key={i} href="#home" aria-label="Social link" className="border border-gold/40 p-2 hover:bg-gold hover:text-wine"><I size={16} /></a>)}</div></div>
//         <div><h4 className="mb-4 font-display text-lg text-ivory">Explore</h4><ul className="space-y-2 text-sm">{[['home', 'Home'], ['story', 'Our Story'], ['menu', 'Menu'], ['specials', 'Specials'], ['contact', 'Contact']].map(([id, l]) => <li key={id}><a className="u-link" href={`#${id}`}>{l}</a></li>)}</ul></div>
//         <div><h4 className="mb-4 font-display text-lg text-ivory">Visit</h4><ul className="space-y-2 text-sm"><li>Daily, 8:00 am – 10:00 pm</li><li className="flex gap-2"><MapPin size={16} />Raipur, Chhattisgarh</li><li className="flex gap-2"><Phone size={16} />+91 00000 00000</li><li className="flex gap-2"><Mail size={16} />hello@velvet.example</li></ul></div>
//         <div><h4 className="mb-4 font-display text-lg text-ivory">Newsletter</h4>
//           <form onSubmit={e => { e.preventDefault(); /^\S+@\S+\.\S+$/.test(em) && setDone(true) }} className="flex"><input value={em} onChange={e => setEm(e.target.value)} placeholder="Your email" aria-label="Email" className="min-w-0 flex-1 border border-gold/40 bg-transparent px-3 py-3 text-sm outline-none focus:border-gold" /><button className="bg-gold px-4 text-sm font-medium text-wine">Join</button></form>
//           {done && <p className="mt-2 text-sm text-gold">You are subscribed.</p>}</div>
//       </div>
//       <p className="mx-auto mt-14 max-w-7xl border-t border-gold/20 pt-6 text-xs">© {new Date().getFullYear()} VELVET. All rights reserved.</p>
//     </footer>
//   )
// }






import {
  Instagram,
  Facebook,
  Twitter,
  Mail,
  MapPin,
  Phone,
  Code2
} from 'lucide-react'

import logo from '../assets/Ketu-Light-logo.jpeg'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const navigation = [
    ['home', 'Home'],
    ['story', 'Our Story'],
    ['menu', 'Menu'],
    ['specials', 'Specials'],
  ]

  const socialLinks = [Instagram, Facebook, Twitter]

  return (
    <footer className="bg-wine px-6 pt-16 pb-8 text-cream/80 md:px-10 lg:pt-20">

      <div className="mx-auto max-w-7xl">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-20">

          {/* Brand Section */}
          <div className="flex flex-col items-start">

            <a href="#home" className="flex items-center">
              <img
                src={logo}
                alt="KETU CAFE Logo"
                className="h-32 w-auto object-contain"
              />
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-cream/65">
              Wholesome flavours for a happy soul.
              Bowls, wraps, scrambles and coffee.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((Icon, index) => (
                <a
                  key={index}
                  href="#home"
                  aria-label="Social link"
                  className="flex h-10 w-10 items-center justify-center
                  rounded-full border border-gold/40 text-gold
                  transition-all duration-300
                  hover:-translate-y-1 hover:bg-gold hover:text-wine"
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>

          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-6 font-display text-xl text-ivory">
              Explore
            </h4>

            <ul className="space-y-4 text-sm">
              {navigation.map(([id, label]) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className="u-link transition-colors duration-300 hover:text-gold"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-6 font-display text-xl text-ivory">
              Visit Us
            </h4>

            <ul className="space-y-5 text-sm">

              <li className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
                <span>
                  The RK Fitness, 2nd Floor Chauhan State,
                  GE Road Supela Bhilai
                </span>
              </li>

              <li className="flex items-center gap-3">
                <Phone size={18} className="shrink-0 text-gold" />
                <a href="tel:+919893410426" className="hover:text-gold">
                  +91 9893410426
                </a>
              </li>

              <li className="flex items-center gap-3">
                <Mail size={18} className="shrink-0 text-gold" />
                <a
                  href="mailto:ketucafe@gmail.com"
                  className="break-all hover:text-gold"
                >
                  ketucafe@gmail.com
                </a>
              </li>

              <li className="pt-1 text-cream/60">
                Morning 7 AM – 12 PM, Evening 4 PM – 9 PM
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs text-cream/50">
            © {currentYear} KETU CAFE. All rights reserved.
          </p>

          <p className="font-display text-sm tracking-widest text-gold/70">
            MADE WITH LOVE.
          </p>

        </div>

        {/* Developer Credit */}
        <div className="mt-6 border-t border-gold/10 pt-5 text-center">

          <a
            href="mailto:greencodegraphics@gmail.com?subject=Website%20Enquiry"
            className="group inline-flex flex-wrap items-center justify-center gap-2 text-xs tracking-wide text-cream/50 transition-colors duration-300 hover:text-gold"
          >
            <Code2
              size={14}
              className="text-gold/70 transition-transform duration-300 group-hover:rotate-12"
            />

            <span>Designed & Managed by</span>

            <span className="font-semibold tracking-wider text-gold/80 transition-colors duration-300 group-hover:text-gold">
              GreenCode Graphix
            </span>
          </a>

          <p className="mt-2 text-[10px] tracking-wider text-cream/30">
            For any Enquiries: greencodegraphixtechnologies@gmail.com
          </p>

        </div>

      </div>
    </footer>
  )
}
