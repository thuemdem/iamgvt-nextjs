import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { getCategory, getCategories, getPosts } from '@/lib/wordpress'
import PostCard from '@/components/PostCard'
import Pagination from '@/components/Pagination'

export const revalidate = 60

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const cats = await getCategories()
  return cats.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const cat = await getCategory(slug)
  if (!cat) return {}
  return { title: `${cat.name} — ${cat.count} bài viết` }
}

export default async function CategoryPage({ params }: Props) {
  const { slug } = await params
  const cat = await getCategory(slug)
  if (!cat) notFound()

  const { posts, totalPages } = await getPosts(1, 10, cat.id)

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="mb-8">
        <p className="mb-1 text-sm font-medium uppercase tracking-wider text-indigo-400">Chủ đề</p>
        <h1 className="text-3xl font-bold text-white">{cat.name}</h1>
        <p className="mt-1 text-sm text-zinc-500">{cat.count} bài viết</p>
      </div>

      {posts.length > 0 ? (
        <>
          <div className="grid gap-5 sm:grid-cols-2">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
          {totalPages > 1 && (
            <div className="mt-10">
              <Pagination currentPage={1} totalPages={totalPages} basePath={`/category/${slug}`} />
            </div>
          )}
        </>
      ) : (
        <p className="text-zinc-500">Chưa có bài viết nào trong chủ đề này.</p>
      )}
    </div>
  )
}
