import { notFound } from 'next/navigation'
import { getPosts } from '@/lib/wordpress'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'

export const revalidate = 60

interface Props { params: Promise<{ page: string }> }

export default async function PagedHomePage({ params }: Props) {
  const { page } = await params
  const pageNum = parseInt(page)
  if (isNaN(pageNum) || pageNum < 2) notFound()

  const { posts, totalPages } = await getPosts(pageNum, 10)
  if (!posts.length) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="mb-8 text-2xl font-bold text-white">
        Bài viết — Trang {pageNum}
      </h1>
      <div className="grid gap-5 sm:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
      <div className="mt-10">
        <Pagination currentPage={pageNum} totalPages={totalPages} basePath="" />
      </div>
    </div>
  )
}
