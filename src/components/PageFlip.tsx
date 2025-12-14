import { AnimatePresence, motion } from 'framer-motion'
import type { Category } from '../data'
import { Page } from './Page'

const flipVariants = {
  enter: (direction: 1 | -1) => ({
    rotateY: direction === 1 ? -110 : 110,
    x: direction === 1 ? 12 : -12,
    scaleY: 0.98,
    opacity: 0.7,
    boxShadow: '0 22px 40px rgba(15,23,42,0.35)',
  }),
  center: {
    rotateY: 0,
    x: 0,
    scaleY: 1,
    opacity: 1,
    boxShadow: '0 26px 60px rgba(15,23,42,0.38)',
  },
  exit: (direction: 1 | -1) => ({
    rotateY: direction === 1 ? 110 : -110,
    x: direction === 1 ? -10 : 10,
    scaleY: 0.98,
    opacity: 0.0,
    boxShadow: '0 10px 30px rgba(15,23,42,0.25)',
  }),
}

interface PageFlipProps {
  category: Category
  pageIndex: number
  direction: 1 | -1
  onComplete: () => void
}

export function PageFlip({ category, pageIndex, direction, onComplete }: PageFlipProps) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={pageIndex}
        className="absolute inset-[8px] md:inset-[10px] lg:inset-[12px]"
        style={{
          transformOrigin: '100% 50%',
        }}
        custom={direction}
        variants={flipVariants}
        initial="enter"
        animate="center"
        exit="exit"
        transition={{
          duration: 0.8,
          ease: [0.22, 0.7, 0.35, 1],
        }}
        onAnimationComplete={onComplete}
      >
        <div className="relative h-full w-full">
          {/* 종이 그림자/그라데이션 */}
          <div className="pointer-events-none absolute inset-0 rounded-[24px] bg-gradient-to-l from-black/10 via-black/0 to-white/0 mix-blend-multiply" />
          <Page category={category} />
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

