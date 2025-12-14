import type { Category } from '../data'

interface PageProps {
  category: Category
}

export function Page({ category }: PageProps) {
  return (
    <div className="flex h-full flex-col justify-between rounded-[24px] bg-white px-6 py-6 ring-1 ring-slate-200 md:px-10 md:py-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <div className="flex-1 space-y-4 md:space-y-5">
          <div className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
            <span
              className={
                category.id === 'novel'
                  ? 'h-[1px] w-10 bg-rose-400'
                  : category.id === 'essay'
                    ? 'h-[1px] w-10 bg-sky-400'
                    : category.id === 'self'
                      ? 'h-[1px] w-10 bg-emerald-400'
                      : 'h-[1px] w-10 bg-amber-400'
              }
            />
            <span>카테고리</span>
            <span className="text-slate-800">{category.name}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-semibold tracking-tight text-slate-900 md:text-3xl">
              {category.name} 책을 넘겨보는 시간
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-slate-600 md:text-[15px]">
              {category.description}
            </p>
          </div>
        </div>

        <div className="mt-3 w-full max-w-xs space-y-3 text-xs text-slate-500 md:mt-0 md:text-[11px]">
          <p>
            이 페이지는 한 카테고리의 책만을 담은 한 장의 종이입니다. 스크롤 또는 스와이프로
            다음 장으로 넘겨 보세요.
          </p>
          <p className="hidden md:block">
            실제 인쇄물을 참고해 여백과 타이포그래피를 최소한으로 사용했습니다. 책의 제목과 저자가
            조용히 보이도록 구성했습니다.
          </p>
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 border-t border-dashed border-slate-200 pt-6 sm:grid-cols-2 lg:grid-cols-3">
        {category.books.map((book) => (
          <div
            key={book.id}
            className="group flex gap-3 rounded-2xl bg-slate-50/70 p-3 text-sm ring-1 ring-slate-100 transition hover:bg-slate-50 hover:ring-slate-200"
          >
            <div
              className={`flex h-20 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md ${book.coverColor} shadow-sm shadow-slate-400/40`}
            >
              <div className="h-[110%] w-[74%] rounded bg-white/80 shadow-[0_0_0_1px_rgba(15,23,42,0.12)]" />
            </div>

            <div className="flex flex-1 flex-col justify-between gap-1">
              <div>
                <p className="line-clamp-2 text-[13px] font-semibold text-slate-900">
                  {book.title}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">{book.author}</p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-900">
                  {book.price.toLocaleString('ko-KR')}원
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${
                    category.id === 'novel'
                      ? 'bg-rose-50 text-rose-700'
                      : category.id === 'essay'
                        ? 'bg-sky-50 text-sky-700'
                        : category.id === 'self'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-800'
                  }`}
                >
                  자세히 보기
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}


