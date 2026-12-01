// import { motion } from 'framer-motion'
// export default function Reveal({ children, delay = 0, y = 28, className = '' }) {
//   return <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ duration: .8, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>
// }













import { motion, useReducedMotion } from 'framer-motion'

export default function Reveal({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.8,
  amount = 0.15
}) {
  const reduceMotion = useReducedMotion()

  const directions = {
    up: { y: 45, x: 0 },
    down: { y: -45, x: 0 },
    left: { x: 45, y: 0 },
    right: { x: -45, y: 0 },
    none: { x: 0, y: 0 }
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        ...(reduceMotion ? {} : directions[direction])
      }}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0
      }}
      viewport={{
        once: true,
        amount
      }}
      transition={{
        duration: reduceMotion ? 0 : duration,
        delay: reduceMotion ? 0 : delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
