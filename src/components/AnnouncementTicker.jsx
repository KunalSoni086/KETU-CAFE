
const ANNOUNCEMENTS = [
  'Flavoured cappuccino & latte: +₹20 add-on.',
  'Hot beverages 200 ml · Cold beverages 350 ml.',
  'Whey protein: 1 scoop +₹120 add-on.'
]

export default function AnnouncementTicker() {
  return (
    <div className="sticky top-[4.5rem] z-30 w-full overflow-hidden border-y border-gold/40 bg-wine py-3 text-gold shadow-lg">

      <div className="flex w-max animate-cafe-marquee whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className="flex shrink-0 items-center"
            aria-hidden={copy === 1}
          >
            {ANNOUNCEMENTS.map((item, index) => (
              <div
                key={index}
                className="flex items-center"
              >
                <span className="mx-5 text-[11px] font-medium uppercase tracking-[0.15em] sm:mx-10 sm:text-xs">
                  {item}
                </span>

                <span className="text-xs text-gold/50">
                  ✦
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

    </div>
  )
}
