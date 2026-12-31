import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, Calendar, Clock, FileCode2, Star } from 'lucide-react'
import { getAllPosts, getPostBySlug, getRelatedPosts, markdownToHtml } from '@/lib/blog'
import { BlogPostingJsonLd, BreadcrumbJsonLd } from '@/components/structured-data'
import { GithubIcon } from '@/components/icons'

const MAX_SEARCH_TITLE_LENGTH = 60
const MAX_SEARCH_DESCRIPTION_LENGTH = 160
const BRAND_SUFFIX = ' | Tuhin Chakrabarty'

function searchTitle(title: string): string | { absolute: string } {
  if (title.length + BRAND_SUFFIX.length <= MAX_SEARCH_TITLE_LENGTH) return title
  const conciseTitle =
    title.length <= MAX_SEARCH_TITLE_LENGTH ? title : `${title.slice(0, MAX_SEARCH_TITLE_LENGTH - 1).trimEnd()}…`
  return { absolute: conciseTitle }
}

function searchDescription(description: string): string {
  if (description.length <= MAX_SEARCH_DESCRIPTION_LENGTH) return description
  const excerpt = description.slice(0, MAX_SEARCH_DESCRIPTION_LENGTH - 1)
  const lastWordBoundary = excerpt.lastIndexOf(' ')
  const conciseDescription =
    lastWordBoundary > MAX_SEARCH_DESCRIPTION_LENGTH - 32 ? excerpt.slice(0, lastWordBoundary) : excerpt
  return `${conciseDescription.replace(/[,;:]+$/, '').trimEnd()}…`
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return { title: 'Article not found' }
  const published = new Date(post.date)
  const title = searchTitle(post.title)
  const socialTitle = typeof title === 'string' ? title : title.absolute
  const description = searchDescription(post.excerpt)
  return {
    title,
    description,
    keywords: [...post.tags, post.language, post.category, 'Tuhin Chakrabarty'],
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: 'article',
      title: socialTitle,
      description,
      url: `/blog/${post.slug}`,
      siteName: 'Tuhin Chakrabarty',
      publishedTime: published.toISOString(),
      modifiedTime: published.toISOString(),
      authors: ['Tuhin Chakrabarty'],
      tags: post.tags,
      section: post.category,
    },
    twitter: { card: 'summary_large_image', title: socialTitle, description },
  }
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()
  const [html, related] = [await markdownToHtml(post.content, post.repo), getRelatedPosts(post.slug)]

  return (
    <main className="min-h-screen pt-28 pb-20 sm:pt-36">
      <div className="section-shell">
        <BlogPostingJsonLd post={post} />
        <BreadcrumbJsonLd
          trail={[
            { name: 'Home', path: '/' },
            { name: 'Writing', path: '/blog' },
            { name: post.title, path: `/blog/${post.slug}` },
          ]}
        />
        <article className="mx-auto max-w-3xl">
          <Link href="/blog" className="text-link mb-8">
            <ArrowLeft className="h-4 w-4" /> All notes
          </Link>
          <p className="eyebrow mb-4">
            {post.category} <span className="mx-2 text-muted-foreground">/</span> {post.repo}
          </p>
          <h1 className="section-heading">{post.title}</h1>
          <p className="mt-6 text-xl leading-8 text-muted-foreground">{post.excerpt}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border py-4 text-sm text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4" />
              {formatDate(post.date)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <FileCode2 className="h-4 w-4" />
              {post.language}
            </span>
            {post.stars > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4" />
                {post.stars} {post.stars === 1 ? 'star' : 'stars'}
              </span>
            )}
          </div>

          <div
            className="prose mt-6 max-w-none prose-headings:scroll-mt-24 prose-headings:font-display prose-headings:font-normal prose-a:text-primary prose-img:rounded-sm prose-pre:bg-secondary prose-p:leading-8 prose-li:leading-8"
            dangerouslySetInnerHTML={{ __html: html }}
          />

          <div className="mt-10 border-t border-border pt-7">
            <a className="text-link" href={post.repoUrl} target="_blank" rel="noopener noreferrer">
              <GithubIcon className="h-4 w-4" /> View source on GitHub <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </article>

        {related.length > 0 && (
          <section className="mx-auto mt-20 max-w-5xl border-t border-border pt-10">
            <h2 className="section-heading mb-8">Related notes</h2>
            <div className="grid gap-x-8 md:grid-cols-3">
              {related.map((item) => (
                <article key={item.slug} className="border-t border-border py-5">
                  <p className="eyebrow text-[10px]">{item.category}</p>
                  <h3 className="mt-3 text-xl">
                    <Link href={`/blog/${item.slug}`} className="inline-flex min-h-11 items-center hover:text-primary">
                      {item.title}
                    </Link>
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground line-clamp-3">{item.excerpt}</p>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  )
}
