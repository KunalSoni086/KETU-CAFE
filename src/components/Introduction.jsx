// import Reveal from './Reveal'
// import Plate from './Plate'
// import { byId } from '../data/menuData'
// import AnnouncementTicker from './AnnouncementTicker'
// import video2 from '../assets/menu/video/video-2.mp4'


// export default function Introduction() {
//   return (
//     <>
//     <section id="story" className="mx-auto grid max-w-7xl gap-12 px-5 py-24 md:grid-cols-12 md:px-10 md:py-36">
//       <Reveal className="md:col-span-5 md:row-span-2">
//         <div className="aspect-[4/5] w-full overflow-hidden">
//           <video
//             src={video2}
//             autoPlay
//             muted
//             loop
//             playsInline
//             preload="metadata"
//             className="h-full w-full object-cover"
//           />
//         </div>
//       </Reveal>
//       <div className="md:col-span-6 md:col-start-7 md:pt-16">
//         <Reveal><p className="font-serif text-lg italic text-gold">Good food for a healthy body</p>
//           <h2 className="mt-3 font-display text-5xl text-velvet md:text-7xl">An Art of Taste.</h2>
//           <div className="my-8 h-px w-24 bg-gold" /></Reveal>
//         <Reveal delay={.1}><p className="max-w-lg text-lg leading-relaxed text-espresso/80"><b>KETU CAFE</b> serves rice bowls, scrambles, wraps, salads and a considered coffee bar. Every dish lists its calories and protein, so you know what you are eating. Wholesome flavours for a happy soul.</p>
//           <a href="#menu" className="u-link mt-8 inline-block pb-1 text-velvet">Discover Our Story</a></Reveal>
//       </div>
//       <Reveal delay={.15} className="md:col-span-6 md:col-start-7"><p className="font-display text-6xl text-velvet/15 md:text-8xl">Since the first bowl.</p></Reveal>
    
//     </section>

//     <AnnouncementTicker />
//     </>
//   )
// }






























import Reveal from './Reveal'
import AnnouncementTicker from './AnnouncementTicker'
import video2 from '../assets/menu/video/video-2.mp4'

export default function Introduction() {
  return (
    <>
      <section
        id="story"
        className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-12 md:gap-12 md:px-10 md:py-36"
      >

        {/* Video */}
        <Reveal className="md:col-span-5 md:row-span-2">
          {/* <div className="aspect-[4/5] w-full overflow-hidden"> */}
          <div className="h-[550px] w-full overflow-hidden md:h-[750px] lg:h-[850px]">
            <video
              src={video2}
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </div>
        </Reveal>

        {/* Introduction Content */}
        <div className="md:col-span-6 md:col-start-7 md:pt-16">

          <Reveal>
            <p className="font-serif text-lg italic text-gold">
              Fresh Ingredients. Honest Food. Better Living.
            </p>

            <h2 className="mt-3 font-display text-5xl leading-tight text-velvet md:text-7xl">
              Food Made to Fuel You.
            </h2>

            <div className="my-8 h-px w-24 bg-gold" />
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-lg text-base leading-relaxed text-espresso/80 sm:text-lg">
              <b>KETU CAFE</b> brings together great taste, quality
              ingredients and mindful eating. From wholesome vegetarian
              meals to satisfying non-vegetarian options, our menu
              offers something for every appetite and lifestyle.

            </p>

            <a
              href="#menu"
              className="u-link mt-8 inline-block pb-1 text-velvet"
            >
              Explore Our Menu
            </a>
          </Reveal>

        </div>

        {/* Decorative Text */}
        <Reveal delay={0.15} className="md:col-span-6 md:col-start-7">
          <p className="font-display text-5xl leading-tight text-velvet/15 sm:text-6xl md:text-8xl">
            Eat Well. Live Well.
          </p>
        </Reveal>

      </section>

      <AnnouncementTicker />
    </>
  )
}

