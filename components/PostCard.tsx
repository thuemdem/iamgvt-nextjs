import Link from 'next/link'
import Image from 'next/image'
import { Calendar, Tag } from 'lucide-react'
import type { WPPost } from '@/types/wordpress'
import { getExcerpt, getFeaturedImage, getPostCategories, formatDate } from '@/lib/wordpress'
import StarRating from './StarRating'

interface PostCardProps {
  post: WPPost
  featured?: boolean
}

export default function PostCard({ post, featured = false }: PostCardProps) {
  const image = getFeaturedImage(post)
  const excerpt = getExcerpt(post, featured ? 200 : 130)
  const categories = getPostCategories(post)
  const rating = post.meta?._gvt_rating
  const isReview = post.meta?._abe_mode === 'review'

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white transition-all hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700 dark:hover:shadow-black/20 ${
        featured ? 'md:flex-row' : ''
      }`}
    >
      {image && (
        <Link
          href={`/${post.slug}`}
          className={`relative block overflow-hidden ${
            featured ? 'md:w-2/5 md:shrink-0' : 'aspect-video w-full'
          }`}
        >
          <Image
            src={image.url}
            alt={image.alt}
            fill
            sizes={featured ? '(min-width: 768px) 40vw, 100vw' : '(min-width: 1024px) 50vw, 100vw'}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          {isReview && (
            <span className="absolute left-3 top-3 rounded-full bg-indigo-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              Review
            </span>
          )}
        </Link>
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        {categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {categories.slice(0, 2).map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="flex items-center gap-1 rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs text-zinc-600 transition-colors hover:bg-zinc-200 hover:text-zinc-900 dark:bg-zinc-800 dark:text-zinc-400 dark:hover:bg-zinc-700 dark:hover:text-white"
              >
                <Tag className="h-3 w-3" />
                {cat.name}
              </Link>
            ))}
          </div>
        )}

        <Link href={`/${post.slug}`}>
          <h2
            className={`font-bold leading-snug text-zinc-900 transition-colors group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400 ${
              featured ? 'text-xl md:text-2xl' : 'text-lg'
            }`}
            dangerouslySetInnerHTML={{ __html: post.title.rendered }}
          />
        </Link>

        {rating !== undefined && rating > 0 && (
          <StarRating rating={rating} size="sm" />
        )}

        <p className="flex-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">{excerpt}</p>

        <div className="flex items-center gap-1.5 text-xs text-zinc-400 dark:text-zinc-600">
          <Calendar className="h-3 w-3" />
          {formatDate(post.date)}
        </div>
      </div>
    </article>
  )
}
