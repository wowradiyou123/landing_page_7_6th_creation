import { useRef, useState } from 'react'
import type { TouchEventHandler, WheelEventHandler } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Category, CategoryId } from '../data'
import { PageFlip } from './PageFlip'

interface BookProps {
  categories: Category[]
}

export function Book({ categories }: BookProps) {
  const [pageIndex, setPageIndex] = useState(0)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [hasOpened, setHasOpened] = useState(false)
  const [showCover, setShowCover] = useState(true)
  const isAnimatingRef = useRef(false)
  const touchStartYRef = useRef<number | null>(null)
  const wheelAccumRef = useRef(0)
  const wheelDirectionRef = useRef<1 | -1 | 0>(0)

  const current = categories[Math.max(0, Math.min(pageIndex, categories.length - 1))]

  console.log('[Book] render', { pageIndex, current })

  const openCover = () => {
    if (!showCover) return
    setHasOpened(true)
    setShowCover(false)
  }

  const handleWheel: WheelEventHandler<HTMLDivElement> = (event) => {
    event.preventDefault()

    if (!hasOpened) {
      openCover()
      wheelAccumRef.current = 0
      wheelDirectionRef.current = 0
      return
    }

    if (isAnimatingRef.current) {
      wheelAccumRef.current = 0
      wheelDirectionRef.current = 0
      return
    }

    const THRESHOLD = 120
    const deltaY = event.deltaY
    if (deltaY === 0) return

    const dir: 1 | -1 = deltaY > 0 ? 1 : -1

    // 방향이 바뀌면 누적값 리셋
    if (wheelDirectionRef.current === 0 || wheelDirectionRef.current === dir) {
      wheelDirectionRef.current = dir
      wheelAccumRef.current += Math.abs(deltaY)
    } else {
      wheelDirectionRef.current = dir
      wheelAccumRef.current = Math.abs(deltaY)
    }

    if (Math.abs(wheelAccumRef.current) >= THRESHOLD) {
      setPageIndex((prev) => {
        const lastIndex = categories.length - 1
        if (dir === 1 && prev >= lastIndex) return prev
        if (dir === -1 && prev <= 0) return prev

        const next = prev + dir
        console.log('[Book] pageIndex change', { from: prev, to: next })

        isAnimatingRef.current = true
        setDirection(dir)

        return next
      })

      wheelAccumRef.current = 0
      wheelDirectionRef.current = 0
    }
  }

  const handleTouchStart: TouchEventHandler<HTMLDivElement> = (event) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null
  }

  const handleTouchMove: TouchEventHandler<HTMLDivElement> = (event) => {
    if (touchStartYRef.current == null) return

    if (!hasOpened) {
      openCover()
      touchStartYRef.current = null
      return
    }

    if (isAnimatingRef.current) return

    const currentY = event.touches[0]?.clientY ?? 0
    const deltaY = touchStartYRef.current - currentY
    const threshold = 32

    if (Math.abs(deltaY) < threshold) return

    event.preventDefault()

    const dir: 1 | -1 = deltaY > 0 ? 1 : -1

    setPageIndex((prev) => {
      const lastIndex = categories.length - 1
      if (dir === 1 && prev >= lastIndex) return prev
      if (dir === -1 && prev <= 0) return prev

      const next = prev + dir
      console.log('[Book][touch] pageIndex change', { from: prev, to: next })

      isAnimatingRef.current = true
      setDirection(dir)

      return next
    })

    touchStartYRef.current = null
  }

  const handleTabClick = (id: CategoryId) => {
    const idx = categories.findIndex((c) => c.id === id)
    if (idx === -1) return

    setPageIndex((prev) => {
      if (idx === prev) return prev
      const dir: 1 | -1 = idx > prev ? 1 : -1

      console.log('[Book][tab] pageIndex change', { from: prev, to: idx })
      isAnimatingRef.current = true
      setDirection(dir)

      return idx
    })
  }

  if (!current) {
    console.log('[Book] fallback render, invalid pageIndex', pageIndex)
    return (
      <div className="relative flex w-full max-w-4xl flex-col gap-4 text-slate-300">
        <div className="rounded-2xl border border-slate-700/60 bg-slate-900/80 p-6 text-center text-sm">
          페이지를 불러오는 데 문제가 발생했습니다.
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex w-full max-w-4xl flex-col gap-4">
      <div className="flex items-center justify-between text-[11px] text-slate-400">
        <span>Digital Book Edition</span>
        <div className="flex gap-1">
          {categories.map((category, index) => (
            <button
              key={category.id}
              type="button"
              onClick={() => handleTabClick(category.id)}
              className={`rounded-full border px-2.5 py-0.5 transition ${
                index === pageIndex
                  ? 'border-slate-800 bg-slate-900 text-slate-50'
                  : 'border-slate-200 bg-white/60 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>

      <div
        className="book-3d relative mx-auto h-[82vh] w-full max-w-4xl select-none rounded-[32px] bg-slate-950 shadow-[0_40px_120px_rgba(0,0,0,0.9)]"
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
      >
        {/* 왼쪽에 쌓인 이전 페이지들 */}
        <div className="pointer-events-none absolute inset-y-[22px] left-[14px] w-4 rounded-l-[18px] bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900 shadow-[inset_-1px_0_0_rgba(148,163,184,0.6)]" />
        {/* 오른쪽에 대기 중인 페이지들 */}
        <div className="pointer-events-none absolute inset-y-[22px] right-[14px] w-4 rounded-r-[18px] bg-gradient-to-l from-slate-700 via-slate-800 to-slate-900 shadow-[inset_1px_0_0_rgba(15,23,42,0.8)]" />

        {/* 펼쳐진 페이지 영역 베이스 (얇은 네이비 프레임 + 흰 종이) */}
        <div className="pointer-events-none absolute inset-[6px] rounded-[24px] bg-slate-900">
          <div className="absolute inset-[6px] rounded-[20px] bg-white shadow-[0_18px_50px_rgba(15,23,42,0.45)]" />
        </div>

        {/* 책 커버 - SELECTOR */}
        <AnimatePresence initial={false}>
          {showCover && (
            <motion.div
              key="cover"
              className="absolute inset-[12px] cursor-pointer rounded-[24px] bg-gradient-to-br from-slate-800 via-slate-900 to-slate-950 shadow-[0_26px_80px_rgba(0,0,0,0.85)]"
              style={{ transformOrigin: '100% 50%' }}
              exit={{
                rotateY: -110,
                x: -32,
                opacity: 0,
              }}
              transition={{
                duration: 0.9,
                ease: [0.22, 0.7, 0.35, 1],
              }}
              onClick={openCover}
              onAnimationComplete={() => {
                if (!showCover) {
                  isAnimatingRef.current = false
                }
              }}
            >
              <div className="flex h-full flex-col items-center justify-center gap-4 px-8 text-center">
                <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-slate-400">
                  Page-turning Bookstore
                </p>
                <h2 className="text-4xl font-semibold tracking-[0.32em] text-slate-50 sm:text-5xl">
                  SELECTOR
                </h2>
                <p className="max-w-xs text-[11px] leading-relaxed text-slate-400">
                  페이지를 넘기며 고르는 오늘의 책 <span className="font-semibold">SELECTOR</span>
                </p>
                <p className="mt-2 text-[10px] text-slate-500">
                  스크롤 또는 탭해서 책의 첫 페이지를 펼쳐보세요.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 실제로 넘어가는 흰색 페이지 */}
        {hasOpened && (
          <PageFlip
            category={current}
            pageIndex={pageIndex}
            direction={direction}
            onComplete={() => {
              isAnimatingRef.current = false
            }}
          />
        )}

        <div className="pointer-events-none absolute inset-x-[26px] bottom-[18px] flex items-center justify-between text-[10px] text-slate-400">
          <span>{current.name}</span>
          <span>
            {pageIndex + 1} / {categories.length}
          </span>
        </div>
      </div>
    </div>
  )
}


