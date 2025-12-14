import { motion } from 'framer-motion'
import type { Category } from '../data'

interface CategorySectionProps {
  category: Category
}

export function CategorySection({ category }: CategorySectionProps) {
  return (
    <div
      className={`relative w-full max-w-6xl rounded-3xl border border-slate-200/70 bg-gradient-to-br ${category.bgFrom} ${category.bgTo} shadow-[0_30px_80px_rgba(15,23,42,0.22)] overflow-hidden`}
    >
      <div className="absolute inset-y-0 right-10 hidden w-40 rotate-6 bg-white/40 shadow-[0_0_0_1px_rgba(148,163,184,0.4)] md:block" />

      <div className="relative z-10 flex h-full flex-col gap-8 p-7 md:flex-row md:items-stretch md:p-10 lg:p-12">
        <div className="flex-1 space-y-5 md:space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate-600 shadow-sm backdrop-blur">
            <span
              className={`inline-block h-1.5 w-6 rounded-full ${
                category.id === 'novel'
                  ? 'bg-rose-400'
                  : category.id === 'essay'
                    ? 'bg-sky-400'
                    : category.id === 'self'
                      ? 'bg-emerald-400'
                      : 'bg-amber-400'
              }`}
            />
            <span>카테고리</span>
            <span className="font-semibold text-slate-800">{category.name}</span>
          </div>

          <div className="space-y-3">
            <h2
              className={`text-2xl font-semibold tracking-tight sm:text-3xl md:text-4xl ${category.accent}`}
            >
              {category.name} 책을 한 번에, 한 페이지씩
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-slate-700 md:text-base">
              {category.description}
            </p>
          </div>

          <p className="text-xs text-slate-500 md:text-sm">
            스크롤 휠 또는 스와이프로 다음 카테고리로 넘어가며, 마치 책장을 넘기듯 페이지가
            전환됩니다.
          </p>
        </div>

        <div className="flex-1">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {category.books.map((book) => (
              <motion.article
                key={book.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="group flex cursor-pointer gap-3 rounded-2xl bg-white/85 p-3 text-sm shadow-sm ring-1 ring-slate-200/60 backdrop-blur-sm hover:-translate-y-1 hover:shadow-lg hover:ring-slate-300/80"
              >
                <div
                  className={`flex h-20 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md ${book.coverColor} shadow-md shadow-slate-400/40`}
                >
                  <div className="h-[110%] w-[74%] rounded bg-white/70 shadow-[0_0_0_1px_rgba(15,23,42,0.12)]" />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-1">
                  <div>
                    <h3 className="line-clamp-2 text-[13px] font-semibold text-slate-900">
                      {book.title}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-slate-500">{book.author}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-slate-900">
                      {book.price.toLocaleString('ko-KR')}원
                    </span>
                    <span
                      className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${category.accentSoft}`}
                    >
                      자세히 보기
                    </span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
