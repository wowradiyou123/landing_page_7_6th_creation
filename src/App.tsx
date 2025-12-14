import { CATEGORIES } from './data'
import { Book } from './components/Book'
import './App.css'

function App() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-slate-950 px-4 py-6 text-slate-100 md:px-6 md:py-10">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_#1f2937,_#020617)]" />

      <div className="relative z-10 flex w-full max-w-5xl flex-col gap-6">
        <header className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-slate-500">
              Digital Bookstore
            </p>
            <h1 className="mt-1 text-xl font-semibold tracking-tight text-slate-50 md:text-2xl">
              페이지를 넘기며 고르는 오늘의 책
            </h1>
          </div>
          <p className="max-w-xs text-[11px] leading-relaxed text-slate-400">
            마우스 휠 또는 터치 스와이프로 한 장씩 페이지를 넘길 수 있습니다. 각 장은 하나의
            카테고리를 위한 종이 페이지입니다.
          </p>
        </header>

        <Book categories={CATEGORIES} />

        <footer className="mt-2 flex items-center justify-between text-[10px] text-slate-500">
          <span>가상의 서비스 데모 · 인쇄물 느낌의 디지털 북 인터랙션</span>
          <span>Scroll / Swipe to turn pages</span>
        </footer>
      </div>
    </div>
  )
}

export default App


