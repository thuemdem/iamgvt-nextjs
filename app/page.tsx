import { getPosts } from '@/lib/wordpress'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'
import { Rss } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 60

export default async function HomePage() {
  const { posts, totalPages } = await getPosts(1, 10)
  const [featured, ...rest] = posts

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-10 flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 dark:text-white">Blog công nghệ &amp; AI</h1>
          <p className="mt-2 text-zinc-500 dark:text-zinc-400">
            Review phần mềm, lập trình, mã nguồn mở — viết bằng AI, kiểm duyệt bởi con người.
          </p>
        </div>
        <Link
          href="/feed.xml"
          className="flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-500 transition-colors hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-700 dark:text-zinc-400 dark:hover:border-zinc-500 dark:hover:text-white"
        >
          <Rss className="h-4 w-4" />
          RSS
        </Link>
      </div>

      {featured && (
        <div className="mb-8">
          <PostCard post={featured} featured />
        </div>
      )}

      {rest.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2">
          {rest.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10">
          <Pagination currentPage={1} totalPages={totalPages} basePath="" />
        </div>
      )}
    </div>
  )
}
