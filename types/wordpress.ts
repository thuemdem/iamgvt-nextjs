export interface WPPost {
  id: number
  slug: string
  date: string
  modified: string
  title: { rendered: string }
  content: { rendered: string }
  excerpt: { rendered: string }
  status: string
  link: string
  categories: number[]
  tags: number[]
  featured_media: number
  meta: {
    // AI blog engine meta
    _abe_source_url?: string
    _abe_mode?: string
    _abe_keyword?: string
    _abe_meta_title?: string
    _abe_meta_description?: string
    // GVT review meta
    _gvt_rating?: number
    _gvt_pros?: string[]
    _gvt_cons?: string[]
    _gvt_verdict?: string
    _gvt_key_takeaways?: string[]
    _gvt_github_stars?: number
    _gvt_github_forks?: number
    _gvt_github_lang?: string
  }
  _embedded?: {
    'wp:featuredmedia'?: Array<{
      source_url: string
      alt_text: string
      media_details?: { width: number; height: number }
    }>
    'wp:term'?: Array<Array<WPTerm>>
  }
  yoast_head_json?: {
    title?: string
    description?: string
    og_image?: Array<{ url: string }>
  }
}

export interface WPTerm {
  id: number
  name: string
  slug: string
  taxonomy: string
  count: number
}

export interface WPMedia {
  id: number
  source_url: string
  alt_text: string
  media_details: { width: number; height: number }
}

export interface PostsResponse {
  posts: WPPost[]
  total: number
  totalPages: number
}
