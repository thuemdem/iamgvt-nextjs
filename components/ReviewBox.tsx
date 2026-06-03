import { CheckCircle, XCircle, Star, GitFork, Code2 } from 'lucide-react'
import StarRating from './StarRating'
import type { WPPost } from '@/types/wordpress'

export default function ReviewBox({ post }: { post: WPPost }) {
  const { _gvt_rating, _gvt_pros, _gvt_cons, _gvt_verdict,
          _gvt_github_stars, _gvt_github_forks, _gvt_github_lang, _abe_source_url } = post.meta || {}

  const pros = Array.isArray(_gvt_pros) ? _gvt_pros : []
  const cons = Array.isArray(_gvt_cons) ? _gvt_cons : []

  if (!_gvt_rating && pros.length === 0 && cons.length === 0) return null

  const formatNum = (n: number) => n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n)

  return (
    <aside className="not-prose my-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900">
      {/* Header */}
      <div className="flex flex-col items-start justify-between gap-4 border-b border-zinc-200 bg-zinc-50 px-6 py-4 dark:border-zinc-700 dark:bg-zinc-800/50 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-base font-bold text-zinc-900 dark:text-white">Đánh giá tổng quan</h2>
          {_gvt_rating && <StarRating rating={_gvt_rating} size="md" />}
        </div>
        {(_gvt_github_stars || _gvt_github_forks) && (
          <div className="flex flex-wrap gap-3">
            {_gvt_github_stars && (
              <div className="flex items-center gap-1.5 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-amber-600 dark:bg-zinc-700 dark:text-amber-400">
                <Star className="h-3.5 w-3.5" />
                {formatNum(_gvt_github_stars)} stars
              </div>
            )}
            {_gvt_github_forks && (
              <div className="flex items-center gap-1.5 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                <GitFork className="h-3.5 w-3.5" />
                {formatNum(_gvt_github_forks)} forks
              </div>
            )}
            {_gvt_github_lang && (
              <div className="flex items-center gap-1.5 rounded-full bg-zinc-200 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-700 dark:text-zinc-300">
                <Code2 className="h-3.5 w-3.5" />
                {_gvt_github_lang}
              </div>
            )}
          </div>
        )}
      </div>

      {(pros.length > 0 || cons.length > 0) && (
        <div className="grid gap-0 sm:grid-cols-2">
          {pros.length > 0 && (
            <div className="border-b border-zinc-200 p-5 dark:border-zinc-700 sm:border-b-0 sm:border-r">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                Ưu điểm
              </h3>
              <ul className="space-y-2">
                {pros.map((p, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {cons.length > 0 && (
            <div className="p-5">
              <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
                Nhược điểm
              </h3>
              <ul className="space-y-2">
                {cons.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-500" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {_gvt_verdict && (
        <div className="border-t border-zinc-200 bg-indigo-50 px-6 py-4 dark:border-zinc-700 dark:bg-indigo-950/30">
          <p className="text-sm font-medium text-indigo-900 dark:text-indigo-300">
            <span className="font-semibold text-zinc-900 dark:text-white">Kết luận: </span>
            {_gvt_verdict}
          </p>
        </div>
      )}

      {_abe_source_url && (
        <div className="border-t border-zinc-200 px-6 py-3 dark:border-zinc-700">
          <a
            href={_abe_source_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-400 underline-offset-2 transition-colors hover:text-indigo-600 hover:underline dark:hover:text-indigo-400"
          >
            Xem nguồn gốc →
          </a>
        </div>
      )}
    </aside>
  )
}
