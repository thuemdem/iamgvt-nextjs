import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import { getPost, getPosts, getAllPostSlugs, getFeaturedImage, getPostCategories, formatDate, getExcerpt } from '@/lib/wordpress'
import ReviewBox from '@/components/ReviewBox'
import StarRating from '@/components/StarRating'
import { Calendar, Clock, Tag } from 'lucide-react'
import Link from 'next/link'

export const revalidate = 60
export const dynamicParams = true

interface Props { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  // Pre-generate chỉ 5 bài mới nhất, còn lại ISR on-demand
  const { posts } = await getPosts(1, 5)
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) return {}

  const title = post.meta?._abe_meta_title || post.title.rendered.replace(/<[^>]+>/g, '')
  const description = post.meta?._abe_meta_description || getExcerpt(post, 160)
  const image = getFeaturedImage(post)

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: 'article',
      publishedTime: post.date,
      modifiedTime: post.modified,
      ...(image && { images: [{ url: image.url, alt: image.alt }] }),
    },
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const post = await getPost(slug)
  if (!post) notFound()

  const image = getFeaturedImage(post)
  const categories = getPostCategories(post)
  const isReview = post.meta?._abe_mode === 'review'
  const rating = post.meta?._gvt_rating
  const takeaways = post.meta?._gvt_key_takeaways

  const words = post.content.rendered.replace(/<[^>]+>/g, '').split(/\s+/).length
  const readingTime = Math.max(1, Math.round(words / 200))

  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      {/* Breadcrumb */}
      <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-sm text-zinc-400 dark:text-zinc-500">
        <Link href="/" className="hover:text-zinc-900 dark:hover:text-white">Trang chủ</Link>
        <span>/</span>
        {categories.slice(0, 1).map((cat) => (
          <span key={cat.id} className="flex items-center gap-1">
            <Link href={`/category/${cat.slug}`} className="hover:text-zinc-900 dark:hover:text-white">{cat.name}</Link>
            <span>/</span>
          </span>
        ))}
        <span className="truncate text-zinc-500 dark:text-zinc-400" dangerouslySetInnerHTML={{ __html: post.title.rendered }} />
      </nav>

      {categories.length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/category/${cat.slug}`}
              className="flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-600 transition-colors hover:bg-indigo-100 dark:bg-indigo-600/20 dark:text-indigo-400 dark:hover:bg-indigo-600/30"
            >
              <Tag className="h-3 w-3" />
              {cat.name}
            </Link>
          ))}
          {isReview && (
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-600 dark:bg-amber-600/20 dark:text-amber-400">
              Review
            </span>
          )}
        </div>
      )}

      <h1
        className="mb-4 text-3xl font-bold leading-tight text-zinc-900 dark:text-white md:text-4xl"
        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
      />

      {rating !== undefined && rating > 0 && (
        <div className="mb-4">
          <StarRating rating={rating} size="lg" />
        </div>
      )}

      <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-zinc-400 dark:text-zinc-500">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {formatDate(post.date)}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          {readingTime} phút đọc
        </span>
      </div>

      {image && (
        <div className="relative mb-8 aspect-video w-full overflow-hidden rounded-2xl">
          <Image
            src={image.url}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      {Array.isArray(takeaways) && takeaways.length > 0 && (
        <div className="mb-8 rounded-xl border border-indigo-100 bg-indigo-50 p-5 dark:border-indigo-800/50 dark:bg-indigo-950/30">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            Điểm chính cần nhớ
          </h2>
          <ul className="space-y-1.5">
            {takeaways.map((t, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-zinc-700 dark:text-zinc-300">
                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                  {i + 1}
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      )}

      {isReview && <ReviewBox post={post} />}

      <div
        className="prose prose-zinc max-w-none"
        dangerouslySetInnerHTML={{ __html: post.content.rendered }}
      />

      {!isReview && rating && <ReviewBox post={post} />}

      <div className="mt-12 border-t border-zinc-200 pt-6 dark:border-zinc-800">
        <Link href="/" className="text-sm text-zinc-400 transition-colors hover:text-zinc-900 dark:text-zinc-500 dark:hover:text-white">
          ← Quay lại trang chủ
        </Link>
      </div>
    </article>
  )
}
