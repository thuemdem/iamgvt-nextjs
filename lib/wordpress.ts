import type { WPPost, WPTerm, PostsResponse } from '@/types/wordpress'

const WP_API = process.env.WP_API_URL || 'https://iamgvt.com/wp-json/wp/v2'

const EMBED = '_embed=wp:featuredmedia,wp:term'
const META_FIELDS = [
  '_abe_source_url', '_abe_mode', '_abe_keyword', '_abe_meta_title', '_abe_meta_description',
  '_gvt_rating', '_gvt_pros', '_gvt_cons', '_gvt_verdict',
  '_gvt_key_takeaways', '_gvt_github_stars', '_gvt_github_forks', '_gvt_github_lang',
].join(',')

async function wpFetch<T>(endpoint: string, options?: RequestInit): Promise<{ data: T; headers: Headers }> {
  const res = await fetch(`${WP_API}${endpoint}`, {
    next: { revalidate: 60 },
    ...options,
  })
  if (!res.ok) throw new Error(`WP API error: ${res.status} ${endpoint}`)
  const data = await res.json()
  return { data, headers: res.headers }
}

export async function getPosts(page = 1, perPage = 10, categoryId?: number): Promise<PostsResponse> {
  const params = new URLSearchParams({
    page: String(page),
    per_page: String(perPage),
    status: 'publish',
    meta_fields: META_FIELDS,
    [EMBED.split('=')[0]]: EMBED.split('=')[1],
  })
  if (categoryId) params.set('categories', String(categoryId))

  const { data, headers } = await wpFetch<WPPost[]>(`/posts?${params}`)
  return {
    posts: data,
    total: parseInt(headers.get('X-WP-Total') || '0'),
    totalPages: parseInt(headers.get('X-WP-TotalPages') || '1'),
  }
}

export async function getPost(slug: string): Promise<WPPost | null> {
  const params = new URLSearchParams({
    slug,
    status: 'publish',
    meta_fields: META_FIELDS,
    [EMBED.split('=')[0]]: EMBED.split('=')[1],
  })
  const { data } = await wpFetch<WPPost[]>(`/posts?${params}`)
  return data[0] ?? null
}

export async function getCategories(): Promise<WPTerm[]> {
  const { data } = await wpFetch<WPTerm[]>('/categories?per_page=100&hide_empty=true')
  return data
}

export async function getCategory(slug: string): Promise<WPTerm | null> {
  const { data } = await wpFetch<WPTerm[]>(`/categories?slug=${slug}`)
  return data[0] ?? null
}

export async function getAllPostSlugs(): Promise<string[]> {
  const { data } = await wpFetch<WPPost[]>('/posts?per_page=100&status=publish&_fields=slug')
  return data.map((p) => p.slug)
}

export function getExcerpt(post: WPPost, maxLength = 160): string {
  const raw = post.excerpt?.rendered || post.content?.rendered || ''
  const text = raw.replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, ' ').trim()
  return text.length > maxLength ? text.slice(0, maxLength).trimEnd() + '…' : text
}

export function getFeaturedImage(post: WPPost): { url: string; alt: string } | null {
  const media = post._embedded?.['wp:featuredmedia']?.[0]
  if (!media?.source_url) return null
  return { url: media.source_url, alt: media.alt_text || post.title.rendered }
}

export function getPostCategories(post: WPPost): WPTerm[] {
  return post._embedded?.['wp:term']?.[0] ?? []
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('vi-VN', {
    year: 'numeric', month: 'long', day: 'numeric',
  })
}
