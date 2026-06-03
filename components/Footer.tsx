import Link from 'next/link'
import { GitBranch } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 bg-white py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} iamgvt.com — Viết bởi AI, kiểm duyệt bởi con người.</p>
        <Link
          href="https://github.com/thuemdem"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 transition-colors hover:text-zinc-900 dark:hover:text-white"
          aria-label="GitHub"
        >
          <GitBranch className="h-4 w-4" />
          GitHub
        </Link>
      </div>
    </footer>
  )
}
