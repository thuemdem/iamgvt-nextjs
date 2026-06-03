import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface PaginationProps {
  currentPage: number
  totalPages: number
  basePath: string
}

export default function Pagination({ currentPage, totalPages, basePath }: PaginationProps) {
  if (totalPages <= 1) return null

  const href = (page: number) => page === 1 ? basePath || '/' : `${basePath}/page/${page}`

  return (
    <nav className="flex items-center justify-center gap-2">
      <Link
        href={href(currentPage - 1)}
        aria-disabled={currentPage <= 1}
        className={`flex items-center gap-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
          currentPage <= 1
            ? 'pointer-events-none border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600'
            : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white'
        }`}
      >
        <ChevronLeft className="h-4 w-4" /> Trước
      </Link>

      <div className="flex gap-1">
        {Array.from({ length: totalPages }, (_, i) => i + 1)
          .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
          .reduce<(number | '...')[]>((acc, p, i, arr) => {
            if (i > 0 && (p as number) - (arr[i - 1] as number) > 1) acc.push('...')
            acc.push(p)
            return acc
          }, [])
          .map((p, i) =>
            p === '...' ? (
              <span key={`e${i}`} className="px-2 py-2 text-zinc-400">…</span>
            ) : (
              <Link
                key={p}
                href={href(p as number)}
                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                  p === currentPage
                    ? 'bg-indigo-600 text-white'
                    : 'border border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white'
                }`}
              >
                {p}
              </Link>
            )
          )}
      </div>

      <Link
        href={href(currentPage + 1)}
        aria-disabled={currentPage >= totalPages}
        className={`flex items-center gap-1 rounded-lg border px-3 py-2 text-sm transition-colors ${
          currentPage >= totalPages
            ? 'pointer-events-none border-zinc-200 text-zinc-300 dark:border-zinc-800 dark:text-zinc-600'
            : 'border-zinc-200 text-zinc-600 hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white'
        }`}
      >
        Sau <ChevronRight className="h-4 w-4" />
      </Link>
    </nav>
  )
}
